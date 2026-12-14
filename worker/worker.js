// Cockpit Running : petit serveur personnel (Cloudflare Worker, offre gratuite).
// Deux rôles :
//   1. garder tes données (courses, plans) pour que téléphone et ordi soient synchronisés ;
//   2. faire le lien avec Strava (la clé secrète Strava ne doit jamais être dans l'appli).
//
// Secrets à définir (voir README) : APP_TOKEN, STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET
// Variable : APP_URL (adresse de ton appli, par exemple https://romain.github.io/cockpit-running/)
// Stockage : un espace KV relié sous le nom STORE.

const STRAVA = "https://www.strava.com";

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get("Origin") || "";
    const cors = corsHeaders(env, origin);

    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    try {
      // Pages ouvertes directement dans le navigateur (pas d'en tête d'autorisation possible)
      if (url.pathname === "/strava/connect") return stravaConnect(url, env);
      if (url.pathname === "/strava/callback") return stravaCallback(url, env);

      if (!authorized(req, env)) return json({ error: "unauthorized" }, 401, cors);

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
      if (url.pathname === "/strava/status") {
        const t = await env.STORE.get("strava", "json");
        return json({ connected: !!t, athlete: t ? t.athlete : null }, 200, cors);
      }
      if (url.pathname === "/strava/activities") {
        const after = parseInt(url.searchParams.get("after") || "0", 10) || 0;
        const page = parseInt(url.searchParams.get("page") || "1", 10) || 1;
        const r = await stravaGet(env, `/api/v3/athlete/activities?per_page=100&page=${page}${after ? "&after=" + after : ""}`);
        return json(r.body, r.status, cors);
      }
      if (url.pathname === "/strava/athlete") {
        const r = await stravaGet(env, "/api/v3/athlete");
        return json(r.body, r.status, cors);
      }
      if (url.pathname === "/strava/disconnect" && req.method === "POST") {
        await env.STORE.delete("strava");
        return json({ ok: true }, 200, cors);
      }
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
  if (!safeEqual(url.searchParams.get("key"), env.APP_TOKEN)) return new Response("Clé incorrecte.", { status: 401 });
  const state = crypto.randomUUID();
  await env.STORE.put("oauth_state:" + state, "1", { expirationTtl: 600 });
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

async function stravaCallback(url, env) {
  const back = (env.APP_URL || "/").replace(/#.*$/, "");
  const state = url.searchParams.get("state") || "";
  const ok = state && await env.STORE.get("oauth_state:" + state);
  if (!ok) return Response.redirect(back + "#reglages", 302);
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
  await env.STORE.put("strava", JSON.stringify({
    access_token: t.access_token, refresh_token: t.refresh_token, expires_at: t.expires_at,
    athlete: t.athlete ? { id: t.athlete.id, firstname: t.athlete.firstname, lastname: t.athlete.lastname } : null
  }));
  return Response.redirect(back + "#reglages", 302);
}

async function freshToken(env) {
  const t = await env.STORE.get("strava", "json");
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
  await env.STORE.put("strava", JSON.stringify(t));
  return t.access_token;
}

async function stravaGet(env, path) {
  const token = await freshToken(env);
  if (!token) return { status: 409, body: { error: "strava_not_connected" } };
  const r = await fetch(STRAVA + path, { headers: { Authorization: "Bearer " + token } });
  const body = await r.json().catch(() => ({ error: "bad_strava_response" }));
  return { status: r.status, body };
}
