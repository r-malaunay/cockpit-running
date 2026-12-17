// Cockpit Running : petit serveur personnel (Cloudflare Worker, offre gratuite).
// Deux rôles :
//   1. garder tes données (courses, plans) pour que téléphone et ordi soient synchronisés ;
//   2. faire le lien avec Strava (la clé secrète Strava ne doit jamais être dans l'appli).
//
// Secrets à définir (voir README) : APP_TOKEN, STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET
// Coros : rien à définir, l'appli s'enregistre toute seule auprès de Coros (variable COROS_MCP facultative).
// Variable : APP_URL (adresse de ton appli, par exemple https://romain.github.io/cockpit-running/)
// Stockage : un espace KV relié sous le nom STORE.

const STRAVA = "https://www.strava.com";

export default {
  // Tâche planifiée Cloudflare (Settings > Triggers > Cron) : met Strava à jour toute seule, toutes les heures.
  // Toi d'abord, puis les amis qui ont branché Strava, en restant sous les 50 appels par passage de Cloudflare.
  async scheduled(event, env, ctx) { ctx.waitUntil(cronStrava(env).catch(() => {})); },

  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const origin = req.headers.get("Origin") || "";
    const cors = corsHeaders(env, origin);

    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    try {
      // Webhook Strava : Strava prévient le serveur à chaque nouvelle sortie (pas de code d'accès possible ici)
      if (url.pathname === "/strava/webhook") return stravaWebhook(req, url, env, ctx);
      // Pages ouvertes directement dans le navigateur (pas d'en tête d'autorisation possible)
      if (url.pathname === "/strava/connect") return stravaConnect(url, env);
      if (url.pathname === "/strava/link" && req.method === "POST") {
        // Code à usage unique (5 min) pour ouvrir la connexion Strava sans mettre le code d'accès dans l'adresse
        if (!authorized(req, env)) return json({ error: "unauthorized" }, 401, cors);
        const code = crypto.randomUUID();
        await env.STORE.put("link:" + code, "1", { expirationTtl: 300 });
        return json({ url: url.origin + "/strava/connect?code=" + code }, 200, cors);
      }
      if (url.pathname === "/strava/callback") return stravaCallback(url, env, ctx);
      // Coros : pages ouvertes dans le navigateur (connexion OAuth)
      if (url.pathname === "/coros/connect") return corosConnect(url, env);
      if (url.pathname === "/coros/callback") return corosCallback(url, env);

      // Amis invités : un compte léger par appareil, pour Coros et Strava (leurs courses restent sur leur téléphone)
      if (url.pathname === "/friend/register" && req.method === "POST") return friendRegister(req, env, cors);
      if (url.pathname.startsWith("/f/")) {
        const fr = await friendAuth(req, env); if (!fr) return json({ error: "unauthorized" }, 401, cors);
        return friendRoute(url, req, env, cors, "u:" + fr.id + ":", ctx);
      }

      if (!authorized(req, env)) return json({ error: "unauthorized" }, 401, cors);

      // Lien d'invitation pour un ami (30 jours, réutilisable, 30 amis au plus)
      if (url.pathname === "/invite" && req.method === "POST") {
        const code = hexId(6);
        await env.STORE.put("invite:" + code, JSON.stringify({ at: Date.now() }), { expirationTtl: 30 * 86400 });
        const ids = (await env.STORE.get("friends", "json")) || [];
        return json({ code, friends: ids.length }, 200, cors);
      }

      // Gestion des amis : liste, retrait d'un ami, annulation des liens d'invitation encore valables
      if (url.pathname === "/friends" && req.method === "GET") return json(await friendsList(env), 200, cors);
      if (url.pathname === "/friends/remove" && req.method === "POST") {
        const b = await req.json().catch(() => ({})), id = String(b.id || "").replace(/[^a-f0-9]/g, "");
        if (!id) return json({ error: "id" }, 400, cors);
        await friendRemove(env, id);
        return json(await friendsList(env), 200, cors);
      }
      if (url.pathname === "/invites/revoke" && req.method === "POST") {
        const l = await env.STORE.list({ prefix: "invite:" });
        await Promise.all(l.keys.map(k => env.STORE.delete(k.name)));
        return json({ ok: true, revoked: l.keys.length }, 200, cors);
      }
      if (url.pathname === "/data" && req.method === "GET") {
        const data = await env.STORE.get("data", "json");
        return json(data || { empty: true }, 200, cors);
      }
      if (url.pathname === "/data" && req.method === "PUT") {
        const body = await req.json();
        if (!body || typeof body !== "object" || !Array.isArray(body.races)) return json({ error: "bad_body" }, 400, cors);
        const current = await env.STORE.get("data", "json");
        // Dernière écriture gagnante, sauf si le serveur a une version plus récente que celle que l'appli connaissait
        if (current && body.baseUpdatedAt && current.updatedAt > body.baseUpdatedAt) {
          return json({ conflict: true, data: current }, 409, cors);
        }
        delete body.baseUpdatedAt;
        body.updatedAt = Date.now();
        await env.STORE.put("data", JSON.stringify(body));
        return json({ ok: true, updatedAt: body.updatedAt }, 200, cors);
      }
      if (url.pathname === "/coros/link" && req.method === "POST") {
        const code = crypto.randomUUID();
        await env.STORE.put("link:" + code, "coros", { expirationTtl: 300 });
        return json({ url: url.origin + "/coros/connect?code=" + code }, 200, cors);
      }
      if (url.pathname === "/coros/status") {
        const t = await env.STORE.get("coros", "json"), m = await env.STORE.get("coros_cache_meta", "json");
        return json({ connected: !!t, meta: m || null }, 200, cors);
      }
      if (url.pathname === "/coros/acts" && req.method === "GET") return json(await corosActs(env, url.searchParams.get("force") === "1"), 200, cors);
      if (url.pathname === "/coros/debug") return json({ raw: await env.STORE.get("coros_raw"), meta: await env.STORE.get("coros_cache_meta", "json") }, 200, cors);
      if (url.pathname === "/coros/disconnect" && req.method === "POST") {
        await Promise.all(["coros", "coros_acts", "coros_cache_meta", "coros_raw"].map(k => env.STORE.delete(k)));
        return json({ ok: true }, 200, cors);
      }
      if (url.pathname === "/strava/status") {
        const t = await env.STORE.get("strava", "json");
        return json({ connected: !!t, athlete: t ? t.athlete : null }, 200, cors);
      }
      if (url.pathname === "/strava/cache" && req.method === "GET") {
        // Tout l'historique Strava, gardé sur le serveur : l'appli ne rappelle plus Strava elle même
        const meta = (await env.STORE.get("strava_meta", "json")) || {};
        const since = parseInt(url.searchParams.get("since") || "0", 10) || 0;
        if (ctx && Date.now() - (meta.tried || 0) > 20 * 60e3) ctx.waitUntil(stravaRefresh(env, { budget: 30 }).catch(() => {}));
        if (since && meta.updatedAt && since >= meta.updatedAt) return json({ same: true, meta: publicMeta(meta) }, 200, cors);
        const [list, be, shoes] = await Promise.all([env.STORE.get("strava_acts", "json"), env.STORE.get("strava_be", "json"), env.STORE.get("strava_shoes", "json")]);
        return json({ list: list || [], be: be || {}, shoes: shoes || [], meta: publicMeta(meta) }, 200, cors);
      }
      if (url.pathname === "/strava/refresh" && req.method === "POST") {
        const out = await stravaRefresh(env, { budget: 35, force: true });
        return json(out, 200, cors);
      }
      if (url.pathname === "/strava/activities") {
        const after = parseInt(url.searchParams.get("after") || "0", 10) || 0;
        const page = parseInt(url.searchParams.get("page") || "1", 10) || 1;
        const r = await stravaGet(env, `/api/v3/athlete/activities?per_page=100&page=${page}${after ? "&after=" + after : ""}`);
        return json(r.body, r.status, cors);
      }
      if (url.pathname === "/strava/activity") {
        // Détail d'une activité : on ne renvoie que les meilleurs efforts calculés par Strava (5 km, 10 km, semi, marathon…)
        const id = (url.searchParams.get("id") || "").replace(/\D/g, "");
        if (!id) return json({ error: "id" }, 400, cors);
        const r = await stravaGet(env, `/api/v3/activities/${id}`);
        if (r.status !== 200) return json(r.body, r.status, cors);
        const be = (r.body.best_efforts || []).map(e => ({ name: e.name, sec: e.elapsed_time, dist: e.distance }));
        return json({ id, best_efforts: be }, 200, cors);
      }
      if (url.pathname === "/strava/athlete") {
        const r = await stravaGet(env, "/api/v3/athlete");
        return json(r.body, r.status, cors);
      }
      if (url.pathname === "/search") {
        const q = (url.searchParams.get("q") || "").trim().slice(0, 120);
        if (q.length < 3) return json({ results: [] }, 200, cors);
        return json(await searchRaces(q, env), 200, cors);
      }
      if (url.pathname === "/event") {
        const target = url.searchParams.get("url") || "";
        if (!/^https?:\/\//i.test(target)) return json({ error: "bad_url" }, 400, cors);
        return json(await readEvent(target), 200, cors);
      }
      if (url.pathname === "/strava/disconnect" && req.method === "POST") {
        // Révoque l'accès chez Strava puis efface tout ce qui vient de Strava sur le serveur
        try { const tok = await freshToken(env); if (tok) await fetch(STRAVA + "/oauth/deauthorize", { method: "POST", headers: { Authorization: "Bearer " + tok } }); } catch (e) {}
        await wipeStrava(env);
        return json({ ok: true }, 200, cors);
      }
      if (url.pathname === "/strava/webhook/setup" && req.method === "POST") return json(await webhookSetup(url, env), 200, cors);
      return json({ error: "not_found" }, 404, cors);
    } catch (e) {
      return json({ error: "server_error", detail: String(e && e.message || e) }, 500, cors);
    }
  }
};

function corsHeaders(env, origin) {
  const allowed = (env.APP_URL || "").replace(/\/$/, "");
  const allowOrigin = allowed && origin && allowed.startsWith(origin) ? origin : (allowed ? new URL(allowed).origin : "*");
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET,PUT,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Authorization,Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), { status, headers: Object.assign({ "Content-Type": "application/json" }, headers || {}) });
}

function safeEqual(a, b) {
  a = String(a || ""); b = String(b || "");
  if (!a || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

function authorized(req, env) {
  const h = req.headers.get("Authorization") || "";
  return safeEqual(h.replace(/^Bearer\s+/i, ""), env.APP_TOKEN);
}

async function stravaConnect(url, env) {
  const code = (url.searchParams.get("code") || "").replace(/[^a-f0-9-]/gi, "");
  const okCode = code && await env.STORE.get("link:" + code);
  if (okCode) await env.STORE.delete("link:" + code);
  else if (!safeEqual(url.searchParams.get("key"), env.APP_TOKEN)) return new Response("Lien expiré : relance la connexion depuis l'appli.", { status: 401 });
  // Lien d'un ami : « strava|u:<id>: » ; lien du propriétaire : « 1 »
  const P = okCode && /^strava\|u:[a-f0-9]+:$/.test(okCode) ? okCode.split("|")[1] : "";
  const state = crypto.randomUUID();
  await env.STORE.put("oauth_state:" + state, JSON.stringify({ P }), { expirationTtl: 600 });
  const redirect = url.origin + "/strava/callback";
  const auth = new URL(STRAVA + "/oauth/authorize");
  auth.search = new URLSearchParams({
    client_id: env.STRAVA_CLIENT_ID,
    response_type: "code",
    redirect_uri: redirect,
    approval_prompt: "auto",
    scope: "read,activity:read_all,profile:read_all",
    state
  }).toString();
  return Response.redirect(auth.toString(), 302);
}

async function stravaCallback(url, env, ctx) {
  const back = (env.APP_URL || "/").replace(/#.*$/, "");
  const state = url.searchParams.get("state") || "";
  const ok = state && await env.STORE.get("oauth_state:" + state);
  if (!ok) return Response.redirect(back + "#reglages", 302);
  let P = ""; try { P = JSON.parse(ok).P || ""; } catch (e) { P = ""; }
  await env.STORE.delete("oauth_state:" + state);
  if (url.searchParams.get("error")) return Response.redirect(back + "#reglages", 302);
  const r = await fetch(STRAVA + "/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: env.STRAVA_CLIENT_ID,
      client_secret: env.STRAVA_CLIENT_SECRET,
      code: url.searchParams.get("code"),
      grant_type: "authorization_code"
    })
  });
  if (!r.ok) return new Response("Strava a refusé la connexion (" + r.status + ").", { status: 502 });
  const t = await r.json();
  await env.STORE.put(P + "strava", JSON.stringify({
    access_token: t.access_token, refresh_token: t.refresh_token, expires_at: t.expires_at,
    athlete: t.athlete ? { id: t.athlete.id, firstname: t.athlete.firstname, lastname: t.athlete.lastname } : null
  }));
  // Index athlète Strava → compte Gary, pour savoir à qui appartient une sortie annoncée par le webhook
  if (t.athlete && t.athlete.id) await env.STORE.put("strava_ath:" + t.athlete.id, JSON.stringify({ P }));
  if (P && ctx) ctx.waitUntil(stravaRefresh(env, { budget: 20, dayCap: 120 }, P).catch(() => {}));
  if (ctx) ctx.waitUntil(webhookSetup(url, env).catch(() => {}));
  return Response.redirect(back + "#reglages", 302);
}

async function wipeStrava(env, P = "") {
  const t = await env.STORE.get(P + "strava", "json");
  if (t && t.athlete && t.athlete.id) await env.STORE.delete("strava_ath:" + t.athlete.id);
  await Promise.all(["strava", "strava_acts", "strava_be", "strava_shoes", "strava_meta"].map(k => env.STORE.delete(P + k)));
}
async function cronStrava(env) {
  let left = 44;
  const own = await stravaRefresh(env, { budget: 24, dayCap: 800 }).catch(() => ({ used: 0 }));
  left -= (own && own.used) || 0;
  const ids = (await env.STORE.get("friends", "json")) || [];
  for (const id of ids) {
    if (left < 4) break;
    const P = "u:" + id + ":";
    if (!(await env.STORE.get(P + "strava"))) continue;
    const out = await stravaRefresh(env, { budget: Math.min(8, left), dayCap: 120 }, P).catch(() => ({ used: 0 }));
    left -= (out && out.used) || 0;
  }
}

/* Abonnement webhook : une seule fois par app Strava. Strava vérifie l'adresse en appelant GET /strava/webhook. */
async function webhookSetup(url, env) {
  const base = "https://www.strava.com/api/v3/push_subscriptions";
  const q = "client_id=" + encodeURIComponent(env.STRAVA_CLIENT_ID) + "&client_secret=" + encodeURIComponent(env.STRAVA_CLIENT_SECRET);
  const cur = await fetch(base + "?" + q).then(r => r.json()).catch(() => []);
  const callback = url.origin + "/strava/webhook";
  if (Array.isArray(cur) && cur.length) {
    const s = cur[0];
    if (s.callback_url === callback) { await env.STORE.put("wh_sub", String(s.id)); return { ok: true, id: s.id, already: true }; }
    await fetch(base + "/" + s.id + "?" + q, { method: "DELETE" });
  }
  const verify = crypto.randomUUID();
  await env.STORE.put("wh_verify", verify, { expirationTtl: 600 });
  const form = new URLSearchParams({ client_id: env.STRAVA_CLIENT_ID, client_secret: env.STRAVA_CLIENT_SECRET, callback_url: callback, verify_token: verify });
  const r = await fetch(base, { method: "POST", body: form });
  const b = await r.json().catch(() => ({}));
  if (!r.ok || !b.id) return { ok: false, status: r.status, error: (b.errors && b.errors[0] && (b.errors[0].code || b.errors[0].field)) || b.message || "refus" };
  await env.STORE.put("wh_sub", String(b.id));
  return { ok: true, id: b.id };
}

async function stravaWebhook(req, url, env, ctx) {
  if (req.method === "GET") {
    // Vérification par Strava lors de l'abonnement
    const verify = await env.STORE.get("wh_verify");
    if (!verify || url.searchParams.get("hub.verify_token") !== verify) return new Response("forbidden", { status: 403 });
    return new Response(JSON.stringify({ "hub.challenge": url.searchParams.get("hub.challenge") }), { headers: { "Content-Type": "application/json" } });
  }
  if (req.method !== "POST") return new Response("method", { status: 405 });
  const ev = await req.json().catch(() => null);
  const sub = await env.STORE.get("wh_sub");
  if (!ev || !sub || String(ev.subscription_id) !== sub) return new Response("ok");
  // À qui appartient cette sortie : toi ou un ami (index rempli à la connexion)
  let P = null;
  const idx = await env.STORE.get("strava_ath:" + ev.owner_id, "json");
  if (idx) P = idx.P || "";
  else { const own = await env.STORE.get("strava", "json"); if (own && own.athlete && String(own.athlete.id) === String(ev.owner_id)) P = ""; }
  if (P === null) return new Response("ok");
  const K = k => P + k;
  if (ev.object_type === "athlete" && ev.updates && String(ev.updates.authorized) === "false") {
    // L'athlète a retiré l'accès depuis Strava : on vérifie auprès de Strava, puis on efface tout
    const chk = await stravaGet(env, "/api/v3/athlete", P).catch(() => ({ status: 401 }));
    if (chk.status === 401 || chk.status === 409) await wipeStrava(env, P);
    return new Response("ok");
  }
  if (ev.object_type === "activity") {
    if (ev.aspect_type === "delete") {
      const list = (await env.STORE.get(K("strava_acts"), "json")) || [];
      const left = list.filter(a => a.id !== String(ev.object_id));
      if (left.length !== list.length) {
        await env.STORE.put(K("strava_acts"), JSON.stringify(left));
        const be = (await env.STORE.get(K("strava_be"), "json")) || {}; delete be[String(ev.object_id)]; await env.STORE.put(K("strava_be"), JSON.stringify(be));
        const meta = (await env.STORE.get(K("strava_meta"), "json")) || {}; meta.updatedAt = Date.now(); meta.count = left.length; await env.STORE.put(K("strava_meta"), JSON.stringify(meta));
      }
    } else if (ctx) {
      // Nouvelle sortie ou modification : on va chercher les nouveautés, sans attendre (Strava veut une réponse en moins de 2 s)
      const meta = (await env.STORE.get(K("strava_meta"), "json")) || {};
      if (ev.aspect_type === "update") {
        const list = (await env.STORE.get(K("strava_acts"), "json")) || [];
        const a = list.find(x => x.id === String(ev.object_id));
        if (a) { ctx.waitUntil(stravaGet(env, "/api/v3/activities/" + ev.object_id, P).then(async r => { if (r.status !== 200) return; Object.assign(a, slimAct(r.body)); await env.STORE.put(K("strava_acts"), JSON.stringify(list)); meta.updatedAt = Date.now(); await env.STORE.put(K("strava_meta"), JSON.stringify(meta)); }).catch(() => {})); return new Response("ok"); }
      }
      ctx.waitUntil(stravaRefresh(env, { budget: 6, dayCap: P ? 120 : 800 }, P).catch(() => {}));
    }
  }
  return new Response("ok");
}

async function freshToken(env, P = "") {
  const t = await env.STORE.get(P + "strava", "json");
  if (!t) return null;
  if (t.expires_at && t.expires_at > Math.floor(Date.now() / 1000) + 120) return t.access_token;
  const r = await fetch(STRAVA + "/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: env.STRAVA_CLIENT_ID,
      client_secret: env.STRAVA_CLIENT_SECRET,
      grant_type: "refresh_token",
      refresh_token: t.refresh_token
    })
  });
  if (!r.ok) return null;
  const n = await r.json();
  Object.assign(t, { access_token: n.access_token, refresh_token: n.refresh_token, expires_at: n.expires_at });
  await env.STORE.put(P + "strava", JSON.stringify(t));
  return t.access_token;
}

async function stravaGet(env, path, P = "") {
  const token = await freshToken(env, P);
  if (!token) return { status: 409, body: { error: "strava_not_connected" } };
  const r = await fetch(STRAVA + path, { headers: { Authorization: "Bearer " + token } });
  const body = await r.json().catch(() => ({ error: "bad_strava_response" }));
  return { status: r.status, body };
}

/* ---------- Strava gardé sur le serveur ----------
   Premier passage : tout l'historique depuis la création du compte, page par page (100 activités par appel).
   Ensuite : seulement les nouvelles activités. Les meilleurs efforts (5 km, 10 km, semi…) demandent un appel
   par sortie : on les récupère petit à petit, les plus rapides d'abord, sans dépasser les limites de Strava
   (100 appels par quart d'heure, 1 000 par jour) ni celle de Cloudflare (50 appels par passage). */
const slimAct = a => ({ id: String(a.id), name: a.name, type: a.sport_type || a.type, date: a.start_date_local, km: (a.distance || 0) / 1000, sec: a.moving_time || 0, dplus: a.total_elevation_gain || 0, hr: a.average_heartrate || null, gear: a.gear_id || null, kudos: a.kudos_count || 0, race: a.workout_type === 1, el: a.elapsed_time || 0 });
const wantsBest = a => (a.type === "Run" || a.type === "VirtualRun" || a.type === "TrailRun") && a.km >= 4.9;
const publicMeta = m => ({ updatedAt: m.updatedAt || 0, fullAt: m.fullAt || 0, count: m.count || 0, pendingBest: m.pendingBest || 0, limited: m.limitedUntil && m.limitedUntil > Date.now() ? m.limitedUntil : 0, error: m.error || "" });

async function stravaRefresh(env, opt, P = "") {
  const budget = opt.budget || 30, dayCap = opt.dayCap || 800, K = k => P + k;
  const meta = (await env.STORE.get(K("strava_meta"), "json")) || {};
  const now = Date.now();
  if (!(await env.STORE.get(K("strava")))) return { error: "strava_not_connected", used: 0, meta: publicMeta(meta) };
  if (meta.lockUntil && meta.lockUntil > now) return { busy: true, meta: publicMeta(meta) };
  if (meta.limitedUntil && meta.limitedUntil > now) return { limited: true, meta: publicMeta(meta) };
  const day = new Date().toISOString().slice(0, 10);
  if (meta.day !== day) { meta.day = day; meta.calls = 0; }
  const left = () => Math.min(budget - used, dayCap - meta.calls);
  let used = 0;
  meta.lockUntil = now + 5 * 60e3; meta.tried = now; meta.error = "";
  await env.STORE.put(K("strava_meta"), JSON.stringify(meta));
  const call = async path => {
    used++; meta.calls++;
    const r = await stravaGet(env, path, P);
    if (r.status === 429) { meta.limitedUntil = Date.now() + 16 * 60e3; throw new Error("limite"); }
    if (r.status !== 200) throw new Error("strava " + r.status);
    return r.body;
  };
  const list = (await env.STORE.get(K("strava_acts"), "json")) || [];
  const be = (await env.STORE.get(K("strava_be"), "json")) || {};
  const byId = new Map(list.map(a => [a.id, a]));
  let changed = false, beChanged = false;
  try {
    // 1. Liste des activités : tout l'historique d'abord, puis les nouveautés
    if (!meta.fullAt) {
      let page = meta.nextPage || 1;
      while (left() > 0) {
        const arr = await call(`/api/v3/athlete/activities?per_page=100&page=${page}`);
        (Array.isArray(arr) ? arr : []).forEach(a => byId.set(String(a.id), slimAct(a))); changed = true;
        if (!Array.isArray(arr) || arr.length < 100) { meta.fullAt = Date.now(); delete meta.nextPage; break; }
        page++; meta.nextPage = page;
      }
    } else if (left() > 0) {
      const last = Math.max(0, ...[...byId.values()].map(a => Date.parse(a.date) || 0));
      const after = Math.floor(last / 1000) - 3 * 86400;
      let page = 1;
      while (left() > 0 && page <= 5) {
        const arr = await call(`/api/v3/athlete/activities?per_page=100&page=${page}&after=${after}`);
        (Array.isArray(arr) ? arr : []).forEach(a => byId.set(String(a.id), slimAct(a))); changed = true;
        if (!Array.isArray(arr) || arr.length < 100) break;
        page++;
      }
    }
    // 2. Chaussures (une fois par jour suffit)
    if (left() > 0 && (opt.force || meta.shoesDay !== day)) {
      const ath = await call("/api/v3/athlete");
      await env.STORE.put(K("strava_shoes"), JSON.stringify((ath.shoes || []).map(s => ({ id: s.id, name: s.name, km: (s.distance || 0) / 1000, retired: !!s.retired }))));
      meta.shoesDay = day;
    }
    // 3. Meilleurs efforts, sorties les plus rapides d'abord (ce sont elles qui font les records)
    const pending = [...byId.values()].filter(a => wantsBest(a) && !be[a.id] && a.sec > 0).sort((x, y) => x.sec / x.km - y.sec / y.km);
    for (const a of pending) {
      if (left() <= 0) break;
      try {
        const d = await call(`/api/v3/activities/${a.id}`);
        be[a.id] = (d.best_efforts || []).map(e => ({ name: e.name, sec: e.elapsed_time, dist: e.distance })); beChanged = true;
      } catch (e) { if (!/strava 404/.test(e.message)) throw e; be[a.id] = []; beChanged = true; }
    }
  } catch (e) { meta.error = String(e.message || e); }
  const all = [...byId.values()].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  if (changed) await env.STORE.put(K("strava_acts"), JSON.stringify(all));
  if (beChanged) await env.STORE.put(K("strava_be"), JSON.stringify(be));
  meta.count = all.length;
  meta.pendingBest = all.filter(a => wantsBest(a) && !be[a.id] && a.sec > 0).length;
  if (changed || beChanged) meta.updatedAt = Date.now();
  meta.lockUntil = 0;
  await env.STORE.put(K("strava_meta"), JSON.stringify(meta));
  return { ok: !meta.error, used, meta: publicMeta(meta) };
}

/* ---------- Recherche de courses ----------
   Aucun site de courses ne propose d'API publique : on interroge la version légère de DuckDuckGo,
   limitée aux sites de référence, puis on lit la page de la course choisie. Si un site change ou
   bloque, la recherche renvoie simplement une liste vide et l'appli propose ses boutons de secours. */
const RACE_SITES = ["finishers.com", "milesrepublic.com", "ahotu.fr", "ahotu.com", "jogging-plus.com", "klikego.com", "protiming.fr", "njuko.net", "kmtrail.com", "u-trail.com"];
const UA = { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15", "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.6" };

function decodeEntities(t) {
  return String(t || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n));
}
const stripTags = t => decodeEntities(String(t || "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

async function ddg(query) {
  try {
    const r = await fetch("https://lite.duckduckgo.com/lite/?q=" + encodeURIComponent(query) + "&kl=fr-fr", { headers: UA });
    if (!r.ok) return [];
    const html = await r.text();
    const out = [];
    const re = /<a[^>]+href="([^"]+)"[^>]*class=['"]result-link['"][^>]*>([\s\S]*?)<\/a>|<a[^>]*class=['"]result-link['"][^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
    let m;
    while ((m = re.exec(html)) && out.length < 15) {
      let href = decodeEntities(m[1] || m[3]); const title = stripTags(m[2] || m[4]);
      const u = href.match(/[?&]uddg=([^&]+)/); if (u) href = decodeURIComponent(u[1]);
      if (href.startsWith("//")) href = "https:" + href;
      if (/^https?:\/\//.test(href) && !/duckduckgo\.com/.test(href)) out.push({ url: href, title });
    }
    return out;
  } catch (e) { return []; }
}

// Autres moteurs, essayés à la suite si le premier ne répond pas depuis Cloudflare
async function getText(url, opt) {
  const r = await fetch(url, Object.assign({ headers: UA }, opt || {}));
  return { ok: r.ok, status: r.status, text: r.ok ? await r.text() : "" };
}
function pick(out, href, title) {
  href = decodeEntities(href || ""); const u = href.match(/[?&]uddg=([^&]+)/); if (u) href = decodeURIComponent(u[1]);
  if (href.startsWith("//")) href = "https:" + href;
  if (/^https?:\/\//.test(href) && !/duckduckgo\.com|bing\.com|mojeek\.com|microsoft\.com/.test(href)) out.push({ url: href, title: stripTags(title) });
}
const ENGINES = {
  async ddgHtml(q) {
    const r = await getText("https://html.duckduckgo.com/html/", { method: "POST", headers: Object.assign({ "Content-Type": "application/x-www-form-urlencoded" }, UA), body: "q=" + encodeURIComponent(q) + "&kl=fr-fr" });
    const out = []; let m; const re = /<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
    while ((m = re.exec(r.text)) && out.length < 12) pick(out, m[1], m[2]);
    return { status: r.status, out };
  },
  async ddgLite(q) { const out = await ddg(q); return { status: out.length ? 200 : 0, out }; },
  async bing(q) {
    const r = await getText("https://www.bing.com/search?format=rss&setlang=fr&cc=FR&q=" + encodeURIComponent(q));
    const out = []; let m; const re = /<item>[\s\S]*?<title>([\s\S]*?)<\/title>[\s\S]*?<link>([\s\S]*?)<\/link>/g;
    while ((m = re.exec(r.text)) && out.length < 12) pick(out, m[2].trim(), m[1]);
    return { status: r.status, out };
  },
  async mojeek(q) {
    const r = await getText("https://www.mojeek.com/search?q=" + encodeURIComponent(q));
    const out = []; let m; const re = /<a[^>]+class="(?:title|ob)"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>|<a[^>]+href="([^"]+)"[^>]+class="(?:title|ob)"[^>]*>([\s\S]*?)<\/a>/g;
    while ((m = re.exec(r.text)) && out.length < 12) pick(out, m[1] || m[3], m[2] || m[4]);
    return { status: r.status, out };
  }
};
async function brave(q, key) {
  const r = await fetch("https://api.search.brave.com/res/v1/web/search?country=fr&search_lang=fr&count=12&q=" + encodeURIComponent(q), { headers: { "Accept": "application/json", "X-Subscription-Token": key } });
  if (!r.ok) return { status: r.status, out: [] };
  const j = await r.json(); return { status: r.status, out: ((j.web && j.web.results) || []).map(x => ({ url: x.url, title: stripTags(x.title) })) };
}

async function searchRaces(q, env) {
  // Uniquement les fiches course de Finishers et Miles Republic : le reste se saisit à la main
  const queries = [q + " site:finishers.com", q + " site:milesrepublic.com"];
  const tried = []; let found = [];
  const order = (env && env.BRAVE_KEY ? [["brave", s => brave(s, env.BRAVE_KEY)]] : []).concat(Object.entries(ENGINES));
  // Garde fou : un résultat doit contenir au moins un mot de la recherche (certains moteurs renvoient n'importe quoi aux serveurs)
  const norm = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const words = norm(q).split(/[^a-z0-9]+/).filter(x => x.length >= 3 && !["les", "des", "course", "trail", "marathon", "semi", "the"].includes(x));
  const relevant = x => !words.length || /\/(course|courses|event|events|evenement)\//i.test(x.url) || words.some(wd => norm(x.title + " " + decodeURIComponent(x.url)).includes(wd));
  for (const [name, fn] of order) {
    try {
      const rs = await Promise.all(queries.map(s => fn(s)));
      const out = rs.flatMap(x => x.out).filter(x => /(^|\.)(finishers\.com|milesrepublic\.com)\//.test(x.url.replace(/^https?:\/\//, "")) && !/\/(blog|magazine|actualites?|news|articles?|guide|tag|search|recherche)\b/i.test(x.url) && relevant(x)); tried.push(name + ":" + rs.map(x => x.status).join("/") + ":" + out.length);
      if (out.length) { found = out; break; }
    } catch (e) { tried.push(name + ":erreur"); }
  }
  const seen = new Set(), results = [];
  for (const r of found) {
    let host = ""; try { host = new URL(r.url).hostname.replace(/^www\./, ""); } catch (e) { continue; }
    const key = r.url.split("#")[0];
    if (seen.has(key)) continue; seen.add(key);
    const known = RACE_SITES.some(s => host.endsWith(s));
    results.push({ url: r.url, title: r.title.replace(/\s*[|·-]\s*(Finishers|Miles Republic|Ahotu).*$/i, ""), host, known });
  }
  // Les vraies fiches course d'abord (adresse en /course/ ou /event/)
  const score = r => (/\/(course|courses|event|events|evenement)\//i.test(r.url) ? 2 : 0) + (r.host.includes("finishers") ? 1 : 0);
  results.sort((x, y) => score(y) - score(x));
  return { results: results.slice(0, 10), blocked: !found.length && tried.every(t => /:0$|erreur/.test(t)), tried };
}

const MONTHS = { janvier: 1, fevrier: 2, février: 2, mars: 3, avril: 4, mai: 5, juin: 6, juillet: 7, aout: 8, août: 8, septembre: 9, octobre: 10, novembre: 11, decembre: 12, décembre: 12,
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
const pad = n => String(n).padStart(2, "0");
function frDate(txt) {
  let m = txt.match(/(\d{1,2})(?:er)?\s+(janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre|january|february|march|april|may|june|july|august|september|october|november|december)\s+(20\d\d)/i);
  if (m) return m[3] + "-" + pad(MONTHS[m[2].toLowerCase()]) + "-" + pad(m[1]);
  m = txt.match(/(\d{1,2})[\/.](\d{1,2})[\/.](20\d\d)/);
  if (m) return m[3] + "-" + pad(m[2]) + "-" + pad(m[1]);
  return "";
}
function findTime(txt) { const m = txt.match(/(?:à|a|at)\s*(\d{1,2})\s*[h:]\s*(\d{2})?/i); return m ? pad(m[1]) + ":" + (m[2] || "00") : ""; }

async function readEvent(target) {
  let html = "";
  try {
    const r = await fetch(target, { headers: UA, redirect: "follow" });
    if (!r.ok) return { error: "fetch_" + r.status };
    html = (await r.text()).slice(0, 1500000);
  } catch (e) { return { error: "fetch_failed" }; }
  const out = { link: target };
  // Données structurées schema.org
  const blocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  const events = [];
  const walk = o => { if (!o || typeof o !== "object") return; if (Array.isArray(o)) return o.forEach(walk); const t = [].concat(o["@type"] || []).join(" "); if (/Event/i.test(t)) events.push(o); if (o["@graph"]) walk(o["@graph"]); };
  blocks.forEach(b => { try { walk(JSON.parse(b.trim())); } catch (e) { } });
  const ev = events[0];
  if (ev) {
    out.name = stripTags(ev.name);
    if (ev.startDate) out.date = String(ev.startDate).slice(0, 10);
    const loc = [].concat(ev.location || [])[0];
    if (loc) { const ad = loc.address || {}; out.place = stripTags(typeof ad === "string" ? ad : [ad.addressLocality, ad.addressRegion ? "(" + ad.addressRegion + ")" : "", ad.addressCountry && ad.addressCountry !== "FR" && ad.addressCountry !== "France" ? (ad.addressCountry.name || ad.addressCountry) : ""].filter(Boolean).join(" ")) || stripTags(loc.name); }
    const off = [].concat(ev.offers || [])[0];
    if (off && off.price) out.price = off.price + " " + (off.priceCurrency || "€");
    if (off && off.validFrom) { out.regOpen = String(off.validFrom).slice(0, 16); }
  }
  const meta = n => { const m = html.match(new RegExp('<meta[^>]+(?:property|name)=["\']' + n + '["\'][^>]+content=["\']([^"\']+)', "i")); return m ? decodeEntities(m[1]) : ""; };
  if (!out.name) out.name = (meta("og:title") || stripTags((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1])).replace(/\s*[|·-]\s*(Finishers|Miles Republic|Ahotu).*$/i, "");
  const text = stripTags(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")).slice(0, 200000);
  if (!out.date) out.date = frDate(meta("og:description") + " " + text.slice(0, 4000));
  // Distances et dénivelé
  const kms = [...new Set([...text.matchAll(/(\d{1,3}(?:[.,]\d{1,3})?)\s?km\b/gi)].map(m => m[1].replace(".", ",")))].filter(k => { const v = parseFloat(k.replace(",", ".")); return v >= 3 && v <= 250; }).slice(0, 4);
  if (kms.length) out.distance = kms.map(k => k + " km").join(" / ");
  const dp = text.match(/(\d[\d\s.]{0,5}\d|\d)\s?m\s?(?:de\s)?(?:D\+|dénivelé positif|d\+)/i);
  if (dp) out.dplus = dp[1].replace(/[\s.]/g, "");
  // Ouverture des inscriptions
  const reg = text.match(/(ouverture des inscriptions|inscriptions?\s+(?:ouvrent|ouvriront|seront ouvertes|ouvertes? (?:à partir )?d[uè]s?|ouvertes? le)|registration opens?)[^.]{0,120}/i);
  if (reg) {
    out.reg = reg[0].slice(0, 160);
    const d = frDate(reg[0]); if (d && !out.regOpen) out.regOpen = d + "T" + (findTime(reg[0]) || "09:00");
  }
  if (/complet|sold out|liste d'attente/i.test(text.slice(0, 30000)) && !out.reg) out.reg = "Page indiquant complet ou liste d'attente : à vérifier";
  return out;
}


/* ---------- Coros : connexion par le serveur MCP officiel (OAuth 2.0, libre service) ----------
   Coros recommande cette voie aux projets qui n'ont pas l'API partenaire. Le serveur découvre la configuration OAuth,
   s'enregistre comme client (une fois), puis appelle l'outil querySportRecords pour lire les sorties. */
const COROS_MCP = "https://mcp.coros.com/mcp";
const mcpUrl = env => env.COROS_MCP || COROS_MCP;
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const MCP_V = "2025-06-18";

async function corosMeta(env) {
  const cached = await env.STORE.get("coros_oauth", "json"); if (cached && cached.token_endpoint) return cached;
  const mcp = mcpUrl(env), u = new URL(mcp);
  let rm = null;
  try {
    const probe = await fetch(mcp, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" }, body: JSON.stringify({ jsonrpc: "2.0", id: 0, method: "initialize", params: { protocolVersion: MCP_V, capabilities: {}, clientInfo: { name: "Gary", version: "1.0" } } }) });
    const m = (probe.headers.get("WWW-Authenticate") || "").match(/resource_metadata="?([^",\s]+)"?/);
    for (const c of [m && m[1], u.origin + "/.well-known/oauth-protected-resource" + u.pathname, u.origin + "/.well-known/oauth-protected-resource"].filter(Boolean)) {
      try { const r = await fetch(c); if (r.ok) { rm = await r.json(); break; } } catch (e) { /* suivant */ }
    }
  } catch (e) { /* on tente la suite */ }
  const as = (rm && rm.authorization_servers && rm.authorization_servers[0]) || u.origin;
  const asu = new URL(as), p = asu.pathname.replace(/\/$/, "");
  let asm = null;
  for (const c of [asu.origin + "/.well-known/oauth-authorization-server" + p, asu.origin + "/.well-known/openid-configuration" + p, asu.origin + p + "/.well-known/openid-configuration", asu.origin + "/.well-known/oauth-authorization-server"]) {
    try { const r = await fetch(c); if (r.ok) { asm = await r.json(); if (asm.token_endpoint) break; } } catch (e) { /* suivant */ }
  }
  if (!asm || !asm.authorization_endpoint) throw new Error("Configuration OAuth Coros introuvable");
  const meta = { authorization_endpoint: asm.authorization_endpoint, token_endpoint: asm.token_endpoint, registration_endpoint: asm.registration_endpoint || null, resource: (rm && rm.resource) || mcp, scopes: (rm && rm.scopes_supported) || asm.scopes_supported || [] };
  await env.STORE.put("coros_oauth", JSON.stringify(meta), { expirationTtl: 7 * 86400 });
  return meta;
}

async function corosClient(env, redirect) {
  if (env.COROS_CLIENT_ID) return { client_id: env.COROS_CLIENT_ID, client_secret: env.COROS_CLIENT_SECRET || "" };
  const c = await env.STORE.get("coros_client", "json"); if (c && c.redirect === redirect) return c;
  const m = await corosMeta(env);
  if (!m.registration_endpoint) throw new Error("Coros ne propose pas d'enregistrement automatique");
  const r = await fetch(m.registration_endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ client_name: "Gary", redirect_uris: [redirect], grant_types: ["authorization_code", "refresh_token"], response_types: ["code"], token_endpoint_auth_method: "none" }) });
  if (!r.ok) throw new Error("Enregistrement Coros refusé (" + r.status + ") " + (await r.text()).slice(0, 200));
  const j = await r.json(), out = { client_id: j.client_id, client_secret: j.client_secret || "", redirect };
  await env.STORE.put("coros_client", JSON.stringify(out));
  return out;
}

const errPage = (msg, back) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:system-ui;padding:24px;max-width:520px"><h2>Connexion Coros impossible</h2><p>${String(msg).replace(/[<>&]/g, "")}</p><p>Envoie une capture de cette page pour qu'on corrige.</p><p><a href="${back}#reglages">Revenir à Gary</a></p>`, { status: 502, headers: { "Content-Type": "text/html; charset=utf-8" } });

async function corosConnect(url, env) {
  const back = (env.APP_URL || "/").replace(/#.*$/, "");
  const code = (url.searchParams.get("code") || "").replace(/[^a-f0-9-]/gi, "");
  const lv = code ? await env.STORE.get("link:" + code) : null;
  if (!lv || !/^coros(\|u:[a-f0-9]+:)?$/.test(lv)) return new Response("Lien expiré : relance la connexion depuis l'appli.", { status: 401 });
  const P = lv.split("|")[1] || "";
  await env.STORE.delete("link:" + code);
  try {
    const redirect = url.origin + "/coros/callback", m = await corosMeta(env), c = await corosClient(env, redirect);
    const verifier = b64url(crypto.getRandomValues(new Uint8Array(32))), challenge = b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
    const state = crypto.randomUUID();
    await env.STORE.put("coros_state:" + state, JSON.stringify({ verifier, redirect, P }), { expirationTtl: 600 });
    const a = new URL(m.authorization_endpoint);
    const q = { response_type: "code", client_id: c.client_id, redirect_uri: redirect, code_challenge: challenge, code_challenge_method: "S256", state, resource: m.resource };
    if (m.scopes && m.scopes.length) q.scope = m.scopes.join(" ");
    Object.entries(q).forEach(([k, v]) => a.searchParams.set(k, v));
    return Response.redirect(a.toString(), 302);
  } catch (e) { return errPage(e.message, back); }
}

async function corosToken(env, params) {
  const m = await corosMeta(env), c = await corosClient(env, params.redirect_uri || (await env.STORE.get("coros_client", "json") || {}).redirect);
  const body = new URLSearchParams(Object.assign({ client_id: c.client_id, resource: m.resource }, params));
  if (c.client_secret) body.set("client_secret", c.client_secret);
  const r = await fetch(m.token_endpoint, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" }, body });
  if (!r.ok) throw new Error("Coros a refusé le jeton (" + r.status + ") " + (await r.text()).slice(0, 200));
  const t = await r.json();
  return { access_token: t.access_token, refresh_token: t.refresh_token || params.refresh_token || null, expires_at: t.expires_in ? Math.floor(Date.now() / 1000) + t.expires_in : null };
}

async function corosCallback(url, env) {
  const back = (env.APP_URL || "/").replace(/#.*$/, "");
  const state = url.searchParams.get("state") || "", st = state && await env.STORE.get("coros_state:" + state, "json");
  if (!st) return Response.redirect(back + "#reglages", 302);
  await env.STORE.delete("coros_state:" + state);
  if (url.searchParams.get("error")) return Response.redirect(back + "#reglages", 302);
  try {
    const t = await corosToken(env, { grant_type: "authorization_code", code: url.searchParams.get("code"), redirect_uri: st.redirect, code_verifier: st.verifier });
    const P = st.P || "";
    await env.STORE.put(P + "coros", JSON.stringify(t));
    await env.STORE.delete(P + "coros_cache_meta");
    return Response.redirect(back + "#reglages", 302);
  } catch (e) { return errPage(e.message, back); }
}

async function corosAccess(env, force, P = "") {
  const t = await env.STORE.get(P + "coros", "json"); if (!t) throw Object.assign(new Error("Coros non connecté"), { status: 404 });
  if (!force && (!t.expires_at || t.expires_at > Date.now() / 1000 + 120)) return t.access_token;
  if (!t.refresh_token) throw Object.assign(new Error("Connexion Coros expirée : reconnecte toi"), { status: 401 });
  const n = await corosToken(env, { grant_type: "refresh_token", refresh_token: t.refresh_token });
  await env.STORE.put(P + "coros", JSON.stringify(n)); return n.access_token;
}

async function mcpPost(env, tok, sid, body) {
  const h = { Authorization: "Bearer " + tok, "Content-Type": "application/json", Accept: "application/json, text/event-stream", "MCP-Protocol-Version": MCP_V };
  if (sid) h["Mcp-Session-Id"] = sid;
  const r = await fetch(mcpUrl(env), { method: "POST", headers: h, body: JSON.stringify(body) });
  if (r.status === 401) throw Object.assign(new Error("unauthorized"), { status: 401 });
  let msg = null;
  if (body.id != null) {
    const txt = await r.text(), ct = r.headers.get("content-type") || "";
    if (ct.includes("event-stream")) { for (const line of txt.split(/\r?\n/)) if (line.startsWith("data:")) { try { const j = JSON.parse(line.slice(5).trim()); if (j.id === body.id) msg = j; } catch (e) { /* ligne ignorée */ } } }
    else { try { msg = JSON.parse(txt); } catch (e) { msg = { error: { message: txt.slice(0, 200) } }; } }
    if (!r.ok && !msg) throw new Error("MCP Coros " + r.status);
  }
  return { msg, sid: r.headers.get("mcp-session-id") || sid };
}

async function mcpOpen(env, tok) {
  const a = await mcpPost(env, tok, null, { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: MCP_V, capabilities: {}, clientInfo: { name: "Gary", version: "1.0" } } });
  if (a.msg && a.msg.error) throw new Error("Coros : " + (a.msg.error.message || "initialisation refusée"));
  await mcpPost(env, tok, a.sid, { jsonrpc: "2.0", method: "notifications/initialized" });
  let id = 10;
  return async (name, args) => {
    const r = await mcpPost(env, tok, a.sid, { jsonrpc: "2.0", id: ++id, method: "tools/call", params: { name, arguments: args } });
    if (!r.msg) throw new Error("Pas de réponse de Coros");
    if (r.msg.error) throw new Error("Coros : " + (r.msg.error.message || "erreur"));
    return r.msg.result || {};
  };
}

// Conversion souple : les noms de champs Coros ne sont pas publiés, on reconnaît les variantes courantes.
const pickK = (o, keys) => { for (const k of Object.keys(o)) if (keys.includes(k.toLowerCase())) return o[k]; return undefined; };
function corosDate(v) {
  if (v == null || v === "") return null;
  if (typeof v === "number" || /^\d+$/.test(String(v))) {
    const n = +v; if (String(v).length === 8) return String(v).slice(0, 4) + "-" + String(v).slice(4, 6) + "-" + String(v).slice(6, 8);
    const ms = n > 1e12 ? n : n * 1000; return new Date(ms).toISOString().slice(0, 10);
  }
  const m = String(v).match(/(\d{4})[-/.](\d{2})[-/.](\d{2})/); return m ? m[1] + "-" + m[2] + "-" + m[3] : null;
}
function corosSec(v) {
  if (v == null) return 0;
  if (typeof v === "string" && v.includes(":")) { const p = v.split(":").map(Number); return p.reduce((s, x) => s * 60 + (x || 0), 0); }
  const n = parseFloat(v); if (!n) return 0; return n > 200000 ? Math.round(n / 1000) : Math.round(n);
}
function corosKm(v, key) {
  if (v == null) return 0;
  if (typeof v === "string") { const n = parseFloat(v.replace(",", ".")) || 0; return /km/i.test(v) ? n : /\bm\b/.test(v) ? n / 1000 : n > 400 ? n / 1000 : n; }
  if (/km/i.test(key || "")) return v; return v > 400 ? v / 1000 : v;
}
function corosType(code, name) {
  const c = +code, t = String(name || "").toLowerCase();
  if (c === 102 || /trail/.test(t)) return "TrailRun";
  if (c === 101 || /tapis|treadmill|indoor run/.test(t)) return "VirtualRun";
  if ((c >= 100 && c <= 103) || /run|course|footing/.test(t)) return "Run";
  if (c === 104 || c === 105 || /hik|rando|walk|marche/.test(t)) return "Hike";
  if ((c >= 200 && c < 300) || /bike|vélo|velo|cycl|ride/.test(t)) return "Ride";
  return "Workout";
}
function corosRecords(result) {
  const found = [];
  const walk = x => { if (Array.isArray(x)) { if (x.length && typeof x[0] === "object" && x[0] && !Array.isArray(x[0])) found.push(...x); else x.forEach(walk); } else if (x && typeof x === "object") Object.values(x).forEach(walk); };
  if (result.structuredContent) walk(result.structuredContent);
  const texts = [];
  for (const c of result.content || []) if (c.type === "text") {
    let t = c.text, j = null; try { j = JSON.parse(t); } catch (e) { /* texte libre */ }
    if (typeof j === "string") texts.push(j); else if (j) walk(j); else texts.push(t);
  }
  // Coros répond en texte : une fiche par sortie, « 1. Outdoor Run — 2026-12-15 » puis des lignes « Clé: valeur »
  const fromText = [];
  texts.forEach(t => String(t).split(/\n(?=\d+\.\s)/).forEach(block => {
    const h = block.match(/^\s*\d+\.\s+(.+?)\s+[—–-]\s+(\d{4}-\d{2}-\d{2})/m); if (!h) return;
    const g = re => { const m = block.match(re); return m ? m[1].trim() : ""; };
    const dist = g(/Distance:\s*([\d.,]+\s*k?m)/i), dur = g(/Duration:\s*([\d:]+)/i);
    const loc = g(/Location:\s*([^\n|]+)/i), st = +g(/startTimestamp=(\d+)/i) || 0;
    const id = g(/LabelId:\s*(\d+)/i), sport = g(/SportType:\s*(\d+)/i);
    const up = g(/(?:Elevation Gain|Ascent|Total Ascent|Climb)[^:]*:\s*([\d.,]+)/i);
    fromText.push({ name: loc || h[1], kind: h[1], labelid: id, sporttype: sport, date: h[2], start: st ? st * 1000 : null, distance: dist, duration: dur, ascent: up });
  }));
  return found.concat(fromText).map(o => {
    const lk = Object.keys(o).find(k => /dist/i.test(k)) || "";
    const name = pickK(o, ["name", "title", "sportname", "sport", "activityname"]);
    const a = {
      id: "coros-" + (pickK(o, ["labelid", "label_id", "id", "activityid"]) || ""),
      labelId: pickK(o, ["labelid", "label_id"]) || null,
      sportType: pickK(o, ["sporttype", "sport_type", "mode"]) ?? null,
      date: corosDate(pickK(o, ["date", "starttime", "start_time", "starttimestamp", "begintime", "day", "time"])),
      km: Math.round(corosKm(lk ? o[lk] : 0, lk) * 100) / 100,
      sec: corosSec(pickK(o, ["duration", "totaltime", "total_time", "workouttime", "movingtime", "time_seconds", "durationseconds"])),
      dplus: Math.round(parseFloat(pickK(o, ["elevgain", "ascent", "totalascent", "elevationgain", "elev_gain"])) || 0),
      src: "coros"
    };
    if (o.start) a.start = o.start;
    a.type = corosType(a.sportType, (o.kind || "") + " " + (name || ""));
    a.name = typeof name === "string" && !/^\d+$/.test(name) ? name : ({ Run: "Course à pied", TrailRun: "Trail", VirtualRun: "Tapis", Ride: "Vélo", Hike: "Randonnée" }[a.type] || "Sortie") + " (Coros)";
    return a;
  }).filter(a => a.date && (a.km > 0 || a.sec > 0) && a.id !== "coros-");
}
const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, "");

async function corosActs(env, force, P = "") {
  const meta = (await env.STORE.get(P + "coros_cache_meta", "json")) || {};
  let list = (await env.STORE.get(P + "coros_acts", "json")) || [];
  if (!force && meta.at && Date.now() - meta.at < 20 * 60e3) return { list, meta };
  let tok = await corosAccess(env, false, P), call;
  try { call = await mcpOpen(env, tok); } catch (e) { if (e.status !== 401) throw e; tok = await corosAccess(env, true, P); call = await mcpOpen(env, tok); }
  // Première fois : 6 mois d'historique ; ensuite, depuis la dernière synchro moins 3 jours.
  const end = new Date(), from = meta.at && meta.parsed ? new Date(meta.at - 3 * 864e5) : new Date(Date.now() - 182 * 864e5);
  const map = new Map(list.map(a => [a.id, a])); let calls = 0, rawSaved = false, errors = 0;
  for (let b = new Date(end); b > from && calls < 14; calls++) {
    const a = new Date(Math.max(from.getTime(), b.getTime() - 13 * 864e5));
    try {
      const res = await call("querySportRecords", { startDate: ymd(a), endDate: ymd(b), sportTypeCodes: [65535], minDistanceKm: 0, maxDistanceKm: 0, minDurationMinutes: 0, maxDurationMinutes: 0, maxAveragePace: "", locationKeyword: "", limit: 100 });
      if (!rawSaved) { await env.STORE.put(P + "coros_raw", JSON.stringify(res).slice(0, 8000)); rawSaved = true; }
      for (const x of corosRecords(res)) map.set(x.id, x);
    } catch (e) { errors++; if (!rawSaved) { await env.STORE.put(P + "coros_raw", "ERREUR " + e.message); rawSaved = true; } }
    b = new Date(a.getTime() - 864e5);
  }
  list = [...map.values()].sort((x, y) => String(y.date).localeCompare(String(x.date)));
  const m2 = { at: Date.now(), count: list.length, errors, parsed: list.length > 0 };
  await env.STORE.put(P + "coros_acts", JSON.stringify(list)); await env.STORE.put(P + "coros_cache_meta", JSON.stringify(m2));
  return { list, meta: m2 };
}

/* ---------- Amis invités ----------
   Le propriétaire crée un lien d'invitation ; l'appli de l'ami s'enregistre avec et reçoit une clé à elle,
   gardée sur son téléphone. Le serveur ne garde que l'empreinte de la clé, et les données Coros et Strava de l'ami
   sous un préfixe à part (u:<id>:). Pas d'accès aux courses, aux plans ni au Strava du propriétaire. */
const hexId = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, "0")).join("");
const sha = async t => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, "0")).join("");
async function friendRegister(req, env, cors) {
  const body = await req.json().catch(() => ({}));
  const code = String(body.invite || "").replace(/[^a-f0-9]/gi, "").toLowerCase();
  if (!code || !(await env.STORE.get("invite:" + code))) return json({ error: "invitation_invalide" }, 403, cors);
  const ids = (await env.STORE.get("friends", "json")) || [];
  if (ids.length >= 30) return json({ error: "complet" }, 403, cors);
  const key = hexId(24), id = (await sha(key)).slice(0, 24);
  await env.STORE.put("friend:" + id, JSON.stringify({ at: Date.now(), invite: code }));
  ids.push(id); await env.STORE.put("friends", JSON.stringify(ids));
  return json({ key }, 200, cors);
}
async function friendAuth(req, env) {
  const h = req.headers.get("Authorization") || "", key = h.replace(/^Friend\s+/i, "");
  if (!/^[a-f0-9]{48}$/.test(key)) return null;
  const id = (await sha(key)).slice(0, 24);
  const f = await env.STORE.get("friend:" + id, "json"); if (!f) return null;
  // Dernière visite, notée au plus une fois toutes les 6 heures pour économiser les écritures
  if (!f.seen || Date.now() - f.seen > 6 * 3600e3) { f.seen = Date.now(); await env.STORE.put("friend:" + id, JSON.stringify(f)); }
  return { id };
}
async function friendsList(env) {
  const ids = (await env.STORE.get("friends", "json")) || [];
  const out = await Promise.all(ids.map(async id => {
    const P = "u:" + id + ":";
    const [f, st, co] = await Promise.all([env.STORE.get("friend:" + id, "json"), env.STORE.get(P + "strava", "json"), env.STORE.get(P + "coros")]);
    const a = st && st.athlete;
    return { id, at: f ? f.at : 0, seen: f ? f.seen || 0 : 0, name: a ? [a.firstname, a.lastname].filter(Boolean).join(" ") : "", strava: !!st, coros: !!co };
  }));
  const inv = await env.STORE.list({ prefix: "invite:" });
  return { friends: out, max: 30, invites: inv.keys.length };
}
async function friendRemove(env, id) {
  const P = "u:" + id + ":";
  // Révoque l'accès Strava chez Strava, puis efface tout ce qui appartient à l'ami
  try { const tok = await freshToken(env, P); if (tok) await fetch(STRAVA + "/oauth/deauthorize", { method: "POST", headers: { Authorization: "Bearer " + tok } }); } catch (e) {}
  await wipeStrava(env, P);
  let cursor;
  do { const l = await env.STORE.list({ prefix: P, cursor }); await Promise.all(l.keys.map(k => env.STORE.delete(k.name))); cursor = l.list_complete ? null : l.cursor; } while (cursor);
  await env.STORE.delete("friend:" + id);
  const ids = ((await env.STORE.get("friends", "json")) || []).filter(x => x !== id);
  await env.STORE.put("friends", JSON.stringify(ids));
}
async function friendRoute(url, req, env, cors, P, ctx) {
  const p = url.pathname.slice(2);
  if (p === "/coros/link" && req.method === "POST") {
    const code = crypto.randomUUID();
    await env.STORE.put("link:" + code, "coros|" + P, { expirationTtl: 300 });
    return json({ url: url.origin + "/coros/connect?code=" + code }, 200, cors);
  }
  if (p === "/coros/status") {
    const t = await env.STORE.get(P + "coros", "json"), m = await env.STORE.get(P + "coros_cache_meta", "json");
    return json({ connected: !!t, meta: m || null }, 200, cors);
  }
  if (p === "/coros/acts" && req.method === "GET") return json(await corosActs(env, url.searchParams.get("force") === "1", P), 200, cors);
  if (p === "/coros/debug") return json({ raw: await env.STORE.get(P + "coros_raw"), meta: await env.STORE.get(P + "coros_cache_meta", "json") }, 200, cors);
  if (p === "/coros/disconnect" && req.method === "POST") {
    await Promise.all(["coros", "coros_acts", "coros_cache_meta", "coros_raw"].map(k => env.STORE.delete(P + k)));
    return json({ ok: true }, 200, cors);
  }
  // Strava de l'ami : ses sorties sous son préfixe, visibles par lui seul (règle Strava)
  if (p === "/strava/link" && req.method === "POST") {
    const code = crypto.randomUUID();
    await env.STORE.put("link:" + code, "strava|" + P, { expirationTtl: 300 });
    return json({ url: url.origin + "/strava/connect?code=" + code }, 200, cors);
  }
  if (p === "/strava/status") {
    const t = await env.STORE.get(P + "strava", "json");
    return json({ connected: !!t, athlete: t ? t.athlete : null }, 200, cors);
  }
  if (p === "/strava/cache" && req.method === "GET") {
    const meta = (await env.STORE.get(P + "strava_meta", "json")) || {};
    const since = parseInt(url.searchParams.get("since") || "0", 10) || 0;
    if (ctx && Date.now() - (meta.tried || 0) > 20 * 60e3 && (await env.STORE.get(P + "strava"))) ctx.waitUntil(stravaRefresh(env, { budget: 20, dayCap: 120 }, P).catch(() => {}));
    if (since && meta.updatedAt && since >= meta.updatedAt) return json({ same: true, meta: publicMeta(meta) }, 200, cors);
    const [list, be, shoes] = await Promise.all([env.STORE.get(P + "strava_acts", "json"), env.STORE.get(P + "strava_be", "json"), env.STORE.get(P + "strava_shoes", "json")]);
    return json({ list: list || [], be: be || {}, shoes: shoes || [], meta: publicMeta(meta) }, 200, cors);
  }
  if (p === "/strava/refresh" && req.method === "POST") return json(await stravaRefresh(env, { budget: 20, force: true, dayCap: 120 }, P), 200, cors);
  if (p === "/strava/disconnect" && req.method === "POST") {
    try { const tok = await freshToken(env, P); if (tok) await fetch(STRAVA + "/oauth/deauthorize", { method: "POST", headers: { Authorization: "Bearer " + tok } }); } catch (e) {}
    await wipeStrava(env, P);
    return json({ ok: true }, 200, cors);
  }
  return json({ error: "not_found" }, 404, cors);
}
