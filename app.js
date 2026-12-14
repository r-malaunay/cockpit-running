// Cockpit Running hors ligne : toute la logique tourne dans le navigateur.
// Données : stockées sur l'appareil (localStorage), synchronisées avec ton serveur personnel s'il est configuré.
(function () {
"use strict";

/* ---------- Outils ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MON = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MONL = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const DAYS = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];
const STATUS = [{ k: "inscrit", l: "Inscrit" }, { k: "attente", l: "Liste d'attente" }, { k: "a_inscrire", l: "À s'inscrire" }, { k: "idee", l: "Idée" }, { k: "abandonne", l: "Abandonné" }];
const SL = Object.fromEntries(STATUS.map(s => [s.k, s.l]));
const pd = s => { if (!s) return null; const [y, m, d] = String(s).slice(0, 10).split("-").map(Number); return y ? new Date(y, (m || 1) - 1, d || 1) : null; };
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const daysTo = s => { const d = pd(s); return d ? Math.round((d - today()) / 864e5) : null; };
const fmtD = s => { const d = pd(s); return d ? d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear() : "Date à définir"; };
const monday = d => { const x = new Date(d); x.setDate(x.getDate() - (x.getDay() + 6) % 7); x.setHours(0, 0, 0, 0); return x; };
const fr1 = n => n.toFixed(1).replace(".", ",");
const hms = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + "h" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
const pace = secPerKm => { if (!isFinite(secPerKm) || secPerKm <= 0) return "–"; const m = Math.floor(secPerKm / 60), s = Math.round(secPerKm % 60); return (s === 60 ? (m + 1) + ":00" : m + ":" + String(s).padStart(2, "0")); };
const parseTime = t => { const p = String(t).trim().split(/[:h]/).map(Number); if (p.some(isNaN)) return NaN; return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p.length === 2 ? p[0] * 60 + p[1] : p[0] * 60; };
const isObj = r => r.role === "objectif";
function toast(t) { const el = $("toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2600); }

/* ---------- Stockage local ---------- */
const K = { data: "cr.data", acts: "cr.acts", set: "cr.settings", ui: "cr.ui" };
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast("Stockage plein ou bloqué : pense à exporter tes données."); } };

let DATA = load(K.data, null);
let ACTS = load(K.acts, { list: [], shoes: [], at: 0 });
let SET = load(K.set, { url: "", token: "" });
let UI = Object.assign({ filter: "avenir", plan: null, openWeek: undefined, adj: {} }, load(K.ui, {}));

function persist(dirty) {
  if (dirty) { DATA.dirty = true; DATA.localUpdatedAt = Date.now(); }
  save(K.data, DATA);
  if (dirty) scheduleSync();
}
const saveUI = () => save(K.ui, { filter: UI.filter, plan: UI.plan, adj: UI.adj });

/* ---------- Serveur ---------- */
const hasServer = () => !!(SET.url && SET.token);
async function api(path, opts) {
  const r = await fetch(SET.url.replace(/\/$/, "") + path, Object.assign({}, opts, { headers: Object.assign({ Authorization: "Bearer " + SET.token, "Content-Type": "application/json" }, (opts && opts.headers) || {}) }));
  const body = await r.json().catch(() => ({}));
  if (!r.ok && r.status !== 409) { const e = new Error(body.error || ("HTTP " + r.status)); e.status = r.status; throw e; }
  return { status: r.status, body };
}
function setSync(cls, txt) { const s = $("sync"); s.className = "sync " + cls; s.querySelector("span").textContent = txt; }

let syncTimer = null;
function scheduleSync() { clearTimeout(syncTimer); syncTimer = setTimeout(syncData, 1200); }
async function syncData() {
  if (!hasServer()) { setSync("", DATA.dirty ? "Sur cet appareil" : "Local"); return; }
  if (!navigator.onLine) { setSync("", "Hors ligne"); return; }
  setSync("busy", "Synchro…");
  try {
    if (DATA.dirty && !DATA.serverUpdatedAt) {
      // Premier contact de cet appareil avec le serveur : si le serveur a déjà des données, elles priment.
      const first = await api("/data");
      if (first.body && !first.body.empty) {
        adopt(first.body); setSync("ok", "Synchronisé"); toast("Données récupérées depuis ton serveur."); return;
      }
    }
    if (DATA.dirty) {
      const payload = Object.assign({}, DATA, { baseUpdatedAt: DATA.serverUpdatedAt || 0 });
      delete payload.dirty; delete payload.serverUpdatedAt; delete payload.localUpdatedAt;
      const r = await api("/data", { method: "PUT", body: JSON.stringify(payload) });
      if (r.status === 409) {
        // Le serveur a une version plus récente : on garde celle du serveur et on prévient.
        adopt(r.body.data); toast("Une version plus récente venait d'un autre appareil : elle a été chargée.");
      } else { DATA.dirty = false; DATA.serverUpdatedAt = r.body.updatedAt; save(K.data, DATA); }
    } else {
      const r = await api("/data");
      if (r.body && !r.body.empty && r.body.updatedAt > (DATA.serverUpdatedAt || 0)) adopt(r.body);
      else if (r.body && r.body.empty) { DATA.dirty = true; return syncData(); }
    }
    setSync("ok", "Synchronisé");
  } catch (e) { setSync("err", e.status === 401 ? "Code d'accès refusé" : "Synchro impossible"); }
}
function adopt(remote) {
  DATA = Object.assign({}, remote, { dirty: false, serverUpdatedAt: remote.updatedAt });
  save(K.data, DATA); render();
}

/* ---------- Strava (via le serveur) ---------- */
const slimAct = a => ({ id: String(a.id), name: a.name, type: a.sport_type || a.type, date: a.start_date_local, km: (a.distance || 0) / 1000, sec: a.moving_time || 0, dplus: a.total_elevation_gain || 0, hr: a.average_heartrate || null, gear: a.gear_id || null, kudos: a.kudos_count || 0 });
async function syncStrava(manual) {
  if (!hasServer() || !navigator.onLine) { if (manual) toast("Configure d'abord ton serveur dans Réglages."); return; }
  try {
    const st = await api("/strava/status");
    $("stravaState").textContent = st.body.connected ? "Connecté" + (st.body.athlete ? " : " + st.body.athlete.firstname + " " + (st.body.athlete.lastname || "") : "") + "." : "Pas encore connecté.";
    if (!st.body.connected) { if (manual) toast("Connecte Strava d'abord."); return; }
    const lastDate = ACTS.list.length ? Math.max(...ACTS.list.map(a => new Date(a.date).getTime())) : 0;
    const after = lastDate ? Math.floor(lastDate / 1000) - 3 * 86400 : Math.floor((Date.now() - 400 * 864e5) / 1000);
    let page = 1, got = [];
    while (page <= 10) {
      const r = await api(`/strava/activities?after=${after}&page=${page}`);
      const arr = Array.isArray(r.body) ? r.body : [];
      got = got.concat(arr.map(slimAct));
      if (arr.length < 100) break; page++;
    }
    const map = new Map(ACTS.list.map(a => [a.id, a]));
    got.forEach(a => map.set(a.id, a));
    const limit = Date.now() - 400 * 864e5;
    ACTS.list = [...map.values()].filter(a => new Date(a.date).getTime() >= limit).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    try { const ath = await api("/strava/athlete"); ACTS.shoes = (ath.body.shoes || []).map(s => ({ id: s.id, name: s.name, km: (s.distance || 0) / 1000, retired: !!s.retired })); } catch (e) { /* les chaussures sont un bonus */ }
    ACTS.at = Date.now(); save(K.acts, ACTS);
    if (manual) toast(got.length ? got.length + " sortie(s) mise(s) à jour." : "Rien de nouveau sur Strava.");
    render();
  } catch (e) { if (manual) toast("Strava ne répond pas pour le moment."); }
}
const runs = () => ACTS.list.filter(a => a.type === "Run" || a.type === "TrailRun" || a.type === "VirtualRun");
const rides = () => ACTS.list.filter(a => /Ride/.test(a.type || ""));
function weekRides(start) { const a = pd(start); if (!a) return []; const b = new Date(a); b.setDate(b.getDate() + 7); return rides().filter(r => { const d = pd(r.date); return d >= a && d < b; }); }
const BIKE_PRESETS = ["1h facile", "1h30 en endurance", "2h sortie longue vélo", "1 footing remplacé par 1h de vélo", "Home trainer 45 min en ERG"];
function weekRuns(start) { const a = pd(start); if (!a) return []; const b = new Date(a); b.setDate(b.getDate() + 7); return runs().filter(r => { const d = pd(r.date); return d >= a && d < b; }); }

/* ---------- Courses ---------- */
const races = () => (DATA.races || []);
const upcoming = () => races().filter(r => r.status !== "abandonne" && (daysTo(r.date) ?? 0) >= 0).sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
function countdown(r) { const d = daysTo(r.date); if (d == null) return ""; if (d === 0) return "Aujourd'hui"; if (d <= 60) return "J-" + d; return Math.floor(d / 7) + "<small>semaines</small>"; }

function renderGoals() {
  const up = upcoming(); const next = up.find(r => r.status === "inscrit");
  const objs = up.filter(isObj).filter(r => !next || r.id !== next.id).slice(0, 2);
  const cards = []; if (next) cards.push({ lab: "Prochaine course", r: next, hero: true }); objs.forEach(r => cards.push({ lab: "Objectif", r }));
  $("goals").innerHTML = cards.length ? cards.map(c => `<button type="button" class="goal ${c.hero ? "hero" : ""}" data-race="${esc(c.r.id)}"><div class="lab">${c.lab}</div><div class="big">${countdown(c.r)}</div><div class="name">${esc(c.r.name)}</div><div class="meta">${fmtD(c.r.date)}${c.r.distance ? " · " + esc(c.r.distance) : ""}</div></button>`).join("") : `<div class="card empty">Ajoute une course pour lancer le compte à rebours.</div>`;
}

const FILTERS = [{ k: "avenir", l: "À venir" }, { k: "inscrit", l: "Inscrit" }, { k: "a_inscrire", l: "À s'inscrire" }, { k: "idee", l: "Idées" }, { k: "passees", l: "Passées" }, { k: "abandonne", l: "Abandonnées" }];
function renderRaces() {
  $("filters").innerHTML = FILTERS.map(f => `<button type="button" class="chip" data-filter="${f.k}" aria-pressed="${UI.filter === f.k}">${f.l}</button>`).join("");
  let list = races().slice();
  const f = UI.filter;
  if (f === "avenir") list = upcoming();
  else if (f === "passees") list = list.filter(r => (daysTo(r.date) ?? 0) < 0 && r.status !== "abandonne").sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  else list = list.filter(r => r.status === f && (f === "abandonne" || (daysTo(r.date) ?? 0) >= 0)).sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
  let lastM = "", html = "";
  list.forEach(r => {
    const d = pd(r.date); const mk = d ? d.getFullYear() + "-" + d.getMonth() : "x";
    if (mk !== lastM) { html += `<div class="month-h">${d ? MONL[d.getMonth()] + " " + d.getFullYear() : "Sans date"}</div>`; lastM = mk; }
    const n = daysTo(r.date); const when = n == null ? "" : n < 0 ? "passée" : n === 0 ? "aujourd'hui" : n <= 60 ? "dans " + n + " j" : "dans " + Math.floor(n / 7) + " sem.";
    const meta = [r.distance, r.dplus ? r.dplus + " m D+" : "", r.place].filter(Boolean).map(esc).join(" · ");
    html += `<button type="button" class="row" data-race="${esc(r.id)}"><div class="datechip"><b>${d ? d.getDate() : "?"}</b><span>${d ? MON[d.getMonth()].replace(".", "") : ""}</span></div><div><div class="t">${esc(r.name)}${isObj(r) ? '<span class="objtag">Objectif</span>' : ""}</div><div class="s">${meta}</div></div><div class="when">${when}<br><span class="pill st-${esc(r.status)}">${SL[r.status] || ""}</span></div></button>`;
  });
  $("raceList").innerHTML = html || `<div class="empty">Aucune course ici.</div>`;
}

/* ---------- Fiche (course ou semaine) ---------- */
let sheet = null;
const RF = [["name", "Nom", "text"], ["date", "Date", "date"], ["status", "Statut", "status"], ["place", "Lieu", "text"], ["distance", "Distance", "text"], ["dplus", "D+ (m)", "text"], ["reg", "Inscriptions", "text"], ["price", "Prix", "text"], ["notes", "Notes", "area"], ["link", "Lien", "url"]];
function field(k, l, t, v) {
  if (t === "status") return `<label>${l}<select id="f-${k}">${STATUS.map(s => `<option value="${s.k}" ${v === s.k ? "selected" : ""}>${s.l}</option>`).join("")}</select></label>`;
  if (t === "area") return `<label>${l}<textarea id="f-${k}">${esc(v)}</textarea></label>`;
  if (t === "phase") return `<label>${l}<select id="f-${k}">${["Base", "Construction", "Allégée", "Pic", "Affûtage", "Course"].map(p => `<option ${v === p ? "selected" : ""}>${p}</option>`).join("")}</select></label>`;
  return `<label>${l}<input type="${t}" id="f-${k}" value="${esc(v)}"></label>`;
}
function openRace(id) {
  const r = id ? races().find(x => x.id === id) : null;
  sheet = { kind: "race", id: r ? r.id : null };
  $("sheetTitle").textContent = r ? r.name : "Nouvelle course";
  $("sheetBody").innerHTML = RF.map(([k, l, t]) => field(k, l, t, r ? r[k] : (k === "status" ? "idee" : ""))).join("") + `<label class="check"><input type="checkbox" id="f-obj" ${r && isObj(r) ? "checked" : ""}>Objectif</label>`;
  showSheet(!!r);
}
function openWeekEdit(planId, weekId) {
  const p = (DATA.plans || []).find(x => x.id === planId); const w = p && p.weeks.find(x => x.id === weekId); if (!w) return;
  sheet = { kind: "week", plan: planId, id: weekId };
  $("sheetTitle").textContent = w.label + ", semaine du " + fmtD(w.start);
  $("sheetBody").innerHTML = field("phase", "Phase", "phase", w.phase) + field("km", "Km visés", "number", w.km) + field("weekend", "Week end", "area", w.weekend) + field("week", "En semaine", "area", w.week) + field("bike", "Vélo (facultatif)", "area", w.bike || "") + `<div class="chips">${BIKE_PRESETS.map(b => `<button type="button" class="chip" data-bikepreset="${esc(b)}">+ ${esc(b)}</button>`).join("")}<button type="button" class="chip" data-bikepreset="">Effacer</button></div>`;
  showSheet(false);
}
function showSheet(canDelete) { $("delBtn").hidden = !canDelete; $("delBtn").dataset.c = ""; $("delBtn").textContent = "Supprimer"; $("sheetMsg").textContent = ""; $("sheetBg").hidden = false; }
function closeSheet() { $("sheetBg").hidden = true; sheet = null; }
const slug = s => (s || "course").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "course";
$("sheet").addEventListener("submit", e => {
  e.preventDefault(); if (!sheet) return;
  if (sheet.kind === "race") {
    const prev = sheet.id ? races().find(x => x.id === sheet.id) : null;
    const body = Object.assign({}, prev || {});
    RF.forEach(([k]) => body[k] = $("f-" + k).value.trim());
    if (!body.name) { $("sheetMsg").textContent = "Il faut au moins un nom."; return; }
    body.role = $("f-obj").checked ? "objectif" : (prev && prev.role !== "objectif" ? prev.role || "" : "");
    if (prev) Object.assign(prev, body);
    else { let id = slug(body.name) + "-" + (body.date || "").slice(0, 4); while (races().some(r => r.id === id)) id += "x"; body.id = id; DATA.races.push(body); }
  } else {
    const p = DATA.plans.find(x => x.id === sheet.plan); const w = p.weeks.find(x => x.id === sheet.id);
    w.phase = $("f-phase").value; w.km = +$("f-km").value || 0; w.weekend = $("f-weekend").value.trim(); w.week = $("f-week").value.trim(); w.bike = $("f-bike").value.trim();
  }
  persist(true); closeSheet(); render(); toast("Enregistré.");
});
$("delBtn").onclick = () => {
  const b = $("delBtn"); if (!b.dataset.c) { b.dataset.c = "1"; b.textContent = "Confirmer la suppression"; return; }
  if (sheet && sheet.kind === "race") { DATA.races = races().filter(r => r.id !== sheet.id); persist(true); closeSheet(); render(); }
};
$("closeBtn").onclick = closeSheet;
$("sheetBg").addEventListener("click", e => { if (e.target === $("sheetBg")) closeSheet(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("sheetBg").hidden) closeSheet(); });
$("addRace").onclick = () => openRace(null);

/* ---------- Plan ---------- */
function curPlan() { const ps = DATA.plans || []; return ps.find(p => p.id === UI.plan) || ps.find(p => { const l = p.weeks[p.weeks.length - 1]; return l && daysTo(l.start) >= -7; }) || ps[ps.length - 1] || null; }
/* ---------- Jugement des courses dans un plan ---------- */
const DAYSL = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
function raceKm(r) { const m = String(r.distance || "").replace(",", ".").match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : 0; }
const isBike = r => r.type === "velo" || /v[ée]lo|cyclo|roubaix challenge/i.test(r.name || "");
function racesInWeek(start, excludeId) {
  const a = pd(start); if (!a) return []; const b = new Date(a); b.setDate(b.getDate() + 7);
  return races().filter(r => r.id !== excludeId && r.status !== "abandonne" && pd(r.date) && pd(r.date) >= a && pd(r.date) < b).sort((x, y) => x.date.localeCompare(y.date));
}
function objType(p) { if (p.type) return p.type; const o = races().find(r => r.id === p.race); const k = o ? raceKm(o) : 0; return k > 43 ? "trail" : k >= 40 ? "marathon" : "semi"; }
// Renvoie un avis sur une course placée dans un plan : niveau (ok, warn, bad), conseil, effet sur la semaine.
function judge(r, weeksToObj, phase, type) {
  const km = raceKm(r), d = pd(r.date), day = DAYSL[(d.getDay() + 6) % 7];
  const label = day.charAt(0).toUpperCase() + day.slice(1) + " : " + r.name + (r.distance && !String(r.name).includes(r.distance) ? " (" + r.distance + ")" : "");
  let level = "ok", tip, replaces = "long", recov = false;
  if (isBike(r)) {
    level = weeksToObj <= 1 ? "bad" : weeksToObj <= 2 ? "warn" : "ok";
    tip = weeksToObj <= 2 ? "Trop près de l'objectif : en balade très tranquille, ou à laisser tomber." : "À vélo en endurance, sans forcer : elle remplace la sortie longue de la semaine.";
  } else if (km >= 30) {
    if (weeksToObj <= 3) { level = "bad"; tip = "Trop près de l'objectif (" + weeksToObj + " sem.) : à transformer en sortie facile, ou à abandonner."; }
    else { level = "warn"; tip = "Grosse course : elle remplace la sortie longue, et la semaine suivante devient une semaine de récupération (environ 70 %, sans séance dure)."; recov = true; }
  } else if (km >= 15) {
    if (weeksToObj <= 0) { level = "bad"; tip = "Même semaine que l'objectif : à éviter."; }
    else if (weeksToObj === 1) { level = "warn"; tip = "La semaine avant l'objectif : footing strict et très lent, ou à éviter."; }
    else if (weeksToObj <= 2 || phase === "Affûtage") { level = "warn"; tip = "En affûtage : footing strict, aucune accélération."; }
    else tip = type === "semi" ? "Bonne course test : à l'allure visée sur la fin." : "En endurance active, autour de l'allure marathon : elle compte comme sortie longue. Ajoute 20 à 40 min de footing si tu veux plus de volume.";
  } else {
    replaces = "quality";
    if (weeksToObj <= 0) { level = "bad"; tip = "Même semaine que l'objectif : à éviter."; }
    else if (weeksToObj === 1) { level = "warn"; tip = "La semaine avant l'objectif : seulement si tu restes très en dedans."; replaces = "none"; }
    else tip = "Course courte : tu peux la faire à fond, elle remplace la séance de qualité de la semaine.";
  }
  if (r.status === "idee") tip += " Course en idée, pas encore inscrite.";
  return { r, level, tip, replaces, recov, label };
}
function weekJudgements(p, w) {
  const obj = races().find(r => r.id === p.race); if (!obj) return [];
  const wto = Math.round((monday(pd(obj.date)) - pd(w.start)) / (7 * 864e5));
  return racesInWeek(w.start, p.race).map(r => judge(r, wto, w.phase, objType(p)));
}
const LV = { ok: "Bien placée", warn: "À adapter", bad: "Mal placée" };

function weekDetail(p, x) {
  const a = pd(x.start), e = new Date(a); e.setDate(e.getDate() + 6);
  const items = String(x.week || "").split(/[.,] /).map(s => s.replace(/\.$/, "").trim()).filter(Boolean);
  const rs = weekRuns(x.start).sort((p1, q) => String(p1.date).localeCompare(String(q.date)));
  const done = rs.reduce((s, r) => s + r.km, 0);
  const runsHtml = rs.length ? rs.map(r => { const d = pd(r.date); return `<div class="run"><a href="https://www.strava.com/activities/${esc(r.id)}" target="_blank" rel="noopener">${esc(r.name)}</a><span>${DAYS[(d.getDay() + 6) % 7]} ${fr1(r.km)} km</span></div>`; }).join("") : (a > today() ? "Semaine à venir." : ACTS.at ? "Aucune sortie de course cette semaine." : "Strava pas encore synchronisé.");
  const rd = weekRides(x.start); const rdKm = rd.reduce((s, r) => s + r.km, 0), rdSec = rd.reduce((s, r) => s + r.sec, 0);
  const bikeHtml = (x.bike || rd.length) ? `<div class="blk"><b>Vélo${rd.length ? " · fait : " + Math.round(rdKm) + " km, " + hms(rdSec).replace(/:\d\d$/, "") : ""}</b>${x.bike ? esc(x.bike) : "Rien de prévu."}</div>` : "";
  const js = weekJudgements(p, x);
  const jHtml = js.length ? `<div class="blk"><b>Courses cette semaine</b>${js.map(j => `<div style="margin-bottom:6px"><span class="lv lv-${j.level}">${LV[j.level]}</span> <strong>${esc(j.label)}</strong><br>${esc(j.tip)}</div>`).join("")}</div>` : "";
  return `<div class="wdet">${jHtml}<div class="blk"><b>Du ${a.getDate()} ${MON[a.getMonth()]} au ${e.getDate()} ${MON[e.getMonth()]} · ${esc(x.phase)} · ${+x.km || 0} km visés</b>${esc(x.weekend)}</div><div class="blk"><b>En semaine</b><ul>${items.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>${bikeHtml}<div class="blk"><b>Tes sorties${rs.length ? " · " + fr1(done) + " km" : ""}</b>${runsHtml}</div><div><button type="button" class="btn ghost" data-editweek="${esc(x.id)}">Modifier cette semaine</button></div></div>`;
}
function renderPlan() {
  const ps = DATA.plans || [];
  $("planSel").innerHTML = ps.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("") || `<option>Aucun plan</option>`;
  const p = curPlan();
  if (!p) { $("planTop").innerHTML = `<div class="card empty">Aucun plan. Crée en un depuis l'onglet Outils.</div>`; $("planWeeks").innerHTML = ""; return; }
  $("planSel").value = p.id;
  const W = p.weeks.slice().sort((a, b) => a.start.localeCompare(b.start));
  const m0 = monday(today()).getTime();
  const cur = W.findIndex(w => pd(w.start).getTime() === m0);
  if (UI.openWeek === undefined) UI.openWeek = cur >= 0 ? W[cur].id : null;
  const race = races().find(r => r.id === p.race);
  const w = cur >= 0 ? W[cur] : (today() < pd(W[0].start) ? W[0] : null);
  if (w) {
    const done = weekRuns(w.start).reduce((s, r) => s + r.km, 0), tgt = +w.km || 0, pct = tgt ? Math.min(100, done / tgt * 100) : 0;
    const a = pd(w.start), e = new Date(a); e.setDate(e.getDate() + 6); const jd = race ? daysTo(race.date) : null;
    $("planTop").innerHTML = `<div class="wk-now"><div class="lab">${cur >= 0 ? "Cette semaine · " + esc(w.label) + " sur " + W.length : "Le plan commence le " + fmtD(w.start)}${jd != null && jd >= 0 ? " · " + (race ? esc(race.short || race.name) : "") + " " + (jd > 60 ? "dans " + Math.floor(jd / 7) + " semaines" : "J-" + jd) : ""}</div><h3>${esc(w.phase)} · ${tgt} km visés</h3><div class="bar"><i style="width:${pct.toFixed(0)}%"></i></div><div class="fig"><span>${ACTS.at ? fr1(done) + " km courus" : "Strava pas encore synchronisé"}</span><span>du ${a.getDate()} ${MON[a.getMonth()]} au ${e.getDate()} ${MON[e.getMonth()]}</span></div><div class="blk"><b>Week end</b>${esc(w.weekend)}</div><div class="blk"><b>En semaine</b>${esc(w.week)}</div></div>`;
  } else $("planTop").innerHTML = `<div class="card">Ce plan est terminé.</div>`;
  const maxKm = Math.max(...W.map(x => +x.km || 0), 1);
  $("planWeeks").innerHTML = W.map((x, i) => {
    const a = pd(x.start), past = a.getTime() <= m0, done = past && ACTS.at ? weekRuns(x.start).reduce((s, r) => s + r.km, 0) : null, tgt = +x.km || 0, open = UI.openWeek === x.id;
    return `<div class="wrow ${i === cur ? "cur" : ""}" data-week="${esc(x.id)}" role="button" tabindex="0" aria-expanded="${open}"><div><div class="wn">${esc(x.label)} ${open ? "▾" : "▸"}</div><div class="wd">${a.getDate()} ${MON[a.getMonth()]}</div></div><span class="ph phc ph-${esc(x.phase)}">${esc(x.phase)}</span><div class="ses">${weekJudgements(p, x).map(j => `<span class="lv lv-${j.level}">${esc(j.r.short || j.r.name)}</span> `).join("")}${esc(x.weekend)}<small>${esc(x.week)}${x.bike ? " · Vélo : " + esc(x.bike) : ""}</small></div><div class="kmc"><b>${done != null ? done.toFixed(0) + " / " : ""}${tgt} km</b><div class="trk"><i style="width:${done != null ? Math.min(100, done / maxKm * 100) : 0}%"></i></div></div>${open ? weekDetail(p, x) : ""}</div>`;
  }).join("");
}
$("planSel").onchange = () => { UI.plan = $("planSel").value; UI.openWeek = undefined; saveUI(); renderPlan(); };
$("newPlanBtn").onclick = () => { location.hash = "#outils"; setTimeout(() => $("gRace").focus(), 50); };

/* ---------- Strava : écran ---------- */
function bars(el, items, aria) {
  const W = 720, H = 220, L = 34, B = 26, T = 22, n = items.length, bw = (W - L - 6) / n;
  const max = Math.max(40, ...items.map(i => i.v)); const step = max > 80 ? 20 : 10; const top = Math.ceil(max / step) * step;
  let g = "";
  for (let v = 0; v <= top; v += step) { const y = H - B - (v / top) * (H - B - T); g += `<line x1="${L}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${L - 8}" y="${y + 4}" text-anchor="end">${v}</text>`; }
  items.forEach((it, i) => {
    const x = L + 6 + i * bw, h = (it.v / top) * (H - B - T), y = H - B - h;
    if (it.goal) { const gy = H - B - (it.goal / top) * (H - B - T); g += `<line x1="${x + bw * .12}" x2="${x + bw * .88}" y1="${gy}" y2="${gy}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 3" opacity=".5"/>`; }
    if (h > 0) g += `<rect x="${x + bw * .18}" y="${y}" width="${bw * .64}" height="${h}" rx="5" fill="${it.c}"><title>${esc(it.tip)}</title></rect><text class="val" x="${x + bw / 2}" y="${y - 6}" text-anchor="middle">${Math.round(it.v)}</text>`;
    if (i % (n > 12 && W < 500 ? 2 : 1) === 0) g += `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${esc(it.lab)}</text>`;
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(aria)}">${g}</svg>`;
}
function renderTraining() {
  const rs = runs();
  $("stravaNote").innerHTML = !hasServer() ? `<div class="note">Strava se branche via ton serveur personnel : voir l'onglet Réglages et le guide d'installation.</div>` : !ACTS.at ? `<div class="note">Aucune sortie chargée pour l'instant. Va dans Réglages, connecte Strava puis « Mettre à jour mes sorties ».</div>` : `<div class="sub">Dernière mise à jour : ${new Date(ACTS.at).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</div>`;
  const m0 = monday(today());
  const wk = rs.filter(r => pd(r.date) >= m0).reduce((s, r) => s + r.km, 0);
  const d28 = new Date(today() - 28 * 864e5); const k28 = rs.filter(r => pd(r.date) >= d28).reduce((s, r) => s + r.km, 0);
  const y0 = new Date(today().getFullYear(), 0, 1); const ytd = rs.filter(r => pd(r.date) >= y0).reduce((s, r) => s + r.km, 0);
  const long = rs.filter(r => pd(r.date) >= d28).reduce((m, r) => Math.max(m, r.km), 0);
  $("trainKpis").innerHTML = [[fr1(wk), "km cette semaine"], [Math.round(k28), "km sur 4 semaines"], [Math.round(ytd), "km en " + today().getFullYear()], [fr1(long), "km, plus longue sortie (4 sem.)"]].map(([v, l]) => `<div class="kpi"><div class="v">${v}</div><div class="l">${l}</div></div>`).join("");
  const p = curPlan(); const goals = {}; if (p) p.weeks.forEach(w => goals[w.start] = +w.km || 0);
  const weeks = []; for (let i = 15; i >= 0; i--) { const a = new Date(m0); a.setDate(a.getDate() - 7 * i); weeks.push(a); }
  bars($("weekChart"), weeks.map((a, i) => { const v = weekRuns(iso(a)).reduce((s, r) => s + r.km, 0); return { v, lab: a.getDate() + "/" + (a.getMonth() + 1), c: i === 15 ? "var(--accent)" : "var(--todo)", goal: goals[iso(a)] || 0, tip: `Semaine du ${a.getDate()} ${MON[a.getMonth()]} : ${fr1(v)} km${goals[iso(a)] ? ", " + goals[iso(a)] + " km visés" : ""}` }; }), "Kilomètres par semaine");
  $("recent").innerHTML = rs.length ? `<table><thead><tr><th>Date</th><th>Sortie</th><th class="r">Km</th><th class="r">Allure</th><th class="r">D+</th></tr></thead><tbody>${rs.slice(0, 12).map(r => { const d = pd(r.date); return `<tr><td>${d.getDate()} ${MON[d.getMonth()]}</td><td><a href="https://www.strava.com/activities/${esc(r.id)}" target="_blank" rel="noopener">${esc(r.name)}</a></td><td class="r">${fr1(r.km)}</td><td class="r">${pace(r.sec / r.km)}</td><td class="r">${Math.round(r.dplus)}</td></tr>`; }).join("")}</tbody></table>` : `<div class="empty">Pas encore de sorties.</div>`;
  const shoes = (ACTS.shoes || []).filter(s => !s.retired).sort((a, b) => b.km - a.km);
  $("shoes").innerHTML = shoes.length ? shoes.map(s => `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;margin-bottom:12px"><span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.name)}</span><b>${Math.round(s.km)} km</b><div class="trk" style="grid-column:1/-1;height:9px"><i style="width:${Math.min(100, s.km / 1500 * 100)}%;background:${s.km > 800 ? "var(--wait)" : "var(--ok)"}"></i></div></div>`).join("") : `<div class="empty">Les chaussures arrivent avec la synchro Strava.</div>`;
}

/* ---------- Outils ---------- */
const ADJ = [{ k: "nofrac", l: "Pas de fractionné", f: 1.02 }, { k: "nolong", l: "Pas de sortie longue > 25 km", f: 1.03 }, { k: "sick", l: "Malade ou fatigué", f: 1.04 }];
function renderPredict() {
  $("predAdj").innerHTML = ADJ.map(a => `<button type="button" class="chip" data-adj="${a.k}" aria-pressed="${!!UI.adj[a.k]}">${a.l}</button>`).join("");
  const lim = today() - 90 * 864e5;
  const efforts = runs().filter(r => pd(r.date) >= lim && r.km >= 5 && r.km <= 43 && r.type !== "TrailRun" && r.sec > 0);
  if (!efforts.length) { $("preds").innerHTML = `<div class="empty" style="grid-column:1/-1">Il faut des sorties Strava sur route des 90 derniers jours.</div>`; return; }
  const targets = [[5, "5 km"], [10, "10 km"], [21.0975, "Semi"], [42.195, "Marathon"], [80, "80 km (plat)"], [100, "100 km"]];
  const f = ADJ.reduce((m, a) => m * (UI.adj[a.k] ? a.f : 1), 1);
  $("preds").innerHTML = targets.map(([d, l]) => {
    const preds = efforts.map(r => { const k = d > 42.2 ? 1.15 : d > 21.1 ? 1.07 : 1.06; return r.sec * Math.pow(d / r.km, k); }).sort((a, b) => a - b);
    const best = preds.slice(0, 3); const t = best.reduce((s, x) => s + x, 0) / best.length * f;
    return `<div class="pt"><div class="k">${l}</div><div class="v">${hms(t)}</div><div class="p">${pace(t / d)} /km</div></div>`;
  }).join("");
}
function renderPaceCalc() {
  const d = parseFloat($("pcDist").value), t = parseTime($("pcTime").value);
  if (!(d > 0) || !(t > 0)) { $("pcOut").innerHTML = "Indique une distance et un temps (par exemple 3:45:00)."; return; }
  const p = t / d; const step = d > 30 ? 5 : d > 12 ? 2.5 : 1; let rows = "";
  for (let k = step; k < d; k += step) rows += `<tr><td>Km ${fr1(k).replace(",0", "")}</td><td class="r">${hms(p * k)}</td></tr>`;
  rows += `<tr><td><b>Arrivée</b></td><td class="r"><b>${hms(t)}</b></td></tr>`;
  $("pcOut").innerHTML = `<div class="big">${pace(p)} /km</div><div class="sub">${(3600 / p).toFixed(1).replace(".", ",")} km/h</div><div class="tablewrap" style="margin-top:8px"><table><tbody>${rows}</tbody></table></div>`;
}
function genWeeks() {
  const race = races().find(r => r.id === $("gRace").value); if (!race || !race.date) return null;
  const type = $("gType").value, now = +$("gNow").value || 30, peak = Math.max(+$("gPeak").value || now, now), longH = +$("gLong").value || 3;
  const start = monday(pd($("gStart").value) || today()), rd = monday(pd(race.date));
  const n = Math.round((rd - start) / (7 * 864e5)) + 1;
  if (n < 4) return { err: "Il faut au moins 4 semaines avant la course." };
  if (n > 30) return { err: "Plus de 30 semaines : choisis une date de début plus proche." };
  const taper = type === "semi" ? 1 : type === "marathon" ? 2 : 2;
  const build = n - 1 - taper; const peakIdx = build - 1;
  const T = KNOWLEDGE.templates[type];
  const weeks = [];
  for (let i = 0; i < n; i++) {
    const s = new Date(start); s.setDate(s.getDate() + 7 * i);
    let phase, km, longh;
    if (i === n - 1) { phase = "Course"; km = Math.round(peak * .35); longh = 0; }
    else if (i > peakIdx) { const j = i - peakIdx; phase = "Affûtage"; km = Math.round(peak * (j === 1 ? .8 : .6)); longh = longH * (j === 1 ? .65 : .45); }
    else if (i === peakIdx) { phase = "Pic"; km = peak; longh = longH; }
    else {
      const prog = peakIdx > 0 ? i / peakIdx : 1; km = Math.round(now + (peak - now) * prog); longh = Math.max(1.25, longH * (0.35 + 0.55 * prog));
      phase = i < peakIdx * .45 ? "Base" : "Construction";
      if (i > 0 && (i + 1) % 4 === 0) { phase = "Allégée"; km = Math.round(km * .7); longh = longh * .7; }
    }
    const lh = Math.round(longh * 4) / 4; const longTxt = Math.floor(lh) + "h" + (lh % 1 ? String(Math.round(lh % 1 * 60)).padStart(2, "0") : "");
    const tp = T[phase];
    weeks.push({ id: "w" + String(i + 1).padStart(2, "0"), label: "S" + (i + 1), start: iso(s), phase, km, weekend: tp.we.replace("{long}", longTxt).replace("{race}", race.name), week: tp.wk });
  }
  // Jugement des autres courses du calendrier, et adaptation des semaines concernées.
  const notes = [];
  weeks.forEach((w, i) => {
    if (w.phase === "Course") return;
    const wto = n - 1 - i;
    racesInWeek(w.start, race.id).forEach(r => {
      const j = judge(r, wto, w.phase, type); notes.push(Object.assign({ week: w.label }, j));
      if (j.replaces === "long") w.weekend = j.label + ". " + j.tip;
      else if (j.replaces === "quality") w.week = w.week.replace(/1 séance de (côtes( courtes)?|piste|côtes ou de piste|piste ou d'allure marathon)/, "la course remplace la séance de qualité") + ". Course : " + r.name;
      const nx = weeks[i + 1];
      if (j.recov && nx && (nx.phase === "Base" || nx.phase === "Construction")) {
        nx.phase = "Allégée"; nx.km = Math.round(nx.km * .7);
        nx.weekend = "Récupération après " + r.name + " : sortie tranquille de 1h15 maximum"; nx.week = "2 footings courts, 1 renfo, vélo libre";
      }
    });
  });
  const bikeMode = $("gBike") ? $("gBike").value : "none";
  weeks.forEach(w => {
    if (bikeMode === "none" || w.phase === "Course") return;
    if (bikeMode === "one") w.bike = w.phase === "Affûtage" ? "45 min facile" : w.phase === "Pic" ? "1h facile, jambes légères" : w.phase === "Allégée" ? "1h facile" : "1h30 en endurance";
    if (bikeMode === "swap") { w.bike = "1 footing remplacé par 1h de vélo"; w.km = Math.round(w.km * .85); }
  });
  return { race, weeks, notes, type };
}
function renderGen() {
  const sel = $("gRace"); const keep = sel.value;
  sel.innerHTML = upcoming().map(r => `<option value="${esc(r.id)}">${esc(r.name)} · ${fmtD(r.date)}</option>`).join("");
  if (keep) sel.value = keep;
  if (!$("gStart").value) $("gStart").value = iso(monday(today()));
  const g = genWeeks();
  if (!g) { $("gOut").innerHTML = "Choisis une course avec une date."; return; }
  if (g.err) { $("gOut").innerHTML = esc(g.err); return; }
  const max = Math.max(...g.weeks.map(w => w.km), 1);
  $("gOut").innerHTML = `<div class="sub">${g.weeks.length} semaines jusqu'à ${esc(g.race.name)}</div><div style="display:flex;gap:3px;align-items:flex-end;height:80px;margin-top:8px">${g.weeks.map(w => `<div title="${esc(w.label + " · " + w.phase + " · " + w.km + " km")}" style="flex:1;height:${Math.max(6, w.km / max * 100)}%;border-radius:4px 4px 0 0;background:${w.phase === "Pic" ? "var(--accent)" : w.phase === "Course" ? "var(--ok)" : "var(--todo)"};opacity:${w.phase === "Allégée" || w.phase === "Affûtage" ? .5 : 1}"></div>`).join("")}</div>${g.notes.length ? `<div style="margin-top:10px;display:grid;gap:8px"><b style="font-size:13px">Les autres courses de ton calendrier</b>${g.notes.map(j => `<div style="font-size:13px"><span class="lv lv-${j.level}">${LV[j.level]}</span> <strong>${esc(j.week)} · ${esc(j.label)}</strong><br><span class="sub">${esc(j.tip)}</span></div>`).join("")}</div>` : `<div class="sub" style="margin-top:8px">Aucune autre course pendant ce plan.</div>`}`;
}
$("gSave").onclick = () => {
  const g = genWeeks(); if (!g || g.err) { toast(g ? g.err : "Choisis une course."); return; }
  let id = "plan-" + g.race.id; while ((DATA.plans || []).some(p => p.id === id)) id += "x";
  DATA.plans = (DATA.plans || []).concat([{ id, name: "Plan " + g.race.name, race: g.race.id, type: g.type, weeks: g.weeks }]);
  UI.plan = id; UI.openWeek = undefined; saveUI(); persist(true); location.hash = "#plan"; render(); toast("Plan créé. Tu peux modifier chaque semaine.");
};
["pcDist", "pcTime"].forEach(id => $(id).addEventListener("input", renderPaceCalc));
["gRace", "gType", "gNow", "gPeak", "gStart", "gLong", "gBike"].forEach(id => $(id).addEventListener("input", renderGen));

/* ---------- Guide ---------- */
function renderGuide() {
  $("guide").innerHTML = KNOWLEDGE.guide.map((s, i) => `<details class="g" ${i === 0 ? "open" : ""}><summary>${esc(s.title)}</summary>${s.intro ? `<p class="sub" style="margin:0 0 12px">${esc(s.intro)}</p>` : ""}${s.exercises ? `<div class="exs">${s.exercises.map(x => `<div class="ex"><div class="exfig">${(window.FIGS || {})[x.fig] || ""}</div><div><b>${esc(x.name)}</b> <span class="pill st-a_inscrire">${esc(x.reps)}</span><div class="sub" style="margin-top:4px">${esc(x.cue)}</div></div></div>`).join("")}</div>` : ""}<dl class="kv">${s.body.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></details>`).join("");
}

/* ---------- Réglages ---------- */
function renderSettings() { $("sUrl").value = SET.url || ""; $("sToken").value = SET.token || ""; }
$("sSave").onclick = async () => {
  SET = { url: $("sUrl").value.trim().replace(/\/$/, ""), token: $("sToken").value.trim() }; save(K.set, SET);
  if (!hasServer()) { $("sMsg").textContent = "Enregistré. Pas de serveur : tout reste sur cet appareil."; setSync("", "Local"); return; }
  $("sMsg").textContent = "Test…";
  try { await api("/data"); $("sMsg").textContent = "Connexion au serveur réussie."; syncData(); syncStrava(false); }
  catch (e) { $("sMsg").textContent = e.status === 401 ? "Code d'accès refusé." : "Serveur injoignable. Vérifie l'adresse."; }
};
$("stravaConnect").onclick = () => { if (!hasServer()) { toast("Configure d'abord ton serveur."); return; } location.href = SET.url + "/strava/connect?key=" + encodeURIComponent(SET.token); };
$("stravaSync").onclick = () => syncStrava(true);
$("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify({ data: DATA, acts: ACTS }, null, 1)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cockpit-running-" + iso(today()) + ".json"; document.body.appendChild(a); a.click(); a.remove();
};
$("importFile").onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const j = JSON.parse(await f.text()); const d = j.data || j; if (!Array.isArray(d.races)) throw 0; DATA = Object.assign(d, {}); if (j.acts) { ACTS = j.acts; save(K.acts, ACTS); } persist(true); render(); toast("Données importées."); }
  catch (err) { toast("Ce fichier n'est pas une sauvegarde Cockpit Running."); }
  e.target.value = "";
};
$("resetBtn").onclick = async () => {
  const b = $("resetBtn"); if (!b.dataset.c) { b.dataset.c = "1"; b.textContent = "Confirmer : tout remplacer"; return; }
  b.dataset.c = ""; b.textContent = "Revenir aux données de départ";
  const seed = await fetch("seed.json").then(r => r.json()); DATA = seed; persist(true); render(); toast("Données de départ rechargées.");
};

/* ---------- Clics ---------- */
document.addEventListener("click", e => {
  const bp = e.target.closest("[data-bikepreset]");
  if (bp) { const f = $("f-bike"); if (f) { const v = bp.dataset.bikepreset; f.value = v ? (f.value ? f.value + ", " : "") + v : ""; } return; }
  const ed = e.target.closest("[data-editweek]"); if (ed) { const p = curPlan(); openWeekEdit(p.id, ed.dataset.editweek); return; }
  if (e.target.closest(".wdet") && !e.target.closest("a")) return;
  const wk = e.target.closest("[data-week]"); if (wk && !e.target.closest("a")) { UI.openWeek = UI.openWeek === wk.dataset.week ? null : wk.dataset.week; renderPlan(); return; }
  const r = e.target.closest("[data-race]"); if (r) { openRace(r.dataset.race); return; }
  const f = e.target.closest("[data-filter]"); if (f) { UI.filter = f.dataset.filter; saveUI(); renderRaces(); return; }
  const a = e.target.closest("[data-adj]"); if (a) { UI.adj[a.dataset.adj] = !UI.adj[a.dataset.adj]; saveUI(); renderPredict(); return; }
});
document.addEventListener("keydown", e => { const w = e.target.closest && e.target.closest("[data-week]"); if (w && e.target === w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); w.click(); } });

/* ---------- Navigation ---------- */
const TABS = ["courses", "plan", "entrainement", "outils", "guide", "reglages"];
function route() {
  const h = (location.hash || "").slice(1).split("?")[0]; const cur = TABS.includes(h) ? h : "courses";
  TABS.forEach(t => $("v-" + t).hidden = t !== cur);
  document.querySelectorAll(".tabs a").forEach(a => a.dataset.tab === cur ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  $("addRace").hidden = cur !== "courses";
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
window.addEventListener("online", () => { syncData(); syncStrava(false); });

function render() { renderGoals(); renderRaces(); renderPlan(); renderTraining(); renderPredict(); renderPaceCalc(); renderGen(); }

/* ---------- Démarrage ---------- */
async function boot() {
  if (!DATA) { try { DATA = await fetch("seed.json").then(r => r.json()); persist(false); } catch (e) { DATA = { version: 1, races: [], plans: [] }; } }
  DATA.races = DATA.races || []; DATA.plans = DATA.plans || [];
  renderGuide(); renderSettings(); route(); render();
  if (hasServer()) { syncData(); if (Date.now() - (ACTS.at || 0) > 30 * 60e3) syncStrava(false); }
  else setSync("", "Local");
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
}
boot();
})();
