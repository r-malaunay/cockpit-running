// Gary hors ligne : toute la logique tourne dans le navigateur.
// Données : stockées sur l'appareil (localStorage), synchronisées avec ton serveur personnel s'il est configuré.
(function () {
"use strict";

/* ---------- Outils ---------- */
const $ = id => document.getElementById(id);
const ICONS = {"calendar":'<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',"list":'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',"chart":'<path d="M5 20V11M10.5 20V5M16 20v-7M21 20H3"/>',"trophy":'<path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H4.5A3 3 0 0 0 8 10M16 6h3.5A3 3 0 0 1 16 10M12 13v4M8.5 20h7"/>',"pulse":'<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',"shoe":'<path d="M3 17V9.5l3 .5 2 2.5 4 1 6.3 1.2A2.8 2.8 0 0 1 21 17.4v.6H3zM10 12.5l1-2M13 13.5l1-2"/>',"gauge":'<path d="M4.5 17a8.5 8.5 0 1 1 15 0M12 13.5l4-4"/><circle cx="12" cy="13.5" r="1.2"/>',"timer":'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5M12 2.5V6"/>',"pencil":'<path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4"/>',"server":'<rect x="3.5" y="4" width="17" height="7" rx="2"/><rect x="3.5" y="13" width="17" height="7" rx="2"/><path d="M7.5 7.5h.01M7.5 16.5h.01"/>',"link":'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',"theme":'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>',"save":'<path d="M12 4v10M7.5 10 12 14.5 16.5 10M4.5 15v3.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V15"/>',"flag":'<path d="M5 21V4h11l-2 4 2 4H5"/>',"target":'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".9"/>',"bell":'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/>',"sun":'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',"pin":'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',"bike":'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9 8.5 6.5H7M12 16l3-7"/>',"award":'<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.3 7 21l5-2.5 5 2.5-1.5-7.7"/>',"mountain":'<path d="M3 19 9.5 8l3.5 6 2.5-3.5L21 19z"/>',"ruler":'<path d="M4 15.5 15.5 4 20 8.5 8.5 20zM8 11.5l2 2M11 8.5l2 2M14 5.5l2 2"/>',"compass":'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',"user":'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',"refresh":'<path d="M20 11a8 8 0 0 0-14.5-4.5M4 4v3.5h3.5M4 13a8 8 0 0 0 14.5 4.5M20 20v-3.5h-3.5"/>',"plus":'<path d="M12 5v14M5 12h14"/>',"alert":'<path d="M12 4 2.8 19.5h18.4zM12 10v4.5M12 17.2h.01"/>',"body":'<circle cx="12" cy="4.5" r="2"/><path d="M7.5 8.5h9M12 8.5v6l-3 6.5M12 14.5l3 6.5M7.5 8.5 6 13M16.5 8.5 18 13"/>',"drop":'<path d="M12 3.5s6 6.5 6 10.5a6 6 0 0 1-12 0c0-4 6-10.5 6-10.5z"/>',"phone":'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',"luggage":'<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V4.5h6V7M9 11v5M15 11v5"/>',"moon":'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',"info":'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8h.01"/>',"dumbbell":'<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',"cloud":'<path d="M7 18.5h10a4 4 0 0 0 .6-7.96A5.5 5.5 0 0 0 7 11a3.75 3.75 0 0 0 0 7.5z"/>',"cloudsun":'<path d="M9 5.5V4M4.6 7.1l-1-1M13.4 7.1l1-1M3 11.5H1.8"/><path d="M5.3 12a4 4 0 0 1 7.6-2.3"/><path d="M9 20h9a3.5 3.5 0 0 0 .4-7 4.8 4.8 0 0 0-9.2 1A3 3 0 0 0 9 20z"/>',"fog":'<path d="M4 9h16M3 13h18M5 17h14M8 21h8"/>',"rain":'<path d="M7 15h10a3.75 3.75 0 0 0 .5-7.47A5 5 0 0 0 7.8 8 3.5 3.5 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',"snow":'<path d="M7 14h10a3.75 3.75 0 0 0 .5-7.47A5 5 0 0 0 7.8 7 3.5 3.5 0 0 0 7 14zM8 18h.01M12 20h.01M16 18h.01M10 22h.01M14 22h.01"/>',"storm":'<path d="M7 14h10a3.75 3.75 0 0 0 .5-7.47A5 5 0 0 0 7.8 7 3.5 3.5 0 0 0 7 14zM13 14l-3 4h4l-3 4"/>',"ticket":'<path d="M3.5 8a2 2 0 0 0 0 4v4.5h17V12a2 2 0 0 1 0-4V3.5h-17zM14 4v2M14 9v2M14 14v2"/>',"train":'<rect x="5.5" y="3" width="13" height="14" rx="3"/><path d="M5.5 10h13M9 13.5h.01M15 13.5h.01M8 21l2-4M16 21l-2-4"/>',"bed":'<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6M7 12.5a1.8 1.8 0 1 0 0-.01"/>',"bolt":'<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',"wind":'<path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h7"/>',"home":'<path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>',"bulb":'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',"lock":'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2"/>',"check":'<path d="M4.5 12.5 9.5 17.5 19.5 6.5"/>',"circle":'<circle cx="12" cy="12" r="7.5"/>',"run":'<circle cx="14" cy="4.5" r="2"/><path d="M6 21l3.5-6 3 2.5V22M8 10l3-3 3.5 2 2 3 3 .5M11 7l-1.5 5 3 3"/>'};
const icon = (n, c = "hi") => ICONS[n] ? `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>` : "";
document.querySelectorAll("i[data-ic]").forEach(i => { i.outerHTML = icon(i.dataset.ic); });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MON = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MONL = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const DAYS = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];
const STATUS = [{ k: "inscrit", l: "Inscrit" }, { k: "attente", l: "Liste d'attente" }, { k: "a_inscrire", l: "À s'inscrire" }, { k: "idee", l: "Idée" }, { k: "abandonne", l: "Abandonné" }];
const SL = Object.fromEntries(STATUS.map(s => [s.k, s.l]));
// Code couleur par discipline (comme sur Trello) : bleu route, vert trail, violet triathlon et vélo
const DISC = [{ k: "route", l: "Route", c: "road" }, { k: "trail", l: "Trail", c: "trail" }, { k: "ultra", l: "Ultra trail", c: "trail" }, { k: "ultra_route", l: "Ultra route", c: "road" }, { k: "triathlon", l: "Triathlon", c: "tri" }, { k: "velo", l: "Vélo", c: "tri" }];
const discOf = r => { const t = r.type || (isBike(r) ? "velo" : /tri(athlon)?\b/i.test(r.name || "") ? "triathlon" : /trail/i.test(r.name || "") ? "trail" : "route"); return DISC.find(d => d.k === t) || DISC[0]; };
const pd = s => { if (!s) return null; const [y, m, d] = String(s).slice(0, 10).split("-").map(Number); return y ? new Date(y, (m || 1) - 1, d || 1) : null; };
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const daysTo = s => { const d = pd(s); return d ? Math.round((d - today()) / 864e5) : null; };
const fmtD = s => { const d = pd(s); return d ? d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear() : "Date à définir"; };
const monday = d => { const x = new Date(d); x.setDate(x.getDate() - (x.getDay() + 6) % 7); x.setHours(0, 0, 0, 0); return x; };
const fr1 = n => n.toFixed(1).replace(".", ",");
const hms = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + "h" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
const pace = secPerKm => { if (!isFinite(secPerKm) || secPerKm <= 0) return "–"; const m = Math.floor(secPerKm / 60), s = Math.round(secPerKm % 60); return (s === 60 ? (m + 1) + ":00" : m + ":" + String(s).padStart(2, "0")); };
// Saisie d'un temps : « 55:10 », « 55.10 », « 55,10 », « 55 10 », « 5510 » (chiffres seuls : secondes, minutes, heures par paires), « 2h10 », « 45 » (minutes)
const timeTxt = t => {
  let x = String(t || "").trim().toLowerCase().replace(/[.,;'’"\s]+/g, ":").replace(/:+$/, "");
  // « 1h05 », « 1h05:30 », « 1h0530 » : les heures d'abord, puis minutes et secondes
  const hm = x.match(/^(\d+):?h:?(.*)$/);
  if (hm) { const r = hm[2].replace(/:/g, ""); const mm = (r.slice(0, 2) || "0").padStart(2, "0"), ss = (r.slice(2, 4) || "0").padStart(2, "0"); return hm[1] + ":" + mm + ":" + ss; }
  if (/^\d{3,6}$/.test(x)) { const d = x.padStart(x.length + (x.length % 2), "0"); x = d.match(/../g).map((v, i) => i ? v : String(+v)).join(":"); }
  return x;
};
// Un temps en deux parties trop rapide pour la distance (moins de 2:30 /km) était forcément des heures : 1:05 sur 10 km = 1:05:00
const fixTime = (t, km) => { const x = timeTxt(t); if (km > 0 && x.split(":").length === 2 && parseTime(x) / km < 150) return x + ":00"; return x; };
const kmOf = el => el.dataset.ref ? +el.dataset.ref : el.id === "obT10" ? 10 : el.id === "pcTime" ? parseFloat(String(($("pcDist") || {}).value || "").replace(",", ".")) : el.id === "gTarget" ? (() => { const r = races().find(x => x.id === ($("gRace") || {}).value); return r ? raceKm(r) : 0; })() : 0;
const parseTime = t => { const p = timeTxt(t).split(/[:h]/).map(Number); if (!p.length || p.some(isNaN)) return NaN; return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p.length === 2 ? p[0] * 60 + p[1] : p[0] * 60; };
// Champs de temps à cases : on tape seulement des chiffres, ils remplissent hh, puis mm, puis ss (01 05 00 = 1h05)
const maskTime = d => [d.slice(0, 2), d.slice(2, 4), d.slice(4, 6)].filter(Boolean).join(":");
const toMask = v => { const s = parseTime(v); if (!(s > 0)) return ""; return [Math.floor(s / 3600), Math.floor(s % 3600 / 60), Math.round(s % 60)].map(n => String(n).padStart(2, "0")).join(":"); };
document.addEventListener("input", e => {
  const el = e.target; if (!el.matches || !el.matches("[data-time]")) return;
  let d = el.value.replace(/\D/g, "").slice(0, 6);
  // Effacer juste après un « : » enlève le chiffre d'avant
  if (e.inputType && e.inputType.startsWith("delete") && d === (el.dataset.prev || "").replace(/\D/g, "")) d = d.slice(0, -1);
  el.value = maskTime(d); el.dataset.prev = el.value;
}, true);
// En quittant la case, les cases non remplies passent à 00 (00:53 devient 00:53:00)
const completeTime = el => { const d = el.value.replace(/\D/g, ""); if (d && d.length < 6) { el.value = maskTime(d.padEnd(6, "0")); el.dataset.prev = el.value; } };
document.addEventListener("change", e => { if (e.target.matches && e.target.matches("[data-time]")) completeTime(e.target); }, true);
document.addEventListener("focusout", e => { const el = e.target; if (!el.matches || !el.matches("[data-time]")) return; const v = el.value; completeTime(el); if (el.value !== v) el.dispatchEvent(new Event("input", { bubbles: true })); });
const isObj = r => r.role === "objectif";
function toast(t) { const el = $("toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2600); }

/* ---------- Stockage local ---------- */
const K = { data: "cr.data", acts: "cr.acts", set: "cr.settings", ui: "cr.ui", imp: "cr.imports", cor: "cr.coros" };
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
const saveUI = () => save(K.ui, { filter: UI.filter, plan: UI.plan, adj: UI.adj, reviewSeen: UI.reviewSeen });

/* ---------- Serveur ---------- */
const hasServer = () => !!(SET.url && SET.token);
const GUEST_MSG = "Indisponible pour le moment";
const isGuest = () => !hasServer();
async function api(path, opts) {
  const r = await fetch(SET.url.replace(/\/$/, "") + path, Object.assign({}, opts, { headers: Object.assign({ Authorization: "Bearer " + SET.token, "Content-Type": "application/json" }, (opts && opts.headers) || {}) }));
  const body = await r.json().catch(() => ({}));
  if (!r.ok && r.status !== 409) { const e = new Error(body.error || ("HTTP " + r.status)); e.status = r.status; throw e; }
  return { status: r.status, body };
}
/* Ami invité : une clé à lui, donnée par le serveur du propriétaire, seulement pour Coros */
let FR = load("cr.friend", {});
async function fapi(path, opts) {
  const r = await fetch(FR.srv.replace(/\/$/, "") + "/f" + path, Object.assign({}, opts, { headers: Object.assign({ Authorization: "Friend " + FR.key, "Content-Type": "application/json" }, (opts && opts.headers) || {}) }));
  const body = await r.json().catch(() => ({}));
  if (r.status === 401 && FR.key) { FR = {}; save("cr.friend", FR); toast("Ton accès au serveur a été retiré. Tes courses et tes plans restent sur cet appareil."); setTimeout(() => { render(); renderSettings(); }, 50); }
  if (!r.ok) { const e = new Error(body.error || ("HTTP " + r.status)); e.status = r.status; throw e; }
  return { status: r.status, body };
}
const isFriend = () => !hasServer() && !!(FR.srv && FR.key);
const corosOK = () => hasServer() || isFriend();
const capi = (p, o) => hasServer() ? api(p, o) : fapi(p, o);
async function acceptInvite() {
  const q = new URLSearchParams(location.search), code = q.get("invite"), srv = q.get("srv");
  if (!code || !srv) return;
  q.delete("invite"); q.delete("srv");
  history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q.toString() : "") + location.hash);
  await joinInvite(code, srv);
}
// Rejoindre avec un lien d'invitation : par l'adresse, ou collé à la main (sur iPhone, l'appli de l'écran d'accueil ne voit pas ce qui a été ouvert dans Safari)
async function joinInvite(code, srv) {
  if (hasServer() || isFriend() || !code || !/^https:\/\/[a-z0-9.-]+\.workers\.dev\/?$/i.test(srv || "")) return false;
  try {
    const r = await fetch(srv.replace(/\/$/, "") + "/friend/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ invite: code }) });
    const b = await r.json().catch(() => ({}));
    if (!r.ok || !b.key) { toast(b.error === "complet" ? "Invitation refusée : le serveur est complet." : "Ce lien d'invitation n'est plus valable : demande en un nouveau."); return; }
    FR = { srv: srv.replace(/\/$/, ""), key: b.key, at: Date.now() }; save("cr.friend", FR);
    toast("Invitation acceptée : branche Strava ou ta montre Coros dans Réglages."); corosStatus(); render(); renderSettings(); stravaStatus(); return true;
  } catch (e) { toast("Invitation impossible pour le moment : vérifie ta connexion."); return false; }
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
const slimAct = a => ({ id: String(a.id), name: a.name, type: a.sport_type || a.type, date: a.start_date_local, km: (a.distance || 0) / 1000, sec: a.moving_time || 0, dplus: a.total_elevation_gain || 0, hr: a.average_heartrate || null, gear: a.gear_id || null, kudos: a.kudos_count || 0, race: a.workout_type === 1, el: a.elapsed_time || 0 });
/* Wall of Fame : historique complet des sorties marquantes (courses, longues, gros dénivelé) */
const isRunT = a => a.type === "Run" || a.type === "TrailRun" || a.type === "VirtualRun";
const notable = a => isRunT(a) && (a.race || a.km >= 15 || a.dplus >= 700);
// On garde toutes les sorties de 4,9 km et plus : il faut les 5 km et 10 km anciens pour les records
const keepFame = a => isRunT(a) && a.km >= 4.9;
function mergeFame(list) { const m = new Map((ACTS.fame || []).map(a => [a.id, a])); list.filter(keepFame).forEach(a => m.set(a.id, a)); ACTS.fame = [...m.values()]; }
async function buildFame() {
  if (!hasServer()) { toast("Configure d'abord ton serveur dans Réglages."); return; }
  toast("Je remonte tout ton historique Strava pour le Mur des records…");
  let page = 1, all = [];
  try {
    while (page <= 40) { const r = await api(`/strava/activities?after=0&page=${page}`); const arr = Array.isArray(r.body) ? r.body : []; all = all.concat(arr.map(slimAct)); if (arr.length < 100) break; page++; }
  } catch (e) { toast("Strava ne répond pas pour le moment, réessaie plus tard."); return; }
  mergeFame(all); ACTS.fameAt = Date.now(); save(K.acts, ACTS); render(); toast(all.length + " activités parcourues, Mur des records à jour.");
}
// Strava gardé sur le serveur : un seul appel ramène tout l'historique, les records et les chaussures
async function syncFromCache(manual) {
  if (manual) { try { await capi("/strava/refresh", { method: "POST" }); } catch (e) { if (e.status === 404) return false; } }
  const r = await capi("/strava/cache?since=" + (manual ? 0 : (ACTS.cacheAt || 0)));
  const b = r.body || {}; ACTS.meta = b.meta || {}; ACTS.cacheMode = true;
  if (!b.same && (b.list || []).length) {
    const all = b.list || [], lim = Date.now() - 400 * 864e5;
    ACTS.list = all.filter(x => new Date(x.date).getTime() >= lim);
    ACTS.fame = all.filter(keepFame);
    ACTS.be = Object.assign({}, ACTS.be, b.be || {});
    if (b.shoes && b.shoes.length) ACTS.shoes = b.shoes;
    ACTS.cacheAt = (b.meta && b.meta.updatedAt) || 0; ACTS.fameAt = ACTS.fameAt || Date.now();
  }
  ACTS.at = Date.now(); save(K.acts, ACTS); stravaStatus();
  // Historique encore en cours côté serveur : on repasse dans une minute tant que l'appli est ouverte
  if (ACTS.meta && (!ACTS.meta.fullAt || ACTS.meta.pendingBest) && !syncFromCache.again) { syncFromCache.again = true; setTimeout(() => { syncFromCache.again = false; syncFromCache(false).catch(() => {}); }, 60e3); }
  if (manual) { const m = ACTS.meta; toast(m.limited ? "Strava demande une pause : la suite se fera toute seule dans un quart d'heure." : m.fullAt ? (m.pendingBest ? "À jour. Records encore en calcul sur " + m.pendingBest + " sorties, ça se complète tout seul." : "Strava est à jour.") : "Je remonte ton historique Strava, ça continue tout seul en arrière plan."); }
  render(); return true;
}
function stravaStatus() {
  const m = ACTS.meta || {}; if (!ACTS.cacheMode) return;
  const parts = [m.count ? m.count + " activités gardées sur ton serveur" : "Historique en cours de récupération"];
  if (m.count && !m.fullAt) parts.push("récupération de l'historique en cours");
  if (m.pendingBest) parts.push(m.pendingBest + " sorties dont les records restent à calculer");
  if (m.limited) parts.push("pause imposée par Strava jusqu'à " + new Date(m.limited).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }));
  const el = $("stravaCache"); if (el) el.textContent = parts.join(" · ") + ".";
}
function stravaShow(on, athlete) {
  $("stravaState").textContent = on ? "Connecté" + (athlete ? " : " + [athlete.firstname, athlete.lastname].filter(Boolean).join(" ") : "") + "." : "Pas encore connecté.";
  $("stravaDisc").hidden = !on; $("stravaConnect").hidden = !!on;
  const pl = $("stravaPill"); pl.hidden = false; pl.className = "cr-pill" + (on ? " on" : ""); pl.textContent = on ? "Connecté" : "Non connecté";
}
async function stravaStatus() { if (!corosOK()) return; try { const st = await capi("/strava/status"); stravaShow(st.body.connected, st.body.athlete); } catch (e) { /* hors ligne */ } }
async function syncStrava(manual) {
  if (!corosOK() || !navigator.onLine) { if (manual) toast("Configure d'abord ton serveur dans Réglages."); return; }
  try {
    const st = await capi("/strava/status");
    stravaShow(st.body.connected, st.body.athlete);
    if (!st.body.connected) { if (manual) toast("Connecte Strava d'abord."); return; }
    try { if (await syncFromCache(manual)) return; } catch (e) { if (e.status !== 404 || isFriend()) throw e; }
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
    mergeFame(got);
    ACTS.list = [...map.values()].filter(a => new Date(a.date).getTime() >= limit).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    try { const ath = await api("/strava/athlete"); ACTS.shoes = (ath.body.shoes || []).map(s => ({ id: s.id, name: s.name, km: (s.distance || 0) / 1000, retired: !!s.retired })); } catch (e) { /* les chaussures sont un bonus */ }
    ACTS.at = Date.now(); save(K.acts, ACTS);
    if (!ACTS.fameAt && !manual && !ACTS.cacheMode) setTimeout(buildFame, 1500);
    if (manual) toast(got.length ? got.length + " sortie(s) mise(s) à jour." : "Rien de nouveau sur Strava.");
    render();
  } catch (e) { if (manual) toast("Strava ne répond pas pour le moment."); }
}
// Sorties importées depuis des fichiers (secours) : gardées à part pour ne pas être écrasées par la synchro Strava
let IMP = load(K.imp, []);
// Sorties Coros (lues par le serveur), elles aussi gardées à part
let COR = load(K.cor, { list: [], at: 0 });
// Strava donne la date avec l'heure (« 2026-12-15T09:23:37Z »), Coros et les fichiers le jour seul : on compare le jour
const same = (a, b) => String(a.date || "").slice(0, 10) === String(b.date || "").slice(0, 10) && Math.abs((+a.km || 0) - (+b.km || 0)) <= Math.max(0.3, (+b.km || 0) * 0.03) && (+a.km > 0 || +b.km > 0 || Math.abs((a.sec || 0) - (b.sec || 0)) < 300);
// Fusion sans doublons : Strava d'abord, puis Coros, puis les fichiers importés
const allActs = () => { const out = (ACTS.list || []).slice(); for (const x of (COR.list || []).concat(IMP)) if (!out.some(a => same(a, x))) out.push(x); return out; };
const hasActs = () => !!ACTS.at || IMP.length > 0 || (COR.list || []).length > 0;
const runs = () => allActs().filter(a => a.type === "Run" || a.type === "TrailRun" || a.type === "VirtualRun");
const rides = () => allActs().filter(a => /Ride/.test(a.type || ""));
const vos = id => /^(imp|coros)-/.test(String(id)) ? "" : `<a class="vos" title="View on Strava" aria-label="View on Strava" href="https://www.strava.com/activities/${esc(id)}" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 3h8v8M13 3 3 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`;
function weekRides(start) { const a = pd(start); if (!a) return []; const b = new Date(a); b.setDate(b.getDate() + 7); return rides().filter(r => { const d = pd(r.date); return d >= a && d < b; }); }
const BIKE_PRESETS = ["1h facile", "1h30 en endurance", "2h sortie longue vélo", "1 footing remplacé par 1h de vélo", "Home trainer 45 min en ERG"];
/* Km équivalents course, pour l'objectif de la semaine :
   le dénivelé compte (100 m de D+ = 1 km, convention du km effort en trail),
   et le vélo aussi, compté prudemment (10 km de vélo = 1 km de course, choix de Romain ; la règle courante est 3 pour 1).
   À vélo, 700 m de D+ = 1 km de plus, à peu près dans la même proportion. */
const EQ = { runDp: 100, bike: 10, bikeDp: 700 };
function weekEq(start, t) {
  if (t === "velo") { const k = weekRuns(start, t).reduce((s, r) => s + (+r.km || 0), 0); return { total: k, run: k, dp: 0, bike: 0 }; }
  const rs = weekRuns(start), rd = weekRides(start);
  const run = rs.reduce((s, r) => s + (+r.km || 0), 0), dp = rs.reduce((s, r) => s + (+r.dplus || 0), 0) / EQ.runDp;
  const bike = rd.reduce((s, r) => s + (+r.km || 0) / EQ.bike + (+r.dplus || 0) / EQ.bikeDp, 0);
  return { total: run + dp + bike, run, dp, bike, dpM: Math.round(dp * EQ.runDp), bikeKm: rd.reduce((s, r) => s + (+r.km || 0), 0) };
}
// Détail : « 24 km courus, +5 km (510 m D+), +24 km (60 km vélo) »
const eqParts = q => [["run", Math.round(q.run) + " km courus"], q.dp >= .5 && ["mountain", "+" + Math.round(q.dp) + " km (" + q.dpM + " m D+)"], q.bike >= .5 && ["bike", "+" + Math.round(q.bike) + " km (" + Math.round(q.bikeKm) + " km vélo)"]].filter(Boolean);
const eqHtml = q => eqParts(q).map(([ic, t]) => `<span class="nw">${icon(ic)}${esc(t)}</span>`).join("");
const eqTxt = q => eqParts(q).map(x => x[1]).join(", ");
function weekRuns(start, t) { const a = pd(start); if (!a) return []; const b = new Date(a); b.setDate(b.getDate() + 7); return (t === "velo" ? rides() : runs()).filter(r => { const d = pd(r.date); return d >= a && d < b; }); }

/* ---------- Courses ---------- */
const races = () => (DATA.races || []);
const upcoming = () => races().filter(r => r.status !== "abandonne" && (daysTo(r.date) ?? 0) >= 0).sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
function countdown(r) { const d = daysTo(r.date); if (d == null) return ""; if (d === 0) return "Aujourd'hui"; if (d <= 60) return "J-" + d; return Math.floor(d / 7) + "<small>semaines</small>"; }

function renderGoals() {
  const up = upcoming(); const next = up.find(r => r.status === "inscrit");
  const objs = up.filter(isObj).filter(r => !next || r.id !== next.id).slice(0, 2);
  const cards = []; if (next) cards.push({ lab: icon("flag") + "Prochaine course", r: next, hero: true }); objs.forEach(r => cards.push({ lab: icon("target") + "Objectif", r }));
  const nextReg = races().map(r => ({ r, i: regInfo(r) })).filter(x => x.i && x.i.d).sort((a, b) => a.i.d - b.i.d)[0];
  if (nextReg) cards.push({ lab: icon("bell") + "Prochaine ouverture d'inscriptions", r: nextReg.r, reg: nextReg.i });
  $("goals").innerHTML = cards.length ? cards.map(c => `<button type="button" class="goal ${c.hero ? "hero" : ""}" data-race="${esc(c.r.id)}"><div class="lab">${c.lab}</div><div class="big">${c.reg ? esc(c.reg.txt.replace("Inscriptions dans ", "")) : countdown(c.r)}</div><div class="name">${esc(c.r.name)}</div><div class="meta">${c.reg ? "Ouverture le " + c.reg.d.toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) : fmtD(c.r.date) + (c.r.distance ? " · " + esc(c.r.distance) : "")}</div>${c.reg ? "" : wxBadge(c.r)}</button>`).join("") : `<div class="card empty">Ajoute une course pour lancer le compte à rebours.</div>`;
  GC.i = 0; requestAnimationFrame(goalsDots);
}

// Bandeau du haut sur mobile (prochaine course, objectifs…) : petits points qui suivent la carte affichée quand on fait glisser
const GC = { i: 0, pause: 0 };
const goalsOn = () => { const g = $("goals"); return g && matchMedia("(max-width:700px)").matches && g.children.length > 1 && g.scrollWidth > g.clientWidth + 4; };
const goalsPad = g => parseFloat(getComputedStyle(g).paddingLeft) || 0;
function goalsIndex() { const g = $("goals"), pl = goalsPad(g); let best = 0, bd = 1e9; [...g.children].forEach((c, k) => { const d = Math.abs(c.offsetLeft - pl - g.scrollLeft); if (d < bd) { bd = d; best = k; } }); return g.scrollLeft + g.clientWidth >= g.scrollWidth - 4 ? g.children.length - 1 : best; }
function goalsDots() { const d = $("goalDots"); if (!d) return; const on = goalsOn(); d.hidden = !on; if (on) d.innerHTML = [...$("goals").children].map((_, k) => `<span class="${k === GC.i ? "on" : ""}"></span>`).join(""); }
{ const g = $("goals"); let t;
  g.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(() => { const i = goalsIndex(); if (i !== GC.i) { GC.i = i; goalsDots(); } }, 80); }, { passive: true });
  addEventListener("resize", goalsDots); }
const FILTERS = [{ k: "avenir", l: "À venir" }, { k: "a_inscrire", l: "À s'inscrire" }, { k: "idee", l: "Idées" }];
// Ouverture des inscriptions : date et heure locales au format AAAA-MM-JJTHH:MM
const regDate = r => { if (!r.regOpen) return null; const [d, t] = String(r.regOpen).split("T"); const x = pd(d); if (!x) return null; const [h, m] = (t || "09:00").split(":").map(Number); x.setHours(h || 0, m || 0, 0, 0); return x; };
const needsReg = r => ["a_inscrire", "attente", "idee"].includes(r.status) && (daysTo(r.date) ?? 0) >= 0;
function regInfo(r) {
  const d = regDate(r); if (!d || !needsReg(r)) return null;
  const ms = d - new Date();
  if (ms <= 0) return { cls: "lv-bad", txt: "Inscriptions ouvertes" };
  const h = Math.floor(ms / 36e5), dd = Math.floor(h / 24);
  const txt = "Inscriptions dans " + (dd >= 1 ? dd + " j " + (h % 24) + " h" : h >= 1 ? h + " h " + Math.floor(ms % 36e5 / 6e4) + " min" : Math.max(1, Math.floor(ms / 6e4)) + " min");
  return { cls: dd < 1 ? "lv-bad" : dd < 7 ? "lv-warn" : "lv-ok", txt, d };
}
/* Météo des courses à 7 jours ou moins (Open-Meteo, gratuit, sans clé) */
const WX_KEY = "cr.wx";
let WX = {}; try { WX = JSON.parse(localStorage.getItem(WX_KEY)) || {}; } catch (e) {}
const WXI = c => c === 0 ? ["sun", "Grand soleil"] : c <= 2 ? ["cloudsun", "Plutôt ensoleillé"] : c === 3 ? ["cloud", "Couvert"] : c <= 48 ? ["fog", "Brouillard"] : c <= 57 ? ["rain", "Bruine"] : c <= 67 ? ["rain", "Pluie"] : c <= 77 ? ["snow", "Neige"] : c <= 82 ? ["rain", "Averses"] : c <= 86 ? ["snow", "Averses de neige"] : ["storm", "Orage"];
const wxSoon = r => { const d = daysTo(r.date); return d != null && d >= 0 && d <= 7 && r.place && r.status !== "abandonne"; };
async function fetchWx(r) {
  const c = WX[r.id]; if (c && Date.now() - c.at < 3 * 36e5) return c;
  const place = String(r.place).replace(/\(.*?\)/g, "").split(/[,·]/)[0].trim();
  const g = await (await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=fr&name=" + encodeURIComponent(place))).json();
  const loc = g.results && g.results[0]; if (!loc) return null;
  const f = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=auto&start_date=${r.date}&end_date=${r.date}`)).json();
  const d = f.daily; if (!d || !d.time || !d.time.length) return null;
  const w = { at: Date.now(), code: d.weather_code[0], max: Math.round(d.temperature_2m_max[0]), min: Math.round(d.temperature_2m_min[0]), rain: d.precipitation_probability_max[0], wind: Math.round(d.wind_speed_10m_max[0]), city: loc.name };
  WX[r.id] = w; try { localStorage.setItem(WX_KEY, JSON.stringify(WX)); } catch (e) {}
  return w;
}
const wxBadge = r => { const w = WX[r.id]; return w && wxSoon(r) ? `<span class="wx">${icon(WXI(w.code)[0])}${w.max}° / ${w.min}° · ${icon("drop")}${w.rain ?? 0} %</span>` : ""; };
function wxAdvice(w) {
  const t = [];
  if (w.max >= 24) t.push("Chaleur : bois plus tôt et plus souvent, pars plus lentement, casquette et crème.");
  if (w.min <= 5) t.push("Froid au départ : couche jetable ou vieux pull, gants, et échauffement couvert.");
  if ((w.rain ?? 0) >= 50) t.push("Pluie probable : anti frottements partout, chaussettes de rechange, veste légère.");
  if (w.wind >= 30) t.push("Vent fort : abrite toi dans un groupe sur les portions exposées.");
  return t.length ? t : ["Conditions correctes, rien de particulier à prévoir."];
}
let wxBusy = false;
async function refreshWx() {
  if (wxBusy || !navigator.onLine) return; wxBusy = true; let n = 0;
  for (const r of races().filter(wxSoon)) { try { const c = WX[r.id]; if (!c || Date.now() - c.at >= 3 * 36e5) { if (await fetchWx(r)) n++; } } catch (e) {} }
  wxBusy = false; if (n) { renderRaces(); renderGoals(); }
}
/* Logistique : dossard, transport, hébergement. Valeurs : "" à faire, "ok" fait, "na" pas besoin */
const LOGI = [["dossard", "ticket", "Dossard"], ["transport", "train", "Transport"], ["hebergement", "bed", "Hébergement"]];
const logiOf = r => { const l = Object.assign({}, r.logi || {}); if (!l.dossard && r.status === "inscrit") l.dossard = "ok"; return l; };
const logiActive = r => ["inscrit", "attente", "a_inscrire"].includes(r.status) && (daysTo(r.date) ?? -1) >= 0;
function logiBadge(r) {
  if (!logiActive(r)) return "";
  const l = logiOf(r), todo = LOGI.filter(([k]) => !l[k]);
  if (!todo.length) return "";
  const n = daysTo(r.date), cls = n != null && n <= 30 ? "lv-bad" : "";
  return `<span class="lv lv-logi ${cls}" title="À faire : ${todo.map(([, , t]) => t.toLowerCase()).join(", ")}">Logistique à faire</span>`;
}
function logiHtml(r) {
  const l = sheet.logi;
  return `<div class="logi"><b>${icon("luggage")}Logistique</b>${LOGI.map(([k, e, t]) => `<div class="logi-r"><span>${icon(e)}${t}</span><div class="seg">${[["", "À faire"], ["ok", "Fait"], ["na", "Pas besoin"]].map(([v, lab]) => `<button type="button" data-logi="${k}" data-v="${v}" aria-pressed="${(l[k] || "") === v}">${lab}</button>`).join("")}</div></div>`).join("")}</div>`;
}
function renderRaces() {
  if (!FILTERS.some(f => f.k === UI.filter)) UI.filter = "avenir";
  const live = races().filter(r => r.status !== "abandonne" && (daysTo(r.date) ?? 0) >= 0);
  const cnt = k => k === "avenir" ? live.length : k === "passees" ? races().filter(r => (daysTo(r.date) ?? 0) < 0 && r.status !== "abandonne").length : k === "abandonne" ? races().filter(r => r.status === "abandonne").length : live.filter(r => r.status === k).length;
  $("filters").innerHTML = FILTERS.map(f => `<button type="button" class="chip ${f.k === "abandonne" ? "muted" : ""}" data-filter="${f.k}" aria-pressed="${UI.filter === f.k}"><i class="dot st-${f.k}"></i>${f.l} <span class="n">${cnt(f.k)}</span></button>`).join("");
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
    const ri = regInfo(r);
    html += `<button type="button" class="row row-${esc(r.status)} d-${discOf(r).c}" data-race="${esc(r.id)}"><div class="datechip"><b>${d ? d.getDate() : "?"}</b><span>${d ? MON[d.getMonth()].replace(".", "") : ""}</span></div><div><div class="t">${esc(r.name)}${isObj(r) ? '<span class="objtag">Objectif</span>' : ""}</div><div class="s">${meta}</div>${ri ? `<span class="lv ${ri.cls}">${esc(ri.txt)}</span>` : ""}${r.approx ? `<span class="lv lv-warn approx">${icon("alert")}Date à confirmer</span>` : ""}${logiBadge(r)}${wxBadge(r)}</div><div class="when">${when}<br><span class="pill st-${esc(r.status)}">${SL[r.status] || ""}</span></div></button>`;
  });
  $("raceList").innerHTML = html || `<div class="empty">Aucune course ici.</div>`;
  requestAnimationFrame(marquee);
}
/* Texte trop long : il défile doucement de gauche à droite au lieu d'être coupé */
function marquee() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll("#raceList .t, #raceList .s, .goals .name, .goals .meta").forEach(el => {
    if (el.querySelector(".mq")) { const s = el.querySelector(".mq"); el.innerHTML = s.innerHTML; el.classList.remove("mq-on"); }
    const over = el.scrollWidth - el.clientWidth;
    if (over > 2) { el.innerHTML = `<span class="mq" style="--mq:${-over - 4}px;--dur:${Math.max(4, over / 18 + 3).toFixed(1)}s">${el.innerHTML}</span>`; el.classList.add("mq-on"); }
  });
}
addEventListener("resize", () => { clearTimeout(marquee.t); marquee.t = setTimeout(marquee, 200); });

/* ---------- Fiche (course ou semaine) ---------- */
let sheet = null;
const RF = [["name", "Nom", "text"], ["date", "Date", "date"], ["type", "Discipline", "disc"], ["status", "Statut", "status"], ["place", "Lieu", "text"], ["distance", "Distance", "text"], ["dplus", "D+ (m)", "text"], ["notes", "Notes", "area"]];
function field(k, l, t, v) {
  if (t === "status") return `<label>${l}<select id="f-${k}">${STATUS.map(s => `<option value="${s.k}" ${v === s.k ? "selected" : ""}>${s.l}</option>`).join("")}</select></label>`;
  if (t === "disc") return `<label>${l}<select id="f-${k}">${DISC.map(d => `<option value="${d.k}" ${v === d.k ? "selected" : ""}>${d.l}</option>`).join("")}</select></label>`;
  if (t === "area") return `<label>${l}<textarea id="f-${k}"${k === "notes" ? ' placeholder="Infos utiles, lien du site (ex. www.lacourse.fr)…"' : ""}>${esc(v)}</textarea></label>`;
  if (t === "phase") return `<label>${l}<select id="f-${k}">${["Base", "Construction", "Allégée", "Pic", "Affûtage", "Course"].map(p => `<option ${v === p ? "selected" : ""}>${p}</option>`).join("")}</select></label>`;
  return `<label>${l}<input type="${t}" id="f-${k}" value="${esc(v)}"${k === "dplus" ? ' inputmode="numeric"' : ""}></label>`;
}
// Liens dans les notes : www.site.com ou https://… deviennent cliquables sous le champ
const TLDS = "com|fr|org|net|io|eu|be|ch|es|it|de|uk|lu|nl|pt|at|ca|us|co|run|app|world|events?|info|pro|bike|cc|me|tv|club|racing|sport|fit|online|site|shop|store|live|page";
const URL_RE = new RegExp(`(?:https?:\\/\\/[^\\s<>"]+|\\bwww\\.[^\\s<>"]+|\\b[a-z0-9][a-z0-9-]*(?:\\.[a-z0-9-]+)*\\.(?:${TLDS})(?:\\/[^\\s<>"]*)?(?![\\w-]))`, "gi");
const findLinks = t => [...new Set((String(t || "").replace(/\S+@\S+/g, " ").match(URL_RE) || []).map(u => u.replace(/[.,;:!?)\]»"']+$/, "")))];
const hrefOf = u => /^https?:\/\//i.test(u) ? u : "https://" + u;
const linkLabel = u => { const x = u.replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, ""); return x.length > 38 ? x.slice(0, 36) + "…" : x; };
const notesWithLink = r => { const n = r.notes || "", l = (r.link || "").trim(); return l && !n.includes(l) ? (n ? n.replace(/\s+$/, "") + "\n" : "") + l : n; };
// Plan : chaque type de séance devient un lien vers le guide, avec un rappel court de l'allure ou du contenu
function glossify(text, x) {
  const P = {}; String(x.paces || "").split(" · ").forEach(s => { const i = s.indexOf(" : "); if (i > 0) P[s.slice(0, i).trim().toLowerCase()] = s.slice(i + 3).replace(/ \/km$/, "/km"); });
  const T = [
    [/\bfootings?( vallonnés?)?\b/i, "seances", "Footing", () => P["footing"] ? "allure " + P["footing"] : "allure où tu peux parler"],
    [/\bsortie longue\b/i, "seances", "Sortie longue", () => P["sortie longue"] ? "allure " + P["sortie longue"] : "un peu plus lente qu'un footing"],
    [/\bs[ée]ance de c[ôo]tes( courtes| longues)?|\bc[ôo]tes( courtes| longues)?\b/i, "seances", "Côtes", () => "montées de 45 s à 1 min 30, retour en marchant"],
    [/\bfartlek\b/i, "seances", "Fartlek", () => "accélérations d'1 min dans un footing"],
    [/\bs[ée]ance de piste\b|\b\d+ × \d[\d ]* m\b/i, "seances", "Piste longue", () => P["fractionné court"] ? "fractionné, allure 5 km " + P["fractionné court"] : "fractionné sur des distances courtes"],
    [/\ballure marathon( visée)?\b/i, "seances", "Allure marathon", () => P["allure course"] || "ton allure du jour J"],
    [/\ballure semi( visée)?\b/i, "allures", "Chrono", () => P["allure course"] ? P["allure course"] : "ton allure du jour J"],
    [/\bseuil\b/i, "seances", "Seuil", () => P["seuil"] ? P["seuil"] : "effort confortablement difficile"],
    [/\brenfo( en salle| maison| léger)?\b/i, "corps", "", () => "gainage, jambes, 20 à 30 min"],
    [/\bsweet spot\b/i, "regles", "Vélo : intensité", () => "88 à 93 % de la FTP"],
    [/\bvélo libre\b/i, "seances", "Vélo", () => "facile, sans chocs"]
  ];
  const used = new Set();
  // Le texte est découpé en morceaux (virgules, points) : le premier terme connu de chaque morceau devient un lien, et son rappel s'ajoute à la fin du morceau
  return String(text || "").split(/(, |\. |: )/).map(seg => {
    if (/^(, |\. |: )$/.test(seg)) return esc(seg);
    for (const [re, gid, term, hint] of T) {
      const m = seg.match(re); if (!m) continue;
      const key = gid + term, first = !used.has(key); used.add(key);
      const before = esc(seg.slice(0, m.index)), after = seg.slice(m.index + m[0].length), trail = after.match(/[.;]?$/)[0];
      const h = first && !/×/.test(seg) ? ` <span class="gl-h">(${esc(hint())})</span>` : "";
      return `${before}<a class="gl" role="button" tabindex="-1" data-gid="${gid}" data-term="${esc(term)}">${esc(m[0])}</a>${esc(after.slice(0, after.length - trail.length))}${h}${esc(trail)}`;
    }
    return esc(seg);
  }).join("");
}
let guideTarget = null;
function openGuideAt(gid, term) {
  guideTarget = [gid, term];
  if (location.hash !== "#guide") location.hash = "#guide"; else applyGuideTarget();
}
function applyGuideTarget() {
  if (!guideTarget) return; const [gid, term] = guideTarget; guideTarget = null;
  setTimeout(() => { const d = document.querySelector(`#guide details[data-gid="${gid}"]`); if (!d) return; d.open = true;
    const t = term && [...d.querySelectorAll("dt[data-term]")].find(x => x.dataset.term === term) || d;
    t.scrollIntoView({ block: "center", behavior: "smooth" }); t.classList.remove("flash"); void t.offsetWidth; t.classList.add("flash"); }, 120);
}
document.addEventListener("click", e => { if (!e.target.closest || !e.target.closest("[data-goto-refs]")) return; e.stopPropagation(); location.hash = "#outils"; setTimeout(() => { const r = $("predRefs"); if (!r) return; const d = r.closest("details"); if (d) d.open = true; r.scrollIntoView({ block: "center", behavior: "smooth" }); const i = r.querySelector("input"); if (i) setTimeout(() => i.focus({ preventScroll: true }), 500); }, 150); }, true);
// Toucher une séance du plan : une bulle translucide explique ce que c'est pendant 5 secondes
const GL_EXTRA = { corps: ["Renfo", "20 à 30 min de gainage et de renforcement des jambes (squats, fentes, mollets, fessiers). À la maison au poids du corps, ou en salle avec des machines. Les exercices sont dans le Guide, rubrique Douleurs et renfo."] };
function glossText(gid, term) {
  if (GL_EXTRA[gid] && !term) return GL_EXTRA[gid];
  const s = KNOWLEDGE.guide.find(x => x.id === gid); const row = s && (s.body || []).find(([k]) => k === term);
  return row ? [row[0], row[1]] : null;
}
function showGloss(el) {
  const t = glossText(el.dataset.gid, el.dataset.term); if (!t) return;
  let b = $("glPop"); if (!b) { b = document.createElement("div"); b.id = "glPop"; b.setAttribute("role", "status"); document.body.appendChild(b); b.addEventListener("click", () => b.classList.remove("on")); }
  b.innerHTML = `<b>${esc(t[0])}</b><span>${esc(t[1])}</span><i></i>`;
  b.classList.remove("on", "below"); b.style.left = "0px"; b.style.top = "0px";
  const r = el.getBoundingClientRect(), W = Math.min(320, innerWidth - 24); b.style.width = W + "px";
  const h = b.offsetHeight, x = Math.max(12, Math.min(innerWidth - W - 12, r.left + r.width / 2 - W / 2));
  let y = r.top - h - 10; if (y < 12) { y = r.bottom + 10; b.classList.add("below"); }
  b.style.left = x + "px"; b.style.top = y + "px"; b.style.setProperty("--ax", Math.max(16, Math.min(W - 16, r.left + r.width / 2 - x)) + "px");
  void b.offsetWidth; b.classList.add("on"); buzz(); showGloss.at = Date.now(); showGloss.y = scrollY;
  clearTimeout(showGloss.t); showGloss.t = setTimeout(() => b.classList.remove("on"), 5000);
}
document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a.gl"); if (!a) return; e.preventDefault(); e.stopPropagation(); showGloss(a); }, true);
// Toucher n'importe où ailleurs ferme la bulle tout de suite
document.addEventListener("pointerdown", e => { const b = $("glPop"); if (b && b.classList.contains("on") && !(e.target.closest && e.target.closest("a.gl"))) { b.classList.remove("on"); clearTimeout(showGloss.t); } }, true);
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("a.gl")) { e.preventDefault(); showGloss(e.target); } });
// Un tap peut provoquer un micro défilement sur téléphone : la bulle ne se ferme que si on fait vraiment défiler la page
addEventListener("scroll", () => { const b = $("glPop"); if (b && b.classList.contains("on") && Date.now() - (showGloss.at || 0) > 400 && Math.abs(scrollY - (showGloss.y || 0)) > 60) b.classList.remove("on"); }, { passive: true });
function renderNoteLinks() { const box = $("f-links"), ta = $("f-notes"); if (!box || !ta) return; const ls = findLinks(ta.value); box.hidden = !ls.length; box.innerHTML = ls.map(u => `<a href="${esc(hrefOf(u))}" target="_blank" rel="noopener">${icon("link")}<span>${esc(linkLabel(u))}</span></a>`).join(""); }
// Dicter une course : la dictée du téléphone (Google ou Apple) donne le texte, voice.js le découpe en champs, la personne vérifie avant d'enregistrer
ICONS.mic = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/>';
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function voiceBarHtml() {
  return `<div class="vbar" id="vbar"><div class="vbar-row"><input type="text" id="vText" placeholder="Dis ou écris ta course" autocomplete="off" enterkeyhint="done">${SR ? `<button type="button" class="vbar-mic" id="vMic" aria-label="Dicter la course">${icon("mic")}</button>` : ""}<button type="button" class="vbar-go" id="vGo">Remplir</button></div><div class="vbar-hint" id="vHint">Par exemple : « Semi de Paris le 7 mars, inscrit » ou « Trail des Templiers fin octobre à Millau, 1 500 mètres de dénivelé ».</div></div>`;
}
function voiceApply(text) {
  const o = window.parseRaceSpeech(text), done = [];
  const put = (k, v, lab) => { const f = $("f-" + k); if (!f || v == null || v === "") return; f.value = v; f.classList.remove("vfill"); void f.offsetWidth; f.classList.add("vfill"); done.push(lab); };
  put("name", o.name, "nom"); put("date", o.date, o.approx ? "date (à peu près : " + o.approx + ")" : "date");
  put("type", o.type, "discipline"); put("status", o.status, "statut"); put("place", o.place, "lieu");
  put("distance", o.distance, "distance"); put("dplus", o.dplus, "D+");
  sheet.voice = { date: o.date, approx: o.approx };
  const h = $("vHint"); h.classList.add("on");
  h.textContent = done.length ? "J'ai rempli : " + done.join(", ") + ". Vérifie et corrige si besoin, puis enregistre." : "Je n'ai rien reconnu. Essaie avec le nom, la date et la distance, par exemple « 10 km de Vincennes le 12 avril ».";
  const fl = $("f-" + (o.date ? "date" : "name")); if (fl) fl.dispatchEvent(new Event("input", { bubbles: true }));
  buzz();
}
let vRec = null;
document.addEventListener("click", e => {
  if (e.target.closest && e.target.closest("#vGo")) { const v = $("vText").value.trim(); if (v) voiceApply(v); return; }
  const mic = e.target.closest && e.target.closest("#vMic"); if (!mic || !SR) return;
  if (vRec) { vRec.stop(); return; }
  const rec = new SR(); vRec = rec; rec.lang = "fr-FR"; rec.interimResults = true; rec.maxAlternatives = 1;
  const bar = $("vbar"), hint = $("vHint"), inp = $("vText"); let final = "";
  bar.classList.add("rec"); hint.classList.remove("on"); hint.textContent = "Je t'écoute… parle normalement, puis attends une seconde.";
  rec.onresult = ev => { let s = ""; for (let i = 0; i < ev.results.length; i++) s += ev.results[i][0].transcript; inp.value = s; if (ev.results[ev.results.length - 1].isFinal) final = s; };
  rec.onerror = ev => { hint.textContent = ev.error === "not-allowed" || ev.error === "service-not-allowed" ? "Le micro est bloqué : autorise le dans les réglages du navigateur, ou utilise le micro de ton clavier dans la case." : ev.error === "no-speech" ? "Je n'ai rien entendu. Touche le micro et réessaie." : "La dictée ne répond pas. Utilise le micro de ton clavier dans la case, puis Remplir."; };
  rec.onend = () => { vRec = null; bar.classList.remove("rec"); const v = (final || inp.value).trim(); if (v) voiceApply(v); };
  try { rec.start(); } catch (x) { vRec = null; bar.classList.remove("rec"); hint.textContent = "La dictée ne démarre pas ici. Utilise le micro de ton clavier dans la case, puis Remplir."; }
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "vText") { e.preventDefault(); const v = e.target.value.trim(); if (v) voiceApply(v); } });
function openRace(id) {
  const r = id ? races().find(x => x.id === id) : null;
  sheet = { kind: "race", id: r ? r.id : null, logi: r ? logiOf(r) : {} };
  $("sheetTitle").innerHTML = r ? esc(r.name) : icon("plus") + "Nouvelle course";
  const fv = ([k, l, t]) => field(k, l, t, k === "type" ? (r ? discOf(r).k : "route") : k === "notes" && r ? notesWithLink(r) : r ? r[k] : (k === "status" ? "idee" : ""));
  const PAIR = { date: "place", type: "status", distance: "dplus" }, skip = new Set(Object.values(PAIR));
  $("sheetBody").innerHTML = RF.filter(f => !skip.has(f[0])).map(f => PAIR[f[0]] ? `<div class="f-pair">${fv(f)}${fv(RF.find(x => x[0] === PAIR[f[0]]))}</div>` : fv(f)).join("") + `<label class="check"><input type="checkbox" id="f-obj" ${r && isObj(r) ? "checked" : ""}>Objectif</label>` + logiHtml(r);
  if (!r) $("sheetBody").insertAdjacentHTML("afterbegin", voiceBarHtml());
  const nl = $("f-notes").closest("label"); nl.insertAdjacentHTML("afterend", `<div class="note-links" id="f-links"></div>`); const ta = $("f-notes"), grow = () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight + 2, 260) + "px"; }; renderNoteLinks(); requestAnimationFrame(grow); ta.addEventListener("input", () => { renderNoteLinks(); grow(); });
  showSheet(!!r);
  if (r && r.approx) { const n = document.createElement("div"); n.className = "plan-alert"; n.innerHTML = `${icon("alert")}<div><b>Date approximative : ${esc(r.approx)}</b><span>Remplace la par la date exacte dès que tu la connais : je recalerai ton plan.</span></div>`; $("sheetBody").prepend(n); }
  if (r && wxSoon(r)) {
    const box = document.createElement("div"); box.className = "wxbox"; box.textContent = "Météo du jour J…"; $("sheetBody").prepend(box);
    fetchWx(r).then(w => { if (!w) { box.textContent = "Météo indisponible pour ce lieu."; return; } const [ic, lab] = WXI(w.code); box.innerHTML = `<div class="wx-top"><span class="wx-ic">${icon(ic)}</span><div><b>${esc(lab)} à ${esc(w.city)}</b><div class="sub">${w.max}° max · ${w.min}° min · pluie ${w.rain ?? 0} % · vent ${w.wind} km/h</div></div></div><ul>${wxAdvice(w).map(x => `<li>${esc(x)}</li>`).join("")}</ul><div class="sub">Prévision Open-Meteo, mise à jour toutes les 3 h.</div>`; }).catch(() => { box.textContent = "Météo indisponible pour le moment."; });
  }
  if (!r) setTimeout(() => $("f-name") && $("f-name").focus(), 50);
}

/* Rappel d'inscription : fichier calendrier avec deux alertes (la veille et 15 min avant) */
function icsFor(r) {
  const d = regDate(r); if (!d) return null;
  const f = x => x.getUTCFullYear() + String(x.getUTCMonth() + 1).padStart(2, "0") + String(x.getUTCDate()).padStart(2, "0") + "T" + String(x.getUTCHours()).padStart(2, "0") + String(x.getUTCMinutes()).padStart(2, "0") + "00Z";
  const end = new Date(d.getTime() + 30 * 6e4), cl = t => String(t || "").replace(/[\\,;]/g, m => "\\" + m).replace(/\n/g, " ");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GaryRun//FR", "BEGIN:VEVENT", "UID:" + (r.id || slug(r.name)) + "-inscription@cockpit-running", "DTSTAMP:" + f(new Date()), "DTSTART:" + f(d), "DTEND:" + f(end),
    "SUMMARY:" + cl("Inscription : " + r.name), "DESCRIPTION:" + cl("Ouverture des inscriptions. " + (r.reg || "") + " " + (r.link || "")), r.link ? "URL:" + r.link : "",
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:" + cl("Demain : inscriptions " + r.name), "END:VALARM",
    "BEGIN:VALARM", "TRIGGER:-PT15M", "ACTION:DISPLAY", "DESCRIPTION:" + cl("Dans 15 min : inscriptions " + r.name), "END:VALARM",
    "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", "DESCRIPTION:" + cl("C'est l'heure : inscris toi à " + r.name), "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"].filter(Boolean).join("\r\n");
}
function downloadIcs(r) {
  const t = icsFor(r); if (!t) { $("sheetMsg").textContent = "Indique d'abord la date et l'heure d'ouverture des inscriptions."; return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/calendar" })); a.download = slug(r.name) + "-inscription.ics"; document.body.appendChild(a); a.click(); a.remove();
  $("sheetMsg").textContent = "Ouvre le fichier pour l'ajouter à ton calendrier : tu auras une alerte la veille, 15 min avant et à l'ouverture.";
}

function openWeekEdit(planId, weekId) {
  const p = (DATA.plans || []).find(x => x.id === planId); const w = p && p.weeks.find(x => x.id === weekId); if (!w) return;
  sheet = { kind: "week", plan: planId, id: weekId };
  $("sheetTitle").innerHTML = icon("calendar") + esc(w.label + ", semaine du " + fmtD(w.start));
  $("sheetBody").innerHTML = field("phase", "Phase", "phase", w.phase) + field("km", "Km visés", "number", w.km) + field("weekend", "Week end", "area", w.weekend) + field("week", "En semaine", "area", w.week) + field("bike", "En plus : vélo, piscine (facultatif)", "area", w.bike || "") + `<div class="chips">${BIKE_PRESETS.map(b => `<button type="button" class="chip" data-bikepreset="${esc(b)}">+ ${esc(b)}</button>`).join("")}<button type="button" class="chip" data-bikepreset="">Effacer</button></div>`;
  showSheet(false);
}
function showSheet(canDelete) { const sb = $("saveBtn"); sb.hidden = false; sb.textContent = "Enregistrer"; sb.classList.remove("danger-fill"); sb.disabled = false; $("delBtn").hidden = !canDelete; $("delBtn").dataset.c = ""; $("delBtn").textContent = "Supprimer"; $("sheetMsg").textContent = ""; clearTimeout(closeSheet.t); $("sheetBg").classList.remove("closing"); $("sheetBg").hidden = false; buzz();
  // Une entrée d'historique par fiche ouverte : le geste « retour » d'Android ou d'iOS ferme la fiche au lieu de quitter l'appli
  if (!(history.state && history.state.sheet)) history.pushState(Object.assign({}, history.state, { sheet: 1 }), "", location.href); }
let sheetPop = false;
window.addEventListener("popstate", () => { if (sheetPop) { sheetPop = false; return; } if (!$("sheetBg").hidden) hideSheet(); });
function closeSheet() {
  if (history.state && history.state.sheet) { sheetPop = true; history.back(); }
  hideSheet();
}
function hideSheet() {
  sheet = null; const bg = $("sheetBg");
  if (REDUCED() || bg.hidden) { bg.hidden = true; return; }
  bg.classList.add("closing"); clearTimeout(closeSheet.t);
  closeSheet.t = setTimeout(() => { bg.hidden = true; bg.classList.remove("closing"); }, 200);
}
const slug = s => (s || "course").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "course";
$("sheet").addEventListener("submit", e => {
  e.preventDefault(); if (!sheet) return;
  if (sheet.kind === "race") {
    const prev = sheet.id ? races().find(x => x.id === sheet.id) : null;
    const body = Object.assign({}, prev || {});
    RF.forEach(([k]) => body[k] = $("f-" + k).value.trim()); delete body.link;
    if (!prev && sheet.voice && sheet.voice.approx && body.date === sheet.voice.date) body.approx = sheet.voice.approx;
    if (!body.name) { $("sheetMsg").textContent = "Donne un nom à la course."; const f = $("f-name"); f.classList.add("err"); f.scrollIntoView({ block: "center", behavior: "smooth" }); f.focus({ preventScroll: true }); f.addEventListener("input", () => f.classList.remove("err"), { once: true }); return; }
    body.logi = Object.assign({}, sheet.logi);
    body.role = $("f-obj").checked ? "objectif" : (prev && prev.role !== "objectif" ? prev.role || "" : "");
    const wasApprox = prev && prev.approx && body.date !== prev.date;
    if (prev && body.date !== prev.date) { delete body.approx; delete prev.approx; }
    if (wasApprox) setTimeout(() => { const ps = (DATA.plans || []).filter(p => p.race === prev.id); if (ps.length && ps.every(regenPlan)) toast("Date confirmée : plan recalé sur le " + fmtD(prev.date) + "."); }, 50);
    if (prev && prev.name !== body.name) (DATA.plans || []).filter(p => p.race === prev.id).forEach(p => {
      if (p.name === "Plan " + prev.name) p.name = "Plan " + body.name;
      p.weeks.forEach(w => ["weekend", "week"].forEach(k => { if (w[k]) w[k] = w[k].split(prev.name).join(body.name); }));
    });
    if (prev && prev.status !== body.status) sheet.moved = { id: prev.id, st: body.status };
    if (prev) { Object.assign(prev, body); delete prev.link; }
    else {
      let id = slug(body.name) + "-" + (body.date || "").slice(0, 4); while (races().some(r => r.id === id)) id += "x"; body.id = id; DATA.races.push(body);
    }
  } else if (sheet.kind === "reset") {
    if ($("f-confirm").value.trim().toUpperCase() !== "EFFACER") { $("sheetMsg").textContent = "Tape EFFACER pour confirmer."; return; }
    if (doReset()) closeSheet(); return;
  } else if (sheet.kind === "plan") {
    const p = DATA.plans.find(x => x.id === sheet.id);
    p.name = $("f-pname").value.trim() || p.name;
    if ($("f-regen").checked) {
      const params = Object.fromEntries(GEN.map(id => [id, $("f-" + id).value])), keep = readGen();
      writeGen(params); const g = genWeeks(); writeGen(keep); syncCross("gCross"); renderGen();
      if (!g || g.err) { $("sheetMsg").textContent = g ? g.err : "Choisis une course."; return; }
      Object.assign(p, { race: g.race.id, type: g.type, goal: g.goal, params: Object.assign(params, { gTune: tuneStr(g.tune || {}) }), weeks: g.weeks }); UI.openWeek = undefined; saveUI();
    }
  } else {
    const p = DATA.plans.find(x => x.id === sheet.plan); const w = p.weeks.find(x => x.id === sheet.id);
    w.phase = $("f-phase").value; w.km = +$("f-km").value || 0; w.weekend = $("f-weekend").value.trim(); w.week = $("f-week").value.trim(); w.bike = $("f-bike").value.trim();
  }
  const newRace = sheet.kind === "race" && !sheet.id;
  const moved = sheet && sheet.moved;
  persist(true); closeSheet(); render();
  if (moved) {
    // La course change de statut : si le filtre en cours la cache, on revient sur « À venir » et on la montre
    if (!document.querySelector(`#raceList [data-race="${moved.id}"]`)) { UI.filter = "avenir"; saveUI(); renderRaces(); }
    const row = document.querySelector(`#raceList [data-race="${moved.id}"]`);
    if (row) { row.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" }); row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash"); }
    toast("Statut : " + (SL[moved.st] || moved.st) + ".");
    if (moved.st === "inscrit") garyCheer("race");
  } else newRace ? garyCheer("race") : toast("Enregistré.");
});
$("delBtn").onclick = () => {
  const b = $("delBtn"); if (!b.dataset.c) { b.dataset.c = "1"; b.textContent = "Confirmer la suppression"; return; }
  if (sheet && sheet.kind === "race") { DATA.races = races().filter(r => r.id !== sheet.id); persist(true); closeSheet(); render(); }
  else if (sheet && sheet.kind === "plan") { DATA.plans = DATA.plans.filter(p => p.id !== sheet.id); UI.plan = null; UI.openWeek = undefined; saveUI(); persist(true); closeSheet(); render(); toast("Plan supprimé."); }
};
$("closeBtn").onclick = closeSheet;
$("sheetX").onclick = closeSheet;
$("sheetBg").addEventListener("click", e => { if (e.target === $("sheetBg")) closeSheet(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("sheetBg").hidden) closeSheet(); });
// + Course : petit effet de verre liquide (la goutte part du doigt), puis la fiche s'ouvre
{
  const b = $("addRace");
  b.addEventListener("pointerdown", e => {
    if (calm()) return;
    const r = b.getBoundingClientRect(), d = document.createElement("span"), s = Math.max(r.width, r.height) * 2.4;
    d.className = "lq-drop"; Object.assign(d.style, { left: (e.clientX - r.left) + "px", top: (e.clientY - r.top) + "px", width: s + "px", height: s + "px" });
    const sh = document.createElement("span"); sh.className = "lq-shine";
    b.append(d, sh); b.classList.add("lq-down"); buzz();
    setTimeout(() => { d.remove(); sh.remove(); }, 650);
  });
  const up = () => b.classList.remove("lq-down");
  ["pointerup", "pointerleave", "pointercancel"].forEach(t => b.addEventListener(t, up));
  b.onclick = () => setTimeout(() => openRace(null), calm() ? 0 : 200);
}

/* ---------- Plan ---------- */
function curPlan() { const ps = (DATA && DATA.plans) || []; return ps.find(p => p.id === UI.plan) || ps.find(p => { const l = p.weeks[p.weeks.length - 1]; return l && daysTo(l.start) >= -7; }) || ps[ps.length - 1] || null; }
/* ---------- Jugement des courses dans un plan ---------- */
const DAYSL = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
function raceKm(r) { const m = String(r.distance || "").replace(",", ".").match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : 0; }
const isBike = r => r.type === "velo" || /v[ée]lo|cyclo|roubaix challenge/i.test(r.name || "");
function racesInWeek(start, excludeId) {
  const a = pd(start); if (!a) return []; const b = new Date(a); b.setDate(b.getDate() + 7);
  return races().filter(r => r.id !== excludeId && r.status !== "abandonne" && pd(r.date) && pd(r.date) >= a && pd(r.date) < b).sort((x, y) => x.date.localeCompare(y.date));
}
function objType(p) { if (p.type) return p.type; const o = races().find(r => r.id === p.race); if (o && isBike(o)) return "velo"; const k = o ? raceKm(o) : 0; return k > 43 ? "trail" : k >= 40 ? "marathon" : "semi"; }
// Renvoie un avis sur une course placée dans un plan : niveau (ok, warn, bad), conseil, effet sur la semaine.
/* Courses avant l'objectif : pour chacune, la personne choisit « Chrono » (on vise un record, le plan s'allège autour)
   ou « Prépa » (elle sert d'entraînement pour l'objectif). Gary propose un choix.
   Écarts avec l'objectif : un chrono sur 5 ou 10 km demande environ 10 jours pour récupérer, un semi 2 à 3 semaines
   avant de retrouver toute sa fraîcheur, un marathon 4 à 6 semaines (Pfitzinger, Daniels). */
const tuneMap = s => Object.fromEntries(String(s || "").split(",").filter(Boolean).map(x => x.split(":")));
const tuneStr = m => Object.entries(m).map(([k, v]) => k + ":" + v).join(",");
function tuneKind(r) { if (isBike(r)) return "bike"; const k = raceKm(r); return k >= 30 ? "long" : k >= 15 ? "semi" : "short"; }
const TUNE_MIN = { short: 2, semi: 4, long: 8 }, TUNE_OK = { short: 3, semi: 5, long: 10 }, TUNE_GAP = { short: 2, semi: 4, long: 6 };
const tuneCan = (r, wto) => { const k = tuneKind(r); return k !== "bike" && wto >= TUNE_MIN[k]; };
// Choix de chaque course du plan, dans l'ordre : celui de la personne, sinon la proposition de Gary
function tuneResolve(list, map) {
  let last = null; const out = {};
  list.forEach(({ r, wto, wi }) => {
    const k = tuneKind(r), can = tuneCan(r, wto);
    let sug = "prep", why;
    if (k === "bike") why = "à vélo, elle compte comme entraînement";
    else if (!can) why = "trop près de l'objectif pour viser un chrono";
    else if (wto < TUNE_OK[k]) why = "un peu près de l'objectif, garde tes forces";
    else if (last && wi - last.wi < TUNE_GAP[k]) why = "trop proche de " + last.r.name + ", déjà en chrono";
    else { sug = "rp"; why = "assez loin de l'objectif pour aller chercher un temps"; }
    const mode = can && map[r.id] ? map[r.id] : sug;
    if (mode === "rp") last = { r, wi };
    out[r.id] = { mode, sug, why, can };
  });
  return out;
}
function judge(r, weeksToObj, phase, type, mode) {
  const km = raceKm(r), d = pd(r.date), day = DAYSL[(d.getDay() + 6) % 7];
  const label = day.charAt(0).toUpperCase() + day.slice(1) + " : " + r.name + (r.distance && !String(r.name).includes(r.distance) ? " (" + r.distance + ")" : "");
  // tip : la consigne complète, eff : la même en quelques mots
  let level = "ok", tip, eff, replaces = "long", recov = false;
  const idee = () => { if (r.status === "idee") tip += " Course en idée, pas encore inscrite."; };
  if (mode === "rp" && tuneCan(r, weeksToObj)) {
    const k = tuneKind(r), close = weeksToObj < TUNE_OK[k];
    level = close ? "warn" : "ok";
    if (k === "short") { replaces = "quality"; tip = "Objectif chrono : semaine un peu allégée, un rappel d'allure en début de semaine, rien de dur dans les 3 jours avant. Deux jours faciles après."; eff = "Semaine allégée, 2 jours faciles après"; }
    else if (k === "semi") { recov = true; tip = "Objectif chrono : semaine allégée avec un rappel d'allure le mardi et repos la veille. La semaine suivante sert à récupérer, puis le plan reprend."; eff = "Semaine allégée, 1 semaine de récup après"; }
    else { recov = true; tip = "Objectif chrono : la semaine d'avant est allégée, et il faut deux semaines de récupération avant de reprendre le plan."; eff = "Semaine d'avant allégée, 2 semaines de récup"; }
    if (close) { tip += " C'est un peu près de l'objectif : tu le paieras en fraîcheur."; eff += ", un peu près de l'objectif"; }
    idee(); return { r, level, tip, eff, replaces, recov, label, mode: "rp" };
  }
  if (isBike(r)) {
    level = weeksToObj <= 1 ? "bad" : weeksToObj <= 2 ? "warn" : "ok";
    if (weeksToObj <= 2) { tip = "Trop près de l'objectif : en balade très tranquille, ou à laisser tomber."; eff = "Balade très tranquille, ou à laisser tomber"; }
    else { tip = "À vélo en endurance, sans forcer : elle remplace la sortie longue de la semaine."; eff = "En endurance, remplace la sortie longue"; }
  } else if (km >= 30) {
    if (weeksToObj <= 3) { level = "bad"; tip = "Trop près de l'objectif (" + weeksToObj + " sem.) : à transformer en sortie facile, ou à abandonner."; eff = "Trop près : en sortie facile, ou à abandonner"; }
    else { level = "warn"; tip = "En préparation : en endurance, sans chercher le chrono. Elle remplace la sortie longue, et la semaine suivante devient une semaine de récupération (environ 70 %, sans séance dure)."; eff = "En endurance, remplace la sortie longue, récup après"; recov = true; }
  } else if (km >= 15) {
    if (weeksToObj <= 0) { level = "bad"; tip = "Même semaine que l'objectif : à éviter."; eff = "Même semaine que l'objectif, à éviter"; }
    else if (weeksToObj === 1) { level = "warn"; tip = "La semaine avant l'objectif : footing strict et très lent, ou à éviter."; eff = "Footing très lent, ou à éviter"; }
    else if (weeksToObj <= 2 || phase === "Affûtage") { level = "warn"; tip = "En affûtage : footing strict, aucune accélération."; eff = "Footing strict, sans accélérer"; }
    else if (type === "semi") { tip = "En préparation : une répétition générale, à l'allure visée sur la fin."; eff = "Répétition générale, allure visée sur la fin"; }
    else if (type === "marathon") { tip = "En préparation : à l'allure marathon, sans la dépasser. Ajoute 20 à 40 min de footing avant ou après : c'est ta sortie longue de la semaine."; eff = "À l'allure marathon, remplace la sortie longue"; }
    else { tip = "En préparation : en endurance, sans te mettre dans le rouge. Ajoute 30 à 60 min de footing : c'est ta sortie longue de la semaine."; eff = "En endurance, remplace la sortie longue"; }
  } else {
    replaces = "quality";
    if (weeksToObj <= 0) { level = "bad"; tip = "Même semaine que l'objectif : à éviter."; eff = "Même semaine que l'objectif, à éviter"; }
    else if (weeksToObj === 1) { level = "warn"; tip = "La semaine avant l'objectif : seulement si tu restes très en dedans."; eff = "Très en dedans, ou à éviter"; replaces = "none"; }
    else if (type === "trail") { tip = "En préparation : en tempo, sans finir à bloc. Elle remplace la séance de qualité de la semaine."; eff = "En tempo, remplace la séance de qualité"; }
    else { tip = "En préparation : à l'allure seuil, en gardant une marge, sans finir à bloc. Elle remplace la séance de qualité de la semaine."; eff = "À l'allure seuil, remplace la séance de qualité"; }
  }
  idee(); return { r, level, tip, eff, replaces, recov, label, mode: "prep" };
}
function weekJudgements(p, w) {
  const obj = races().find(r => r.id === p.race); if (!obj) return [];
  const wto = Math.round((monday(pd(obj.date)) - pd(w.start)) / (7 * 864e5));
  const T = planTune(p);
  return racesInWeek(w.start, p.race).map(r => Object.assign(judge(r, wto, w.phase, objType(p), (T[r.id] || {}).mode), { tune: T[r.id] }));
}
const LV = { ok: "Bien placée", warn: "À adapter", bad: "Mal placée" };
// Choix Chrono ou Prépa des courses d'un plan enregistré
function planTune(p) {
  const obj = races().find(r => r.id === p.race); if (!obj || !p.weeks.length) return {};
  const W = p.weeks.slice().sort((a, b) => a.start.localeCompare(b.start)), rd = monday(pd(obj.date)), list = [];
  W.forEach((w, wi) => racesInWeek(w.start, p.race).forEach(r => list.push({ r, wi, wto: Math.round((rd - pd(w.start)) / (7 * 864e5)) })));
  return tuneResolve(list, tuneMap(p.params && p.params.gTune));
}
const tuneSeg = (id, mode, sug, attr) => `<div class="seg tune-seg" role="group" aria-label="Endurance ou chrono">${[["prep", "sun", "Endurance"], ["rp", "timer", "Chrono"]].map(([v, ic, l]) => `<button type="button" ${attr}="${esc(id)}" data-v="${v}" aria-pressed="${mode === v}">${icon(ic)}${l}${sug === v ? `<i class="tune-dot" title="Conseillé par Gary"></i>` : ""}</button>`).join("")}</div>`;

function weekDetail(p, x) {
  const a = pd(x.start), e = new Date(a); e.setDate(e.getDate() + 6);
  const m0 = monday(today()).getTime(), st = a.getTime() > m0 ? "next" : a.getTime() === m0 ? "now" : "past";
  const px = x.paces || livePaces(p), xg = { paces: px };
  const items = String(x.week || "").split(/[.,] /).map(s => s.replace(/\.$/, "").trim()).filter(Boolean);
  const rs = weekRuns(x.start, p.type).sort((p1, q) => String(p1.date).localeCompare(String(q.date)));
  const rd = weekRides(x.start);
  const q = weekEq(x.start, p.type), km = q.total, tgt = +x.km || 0;
  const longPlan = plannedLong(x.weekend), longDone = Math.max(0, ...rs.map(r => (r.sec || 0) / 3600));
  const hT = h => { const m = Math.round(h * 60); return m < 60 ? m + " min" : Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : ""); };
  // État de chaque point du programme : fait, à faire, ou manqué (semaine passée)
  const state = ok => ok ? "done" : st === "past" ? "miss" : "todo";
  const mark = s => `<span class="pg-st pg-${s}">${icon(s === "done" ? "check" : s === "miss" ? "alert" : "circle")}${s === "done" ? "Fait" : s === "miss" ? "Manqué" : "À faire"}</span>`;
  const tracked = hasActs();
  const longSt = state(longPlan && longDone >= longPlan * 0.85);
  const runsSt = state(x.runs && rs.length >= x.runs);
  const bikeSt = state(rd.length > 0);
  const row = (ic, title, text, s) => `<li class="pg-row"><div class="pg-main"><b>${icon(ic)}${esc(title)}</b>${text ? `<span>${glossify(text, xg)}</span>` : ""}</div>${tracked && s ? mark(s) : ""}</li>`;
  const prog = `<ul class="pg">
    ${row("mountain", "Week end", x.weekend, x.phase === "Course" ? "" : longSt)}
    ${row("calendar", "En semaine", items.join(", "), x.runs ? runsSt : "")}
    ${x.bike ? row("plus", "En plus de la course", x.bike, bikeSt) : ""}
  </ul>`;
  const pct = tgt ? Math.min(100, km / tgt * 100) : 0;
  const doneList = rs.map(r => { const d = pd(r.date); return `<li class="dn-row"><span class="dn-d">${DAYS[(d.getDay() + 6) % 7]}</span><span class="dn-n">${esc(r.name)} ${vos(r.id)}</span><span class="dn-k">${fr1(r.km)} km${r.sec ? " · " + hT(r.sec / 3600) : ""}</span></li>`; })
    .concat(rd.map(r => { const d = pd(r.date); return `<li class="dn-row bike"><span class="dn-d">${DAYS[(d.getDay() + 6) % 7]}</span><span class="dn-n">${icon("bike")}${esc(r.name)} ${vos(r.id)}</span><span class="dn-k">${Math.round(r.km)} km vélo${p.type !== "velo" ? ` <small>= ${fr1(r.km / EQ.bike + (+r.dplus || 0) / EQ.bikeDp)} km</small>` : ""}</span></li>`; })).join("");
  const empty = st === "next" ? "La semaine n'a pas commencé." : !tracked ? (isGuest() ? "Tes sorties s'afficheront ici une fois ta montre ou Strava connectée." : "Strava pas encore synchronisé.") : "Aucune sortie pour l'instant.";
  const done = `<div class="dn-head"><b>${fr1(km)}</b> / ${tgt} km${p.type !== "velo" && (q.dp >= .5 || q.bike >= .5) ? " équivalents" : ""}${longDone ? ` · plus longue ${hT(longDone)}${longPlan ? " sur " + hT(longPlan) + " prévues" : ""}` : ""}</div>
    <div class="dn-bar"><i style="width:${pct}%"></i></div>${p.type !== "velo" && (q.dp >= .5 || q.bike >= .5) ? `<div class="eq-l">${eqHtml(q)}</div>` : ""}${doneList ? `<ul class="dn">${doneList}</ul>` : `<div class="sub">${empty}</div>`}`;
  const js = weekJudgements(p, x);
  const jHtml = js.length ? `<section class="wd-blk wd-races"><h4>${icon("flag")}Courses cette semaine</h4>${js.map(j => `<div class="tune-r"><div class="tune-top"><div class="tune-n"><strong>${esc(j.r.name)}</strong><span class="sub">${[DAYSL[(pd(j.r.date).getDay() + 6) % 7], j.r.distance].filter(Boolean).map(x => `<span class="nw">${esc(x)}</span>`).join(" · ")}</span></div>${j.tune && j.tune.can ? tuneSeg(j.r.id, j.tune.mode, j.tune.sug, "data-retune") : ""}</div><div class="tune-tip"><span class="lv lv-${j.level}">${LV[j.level]}</span> ${esc(j.tip)}</div></div>`).join("")}</section>` : "";
  const paces = px ? `<details class="wd-paces"><summary>${icon("gauge")}Tes allures pour cette semaine</summary><ul>${px.split(" · ").map(s => `<li>${esc(s)}</li>`).join("")}</ul></details>` : objType(p) === "velo" ? "" : `<div class="plan-alert pace-miss">${icon("gauge")}<div><b>Tes allures ne sont pas encore connues</b><span>Pour afficher ton allure de footing, de sortie longue, de seuil ou de fractionné, entre un de tes chronos récents sur 5 km, 10 km, semi ou marathon. Gary s'en sert comme repère pour tout le reste.</span></div><button type="button" class="btn ghost" data-goto-refs>Entrer mes chronos</button></div>`;
  const when = st === "next" ? "À venir" : st === "now" ? "Semaine en cours" : "Semaine terminée";
  return `<div class="wdet">${jHtml}
    <section class="wd-blk wd-plan"><h4>${icon("list")}Au programme<span class="wd-meta">${a.getDate()} ${MON[a.getMonth()]} au ${e.getDate()} ${MON[e.getMonth()]} · ${esc(x.phase)} · ${tgt} km</span></h4>${prog}${paces}</section>
    <section class="wd-blk wd-done wd-${st}"><h4>${icon(st === "next" ? "calendar" : "check")}${st === "next" ? "Fait" : "Fait"}<span class="wd-meta">${when}</span></h4>${done}</section>
    <div class="wd-act"><button type="button" class="btn ghost" data-editweek="${esc(x.id)}">Modifier cette semaine</button></div></div>`;
}
function renderPlan() {
  renderPlan0(); const p = curPlan(), t = $("planTop"); if (p && t) { const a = planAlert(p); if (a) t.insertAdjacentHTML("afterbegin", a); }
}
function renderPlan0() {
  const ps = DATA.plans || [];
  $("planSel").innerHTML = ps.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("") || `<option>Aucun plan</option>`;
  const p = curPlan();
  $("editPlanBtn").hidden = !p;
  $("planWeeks").closest("section").hidden = !p; $("planSel").hidden = !ps.length;
  if (!p) { $("planTop").innerHTML = DATA.free ? freeCard() + `<div class="card empty">Une course te tente ? Ajoute la dans Courses, puis crée ton plan dans Outils.</div>` : `<div class="card empty">Aucun plan. Crée en un depuis l'onglet Outils.</div>`; $("planWeeks").innerHTML = ""; $("planReview").innerHTML = ""; return; }
  $("planSel").value = p.id;
  const W = p.weeks.slice().sort((a, b) => a.start.localeCompare(b.start));
  const m0 = monday(today()).getTime();
  const cur = W.findIndex(w => pd(w.start).getTime() === m0);
  if (UI.openWeek === undefined) UI.openWeek = cur >= 0 ? W[cur].id : null;
  const race = races().find(r => r.id === p.race);
  const w = cur >= 0 ? W[cur] : (today() < pd(W[0].start) ? W[0] : null);
  if (w) {
    const q = weekEq(w.start, p.type), done = q.total, tgt = +w.km || 0, pct = tgt ? Math.min(100, done / tgt * 100) : 0;
    const a = pd(w.start), e = new Date(a); e.setDate(e.getDate() + 6); const jd = race ? daysTo(race.date) : null;
    $("planTop").innerHTML = `<div class="wk-now"><div class="lab">${cur >= 0 ? "Cette semaine · " + esc(w.label) + " sur " + W.length : "Le plan commence le " + fmtD(w.start)}${jd != null && jd >= 0 ? " · " + (race ? esc(race.short || race.name) : "") + " " + (jd > 60 ? "dans " + Math.floor(jd / 7) + " semaines" : "J-" + jd) : ""}</div><h3>${esc(w.phase)} · ${tgt} km visés</h3><div class="bar"><i style="width:${pct.toFixed(0)}%"></i></div><div class="fig"><span>${hasActs() ? (p.type === "velo" ? fr1(done) + " km roulés" : fr1(done) + (q.dp >= .5 || q.bike >= .5 ? " km équivalents" : " km courus")) : isGuest() ? "Tes km apparaîtront ici une fois ta montre branchée" : "Strava pas encore synchronisé"}</span><span>du ${a.getDate()} ${MON[a.getMonth()]} au ${e.getDate()} ${MON[e.getMonth()]}</span></div>${hasActs() && p.type !== "velo" && (q.dp >= .5 || q.bike >= .5) ? `<div class="eq-l">${eqHtml(q)}</div>` : ""}</div><div class="wk-detail"><div class="blk"><b>${icon("sun")}Week end</b>${esc(w.weekend)}</div><div class="blk"><b>${icon("calendar")}En semaine</b>${esc(w.week)}</div>${w.paces ? `<div class="blk"><b>${icon("gauge")}Tes allures</b>${esc(w.paces.split(" · ").slice(0, 2).join(" · "))}</div>` : ""}</div>`;
  } else $("planTop").innerHTML = `<div class="card">Ce plan est terminé.</div>`;
  renderReview(p);
  const maxKm = Math.max(...W.map(x => +x.km || 0), 1);
  const rc = races().find(r => r.id === p.race), w0 = pd(W[0].start), wl = pd(W[W.length - 1].start);
  const nPast = W.filter((x, i) => pd(x.start).getTime() < m0 && i !== cur).length;
  $("planWeeks").innerHTML = `<div class="tl-cap tl-start">${icon("run")}<b>Début de la prépa</b> · ${w0.getDate()} ${MON[w0.getMonth()]}${nPast ? ` · ${nPast} semaine${nPast > 1 ? "s" : ""} passée${nPast > 1 ? "s" : ""}` : ""}</div>` + W.map((x, i) => {
    const a = pd(x.start), past = a.getTime() <= m0, done = past && hasActs() ? weekEq(x.start, p.type).total : null, tgt = +x.km || 0, open = UI.openWeek === x.id;
    const gone = a.getTime() < m0 && i !== cur, last = i === W.length - 1;
    const st = gone ? "tl-past" : i === cur ? "tl-cur" : "tl-next";
    if (gone && !open) return `<div class="wrow tl ${st} mini" data-week="${esc(x.id)}" role="button" tabindex="0" aria-expanded="false"><div class="mini-l"><b>${esc(x.label)}</b> · ${a.getDate()} ${MON[a.getMonth()]} · ${esc(x.phase)}</div><div class="mini-r">${done != null ? done.toFixed(0) + " / " : ""}${tgt} km</div></div>`;
    return `<div class="wrow tl ${st} ${last ? "tl-end" : ""} ${i === cur ? "cur" : ""}" data-week="${esc(x.id)}" role="button" tabindex="0" aria-expanded="${open}"><div><div class="wn">${esc(x.label)} ${open ? "▾" : "▸"}</div><div class="wd">${a.getDate()} ${MON[a.getMonth()]}</div></div><span class="ph phc ph-${esc(x.phase)}">${esc(x.phase)}</span><div class="ses">${weekJudgements(p, x).map(j => `<span class="lv lv-${j.level}">${esc(j.r.short || j.r.name)}</span> `).join("")}${esc(x.weekend)}<small>${esc(x.week)}${x.bike ? " · " + esc(x.bike) : ""}</small></div><div class="kmc"><b>${done != null ? done.toFixed(0) + " / " : ""}${tgt} km</b><div class="trk"><i style="width:${done != null ? Math.min(100, done / maxKm * 100) : 0}%"></i></div></div>${open ? weekDetail(p, x) : ""}</div>`;
  }).join("") + `<div class="tl-cap tl-finish">${icon("flag")}<b>Arrivée</b> · ${esc(rc ? rc.name : "course objectif")}${rc && rc.date ? " · " + fmtD(rc.date) : ""}</div>`;
}
$("planSel").onchange = () => { UI.plan = $("planSel").value; UI.openWeek = undefined; saveUI(); renderPlan(); };
function openPlanEdit() {
  const p = curPlan(); if (!p) return;
  sheet = { kind: "plan", id: p.id };
  $("sheetTitle").innerHTML = icon("pencil") + "Modifier le plan";
  const P = Object.assign({ gRace: p.race, gType: objType(p), gGoal: (p.goal && p.goal.mode) || "finisher", gAmb: (p.goal && p.goal.amb) || "realiste", gStart: p.weeks[0].start, gRuns: "", gNow: "", gTarget: "", gCross: "", gTune: "" }, p.params || {});
  if (P.gCross === "" && P.gBike && P.gBike !== "none") P.gCross = "bike";
  const sel = (id, lab) => `<label>${lab}<select id="f-${id}">${$(id).innerHTML.replace(/ selected/g, "").replace(/ \([^)]*\)</g, "<")}</select></label>`;
  const inp = (id, lab, type, ph) => `<label>${lab}<input type="${type}" id="f-${id}" placeholder="${ph || "Auto"}"></label>`;
  $("sheetBody").innerHTML = field("pname", "Nom du plan", "text", p.name)
    + sel("gRace", "Course objectif") + sel("gType", "Type") + sel("gRuns", "Sorties par semaine")
    + sel("gGoal", "Objectif") + sel("gAmb", "Ambition (chrono)") + inp("gTarget", "Temps cible (chrono, facultatif)", "text", "Ex. 1:55:00")
    + `<div class="two">${inp("gNow", "Km actuels par semaine", "number")}${inp("gStart", "Début du plan", "date")}</div>`
    + $("gCross").closest("fieldset").outerHTML.replace(/id="gCross"/, 'id="f-gCross"').replace(/data-for="gCross"/g, 'data-for="f-gCross"')
    + `<input type="hidden" id="f-gTune"><label class="check"><input type="checkbox" id="f-regen" checked>Régénérer les semaines avec ces réglages</label><div class="sub">Les semaines que tu as modifiées à la main seront remplacées. Décoche pour ne changer que le nom.</div>`;
  GEN.forEach(id => { const el = $("f-" + id); if (el) el.value = P[id] ?? ""; }); syncCross("f-gCross");
  showSheet(true); $("delBtn").textContent = "Supprimer le plan";
}
$("editPlanBtn").onclick = openPlanEdit;
$("newPlanBtn").onclick = () => { location.hash = "#outils"; setTimeout(() => $("gRace").focus(), 50); };

/* ---------- Strava : écran ---------- */
function bars(el, items, aria) {
  const W = 720, H = 220, L = 34, B = 26, T = 22, n = items.length, bw = (W - L - 6) / n;
  const max = Math.max(40, ...items.map(i => Math.max(i.v, i.goal || 0))); const step = max > 80 ? 20 : 10; const top = Math.ceil(max / step) * step;
  let g = "";
  for (let v = 0; v <= top; v += step) { const y = H - B - (v / top) * (H - B - T); g += `<line x1="${L}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${L - 8}" y="${y + 4}" text-anchor="end">${v}</text>`; }
  items.forEach((it, i) => {
    const x = L + 6 + i * bw, h = (it.v / top) * (H - B - T), y = H - B - h;
    if (it.goal) { const gy = H - B - (it.goal / top) * (H - B - T); g += `<line x1="${x + bw * .12}" x2="${x + bw * .88}" y1="${gy}" y2="${gy}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 3" opacity=".5"/>`; }
    if (h > 0) g += `<rect style="--i:${i}" x="${x + bw * .18}" y="${y}" width="${bw * .64}" height="${h}" rx="5" fill="${it.c}"><title>${esc(it.tip)}</title></rect><text class="val" x="${x + bw / 2}" y="${y - 6}" text-anchor="middle">${Math.round(it.v)}</text>`;
    if (i % (n > 12 && W < 500 ? 2 : 1) === 0) g += `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${esc(it.lab)}</text>`;
  });
  el.innerHTML = `<svg class="${FRESH() ? "grow" : ""}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(aria)}">${g}</svg>`;
}
const chrono = a => (a.race && a.el) ? a.el : a.sec;
// Records : on prend le « meilleur effort » calculé par Strava sur la distance exacte (42,195 km, 21,1 km…),
// pas le temps total de la sortie, qui compte les mètres en trop. En attendant le détail Strava, estimation au prorata, marquée ≈.
const RECS = [["Marathon", 42.195, "Marathon", "award"], ["Semi", 21.0975, "Half-Marathon", "award"], ["10 km", 10, "10k", "bolt"], ["5 km", 5, "5k", "wind"]];
const bestOf = (a, key) => { const b = (ACTS.be || {})[a.id]; if (!b) return null; const e = b.find(x => x.name === key); return e ? e.sec : 0; };
function recFor(all, d, key) {
  // Un meilleur effort Strava compte même si le GPS a mesuré un peu moins que la distance ; l'estimation, elle, demande la distance complète
  const c = all.filter(a => chrono(a) > 0 && (bestOf(a, key) > 0 || (a.type !== "TrailRun" && a.km >= d * 0.985)));
  const est = a => (a.race && a.el ? a.el : a.sec) * d / a.km;
  const cand = c.map(a => { const b = bestOf(a, key); return { a, t: b || est(a), exact: !!b }; }).filter(x => x.t);
  cand.sort((x, y) => x.t - y.t);
  return { best: cand[0], toFetch: c.map(a => ({ a, t: est(a) })).sort((x, y) => x.t - y.t).slice(0, 4).map(x => x.a).filter(a => !(ACTS.be || {})[a.id]) };
}
let beBusy = false;
async function fetchBest(list) {
  if (beBusy || !hasServer() || !list.length || ACTS.cacheMode) return; beBusy = true;
  ACTS.be = ACTS.be || {}; let n = 0;
  for (const a of list.slice(0, 8)) { try { const r = await api("/strava/activity?id=" + encodeURIComponent(a.id)); if (r.body && r.body.best_efforts) { ACTS.be[a.id] = r.body.best_efforts; n++; } } catch (e) { if (e.status === 404) break; } }
  beBusy = false; if (n) { save(K.acts, ACTS); renderFame(); }
}
function renderFame() {
  const all0 = [...new Map([...(ACTS.fame || []), ...runs()].map(a => [a.id, a])).values()];
  const pool0 = all0.filter(notable);
  // Filtre par année : « Tout » ou une année précise
  const years = [...new Set(all0.map(a => String(a.date).slice(0, 4)))].filter(Boolean).sort().reverse();
  const Y = years.includes(UI.fameYear) ? UI.fameYear : "all";
  $("fameYears").innerHTML = [["all", "Tout"], ...years.map(y => [y, y])].map(([k, l]) => `<button type="button" class="chip" data-fyear="${k}" aria-pressed="${Y === k}">${l}</button>`).join("");
  const inY = a => Y === "all" || String(a.date).startsWith(Y);
  const pool = pool0.filter(inY), all = all0.filter(inY);
  const card = (a, big, extra) => { const d = pd(a.date); return `<div class="fame-it"><b>${esc(a.name)}</b> ${vos(a.id)}<span>${d ? d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear() : ""} · ${a.km.toFixed(1).replace(".", ",")} km${a.dplus >= 300 ? " · " + Math.round(a.dplus) + " m D+" : ""}${extra ? " · " + extra : ""}</span></div>`; };
  let need = [];
  if (Y === "all") noteRecords(RECS.map(([l, d, key]) => [l, d, key, recFor(all, d, key).best]));
  const recs = RECS.map(([l, d, key, e]) => { const R = recFor(all, d, key); need = need.concat(R.toFetch); const x = R.best; return x ? `<div class="rec"><span class="rl">${icon(e)}${l}</span><span class="rt">${x.exact ? "" : "≈ "}${hms(x.t)}</span><span class="rs">${pace(x.t / d)} /km · ${pd(x.a.date).getFullYear()} · ${esc(x.a.name)}</span>${vos(x.a.id)}</div>` : `<div class="rec off"><span class="rl">${icon(e)}${l}</span><span class="rs">Pas encore de chrono</span></div>`; }).join("");
  setTimeout(() => fetchBest([...new Map(need.map(a => [a.id, a])).values()]), 0);
  const longest = [...pool].sort((a, b) => b.km - a.km)[0], climb = [...pool].sort((a, b) => b.dplus - a.dplus)[0];
  const top = all.filter(a => a.type !== "TrailRun" && a.km >= 5 && a.km <= 43.5 && chrono(a) > 0).map(a => ({ a, eq: chrono(a) * Math.pow(42.195 / a.km, 1.06) })).sort((x, y) => x.eq - y.eq);
  const seen = new Set(), top3 = top.filter(x => !seen.has(x.a.id) && seen.add(x.a.id)).slice(0, 3);
  const epic = [...pool].sort((a, b) => (b.km + b.dplus / 100) - (a.km + a.dplus / 100)).slice(0, 3);
  const races = pool.filter(a => a.race).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  if (!all.length) { $("fame").innerHTML = `<div class="empty">${all0.length ? "Aucune sortie marquante cette année là." : "Synchronise Strava pour remplir ton Mur des records."}</div>`; return; }
  $("fame").innerHTML = `<div class="recs">${recs}${longest ? `<div class="rec"><span class="rl">${icon("ruler")}Plus longue</span><span class="rt">${longest.km.toFixed(1).replace(".", ",")} km</span><span class="rs">${esc(longest.name)}</span>${vos(longest.id)}</div>` : ""}${climb && climb.dplus > 0 ? `<div class="rec"><span class="rl">${icon("mountain")}Plus gros D+</span><span class="rt">${Math.round(climb.dplus)} m</span><span class="rs">${esc(climb.name)}</span>${vos(climb.id)}</div>` : ""}</div>
  <div class="fame-cols"><div><h4>${icon("award")}Top 3 de tes perfs</h4><div class="sub" style="margin-bottom:6px">Comparées en équivalent marathon (formule de Riegel)</div>${top3.map((x, i) => `<div class="podium p${i + 1}"><span class="pn">${i + 1}</span>${card(x.a, true, hms(chrono(x.a)) + " · vaut " + hms(x.eq) + " sur marathon")}</div>`).join("") || `<div class="sub">Pas encore de course sur route.</div>`}</div>
  <div><h4>${icon("mountain")}Tes épopées</h4><div class="sub" style="margin-bottom:6px">Les plus longues et les plus dures</div>${epic.map(a => card(a, false, hms(chrono(a)))).join("")}</div></div>
  ${races.length ? `<details class="g"><summary>${icon("flag")}Toutes tes courses Strava (${races.length})</summary><div style="padding:0 12px 12px">${races.map(a => card(a, false, hms(chrono(a)))).join("")}</div></details>` : ""}
  ${/≈/.test(recs) ? `<div class="sub" style="margin-top:10px">≈ : temps estimé au prorata de la distance, en attendant le meilleur effort calculé par Strava${hasServer() ? "" : " (il faut ton serveur)"}.</div>` : ""}
  ${ACTS.fameAt ? `<div class="sub" style="margin-top:10px">Historique complet parcouru le ${new Date(ACTS.fameAt).toLocaleDateString("fr-FR")}.</div>` : `<div class="note" style="margin-top:12px">Pour l'instant, seuls tes 13 derniers mois sont pris en compte. <button type="button" class="btn ghost" id="fameBuild">Remonter tout mon historique Strava</button></div>`}`;
}
function renderTraining() {
  renderFame();
  const rs = runs();
  $("stravaNote").innerHTML = !corosOK() ? `<div class="note">Strava se branche via ton serveur personnel : voir l'onglet Réglages et le guide d'installation.</div>` : !ACTS.at ? `<div class="note">Aucune sortie chargée pour l'instant. Va dans Réglages, connecte Strava puis « Mettre à jour mes sorties ».</div>` : `<div class="sub">Dernière mise à jour : ${new Date(ACTS.at).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</div>`;
  const m0 = monday(today());
  const wk = rs.filter(r => pd(r.date) >= m0).reduce((s, r) => s + r.km, 0);
  const d28 = new Date(today() - 28 * 864e5); const k28 = rs.filter(r => pd(r.date) >= d28).reduce((s, r) => s + r.km, 0);
  const y0 = new Date(today().getFullYear(), 0, 1); const ytd = rs.filter(r => pd(r.date) >= y0).reduce((s, r) => s + r.km, 0);
  const long = rs.filter(r => pd(r.date) >= d28).reduce((m, r) => Math.max(m, r.km), 0);
  // Un seul chiffre fort, les autres en ligne discrète
  $("trainKpis").innerHTML = `<div class="kpi hero-kpi"><div class="v">${fr1(wk)}<small> km</small></div><div class="l">courus cette semaine</div><div class="kpi-line"><span><b>${Math.round(k28)}</b> km sur 4 semaines</span><span><b>${Math.round(ytd)}</b> km en ${today().getFullYear()}</span><span><b>${fr1(long)}</b> km, plus longue sortie (4 sem.)</span></div></div>`;
  const p = curPlan(); const goals = {}; if (p) p.weeks.forEach(w => goals[w.start] = +w.km || 0);
  const weeks = []; for (let i = 15; i >= 0; i--) { const a = new Date(m0); a.setDate(a.getDate() - 7 * i); weeks.push(a); }
  bars($("weekChart"), weeks.map((a, i) => { const q = weekEq(iso(a)), v = q.total; return { v, lab: a.getDate() + "/" + (a.getMonth() + 1), c: i === 15 ? "var(--accent)" : "var(--todo)", goal: goals[iso(a)] || 0, tip: `Semaine du ${a.getDate()} ${MON[a.getMonth()]} : ${fr1(v)} km équivalents (${eqTxt(q)})${goals[iso(a)] ? ", " + goals[iso(a)] + " km visés" : ""}` }; }), "Km équivalents par semaine (course, D+ et vélo)");
  $("recent").innerHTML = rs.length ? `<table><thead><tr><th>Date</th><th>Sortie</th><th class="r">Km</th><th class="r">Allure</th><th class="r">D+</th></tr></thead><tbody>${rs.slice(0, 12).map(r => { const d = pd(r.date); return `<tr><td>${d.getDate()} ${MON[d.getMonth()]}</td><td>${esc(r.name)} ${vos(r.id)}</td><td class="r">${fr1(r.km)}</td><td class="r">${pace(r.sec / r.km)}</td><td class="r">${Math.round(r.dplus)}</td></tr>`; }).join("")}</tbody></table>` : `<div class="empty">Pas encore de sorties.</div>`;
  const shoes = (ACTS.shoes || []).filter(s => !s.retired).sort((a, b) => b.km - a.km);
  $("shoes").innerHTML = shoes.length ? shoes.map(s => `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;margin-bottom:12px"><span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.name)}</span><b>${Math.round(s.km)} km</b><div class="trk" style="grid-column:1/-1;height:9px"><i style="width:${Math.min(100, s.km / 1500 * 100)}%;background:${s.km > 1000 ? "var(--wait)" : "var(--ok)"}"></i></div></div>`).join("") : `<div class="empty">Les chaussures arrivent avec la synchro Strava.</div>`;
}

/* ---------- Outils ---------- */
const ADJ = [{ k: "nofrac", l: "Pas de fractionné", f: 1.02 }, { k: "nolong", l: "Pas de sortie longue > 25 km", f: 1.03 }, { k: "sick", l: "Malade ou fatigué", f: 1.04 }];
// Équivalent 10 km des chronos saisis à la main (5 km, 10 km, semi, marathon), le meilleur des quatre
const livePaces = p => { const t = objType(p); if (t === "velo") return ""; const mode = (p.goal && p.goal.mode) || "finisher"; return pacesText(goalPaces(t, mode, null, null), t, mode); };
function refsT10() { const R = DATA.refs || {}; const v = Object.keys(R).map(d => { const s = parseTime(R[d]); return s > 0 ? s * Math.pow(10 / +d, +d > 21.1 ? 1.08 : 1.06) : 0; }).filter(Boolean); return v.length ? Math.min(...v) : null; }
// Temps prédit sur une distance à partir des meilleures sorties route des 90 derniers jours (formule de Riegel)
function predictSec(d) {
  const lim = today() - 90 * 864e5;
  const ef = runs().filter(r => pd(r.date) >= lim && r.km >= 5 && r.km <= 43 && r.type !== "TrailRun" && r.sec > 0);
  if (!ef.length) return null;
  const k = d > 42.2 ? 1.15 : d > 21.1 ? 1.08 : 1.06;
  const best = ef.map(r => r.sec * Math.pow(d / r.km, k)).sort((a, b) => a - b).slice(0, 3);
  return best.reduce((s, x) => s + x, 0) / best.length;
}
const goalKm = (r, type) => type === "semi" ? 21.0975 : type === "marathon" ? 42.195 : (raceKm(r) || null);
const AMB = { prudent: [1.03, "Prudent"], realiste: [1, "Réaliste"], ambitieux: [0.97, "Ambitieux"] };
// Allures d'entraînement dérivées d'un temps objectif (route) ou de la forme actuelle (trail, finisher)
function goalPaces(type, mode, targetSec, D) {
  let t10;
  if (mode === "chrono" && targetSec && D && type !== "trail") t10 = targetSec * Math.pow(10 / D, 1.06);
  else t10 = predictSec(10) || refsT10();
  if (!t10) return null;
  const at = d => t10 * Math.pow(d / 10, d > 21.1 ? 1.08 : 1.06) / d; // allure en s/km
  const pM = at(42.195);
  return { p5: at(5), p10: at(10), pSeuil: at(15), pSemi: at(21.0975), pM, foot: [pM * 1.15, pM * 1.28], long: [pM * 1.10, pM * 1.20] };
}
const pr = (a, b) => pace(a) + (b ? " à " + pace(b) : "") + " /km";
function pacesText(P, type, mode) {
  if (!P) return "";
  const out = ["Footing : " + pr(P.foot[0], P.foot[1]), "Sortie longue : " + pr(P.long[0], P.long[1])];
  if (type === "trail") { out.push("Côtes et seuil : effort de " + pr(P.pSeuil) + " sur le plat, au souffle en montée"); out.push("Le jour J : au temps et à la sensation, pas à l'allure"); }
  else {
    out.push("Seuil : " + pr(P.pSeuil)); out.push("Fractionné court : " + pr(P.p5) + " (allure 5 km)");
    if (mode === "chrono") out.push("Allure course : " + pr(type === "semi" ? P.pSemi : P.pM));
    else out.push("Le jour J : pars sur " + pr((type === "semi" ? P.pSemi : P.pM) * 1.05) + " et accélère seulement si tout va bien après la mi course");
  }
  return out.join(" · ");
}
const REFS = [[5, "5 km", "hh:mm:ss"], [10, "10 km", "hh:mm:ss"], [21.0975, "Semi", "hh:mm:ss"], [42.195, "Marathon", "hh:mm:ss"]];
function renderPredict() {
  $("predAdj").innerHTML = ADJ.map(a => `<button type="button" class="chip" data-adj="${a.k}" aria-pressed="${!!UI.adj[a.k]}">${a.l}</button>`).join("");
  const R = DATA.refs || {};
  if (!$("predRefs").contains(document.activeElement)) $("predRefs").innerHTML = `<div class="refs-h">Tes derniers chronos (facultatif, ceux que tu connais)</div><div class="refs-err" id="refsErr" role="alert" hidden></div>` + REFS.map(([d, l, ph]) => `<label>${l}<input type="text" inputmode="numeric" data-time data-ref="${d}" placeholder="${ph}" value="${esc(toMask(R[d] || ""))}"></label>`).join("");
  const refs = REFS.map(([d, l]) => ({ km: d, l, sec: parseTime(R[d] || "") })).filter(r => r.sec > 0);
  const lim = today() - 90 * 864e5;
  const efforts = runs().filter(r => pd(r.date) >= lim && r.km >= 5 && r.km <= 43 && r.type !== "TrailRun" && r.sec > 0);
  if (!efforts.length && !refs.length) { $("preds").innerHTML = `<div class="empty" style="grid-column:1/-1">${isGuest() ? "Indique un chrono récent ci dessus (ton dernier 5 ou 10 km par exemple) pour voir tes prédictions." : "Indique un chrono récent ci dessus, ou synchronise Strava."}</div>`; return; }
  const targets = [[5, "5 km"], [10, "10 km"], [21.0975, "Semi"], [42.195, "Marathon"], [80, "80 km (plat)"], [100, "100 km"]];
  const f = ADJ.reduce((m, a) => m * (UI.adj[a.k] ? a.f : 1), 1);
  const kOf = d => d > 42.2 ? 1.15 : d > 21.1 ? 1.08 : 1.06;
  $("preds").innerHTML = targets.map(([d, l]) => {
    let t, src = "";
    if (refs.length) {
      const r = refs.slice().sort((a, b) => Math.abs(Math.log(a.km / d)) - Math.abs(Math.log(b.km / d)))[0];
      t = r.sec * Math.pow(d / r.km, kOf(d)) * f; src = Math.abs(r.km - d) < 0.1 ? "ton chrono" : "d'après ton " + r.l;
    } else {
      const preds = efforts.map(r => r.sec * Math.pow(d / r.km, kOf(d))).sort((a, b) => a - b);
      const best = preds.slice(0, 3); t = best.reduce((s, x) => s + x, 0) / best.length * f;
    }
    return `<div class="pt"><div class="k">${l}</div><div class="v">${hms(t)}</div><div class="p">${pace(t / d)} /km</div>${src ? `<div class="src">${src}</div>` : ""}</div>`;
  }).join("");
}
document.addEventListener("change", e => { const el = e.target.closest && e.target.closest("[data-ref]"); if (!el) return; const v = fixTime(el.value.trim(), +el.dataset.ref); el.value = v; if (v && !(parseTime(v) > 0)) { el.value = (DATA.refs || {})[el.dataset.ref] || ""; el.classList.add("err"); const m = $("refsErr"); m.textContent = "« " + v + " » n'est pas un temps : tape les chiffres, par exemple 004830 pour 48:30."; m.hidden = false; setTimeout(() => { el.classList.remove("err"); m.hidden = true; }, 5000); return; } DATA.refs = Object.assign({}, DATA.refs, { [el.dataset.ref]: v }); if (!v) delete DATA.refs[el.dataset.ref]; persist(true); el.blur(); renderPredict(); });
function renderPaceCalc() {
  const d = parseFloat(String($("pcDist").value).replace(",", ".")), t = parseTime($("pcTime").value);
  if (!(d > 0) || !(t > 0)) { $("pcOut").innerHTML = "Indique une distance et un temps (par exemple 3:45:00)."; return; }
  const p = t / d; const step = d > 30 ? 5 : d > 12 ? 2.5 : 1; let rows = "";
  for (let k = step; k < d; k += step) rows += `<tr><td>Km ${fr1(k).replace(",0", "")}</td><td class="r">${hms(p * k)}</td></tr>`;
  rows += `<tr><td><b>Arrivée</b></td><td class="r"><b>${hms(t)}</b></td></tr>`;
  $("pcOut").innerHTML = `<div class="big">${pace(p)} /km</div><div class="sub">${(3600 / p).toFixed(1).replace(".", ",")} km/h</div><div class="tablewrap" style="margin-top:8px"><table><tbody>${rows}</tbody></table></div>`;
}
// Volumes proposés : forme actuelle (Strava, 4 dernières semaines), objectif, et temps disponible
function autoVolumes(race, type, n, mode) {
  let sum = 0, wk = 0;
  for (let i = 1; i <= 4; i++) { const m = monday(today()); m.setDate(m.getDate() - 7 * i); const k = weekRuns(iso(m)).reduce((s, r) => s + r.km, 0); sum += k; wk++; }
  const strava = hasActs() && sum > 0;
  const D = raceKm(race) || (type === "semi" ? 21.1 : type === "marathon" ? 42.2 : 50);
  let now = strava ? Math.round(sum / wk) : (type === "semi" ? 25 : type === "marathon" ? 35 : 40);
  const fin = mode === "finisher";
  // Pic visé selon l'épreuve
  // Repères : Higdon (marathon débutant ~64 km, intermédiaire ~80 km), Pfitzinger (plan le plus léger 88 km), plans 100 km de 10 à 13 h par semaine.
  // Au moins 30 km par semaine avant un marathon : en dessous, le risque de blessure double (Rasmussen et al., 2013).
  let target = type === "semi" ? (fin ? 35 : 45) : type === "marathon" ? (fin ? 55 : 70) : D >= 90 ? (fin ? 80 : 95) : D >= 60 ? (fin ? 65 : 75) : (fin ? 45 : 55);
  // Progression prudente : environ 8 % de plus par semaine de construction, au plus
  const build = Math.max(1, n - 3);
  const reach = Math.round(now * Math.pow(1.08, build * 0.75));
  const peak = Math.max(now, Math.min(target, reach));
  let longH = type === "semi" ? (fin ? 1.75 : 2) : type === "marathon" ? (fin ? 3 : 2.75) : Math.min(6, Math.max(3, D / 18));
  longH = Math.round(longH * 4) / 4;
  const why = peak < target ? `Le pic idéal pour cette course serait d'environ ${target} km, mais avec ${n} semaines et ton volume actuel, monter plus haut ferait grimper le risque de blessure.` : `Pic adapté à la course et au temps disponible.`;
  return { now, peak, longH, src: strava ? (ACTS.at ? "moyenne Strava des 4 dernières semaines" : "moyenne de tes sorties importées sur 4 semaines") : "valeur par défaut (synchronise Strava pour un calcul sur tes sorties)", why, target };
}
// Nombre de sorties par semaine : choisi, ou déduit de Strava (moyenne des 4 dernières semaines)
function runsPerWeek() {
  const v = +$("gRuns").value; if (v) return { n: v, auto: false };
  let c = 0; for (let i = 1; i <= 4; i++) { const m = monday(today()); m.setDate(m.getDate() - 7 * i); c += weekRuns(iso(m)).length; }
  const n = hasActs() && c ? Math.min(6, Math.max(3, Math.round(c / 4))) : 4;
  return { n, auto: true, src: hasActs() && c ? "comme ces 4 dernières semaines" : "par défaut" };
}
// Ajuste la semaine type pour tenir en n sorties, sortie longue du week end comprise
const QUAL = /côte|piste|fartlek|seuil|allure|fractionn|footing avec|footing vallonné/i;
function fitRuns(wk, n, phase) {
  if (phase === "Course" || !wk) return wk;
  const items = wk.split(/,\s*/), out = [];
  const qual = items.filter(x => QUAL.test(x));
  const plain = items.find(x => /^\d+ footings?( courts?)?$/i.test(x.trim()));
  const short = plain && /court/i.test(plain);
  let q = qual.slice(0, Math.max(0, n - 2) || (n >= 2 ? 1 : 0));
  if (n <= 2) q = qual.slice(0, 1);
  const f = Math.max(0, n - 1 - q.length);
  if (f) out.push(f + " footing" + (f > 1 ? "s" : "") + (short ? " court" + (f > 1 ? "s" : "") : ""));
  out.push(...q);
  out.push(...items.filter(x => !QUAL.test(x) && x !== plain));
  return out.join(", ");
}
function genWeeks() {
  const race = races().find(r => r.id === $("gRace").value); if (!race || !race.date) return null;
  const type = $("gType").value;
  if (type === "velo") return genBike(race);
  const rd = monday(pd(race.date));
  // Début du plan laissé vide : durée idéale selon l'épreuve, sans commencer avant cette semaine
  const DK = raceKm(race);
  // Durées des plans de référence : semi 12 sem., marathon 18 (Pfitzinger, Higdon), 100 km 20 sem., au delà de 150 km 24 sem.
  const ideal = type === "semi" ? 12 : type === "marathon" ? 18 : DK >= 150 ? 24 : DK >= 60 ? 20 : 16;
  let start = pd($("gStart").value), autoStart = !start;
  if (autoStart) { start = new Date(rd); start.setDate(start.getDate() - 7 * (ideal - 1)); if (start < monday(today())) start = monday(today()); }
  start = monday(start);
  const n = Math.round((rd - start) / (7 * 864e5)) + 1;
  // Champs laissés vides : l'appli propose elle même les valeurs
  const A = autoVolumes(race, type, n, $("gGoal").value);
  const now = +$("gNow").value || A.now, peak = Math.max(A.peak, now), longH = A.longH;
  const RW = runsPerWeek();
  const auto = { runs: RW, start: autoStart, ideal, startDate: iso(start), now: !+$("gNow").value, peak: true, longH: true, src: A.src, why: A.why };
  if (n < 4) return { err: "Il faut au moins 4 semaines avant la course." };
  if (n > 30) return { err: "Plus de 30 semaines : choisis une date de début plus proche." };
  const taper = type === "semi" ? 1 : type === "marathon" ? 2 : 2;
  const build = n - 1 - taper; const peakIdx = build - 1;
  const mode = $("gGoal").value, amb = $("gAmb").value, D = goalKm(race, type);
  const T = (mode === "finisher" && KNOWLEDGE.finisher[type]) || KNOWLEDGE.templates[type];
  const predRace = D && type !== "trail" ? predictSec(D) : null;
  const tv = $("gTarget").value.trim(), typed = tv ? parseTime(fixTime(tv, D)) : NaN;
  const targetSec = mode === "chrono" ? (typed || (predRace ? predRace * AMB[amb][0] : null)) : null;
  const P = goalPaces(type, mode, targetSec, D), paces = pacesText(P, type, mode);
  const weeks = [], longs = [];
  const ULTRA = type === "trail" && DK >= 60;
  // Part maximale de la sortie longue dans la semaine : Daniels conseille 25 à 30 %, les plans débutants (Higdon) montent vers 50 %.
  const SHARE = type === "semi" ? 0.4 : type === "marathon" ? (mode === "finisher" ? 0.5 : 0.45) : ULTRA ? 0.5 : 0.45;
  // Allure de sortie longue pour convertir les heures en km (plus lente en trail)
  const LP = (P ? (P.long[0] + P.long[1]) / 2 : 400) * (type === "trail" ? 1.15 : 1);
  // Plus longue sortie des 30 derniers jours sur Strava : point de départ de la progression
  const lim30 = today() - 30 * 864e5;
  const base30 = Math.max(0, ...runs().filter(r => pd(r.date) >= lim30 && r.sec > 0).map(r => r.sec / 3600));
  for (let i = 0; i < n; i++) {
    const s = new Date(start); s.setDate(s.getDate() + 7 * i);
    let phase, km, longh;
    if (i === n - 1) { phase = "Course"; km = Math.round(peak * .35); longh = 0; }
    else if (i > peakIdx) { const j = i - peakIdx; phase = "Affûtage"; km = Math.round(peak * (j === 1 ? .8 : .6)); longh = longH * (j === 1 ? .65 : .45); }
    else if (i === peakIdx) { phase = "Pic"; km = peak; longh = longH; }
    else {
      const prog = peakIdx > 0 ? i / peakIdx : 1; km = Math.round(now + (peak - now) * prog);
      // Départ : ta sortie la plus longue du mois si elle dépasse le tiers de la cible, puis progression régulière jusqu'au pic
      const l0 = Math.min(longH * 0.9, Math.max(1.25, longH * 0.35, base30)); longh = l0 + (longH - l0) * prog;
      phase = i < peakIdx * .45 ? "Base" : "Construction";
      if (i > 0 && (i + 1) % 4 === 0) { phase = "Allégée"; km = Math.round(km * .7); longh = longh * .7; }
    }
    // Sortie longue plafonnée : une part maximale du volume de la semaine, et jamais plus de 10 % au dessus
    // de la plus longue sortie des 4 semaines précédentes (Frandsen et al., BJSM 2025).
    if (longh > 0) {
      longh = Math.min(longh, SHARE * km * LP / 3600);
      const prev = Math.max(base30, ...longs.slice(-4));
      if (prev > 0) longh = Math.min(longh, prev * 1.1);
      longh = Math.max(0.75, longh);
    }
    const lh = Math.floor(longh * 12 + 1e-6) / 12; longs.push(lh);
    const hTxt = h => { const m = Math.round(h * 60); return m < 60 ? m + " min" : Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : ""); };
    const longTxt = hTxt(lh);
    // Ultra : on enchaîne sur des jambes fatiguées le lendemain (sorties « dos à dos »)
    const b2b = ULTRA && lh >= 2 ? hTxt(Math.max(1, Math.floor(lh * 0.45 * 4) / 4)) : "";
    const tp = T[phase];
    let we = tp.we.replace("{long}", longTxt).replace("{race}", race.name);
    we = we.replace(/\{b2b:([^}]*)\}/, (m, t) => b2b ? t.replace("#", b2b) : "");
    weeks.push({ id: "w" + String(i + 1).padStart(2, "0"), label: "S" + (i + 1), start: iso(s), phase, km, weekend: we, week: fitRuns(tp.wk, RW.n, phase), runs: RW.n, paces });
  }
  // Jugement des autres courses du calendrier, et adaptation des semaines concernées.
  // Chaque course est soit un objectif chrono (le plan s'allège autour), soit une brique de la prépa.
  const notes = [], inPlan = [];
  weeks.forEach((w, i) => { if (w.phase !== "Course") racesInWeek(w.start, race.id).forEach(r => inPlan.push({ r, wi: i, wto: n - 1 - i })); });
  const TU = tuneResolve(inPlan, tuneMap($("gTune").value));
  const soft = ph => ph === "Base" || ph === "Construction" || ph === "Allégée";
  weeks.forEach((w, i) => {
    if (w.phase === "Course") return;
    const wto = n - 1 - i;
    racesInWeek(w.start, race.id).forEach(r => {
      const t = TU[r.id], j = judge(r, wto, w.phase, type, t.mode); notes.push(Object.assign({ week: w.label, tune: t }, j));
      if (j.mode === "rp") {
        const k = tuneKind(r), nx = weeks[i + 1], nx2 = weeks[i + 2], pv = weeks[i - 1];
        const pace = k === "short" ? "allure 10 km" : k === "semi" ? "allure semi" : "allure marathon";
        if (k === "short") {
          w.km = Math.round(w.km * .85);
          w.weekend = j.label + " : objectif chrono, à fond. Pas de sortie longue cette semaine, ou 1h facile le lendemain.";
          w.week = "1 footing avec 2 × 5 min à l'" + pace + " en début de semaine, footings faciles ensuite, rien de dur dans les 3 jours avant la course";
          if (nx && nx.phase !== "Course" && nx.phase !== "Affûtage") nx.week = "2 jours faciles après " + r.name + ", puis " + nx.week;
        } else {
          w.km = Math.round(w.km * (k === "semi" ? .75 : .6));
          w.weekend = j.label + " : objectif chrono, à fond. Mange et bois comme le jour J de l'objectif.";
          w.week = "2 footings faciles, dont 1 avec 3 × 5 min à l'" + pace + " le mardi, repos la veille";
          if (k === "long" && pv && soft(pv.phase)) { pv.km = Math.round(pv.km * .8); pv.weekend = pv.weekend.replace(/\.?$/, ". Sortie longue raccourcie d'un quart : chrono sur " + r.name + " la semaine prochaine."); }
          const rec = (x, f, txt, wk) => { if (!x || x.phase === "Course" || x.phase === "Affûtage") return; if (soft(x.phase)) { x.phase = "Allégée"; x.km = Math.round(x.km * f); x.weekend = txt; x.week = wk; } else x.week = "Début de semaine facile après " + r.name + ", puis " + x.week; };
          rec(nx, k === "semi" ? .75 : .6, "Récupération après " + r.name + " : sortie tranquille de 1h15 maximum", "2 footings faciles, pas de séance dure avant jeudi, vélo libre");
          if (k === "long") rec(nx2, .8, "Reprise : sortie longue tranquille de 1h30 maximum", "2 footings faciles, 1 footing avec quelques lignes droites, renfo, vélo libre");
        }
        return;
      }
      if (j.replaces === "long") w.weekend = j.label + ". " + j.tip;
      else if (j.replaces === "quality") w.week = w.week.replace(/1 séance de (côtes( courtes)?|piste|côtes ou de piste|piste ou d'allure marathon)/, "la course remplace la séance de qualité") + ". Course : " + r.name;
      const nx = weeks[i + 1];
      if (j.recov && nx && (nx.phase === "Base" || nx.phase === "Construction")) {
        nx.phase = "Allégée"; nx.km = Math.round(nx.km * .7);
        nx.weekend = "Récupération après " + r.name + " : sortie tranquille de 1h15 maximum"; nx.week = "2 footings courts, 1 renfo, vélo libre";
      }
    });
  });
  // Activités en plus de la course, cochées par la personne
  const X = new Set(String($("gCross").value || "").split(",").filter(Boolean));
  const BIKE = { "Affûtage": "45 min facile", "Pic": "1h facile, jambes légères", "Allégée": "1h facile" };
  const SWIM = { "Affûtage": "30 min très facile", "Pic": "30 min souple", "Allégée": "45 min, récupération" };
  weeks.forEach(w => {
    w.week = w.week.replace(/\brenfo\b/g, X.has("gym") ? "renfo en salle" : "renfo maison");
    if (!X.has("bike")) w.week = w.week.replace(/, vélo libre/g, "");
    if (w.phase === "Course") return;
    const add = [];
    if (X.has("bike")) add.push("Vélo : " + (BIKE[w.phase] || "1h30 en endurance"));
    if (X.has("swim")) add.push("Piscine : " + (SWIM[w.phase] || "45 min souple"));
    if (add.length) w.bike = add.join(". ");
  });
  return { race, weeks, notes, type, auto, tune: Object.fromEntries(Object.entries(TU).filter(([, t]) => t.can).map(([id, t]) => [id, t.mode])), vol: { now, peak, longH }, goal: { mode, amb, target: targetSec ? Math.round(targetSec) : null, pred: predRace ? Math.round(predRace) : null, D } };
}

/* ---------- Plan vélo (cyclosportive, gran fondo)
   Durée : 8 semaines sous 80 km, 12 semaines de 80 à 130 km (plan sportive British Cycling, 80 à 120 km),
   16 semaines au delà (plans century intermédiaires TrainingPeaks).
   Volume : 4 à 7 h par semaine jusqu'à 120 km, 5 à 10 h au delà (British Cycling).
   Sortie longue : jusqu'à environ 90 % de la distance, 20 à 30 km de plus par semaine au maximum,
   au moins 4 h deux à trois semaines avant les longues épreuves (TrainingPeaks).
   3 semaines de charge puis 1 allégée ; affûtage 1 semaine, 2 au delà de 120 km, volume -30 % en gardant l'intensité. */
function genBike(race) {
  const D = raceKm(race) || 100, mode = $("gGoal").value, chrono = mode === "chrono";
  const v = chrono ? 26 : 23; // km/h moyens pour passer des heures aux km
  const ideal = D < 80 ? 8 : D <= 130 ? 12 : 16;
  const rd = monday(pd(race.date));
  let start = pd($("gStart").value), autoStart = !start;
  if (autoStart) { start = new Date(rd); start.setDate(start.getDate() - 7 * (ideal - 1)); if (start < monday(today())) start = monday(today()); }
  start = monday(start);
  const n = Math.round((rd - start) / (7 * 864e5)) + 1;
  if (n < 4) return { err: "Il faut au moins 4 semaines avant la cyclo." };
  if (n > 30) return { err: "Plus de 30 semaines : choisis une date de début plus proche." };
  const long = D > 120, LP = Math.round(D * 0.9);
  // Fourchette British Cycling, relevée si la sortie longue seule ne laisse pas 3 h pour le reste de la semaine
  const HP = Math.max(long ? (chrono ? 10 : 8) : (chrono ? 7 : 6), Math.round(LP / v + 3));
  // Point de départ : tes heures de vélo des 4 dernières semaines, sinon le bas de la fourchette
  const lim = today() - 28 * 864e5, rec = rides().filter(r => pd(r.date) >= lim);
  const recH = rec.reduce((s, r) => s + (r.sec || 0), 0) / 3600 / 4;
  const H0 = Math.min(HP, rec.length ? Math.max(2, recH) : (long ? 5 : 4));
  const lim30 = today() - 30 * 864e5, base30 = Math.max(0, ...rides().filter(r => pd(r.date) >= lim30).map(r => +r.km || 0));
  const taper = long ? 2 : 1, peakIdx = n - 2 - taper;
  const RWn = runsPerWeek().n, rideN = i => Math.max(2, Math.min(5, $("gRuns").value ? RWn : (i >= 4 ? 4 : 3)));
  const hTxt = h => { const m = Math.round(h * 4) * 15; return m < 60 ? m + " min" : Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : ""); };
  const weeks = [], longs = [];
  const l0 = Math.min(LP * 0.6, Math.max(30, D * 0.4, base30));
  for (let i = 0; i < n; i++) {
    const s = new Date(start); s.setDate(s.getDate() + 7 * i);
    let phase, H, lk;
    if (i === n - 1) { phase = "Course"; H = HP * 0.35; lk = 0; }
    else if (i > peakIdx) { const j = i - peakIdx; phase = "Affûtage"; H = HP * (j === 1 ? 0.7 : 0.5); lk = LP * (j === 1 && taper === 2 ? 0.6 : 0.45); }
    else if (i === peakIdx) { phase = "Pic"; H = HP; lk = LP; }
    else {
      const prog = peakIdx > 0 ? i / peakIdx : 1; H = H0 + (HP - H0) * prog; lk = l0 + (LP - l0) * prog;
      phase = i < peakIdx * 0.45 ? "Base" : "Construction";
      if (i > 0 && (i + 1) % 4 === 0) { phase = "Allégée"; H *= 0.7; lk *= 0.7; }
    }
    if (lk > 0 && phase !== "Allégée" && phase !== "Affûtage") { const prev = Math.max(base30, ...longs.slice(-4)); if (prev > 0) lk = Math.min(lk, prev + 30); }
    lk = lk > 0 ? Math.max(25, Math.round(lk / 5) * 5) : 0; longs.push(lk);
    const N = rideN(i), lh = lk / v, mid = Math.min(2, Math.max(0.75, (H - lh) / Math.max(1, N - 1)));
    const km = Math.round(Math.max(H * v, lk + (N - 1) * mid * v * 0.9));
    const b2b = D >= 150 && lk >= 100 && (phase === "Construction" || phase === "Pic") ? ` Dimanche : 1h facile sur jambes fatiguées.` : "";
    let we, wk;
    const m = hTxt(mid);
    if (phase === "Course") { we = `Jour J : ${race.name}. Pars tranquille, mange toutes les 30 à 45 min, finis fort.`; wk = `2 sorties courtes de 45 min, 1 avec 3 × 2 min vif pour réveiller les jambes`; }
    else {
      we = `Sortie longue : ${lk} km, environ ${hTxt(lh)}, en endurance (tu peux discuter)${phase === "Pic" || phase === "Construction" ? ". Teste ton ravitaillement" : ""}.${b2b}`;
      const extra = N >= 4 ? `, 1 sortie souple de ${hTxt(Math.min(mid, 1))}` : "";
      const extra5 = N >= 5 ? `, 1 sortie endurance de ${m}` : "";
      const q = hTxt(Math.max(1, mid)), q2 = hTxt(Math.max(1.25, mid));
      if (phase === "Base") wk = `1 sortie endurance de ${m}, 1 sortie de ${q} avec 3 × 8 min en tempo${extra}${extra5}`;
      else if (phase === "Construction") wk = `1 sortie de ${q2} avec 2 × 15 min soutenu (quelques mots seulement), 1 sortie endurance de ${m}${extra}${extra5}`;
      else if (phase === "Pic") wk = `1 sortie de ${q2} avec 2 × 20 min soutenu, 1 sortie endurance de ${m}${extra}${extra5}`;
      else if (phase === "Allégée") wk = `2 sorties faciles de ${hTxt(Math.min(mid, 1))}, pas d'intensité`;
      else wk = `1 sortie de 1h avec 3 × 5 min soutenu, 1 sortie facile de 45 min`;
    }
    weeks.push({ id: "w" + String(i + 1).padStart(2, "0"), label: "S" + (i + 1), start: iso(s), phase, km, weekend: we, week: wk, runs: N,
      paces: "Endurance : tu peux discuter. Tempo : respiration marquée. Soutenu (sweet spot, 88 à 93 % de la FTP) : quelques mots seulement." });
  }
  return { race, weeks, notes: [], type: "velo", auto: { runs: { n: rideN(4) }, start: autoStart, ideal, startDate: iso(start), now: true, peak: true, longH: true, src: rec.length ? "tes 4 dernières semaines de vélo" : "estimé, bas de la fourchette British Cycling", why: "" },
    vol: { now: Math.round(H0 * v), peak: Math.round(HP * v), longH: LP / v, longKm: LP, hours: [Math.round(H0 * 10) / 10, HP] }, goal: { mode, D } };
}
function renderGen() {
  const sel = $("gRace"); const keep = sel.value;
  sel.innerHTML = upcoming().map(r => `<option value="${esc(r.id)}">${esc(r.name)} · ${fmtD(r.date)}</option>`).join("");
  if (keep) sel.value = keep;

  const g = genWeeks();
  if (!g) { $("gOut").innerHTML = "Choisis une course avec une date."; return; }
  if (g.err) { $("gOut").innerHTML = esc(g.err); return; }
  const max = Math.max(...g.weeks.map(w => w.km), 1), G = g.goal;
  $("gAmbRow").hidden = G.mode !== "chrono" || g.type === "trail" || g.type === "velo";
  { const vb = g.type === "velo"; $("gNow").closest("label").hidden = vb; $("gCross").closest("fieldset").hidden = vb; }
  let gl = "";
  if (g.type === "velo") gl = `<b>Plan vélo, ${G.mode === "chrono" ? "objectif chrono" : "objectif finir bien"}.</b> De ${g.vol.hours[0]} à ${g.vol.hours[1]} h de vélo par semaine, sortie longue jusqu'à ${g.vol.longKm} km (environ 90 % de la distance), 3 semaines de charge puis 1 allégée, affûtage avant le jour J. Les sources sont dans Guide, Les règles du plan.`;
  else if (G.mode === "finisher") gl = `<b>Objectif finisher.</b> Moins d'intensité, plus de temps sur les pieds : une seule séance de qualité légère par semaine, les sorties longues en endurance, la marche est permise.`;
  else if (g.type === "trail") gl = `<b>Objectif chrono en trail.</b> Le temps dépend trop du terrain et du dénivelé pour une allure cible : le plan ajoute des côtes longues et du seuil. Vise un classement ou un temps de référence d'une édition passée.`;
  else if (G.target) {
    const gap = G.pred ? (G.target / G.pred - 1) * 100 : null;
    const lvl = gap === null ? "warn" : gap < -5 ? "bad" : gap < -2 ? "warn" : "ok";
    gl = `<b>Objectif chrono : ${hms(G.target)}</b> (${pace(G.target / G.D)} /km). ${G.pred ? `Ta forme actuelle prédit ${hms(G.pred)}.` : "Pas assez de sorties Strava récentes pour comparer."} ${gap === null ? "" : `<span class="lv lv-${lvl}">${lvl === "ok" ? "Atteignable" : lvl === "warn" ? "Ambitieux" : "Très ambitieux"}</span> ${gap < -5 ? "Plus de 5 % plus rapide que ta forme actuelle : c'est rarement atteint en un seul plan. Garde le comme objectif B." : ""}`}`;
  } else gl = `<b>Objectif chrono.</b> Indique un temps cible, ou synchronise Strava pour que l'appli le calcule.`;
  const P0 = g.weeks[0].paces, V = g.vol, AU = g.auto;
  const hfmt = h => Math.floor(h) + "h" + (h % 1 ? String(Math.round(h % 1 * 60)).padStart(2, "0") : "");
  $("gNow").placeholder = (isGuest() ? "Estimé : " : "Auto : ") + V.now + " km";
  $("gRuns").options[0].textContent = "Auto : " + AU.runs.n + " par semaine";
  $("gStart").title = AU.start ? "Auto : " + fmtD(AU.startDate) : "";
  const autoTxt = (AU.start || AU.now || AU.peak || AU.longH) ? `<div class="sub" style="margin-top:8px"><b>Calculé pour toi :</b> ${AU.start ? `plan de ${g.weeks.length} semaines${g.weeks.length < AU.ideal ? ` (l'idéal serait ${AU.ideal}, il reste moins de temps)` : ""}, qui démarre le ${fmtD(AU.startDate)}${pd(AU.startDate) > today() ? " ; d'ici là, garde ton rythme actuel et tes autres courses" : ""}. ` : ""}${AU.now ? `Volume actuel ${V.now} km par semaine (${esc(AU.src)}). ` : ""}${AU.peak ? `Semaine la plus chargée : ${V.peak} km. ${esc(AU.why)} ` : ""}${AU.longH ? `Sortie la plus longue ${hfmt(V.longH)}. ` : ""}${AU.runs.auto ? `${AU.runs.n} sorties par semaine, ${esc(AU.runs.src)}.` : ""}</div>` : "";
  const rpW = {}; g.notes.forEach(j => { const m = (j.tune || {}).mode || j.mode; rpW[j.week] = rpW[j.week] === "rp" ? "rp" : m; });
  const last = g.weeks[g.weeks.length - 1], gi = (ic, b, sp) => `<div class="gs-i">${icon(ic)}<div><b>${b}</b><span>${sp}</span></div></div>`;
  let goalI;
  if (g.type === "velo") goalI = gi("target", G.mode === "chrono" ? "Chrono" : "Finir bien", "3 semaines de charge, 1 allégée");
  else if (G.mode === "finisher") goalI = gi("target", "Finir en profitant", "1 séance légère par semaine");
  else if (g.type === "trail") goalI = gi("target", "Côtes et seuil", "pas d'allure cible en trail");
  else if (G.target) { const gap = G.pred ? (G.target / G.pred - 1) * 100 : null; goalI = gi("target", hms(G.target), gap === null ? pace(G.target / G.D) + " /km" : gap < -5 ? "très ambitieux" : gap < -2 ? "ambitieux" : "atteignable"); }
  else goalI = gi("target", "Chrono", "indique un temps cible");
  const sum = `<div class="gsum">${gi("calendar", g.weeks.length + " semaines", "dès le " + fmtD(g.weeks[0].start).replace(/ \d{4}$/, ""))}${g.type === "velo" ? gi("bike", g.vol.hours[0] + " à " + g.vol.hours[1] + " h", "de vélo par semaine") : gi("chart", V.now + " → " + V.peak + " km", "par semaine")}${gi("mountain", g.type === "velo" ? g.vol.longKm + " km" : hfmt(V.longH), "sortie la plus longue")}${goalI}</div>`;
  const bars = `<div class="gbars">${g.weeks.map(w => `<div class="gb" title="${esc(w.label + " · " + w.phase + " · " + w.km + " km")}"><div style="height:${Math.max(6, w.km / max * 100)}%"><i class="gb-bar" style="background:${w.phase === "Pic" ? "var(--accent)" : w.phase === "Course" ? "var(--ok)" : "var(--todo)"};opacity:${w.phase === "Allégée" || w.phase === "Affûtage" ? .5 : 1}"></i>${rpW[w.label] ? `<i class="gb-f gb-${rpW[w.label]}"></i>` : w === last ? `<i class="gb-f gb-goal"></i>` : ""}</div></div>`).join("")}</div><div class="gb-leg"><span><i class="gb-f gb-rp"></i>chrono</span><span><i class="gb-f gb-prep"></i>endurance</span><span><i class="gb-f gb-goal"></i>objectif</span></div>`;
  $("gOut").innerHTML = `${sum}${bars}<details class="gmore"><summary>Le détail du calcul</summary><div class="sub">${gl}</div>${P0 ? `<div class="sub" style="margin-top:6px">${esc(P0)}</div>` : ""}${autoTxt}</details>${tuneBox(g)}`;
}
// Les autres courses pendant le plan : Chrono ou Prépa pour chacune, avec la proposition de Gary
function tuneBox(g) {
  const w0 = pd(g.weeks[0].start), rd = pd(g.race.date), dm = d => d.getDate() + " " + MON[d.getMonth()];
  if (!g.notes.length) return `<div class="cp-none">${icon("flag")}Aucune autre course d'ici ${esc(g.race.name)}.</div>`;
  const rows = g.notes.map(j => { const t = j.tune || {}, d = pd(j.r.date), mode = t.mode || j.mode;
    const ch = t.can ? `<div class="cp-ch" role="group" aria-label="Endurance ou chrono">${[["prep", "sun", "Endurance"], ["rp", "timer", "Chrono"]].map(([v, ic, l]) => `<button type="button" data-tune="${esc(j.r.id)}" data-v="${v}" aria-pressed="${mode === v}">${icon(ic)}${l}</button>`).join("")}</div>`
      : `<div class="cp-ch cp-one"><button type="button" aria-pressed="true" disabled>${icon("sun")}Endurance</button></div>`;
    return `<li class="cp-r cp-${mode}"><i class="cp-dot">${icon(mode === "rp" ? "timer" : "flag")}</i><div class="cp-card">
      <div class="cp-n"><strong>${esc(j.r.name)}</strong><span class="sub">${[dm(d), j.r.distance, j.week].filter(Boolean).map(x => `<span class="nw">${esc(x)}</span>`).join(" · ")}</span></div>
      ${ch}<div class="cp-eff${j.level !== "ok" ? " cp-" + j.level : ""}">${esc(j.eff)}</div>
      ${t.why ? `<div class="cp-reco">${icon("bulb")}<span><b>Reco de Gary :</b> ${t.sug === "rp" ? "chrono" : "endurance"}, ${esc(t.why)}.</span></div>` : ""}</div></li>`; }).join("");
  return `<div class="cp" id="gTuneBox"><div class="cp-h"><b>${g.notes.length} dossard${g.notes.length > 1 ? "s" : ""} pendant ta prépa</b><span class="cp-q">Pour préparer ${esc(g.race.name)}, tu as ${g.notes.length > 1 ? g.notes.length + " autres courses" : "une autre course"} au programme. Que veux-tu en&nbsp;faire&nbsp;?</span><span class="sub"><b>Endurance</b>&nbsp;: tu la cours en EF, elle te sert d'entraînement. <b>Chrono</b>&nbsp;: tu vises ton meilleur temps.</span></div>
    <ol class="cp-line"><li class="cp-s"><i class="cp-dot"></i><span><b>Début</b> · ${dm(w0)}</span></li>${rows}<li class="cp-s cp-end"><i class="cp-dot">${icon("trophy")}</i><span><b>${esc(g.race.name)}</b> · ${dm(rd)}</span></li></ol></div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-tune]"); if (!b) return;
  const m = tuneMap($("gTune").value); m[b.dataset.tune] = b.dataset.v; $("gTune").value = tuneStr(m); buzz(); renderGen();
});
const GEN = ["gRace", "gType", "gNow", "gStart", "gRuns", "gGoal", "gAmb", "gTarget", "gCross", "gTune"];
const readGen = () => Object.fromEntries(GEN.map(id => [id, $(id).value]));
const writeGen = o => GEN.forEach(id => { if (o[id] !== undefined) $(id).value = o[id]; });
$("gSave").onclick = () => {
  const g = genWeeks(); if (!g || g.err) { toast(g ? g.err : "Choisis une course."); return; }
  let id = "plan-" + g.race.id; while ((DATA.plans || []).some(p => p.id === id)) id += "x";
  DATA.plans = (DATA.plans || []).concat([{ id, name: "Plan " + g.race.name, race: g.race.id, type: g.type, goal: g.goal, params: Object.assign(readGen(), { gTune: tuneStr(g.tune || {}) }), weeks: g.weeks }]);
  UI.plan = id; UI.openWeek = undefined; saveUI(); persist(true); location.hash = "#plan"; render(); garyCheer("plan");
};
["pcDist", "pcTime"].forEach(id => $(id).addEventListener("input", renderPaceCalc));
// Curseur de distances toutes prêtes ; la saisie manuelle reste possible dans le champ
const PRESETS = [5, 10, 20, 21.0975, 42.195];
function markPreset() {
  const v = parseFloat(String($("pcDist").value).replace(",", ".")), i = PRESETS.findIndex(x => Math.abs(x - v) < 0.01), r = $("pcRange");
  if (i >= 0) r.value = i;
  r.classList.toggle("off", i < 0);
  r.style.setProperty("--p", (r.value / 4 * 100) + "%");
  document.querySelectorAll(".dslider .ticks span").forEach((t, k) => t.classList.toggle("on", k === i));
}
$("pcRange").addEventListener("input", () => { $("pcDist").value = String(PRESETS[+$("pcRange").value]).replace(".", ","); markPreset(); renderPaceCalc(); });
$("pcDist").addEventListener("input", markPreset);
markPreset();
["gRace", "gType", "gNow", "gStart", "gCross", "gGoal", "gAmb", "gTarget", "gRuns"].forEach(id => $(id).addEventListener("input", renderGen));
$("gRace").addEventListener("change", () => { $("gTune").value = ""; const r = races().find(x => x.id === $("gRace").value); if (r && raceKm(r)) { $("gType").value = objType({ race: r.id }); renderGen(); } });

/* ---------- Guide ---------- */
const exHtml = x => { const an = window.animFor && window.animFor(x.name), pic = an ? window.animSvg(an) : x.fig ? (window.FIGS || {})[x.fig] || "" : ""; return `<div class="ex ${pic ? "" : "nofig"}">${pic ? `<div class="exfig">${pic}</div>` : ""}<div><b>${esc(x.name)}</b> <span class="pill st-a_inscrire">${esc(x.reps)}</span><div class="sub" style="margin-top:4px">${esc(x.cue)}</div></div></div>`; };
function renderGuide() {
  $("guide").innerHTML = KNOWLEDGE.guide.map(s => s.personal && isGuest() ? Object.assign({}, s, { body: [["Conseils perso", GUEST_MSG + "."]] }) : s).map((s, i) => `<details class="g" data-gid="${esc(s.id)}"><summary>${icon(s.ic)}${esc(s.title)}</summary>${s.map ? bodyMapHtml() : ""}${s.intro ? `<p class="sub" style="margin:0 0 12px">${esc(s.intro)}</p>` : ""}${s.exercises ? `<div class="exs">${s.exercises.map(exHtml).join("")}</div>` : ""}${s.body && s.body.length ? `<dl class="kv">${s.body.filter(([, , only]) => !only || races().some(r => new RegExp(only, "i").test(r.name || ""))).map(([k, v, only]) => `<dt data-term="${esc(k)}">${only ? icon("flag") + "Ta course : " : ""}${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : ""}</details>`).join("");
  renderZone();
}
/* Carte du corps : on touche une zone douloureuse, on obtient les exercices maison et salle */
// Redessine seulement le schéma du corps : la rubrique reste ouverte (avant, tout le guide se repliait)
function renderBodyMap() {
  const d = document.querySelector('#guide details[data-gid="corps"]'); if (!d) { renderGuide(); return; }
  const sm = d.querySelector("summary"), open = d.open;
  d.innerHTML = sm.outerHTML + bodyMapHtml(); d.open = open || true;
  if (UI.zone) renderZone();
}
function bodyMapHtml() {
  const B = window.BODY; if (!B) return "";
  const v = UI.bodyView || "front", sx = UI.bodySex === "f" ? "f" : "h";
  return `<div class="bodymap"><div class="bm-fig"><div class="seg" role="tablist"><button type="button" data-bview="front" aria-pressed="${v === "front"}">De face</button><button type="button" data-bview="back" aria-pressed="${v === "back"}">De dos</button></div><div class="bm-row">${window.bodySvg(v, sx)}<div class="bm-list" role="list">${Object.entries(B.zones).filter(([, z]) => z.side === v).map(([k, z]) => `<button type="button" class="bm-z" role="listitem" data-zone="${k}">${esc(z.name)}<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`).join("")}</div></div><div class="sub bm-hint" style="text-align:center">Touche la zone qui te fait mal</div></div><div class="bm-panel" id="zonePanel"></div></div>
  <div class="chips bm-chips">${Object.entries(B.zones).map(([k, z]) => `<button type="button" class="chip" data-zone="${k}" aria-pressed="${UI.zone === k}">${esc(z.name)}</button>`).join("")}</div>
  <details class="g bm-rules"><summary>${icon("ruler")}Les règles du renfo</summary><dl class="kv">${B.rules.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl><div class="sub">Sources : La Clinique du Coureur (fiches « Douleur au genou » et « Stress mécanique »), Major Mouvement (Xavier Dufour, kiné), Fullphysio. À valider avec ton kiné si la douleur persiste.</div></details>`;
}
function renderZone() {
  const B = window.BODY, inSheet = sheet && sheet.kind === "zone", el = inSheet ? $("sheetBody") : $("zonePanel"); if (!B || !el) return;
  const k = UI.zone, z = k && B.zones[k];
  document.querySelectorAll("[data-zone]").forEach(n => { const on = n.dataset.zone === k; n.classList.toggle("on", on); if (n.classList.contains("chip")) n.setAttribute("aria-pressed", on); });
  if (!z) { el.innerHTML = `<div class="bm-empty"><b>Où as tu mal ?</b><span>Choisis une zone sur le schéma ou dans la liste : tu auras les exercices à faire chez toi avec une kettlebell de 10 kg ou un élastique, et leur version à la salle.</span></div>`; return; }
  const tab = UI.zoneTab || "home", list = tab === "home" ? z.home : z.gym;
  if (inSheet) $("sheetTitle").textContent = z.name;
  el.innerHTML = `${inSheet ? "" : `<h4>${esc(z.name)}</h4>`}<p class="sub" style="margin:2px 0 12px">${esc(z.sym)}</p>
  <div class="seg"><button type="button" data-ztab="home" aria-pressed="${tab === "home"}">${icon("home")}À la maison</button><button type="button" data-ztab="gym" aria-pressed="${tab === "gym"}">${icon("dumbbell")}À la salle</button></div>
  <div class="exs" style="margin-top:12px">${list.map(exHtml).join("")}</div>
  <div class="bm-tip">${icon("bulb")}${esc(z.tip)}</div>${z.avoid ? `<div class="bm-tip bm-avoid">${icon("alert")}À éviter : ${esc(z.avoid)}</div>` : ""}`;
}
document.addEventListener("click", e => {
  if (e.target.id === "installTipX") { try { localStorage.setItem("cr.installTip", "1"); } catch (x) {} $("installTip").remove(); return; }
  const th = e.target.closest("[data-theme-set]"); if (th) { try { localStorage.setItem("cr.theme", th.dataset.themeSet); } catch (x) {} window.applyTheme(th.dataset.themeSet); markTheme(); return; }
  const lg = e.target.closest("[data-logi]"); if (lg && sheet && sheet.kind === "race") { sheet.logi[lg.dataset.logi] = lg.dataset.v; lg.parentNode.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === lg)); return; }
  const bv = e.target.closest("[data-bview]"); if (bv) { UI.bodyView = bv.dataset.bview; saveUI(); renderBodyMap(); return; }
  const bs = e.target.closest("[data-bsex]"); if (bs) { UI.bodySex = bs.dataset.bsex; saveUI(); markSex(); if (document.querySelector("#guide .bodymap")) renderBodyMap(); return; }
  const zt = e.target.closest("[data-ztab]"); if (zt) { UI.zoneTab = zt.dataset.ztab; saveUI(); renderZone(); return; }
  const zn = e.target.closest("[data-zone]"); if (zn) {
    UI.zone = zn.dataset.zone; const z = window.BODY.zones[UI.zone];
    if (zn.classList.contains("chip") && z.side !== (UI.bodyView || "front") && !document.querySelector(`.bodysvg [data-zone="${UI.zone}"]`)) { UI.bodyView = z.side; saveUI(); renderBodyMap(); }
    else { saveUI(); renderZone(); }
    if (innerWidth < 760) { sheet = { kind: "zone" }; showSheet(false); $("saveBtn").hidden = true; renderZone(); $("sheetBody").scrollTop = 0; $("sheet").scrollTop = 0; }
  }
});
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest(".spot")) { e.preventDefault(); e.target.closest(".spot").dispatchEvent(new MouseEvent("click", { bubbles: true })); } });

const K_ACTS = () => K.acts;

/* ---------- Réglages ---------- */
function markTheme() { let m = "auto"; try { m = localStorage.getItem("cr.theme") || "auto"; } catch (e) {} document.querySelectorAll("[data-theme-set]").forEach(b => b.setAttribute("aria-pressed", b.dataset.themeSet === m)); }
function markSex() { const s = UI.bodySex === "f" ? "f" : "h"; document.querySelectorAll("#sexSeg [data-bsex]").forEach(b => b.setAttribute("aria-pressed", b.dataset.bsex === s)); }
function renderSettings() { applyGuest(); stravaStatus(); markTheme(); markSex(); renderInstall(); renderFriends(); $("sUrl").value = SET.url || ""; $("sToken").value = SET.token || ""; }
$("sSave").onclick = async () => {
  SET = { url: $("sUrl").value.trim().replace(/\/$/, ""), token: $("sToken").value.trim() }; save(K.set, SET);
  if (!hasServer()) { $("sMsg").textContent = "Enregistré. Pas de serveur : tout reste sur cet appareil."; setSync("", "Local"); return; }
  $("sMsg").textContent = "Test…";
  try { await api("/data"); $("sMsg").textContent = "Connexion au serveur réussie."; syncData(); syncStrava(false); }
  catch (e) { $("sMsg").textContent = e.status === 401 ? "Code d'accès refusé." : "Serveur injoignable. Vérifie l'adresse."; }
};
$("stravaDisc").onclick = async e => {
  const b = e.currentTarget;
  if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Confirmer : tout effacer"; setTimeout(() => { delete b.dataset.sure; b.textContent = "Déconnecter Strava"; }, 4000); return; }
  try { await capi("/strava/disconnect", { method: "POST" }); } catch (x) { toast("Serveur injoignable."); return; }
  ACTS = { list: [], shoes: [], at: 0 }; save(K.acts, ACTS); toast("Strava déconnecté : accès révoqué et données Strava effacées du serveur."); renderSettings(); render();
};
$("stravaConnect").onclick = async () => {
  if (!corosOK()) { toast("Configure d'abord ton serveur."); return; }
  // Lien à usage unique : le code d'accès ne passe plus dans l'adresse
  try { const r = await capi("/strava/link", { method: "POST" }); if (r.body && r.body.url) { location.href = r.body.url; return; } } catch (e) { if (e.status === 403) { toast("Strava est complet pour le moment : 10 personnes maximum tant que Strava n'a pas validé Gary."); return; } if (e.status !== 404 || isFriend()) { toast("Serveur injoignable."); return; } }
  location.href = SET.url + "/strava/connect?key=" + encodeURIComponent(SET.token);
};
$("stravaSync").onclick = () => syncStrava(true);
$("invGo").onclick = async () => {
  const v = $("invIn").value.trim(); let code = "", srv = "";
  try { const u = new URL(v); code = u.searchParams.get("invite") || ""; srv = u.searchParams.get("srv") || ""; } catch (e) {}
  if (!code || !srv) { toast("Ce n'est pas un lien d'invitation Gary : copie le lien complet reçu par message."); return; }
  if (await joinInvite(code, srv)) $("invIn").value = "";
};
$("srvOpen").onclick = () => { UI.showSrv = true; saveUI(); applyGuest(); $("srvCard").scrollIntoView({ block: "center", behavior: "smooth" }); };
$("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify({ data: DATA, acts: ACTS, imports: IMP, coros: COR }, null, 1)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cockpit-running-" + iso(today()) + ".json"; document.body.appendChild(a); a.click(); a.remove();
};
$("importFile").onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const j = JSON.parse(await f.text()); const d = j.data || j; if (!Array.isArray(d.races)) throw 0; DATA = Object.assign(d, {}); if (j.acts) { ACTS = j.acts; save(K.acts, ACTS); } if (j.coros) { COR = j.coros; save(K.cor, COR); } if (Array.isArray(j.imports)) { IMP = j.imports; save(K.imp, IMP); } persist(true); render(); toast("Données importées."); }
  catch (err) { toast("Ce fichier n'est pas une sauvegarde Gary."); }
  e.target.value = "";
};
/* Réinitialiser : confirmation tapée, sauvegarde automatique sur ce téléphone avant d'effacer */
const loadBackup = () => { try { return JSON.parse(localStorage.getItem("cr.backup") || "null"); } catch (e) { return null; } };
function markBackup() { const bk = loadBackup(), b = $("restoreBtn"); if (!b) return; b.hidden = !(bk && bk.data); if (bk && bk.at) b.textContent = "Restaurer la sauvegarde du " + new Date(bk.at).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) + " à " + new Date(bk.at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }); }
$("resetBtn").onclick = () => {
  sheet = { kind: "reset" };
  const nr = races().length, np = (DATA.plans || []).length;
  $("sheetTitle").innerHTML = icon("alert", "hi hi-red") + "Réinitialiser l'appli";
  $("sheetBody").innerHTML = `<div class="reset-warn"><b>Tout ce que tu as saisi sera effacé, sur ce téléphone et sur ton serveur :</b><ul><li>${nr} course${nr > 1 ? "s" : ""} et leur logistique</li><li>${np} plan${np > 1 ? "s" : ""} d'entraînement</li><li>tes chronos du prédicteur et ton profil chaussures</li></ul>Strava n'est pas touché. Une sauvegarde reste sur ce téléphone pour revenir en arrière.</div>`
    + `<label>Pour confirmer, tape EFFACER<input type="text" id="f-confirm" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>`;
  showSheet(false);
  const sb = $("saveBtn"); sb.textContent = "Tout effacer"; sb.classList.add("danger-fill"); sb.disabled = true;
  $("f-confirm").addEventListener("input", e => { sb.disabled = e.target.value.trim().toUpperCase() !== "EFFACER"; });
};
function doReset() {
  try { localStorage.setItem("cr.backup", JSON.stringify({ at: Date.now(), data: DATA })); } catch (e) { $("sheetMsg").textContent = "Impossible de faire la sauvegarde, rien n'a été effacé."; return false; }
  const keep = { serverUpdatedAt: DATA.serverUpdatedAt };
  DATA = Object.assign({ races: [], plans: [] }, keep); UI.plan = null; saveUI();
  persist(true); markBackup(); render(); renderSettings();
  toast("Appli réinitialisée. Pour revenir en arrière : Réglages, Restaurer la sauvegarde.");
  return true;
}
$("restoreBtn").onclick = () => {
  const bk = loadBackup(); if (!bk || !bk.data) return;
  const b = $("restoreBtn"); if (!b.dataset.c) { b.dataset.c = "1"; b.textContent = "Confirmer : remplacer par la sauvegarde"; setTimeout(() => { delete b.dataset.c; markBackup(); }, 4000); return; }
  delete b.dataset.c; DATA = Object.assign(bk.data, { serverUpdatedAt: DATA.serverUpdatedAt }); persist(true); render(); renderSettings(); toast("Sauvegarde restaurée.");
};
markBackup();

/* ---------- Clics ---------- */
document.addEventListener("click", e => {
  const fy = e.target.closest("[data-fyear]"); if (fy) { UI.fameYear = fy.dataset.fyear; saveUI(); renderFame(); return; }
  if (e.target.id === "fameBuild") { buildFame(); return; }
  if (e.target.id === "icsBtn") { downloadIcs({ id: sheet && sheet.id, name: $("f-name").value.trim() || "Course", regOpen: $("f-regOpen").value, reg: (sheet && sheet.id && (races().find(x => x.id === sheet.id) || {}).reg) || "", link: $("f-link").value }); return; }
  const bp = e.target.closest("[data-bikepreset]");
  if (bp) { const f = $("f-bike"); if (f) { const v = bp.dataset.bikepreset; f.value = v ? (f.value ? f.value + ", " : "") + v : ""; } return; }
  const ed = e.target.closest("[data-editweek]"); if (ed) { const p = curPlan(); openWeekEdit(p.id, ed.dataset.editweek); return; }
  if (e.target.closest(".wdet") && !e.target.closest("a")) return;
  const wk = e.target.closest("[data-week]"); if (wk && !e.target.closest("a")) { UI.openWeek = UI.openWeek === wk.dataset.week ? null : wk.dataset.week; renderPlan(); return; }
  const r = e.target.closest("[data-race]"); if (r) { openRace(r.dataset.race); return; }
  const f = e.target.closest("[data-filter]"); if (f) { buzz(); UI.filter = f.dataset.filter; saveUI(); renderRaces(); return; }
  const a = e.target.closest("[data-adj]"); if (a) { UI.adj[a.dataset.adj] = !UI.adj[a.dataset.adj]; saveUI(); renderPredict(); return; }
});
document.addEventListener("keydown", e => { const w = e.target.closest && e.target.closest("[data-week]"); if (w && e.target === w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); w.click(); } });

/* ---------- Navigation ---------- */
const TABS = ["courses", "plan", "entrainement", "outils", "guide", "reglages"];
// Changement d'onglet : glissement vers la gauche ou la droite selon le sens, l'ancien écran s'efface pendant que le nouveau arrive
function route() {
  const h = (location.hash || "").slice(1).split("?")[0]; const cur = TABS.includes(h) ? h : "courses";
  const prev = route.prev, vt = prev && prev !== cur && document.startViewTransition && !REDUCED() && document.visibilityState === "visible";
  if (vt) {
    document.documentElement.dataset.dir = TABS.indexOf(cur) < TABS.indexOf(prev) ? "back" : "fwd";
    route.vt = true;
    const t = document.startViewTransition(() => routeNow(cur));
    t.finished.finally(() => { route.vt = false; });
    return;
  }
  routeNow(cur);
}
function routeNow(cur) {
  TABS.forEach(t => $("v-" + t).hidden = t !== cur);
  document.querySelectorAll(".tabs a").forEach(a => a.dataset.tab === cur ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  $("addRace").hidden = cur !== "courses";
  // Le Guide s'ouvre toujours avec toutes les sections repliées
  if (cur === "guide") document.querySelectorAll("#guide > details.g").forEach(g => g.open = false); if (cur === "reglages") renderFriends(); if (cur === "guide") applyGuideTarget();
  window.scrollTo(0, 0);
  if (route.prev !== cur) { if (route.prev) buzz(); route.at = Date.now(); const v = $("v-" + cur); v.classList.remove("view-in"); if (!route.vt) { void v.offsetWidth; v.classList.add("view-in"); } requestAnimationFrame(() => enterMotion(v)); }
  route.prev = cur;
}
/* Mouvement : entrée d'onglet, chiffres qui montent, barres qui poussent, petite vibration Android */
const REDUCED = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const FRESH = () => !REDUCED() && Date.now() - (route.at || 0) < 900;
const buzz = () => { try { if (!REDUCED() && navigator.vibrate) navigator.vibrate(8); } catch (e) {} };
function countUp(el) {
  const node = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.textContent)); if (!node) return;
  const txt = node.textContent, m = txt.match(/\d+(?:[.,]\d+)?/); if (!m) return;
  const dec = (m[0].split(/[.,]/)[1] || "").length, sep = m[0].includes(",") ? "," : ".", end = parseFloat(m[0].replace(",", ".")); if (!(end > 0)) return;
  const t0 = performance.now(), dur = 700;
  const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = (end * e).toFixed(dec).replace(".", sep); node.textContent = txt.replace(m[0], v); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function enterMotion(view) {
  if (REDUCED()) return;
  view.querySelectorAll(".hero-kpi .v, .goal .big").forEach(countUp);
  view.querySelectorAll(".wk-now .bar i").forEach(i => { const w = i.style.width; i.style.transition = "none"; i.style.width = "0%"; void i.offsetWidth; i.style.transition = ""; i.style.width = w; });
  view.querySelectorAll("#raceList > *, #planWeeks .wrow, .recs > *").forEach((n, i) => { if (i < 12) { n.style.setProperty("--i", i); n.classList.remove("stag"); void n.offsetWidth; n.classList.add("stag"); } });
  view.querySelectorAll(".chart svg, #weekChart svg").forEach(s => { s.classList.remove("grow"); void s.getBoundingClientRect(); s.classList.add("grow"); });
}
window.addEventListener("hashchange", route);
window.addEventListener("online", () => { syncData(); syncStrava(false); });

function applyGuest() {
  const g = isGuest() && !isFriend(); document.body.classList.toggle("guest", g);
  document.body.classList.toggle("has-imp", IMP.length > 0); renderImports();
  if (g) ["gNow"].forEach(id => { const el = $(id); if (el && el.placeholder === "Auto") el.placeholder = "Estimé"; });
  // iPhone : hors écran d'accueil, Safari peut effacer les données après 7 jours sans visite
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent), standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  let seen = false; try { seen = localStorage.getItem("cr.installTip") === "1" || localStorage.getItem("cr.onboarded") === "1"; } catch (e) {}
  if (g && ios && !standalone && !seen && !$("installTip")) {
    const t = document.createElement("div"); t.id = "installTip"; t.className = "install-tip";
    t.innerHTML = `<span>${icon("phone")}Ajoute Gary à ton écran d'accueil (bouton Partager, puis « Sur l'écran d'accueil ») : sinon Safari peut effacer tes courses après 7 jours sans visite.</span><button type="button" aria-label="Fermer" id="installTipX">✕</button>`;
    document.querySelector(".wrap").prepend(t);
  }
  if (g && IMP.length) { $("stravaNote").innerHTML = `<div class="note">${IMP.length} sortie${IMP.length > 1 ? "s importées" : " importée"} depuis des fichiers. Pour en ajouter : Réglages, Importer des sorties.</div>`; }
  else if (g) { $("stravaNote").innerHTML = `<section class="card guest-card"><div class="gc-ic">${icon("lock")}</div><h3>Strava : il te faut une invitation</h3><p class="sub">Demande un lien d'invitation à la personne qui t'a fait découvrir Gary et ouvre le sur cet appareil : tu pourras brancher Strava ou Coros. Tes courses et tes plans sont gardés. En attendant, le calendrier, les plans, les outils et le guide marchent sans compte.</p></section>`; }
  $("invBox").hidden = !g;
  if (g) $("stravaState").textContent = "Pour brancher Strava, il te faut un lien d'invitation : demande le à la personne qui t'a fait découvrir Gary, puis ouvre le sur cet appareil. Tes courses et tes plans sont gardés.";
  // Carte serveur : réservée au propriétaire. Les invités et les amis ne la voient pas, sauf s'ils l'ouvrent eux mêmes.
  { const show = hasServer() || UI.showSrv; $("srvCard").hidden = !show; $("srvOpen").hidden = show; }
  if (isGuest()) { $("srvNote").textContent = "Réservé au propriétaire de l'appli, tu n'as rien à remplir ici. Tes courses et tes plans restent sur cet appareil : pense à « Exporter mes données » de temps en temps pour ne rien perdre."; }
}
function render() { applyGuest(); renderGoals(); renderRaces(); renderPlan(); renderTraining(); renderPredict(); renderPaceCalc(); renderGen(); applyGuest(); setTimeout(refreshWx, 300); }

/* ---------- Démarrage ---------- */
async function boot() {
  if (!DATA) { try { DATA = await fetch("seed.json").then(r => r.json()); persist(false); } catch (e) { DATA = { version: 1, races: [], plans: [] }; } }
  DATA.races = DATA.races || []; DATA.plans = DATA.plans || [];
  renderGuide(); renderSettings(); route(); render();
  if (hasServer()) { syncData(); stravaStatus(); if (Date.now() - (ACTS.at || 0) > 30 * 60e3) syncStrava(false); if (Date.now() - (COR.at || 0) > 30 * 60e3) syncCoros(false); corosStatus(); }
  else { setSync("", "Local"); if (isFriend()) { stravaStatus(); if (Date.now() - (ACTS.at || 0) > 30 * 60e3) syncStrava(false); if (Date.now() - (COR.at || 0) > 30 * 60e3) syncCoros(false); } corosStatus(); }
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
}
$("predInfoBtn").addEventListener("click", e => { const b = e.currentTarget, n = $("predInfo"), o = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", o); n.hidden = !o; });
function syncCross(id) { const v = new Set(String(($(id) || {}).value || "").split(",").filter(Boolean)); document.querySelectorAll(`[data-for="${id}"]`).forEach(b => b.setAttribute("aria-pressed", v.has(b.dataset.cross))); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-cross]"); if (!b) return;
  const inp = $(b.dataset.for); if (!inp) return;
  const v = new Set(String(inp.value || "").split(",").filter(Boolean)), k = b.dataset.cross;
  v.has(k) ? v.delete(k) : v.add(k); inp.value = [...v].join(","); syncCross(b.dataset.for); buzz();
  inp.dispatchEvent(new Event("input"));
});


/* ---------- Import de fichiers (secours) ---------- */
function renderImports() {
  const el = $("impState"); if (!el) return;
  el.textContent = IMP.length ? IMP.length + " sortie" + (IMP.length > 1 ? "s importées" : " importée") + ", la dernière du " + fmtD(IMP.map(a => a.date).sort().pop()) + "." : "Aucune sortie importée.";
  $("impClear").hidden = !IMP.length;
}
$("impFile").addEventListener("change", async e => {
  const files = [...e.target.files]; e.target.value = ""; if (!files.length) return;
  let add = 0, dup = 0; const errs = [];
  $("impState").textContent = "Lecture de " + files.length + " fichier" + (files.length > 1 ? "s" : "") + "…";
  for (const f of files) {
    try { for (const a of await IMPORTER.readFile(f)) { if (IMP.some(x => x.id === a.id)) { dup++; continue; } IMP.push(a); add++; } }
    catch (err) { errs.push(err.message || f.name); }
  }
  IMP.sort((a, b) => String(b.date).localeCompare(String(a.date))); save(K.imp, IMP);
  renderImports(); render();
  toast(add ? add + " sortie" + (add > 1 ? "s ajoutées" : " ajoutée") + (dup ? ", " + dup + " déjà là" : "") + "." : dup ? "Ces sorties étaient déjà importées." : "Aucune sortie lue.");
  if (errs.length) $("impState").textContent += " Problème : " + errs.slice(0, 2).join(" ; ");
});
$("impClear").addEventListener("click", e => {
  const b = e.currentTarget; if (!b.dataset.c) { b.dataset.c = "1"; b.textContent = "Confirmer : tout retirer"; setTimeout(() => { delete b.dataset.c; b.textContent = "Retirer les sorties importées"; }, 4000); return; }
  delete b.dataset.c; b.textContent = "Retirer les sorties importées"; IMP = []; save(K.imp, IMP); renderImports(); render(); toast("Sorties importées retirées.");
});

/* ---------- Coros : connexion via le serveur ---------- */
async function corosStatus() {
  const el = $("corosState"); if (!el) return;
  $("inviteCard").hidden = !hasServer(); const pill = $("corosPill");
  const setPill = on => { pill.hidden = false; pill.className = "cr-pill" + (on ? " on" : ""); pill.textContent = on ? "Connecté" : "Non connecté"; };
  if (!corosOK()) { el.textContent = "Pour brancher ta montre Coros, demande un lien d'invitation à la personne qui t'a fait découvrir Gary."; $("corosConnect").hidden = true; $("corosDiag").hidden = true; pill.hidden = true; return; }
  $("corosDiag").hidden = false;
  try {
    const st = await capi("/coros/status"), on = st.body.connected;
    $("corosConnect").hidden = on; $("corosSync").hidden = !on; $("corosDisc").hidden = !on; setPill(on);
    const m = st.body.meta;
    el.textContent = !on ? "Branche ta montre : tes sorties arrivent toutes seules dans Gary, sans doublon avec Strava." : m && m.at ? `${m.count} sortie${m.count > 1 ? "s" : ""} lue${m.count > 1 ? "s" : ""}, dernière mise à jour le ${new Date(m.at).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}.` + (m.count === 0 ? " Si tu as des sorties sur Coros, touche « Diagnostic »." : "") : "Connecté. Première lecture en cours…";
  } catch (e) { el.textContent = e.status === 404 ? "Ton serveur n'a pas encore la connexion Coros : recolle le nouveau code du Worker dans Cloudflare." : "Serveur injoignable."; }
}
async function syncCoros(manual) {
  if (!corosOK() || !navigator.onLine) return;
  try {
    const st = await capi("/coros/status"); if (!st.body.connected) { if (manual) toast("Connecte Coros d'abord."); return; }
    if (manual) $("corosState").textContent = "Lecture de tes sorties Coros…";
    const r = await capi("/coros/acts" + (manual ? "?force=1" : ""));
    const before = (COR.list || []).length; COR = { list: r.body.list || [], at: Date.now() }; save(K.cor, COR);
    render(); corosStatus();
    if (manual) toast(COR.list.length ? COR.list.length + " sorties Coros" + (COR.list.length > before ? ", dont " + (COR.list.length - before) + " nouvelles." : ".") : "Aucune sortie lue : touche « Diagnostic » et envoie une capture.");
  } catch (e) { if (manual) toast("Coros ne répond pas pour le moment."); corosStatus(); }
}
$("corosConnect").onclick = async () => {
  if (!corosOK()) { toast("Demande d'abord un lien d'invitation."); return; }
  try { const r = await capi("/coros/link", { method: "POST" }); if (r.body && r.body.url) location.href = r.body.url; }
  catch (e) { toast(e.status === 404 ? "Recolle d'abord le nouveau code du Worker dans Cloudflare." : "Serveur injoignable."); }
};
$("corosSync").onclick = () => syncCoros(true);
// Personnes invitées : liste, retrait, annulation des liens (réservé au propriétaire)
const dFR = t => t ? new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) : "";
async function renderFriends() {
  const box = $("friendsBox"); if (!box) return;
  if (!hasServer()) { box.innerHTML = ""; return; }
  let r; try { r = (await api("/friends")).body; } catch (e) { box.innerHTML = e.status === 404 ? `<div class="fr-empty">Recolle le nouveau code du Worker dans Cloudflare pour gérer tes invités.</div>` : ""; return; }
  const F = (r.friends || []).sort((x, y) => (y.at || 0) - (x.at || 0));
  box.innerHTML = `<div class="fr-head"><b>Personnes qui ont accès</b><span>${F.length} sur ${r.max || 30}</span></div>` +
    (F.length ? F.map((f, i) => `<div class="fr-row"><div class="fr-name">${esc(f.name || "Ami " + (F.length - i))}</div><button type="button" class="fr-rm" data-frrm="${esc(f.id)}">Retirer</button><div class="fr-meta">Depuis le ${dFR(f.at)}${f.seen ? " · vu le " + dFR(f.seen) : ""}<div class="fr-tags"><span class="fr-tag${f.strava ? " on" : ""}">Strava${f.strava ? "" : " non branché"}</span><span class="fr-tag${f.coros ? " on" : ""}">Coros${f.coros ? "" : " non branché"}</span></div></div></div>`).join("") : `<div class="fr-empty">Personne pour l'instant.</div>`) +
    (r.invites ? `<button type="button" class="fr-revoke" id="frRevoke">Annuler ${r.invites > 1 ? "les " + r.invites + " liens d'invitation encore valables" : "le lien d'invitation encore valable"}</button>` : "");
}
document.addEventListener("click", async e => {
  const b = e.target.closest && e.target.closest("[data-frrm]");
  if (b) {
    if (!b.classList.contains("sure")) { b.classList.add("sure"); b.textContent = "Confirmer"; setTimeout(() => { if (b.isConnected) { b.classList.remove("sure"); b.textContent = "Retirer"; } }, 4000); return; }
    b.disabled = true; b.textContent = "…";
    try { await api("/friends/remove", { method: "POST", body: JSON.stringify({ id: b.dataset.frrm }) }); toast("Accès retiré : son Strava est déconnecté et ses données effacées de ton serveur."); } catch (x) { toast("Serveur injoignable."); }
    renderFriends(); return;
  }
  if (e.target.id === "frRevoke") {
    const t = e.target; if (!t.dataset.sure) { t.dataset.sure = "1"; t.textContent = "Confirmer : plus personne ne pourra rejoindre avec ces liens"; return; }
    try { await api("/invites/revoke", { method: "POST" }); toast("Liens d'invitation annulés. Les personnes déjà inscrites gardent leur accès."); $("corosInviteOut").hidden = true; } catch (x) { toast("Serveur injoignable."); }
    renderFriends();
  }
});
$("corosInvite").onclick = async () => {
  const box = $("corosInviteOut");
  try {
    const r = await api("/invite", { method: "POST" });
    const link = (location.origin + location.pathname).replace(/index\.html$/, "") + "?invite=" + r.body.code + "&srv=" + encodeURIComponent(SET.url.replace(/\/$/, ""));
    box.hidden = false;
    box.innerHTML = `<p class="sub">Envoie ce lien à ton ami. S'il n'a pas encore Gary, il l'ouvre et c'est tout. S'il a déjà Gary, il le colle dans Réglages, carte Strava. Il pourra ensuite brancher son Strava ou sa montre Coros. Valable 30 jours, ${30 - r.body.friends} place${30 - r.body.friends > 1 ? "s" : ""} restante${30 - r.body.friends > 1 ? "s" : ""}.</p><input type="text" readonly id="corosInviteLink" aria-label="Lien d'invitation"><div class="actions"><button type="button" class="btn ghost" id="corosInviteCopy">Copier</button>${navigator.share ? '<button type="button" class="btn primary" id="corosInviteShare">Envoyer</button>' : ""}</div>`;
    $("corosInviteLink").value = link; renderFriends();
    $("corosInviteCopy").onclick = async () => { try { await navigator.clipboard.writeText(link); toast("Lien copié."); } catch (e) { $("corosInviteLink").select(); toast("Sélectionne le lien et copie le."); } };
    if ($("corosInviteShare")) $("corosInviteShare").onclick = () => navigator.share({ title: "Gary", text: "Viens t'entraîner avec Gary, ton coach de course à pied. Si tu as déjà Gary, colle ce lien dans Réglages, carte Strava :", url: link }).catch(() => {});
  } catch (e) { toast(e.status === 404 ? "Recolle d'abord le nouveau code du Worker dans Cloudflare." : "Serveur injoignable."); }
};
$("corosDisc").addEventListener("click", async e => {
  const b = e.currentTarget; if (!b.dataset.c) { b.dataset.c = "1"; b.textContent = "Confirmer la déconnexion"; setTimeout(() => { delete b.dataset.c; b.textContent = "Déconnecter Coros"; }, 4000); return; }
  delete b.dataset.c; b.textContent = "Déconnecter Coros";
  try { await capi("/coros/disconnect", { method: "POST" }); } catch (x) { toast("Serveur injoignable."); return; }
  COR = { list: [], at: 0 }; save(K.cor, COR); render(); corosStatus(); toast("Coros déconnecté : sorties Coros effacées du serveur.");
});
$("corosDiag").onclick = async () => {
  const box = $("corosDiagOut"); box.hidden = false; box.textContent = "Lecture…";
  try { const r = await capi("/coros/debug"); box.textContent = JSON.stringify(r.body.meta) + "\n\n" + (r.body.raw || "Rien pour l'instant : touche « Mettre à jour » d'abord."); }
  catch (e) { box.textContent = "Serveur injoignable."; }
};

/* ---------- Onboarding : Gary présente l'appli en quelques écrans ---------- */
let installEvt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; });
window.addEventListener("appinstalled", () => { installEvt = null; window.garyInstalled = true; });
const isStandalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const nbsp = t => t.replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
// Installer Gary sur l'écran d'accueil : textes et petites illustrations, partagés entre l'accueil et Réglages
const INSTALL = {
  android: ["Touche les trois points en haut à droite de Chrome.", "Choisis « Ajouter à l'écran d'accueil » ou « Installer l'application ».", "Gary apparaît avec tes autres applis."],
  ios: ["Touche le bouton Partager (le carré avec une flèche) en bas de Safari.", "Fais défiler et choisis « Sur l'écran d'accueil ».", "Touche « Ajouter » : Gary est sur ton écran."],
  desk: ["Dans la barre d'adresse, clique sur l'icône d'installation (un écran avec une flèche).", "Valide « Installer ».", "Gary s'ouvre comme une vraie appli."]
};
const MOCK = {
  ios: [["Touche le bouton Partager. Sur les iPhone récents, il est dans le menu « ··· » en bas.", `<img class="mk-shot" src="img/install/ios-1.webp" alt="Safari, bouton Partager entouré en bas de l'écran" width="361" height="722">`],
    ["Choisis « Sur l'écran d'accueil », puis « Ajouter ».", `<img class="mk-shot" src="img/install/ios-2.webp" alt="Menu Partager, ligne Sur l'écran d'accueil mise en avant" width="362" height="724">`]],
  android: [["Dans Chrome, touche les trois points en haut à droite.", `<img class="mk-shot" src="img/install/android-1.webp" alt="Chrome, menu trois points entouré en haut à droite" width="344" height="672">`],
    ["Choisis « Ajouter à l'écran d'accueil » ou « Installer l'application ».", `<img class="mk-shot" src="img/install/android-2.webp" alt="Menu Chrome, ligne Ajouter à l'écran d'accueil mise en avant" width="345" height="672">`]]
};
const detectOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) ? "ios" : /Android/i.test(navigator.userAgent) ? "android" : "desk";
function installHtml(os, btnId) {
  return `${os === "android" && installEvt ? `<button type="button" class="btn primary ob-inst" id="${btnId}">Installer Gary</button>` : ""}
    ${MOCK[os] ? `<div class="mk-row">${MOCK[os].map(([t, h], j) => `<figure class="mk"><div class="mk-ph">${h}</div><figcaption><b>${j + 1}</b>${esc(t).replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»")}</figcaption></figure>`).join("")}</div>${os === "ios" ? `<p class="ob-note"><b>Important sur iPhone :</b> sans ça, Safari peut effacer tes courses après 7 jours sans visite.</p>` : ""}<p class="ob-note">Illustrations simplifiées : ton écran peut être un peu différent.</p>` : `<ol class="ob-steps">${INSTALL.desk.map(x => `<li>${esc(x).replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»")}</li>`).join("")}</ol>`}`;
}
function renderInstall() {
  const box = $("instBox"); if (!box) return;
  const os = UI.instOS || detectOS();
  document.querySelectorAll("#instSeg [data-inst]").forEach(b => b.setAttribute("aria-pressed", b.dataset.inst === os));
  box.innerHTML = (isStandalone() ? `<p class="ob-note">Gary est déjà installé sur cet appareil. Voici comment faire sur un autre.</p>` : "") + installHtml(os, "setInstall");
}
document.addEventListener("click", async e => {
  const b = e.target.closest && e.target.closest("[data-inst]"); if (b) { UI.instOS = b.dataset.inst; saveUI(); renderInstall(); return; }
  if (e.target.id === "setInstall" && installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch (x) { /* rien */ } installEvt = null; renderInstall(); }
});
function onboarding(force) {
  let done = false; try { done = localStorage.getItem("cr.onboarded") === "1"; } catch (e) { /* rien */ }
  let pending = false; try { pending = !!localStorage.getItem("cr.obResume"); } catch (e) { /* rien */ }
  if (!force && !pending && (done || races().length || (DATA.plans || []).length || DATA.free)) return;
  if (document.querySelector(".ob")) return;
  const os = /iphone|ipad|ipod/i.test(navigator.userAgent) ? "ios" : /android/i.test(navigator.userAgent) ? "android" : "desk";
  const S = { step: 0, os: os === "ios" ? "ios" : os === "android" ? "android" : "desk", dM: "exact", dMon: "", dPart: "mi", bM: "exact", bMon: "", bPart: "mi", why: "", name: "", date: "", dist: "", km: "", runs: "3", goal: "finisher", t10: "", watch: "", n: "3", cyclo: "", bName: "", bDate: "", bKm: "" };
  // Reprise après la connexion Coros (l'ami a quitté l'appli le temps de se connecter chez Coros)
  let resume = null; try { resume = JSON.parse(localStorage.getItem("cr.obResume") || "null"); localStorage.removeItem("cr.obResume"); } catch (e) { /* rien */ }
  if (resume && resume.S) { Object.assign(S, resume.S); S.corosBack = true; }
  // Sur téléphone, dans le navigateur : on installe d'abord (sur iPhone, l'appli de l'écran d'accueil ne voit pas ce qui a été rempli dans Safari)
  const mobileBrowser = () => (S.os === "ios" || S.os === "android") && !isStandalone() && !S.noInstall;
  const flow = () => mobileBrowser() ? ["hello", "gate"] : ["hello"].concat(isFriend() ? ["coros"] : []).concat(["why"]).concat(S.why === "race" ? ["race", "level"] : S.why === "bike" ? ["bike"] : S.why === "fun" ? ["fun"] : []).concat(["watch"]).concat(isStandalone() || S.noInstall ? [] : ["install"]).concat(["ready"]);
  const el = document.createElement("div"); el.className = "ob"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Présentation de Gary");
  document.body.appendChild(el); document.body.classList.add("ob-open");
  const chips = (key, opts, col) => `<div class="ob-chips${col ? " col" : ""}">${opts.map(([v, l, s]) => `<button type="button" class="ob-chip" data-k="${key}" data-v="${esc(v)}" aria-pressed="${S[key] === v}">${esc(l)}${s ? `<small>${esc(s)}</small>` : ""}</button>`).join("")}</div>`;
  const gary = say => `<div class="ob-gary"><div class="gw"><img class="gb" src="img/gary.png" alt=""><img class="gx" src="img/gary-blast.png" alt=""></div>${say ? `<div class="ob-say">${say}</div>` : ""}</div>`;
  const WATCH = {
    coros: () => isFriend() ? (S.corosOn ? "Ta montre Coros est déjà branchée : rien d'autre à faire." : "Super, je sais lire Coros ! Après la visite, va dans Réglages, carte Coros, et touche « Se connecter avec Coros ».") : "Super, je sais lire Coros. Pour brancher ta montre, demande un lien d'invitation à la personne qui t'a fait découvrir Gary. En attendant : Réglages, Importer des sorties.",
    garmin: "Pour Garmin, la connexion directe n'est pas encore possible. Ta montre envoie déjà tout à Strava ? Ce sera le plus simple dès que Strava nous ouvrira l'accès. En attendant : Réglages, Importer des sorties.",
    suunto: "Ton appli Suunto sait envoyer tes sorties à Strava : active le partage, ce sera la porte d'entrée dès que Strava nous ouvre l'accès. En attendant : Réglages, Importer des sorties.",
    polar: "Polar Flow sait envoyer tes sorties à Strava : active le partage, ce sera la porte d'entrée dès que Strava nous ouvre l'accès. En attendant : Réglages, Importer des sorties.",
    decathlon: "Les montres Decathlon passent par leur appli (Decathlon ou COROS selon le modèle), qui sait envoyer à Strava. Active le partage ; en attendant : Réglages, Importer des sorties.",
    phone: "Avec ton téléphone, le plus simple : enregistre tes sorties avec l'appli Strava (gratuite). Elles arriveront ici dès que Strava nous ouvre l'accès.",
    strava: "Parfait, Strava sera la porte d'entrée. La connexion arrive bientôt pour toi.",
    autre: "Pas de souci : dans Réglages, « Importer des sorties » lit les fichiers de toutes les montres et compteurs.",
    none: "Aucun problème : je calerai tout sur ce que tu m'as dit. Tu pourras brancher une montre plus tard."
  };
  const MONTHS = (() => { const out = [], t = today(); for (let k = 0; k < 20; k++) { const d = new Date(t.getFullYear(), t.getMonth() + k, 1); out.push([d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"), d.toLocaleString("fr-FR", { month: "long", year: "numeric" })]); } return out; })();
  // Date à peu près : début (5), mi (15) ou fin (25) du mois, puis le dimanche qui suit, jour habituel des courses
  const approxDate = (mon, part) => { const [y, m] = mon.split("-").map(Number), d = new Date(y, m - 1, { debut: 5, mi: 15, fin: 24 }[part] || 15); d.setDate(d.getDate() + (7 - d.getDay()) % 7); if (d.getMonth() !== m - 1) d.setDate(d.getDate() - 7); return iso(d); };
  const approxLabel = (mon, part) => ({ debut: "début", mi: "mi", fin: "fin" }[part] || "mi") + " " + (MONTHS.find(x => x[0] === mon) || ["", mon])[1];
  const dateBlock = (p, val, idDate) => `<div class="ob-l">Sa date</div>${chips(p + "M", [["exact", "Je connais la date"], ["approx", "À peu près"]])}
      ${S[p + "M"] === "approx" ? `<label class="ob-f">Le mois<select id="ob${p}Mon"><option value="">Choisis le mois</option>${MONTHS.map(([v, l]) => `<option value="${v}"${S[p + "Mon"] === v ? " selected" : ""}>${l}</option>`).join("")}</select></label>${chips(p + "Part", [["debut", "Début"], ["mi", "Milieu"], ["fin", "Fin"]])}<p class="ob-note">Je fais un plan sur cette base. Un petit triangle te rappellera de mettre la date exacte.</p>` : `<label class="ob-datebox${val ? " on" : ""}"><span class="ob-dtxt">${val ? fmtD(val) : "Choisir la date"}</span>${icon("calendar")}<input id="${idDate}" type="date" aria-label="Date de la course" value="${esc(val)}"></label>`}`;
  const dateErr = (p, exact) => S[p + "M"] === "approx" ? (!S[p + "Mon"] ? "Choisis le mois de la course." : pd(approxDate(S[p + "Mon"], S[p + "Part"])) < today() ? "Ce moment est déjà passé." : "") : !exact ? "Indique sa date, ou choisis « À peu près »." : pd(exact) < today() ? "Cette date est passée." : "";
  const nOpts = [["2", "1 ou 2"], ["3", "3"], ["4", "4"], ["5", "5 ou plus"]];
  function view() {
    const steps = flow(), k = steps[S.step], last = S.step === steps.length - 1;
    let body = "", next = "Suivant", skip = "Passer";
    if (k === "coros") {
      const on = S.corosOn;
      body = gary(on ? "Montre branchée. Je vois tes sorties, on continue !" : "On t'a invité : branchons ta montre Coros, comme ça je vois tes sorties tout seul.") + `<h2>${on ? "Coros est connecté" : "Ta montre Coros"}</h2>` +
        (on ? `<p>Tes sorties arrivent toutes seules dans Gary. Suite des questions !</p>` : `<button type="button" class="btn ob-coros" id="obCoros"><img src="img/coros-mark.png" alt="">Se connecter avec COROS</button><p class="ob-note">Connecte toi avec ton compte Coros (le même que dans l'appli Coros), accepte, et tu reviens ici.</p><div class="ob-err" id="obErr" role="alert"></div>`);
      next = on ? "Suivant" : "Plus tard";
    }
    if (k === "hello") { body = gary("Salut, moi c'est <b>Gary</b>, ton coach.") + `<h2>On s'y met ?</h2><p>Quelques questions, une minute, et je m'occupe du reste. Pas besoin d'être un pro.</p>`; next = "C'est parti"; skip = "Plus tard"; }
    if (k === "why") body = `<h2>Qu'est ce qui t'amène ?</h2><p>Tu pourras changer d'avis quand tu veux.</p>${chips("why", [["race", "Préparer une course à pied", "Un 10 km, un semi, un marathon, un trail"], ["fun", "Courir pour le plaisir", "Garder le rythme, sans date à viser"], ["bike", "Surtout du vélo", "Suivre mes sorties, une cyclo en vue"]], true)}<div class="ob-err" id="obErr" role="alert"></div>`;
    if (k === "race") body = `<h2>Ta prochaine course</h2><p>Celle que tu prépares, même si tu n'es pas encore inscrit.</p>
      <label class="ob-f">Son nom<input id="obName" type="text" placeholder="Ex. Semi de Paris" value="${esc(S.name)}"></label>
      ${dateBlock("d", S.date, "obDate")}
      <div class="ob-l">La distance</div>${chips("dist", [["5", "5 km"], ["10", "10 km"], ["21.1", "Semi"], ["42.195", "Marathon"], ["trail", "Trail ou ultra"], ["autre", "Autre distance"]])}
      ${S.dist === "trail" || S.dist === "autre" ? `<label class="ob-f">Combien de km ?<input id="obKm" type="number" inputmode="decimal" placeholder="Ex. 30" value="${esc(S.km)}"></label>` : ""}
      <div class="ob-err" id="obErr" role="alert"></div>`;
    if (k === "level") body = `<h2>Ton rythme aujourd'hui</h2><div class="ob-l">Tu cours combien de fois par semaine ?</div>${chips("runs", nOpts)}
      <div class="ob-l">Ton objectif</div>${chips("goal", [["finisher", "Finir en profitant"], ["chrono", "Faire un chrono"]])}
      <label class="ob-f">Ton dernier 10 km, si tu le connais<input id="obT10" type="text" inputmode="numeric" data-time placeholder="hh:mm:ss (facultatif)" value="${esc(S.t10)}"></label>`;
    if (k === "fun") body = gary("Le plaisir, c'est la meilleure raison de courir.") + `<h2>Ton rythme idéal</h2><div class="ob-l">Combien de sorties par semaine te feraient plaisir ?</div>${chips("n", nOpts)}<p class="ob-note">Je te suis chaque semaine et je te dis où tu en es. Si une course te tente un jour, on fera un plan.</p>`;
    if (k === "bike") body = `<h2>Ton vélo</h2><div class="ob-l">Combien de sorties par semaine ?</div>${chips("n", nOpts)}
      <div class="ob-l">Une cyclo ou un objectif en vue ?</div>${chips("cyclo", [["oui", "Oui"], ["non", "Pas pour l'instant"]])}
      ${S.cyclo === "oui" ? `<label class="ob-f">Son nom<input id="obBName" type="text" placeholder="Ex. La Vache qui rit" value="${esc(S.bName)}"></label>${dateBlock("b", S.bDate, "obBDate")}<label class="ob-f">Combien de km ?<input id="obBKm" type="number" inputmode="decimal" placeholder="Ex. 115" value="${esc(S.bKm)}"></label>` : ""}
      <div class="ob-err" id="obErr" role="alert"></div>`;
    if (k === "watch") body = `<h2>${S.why === "bike" ? "Tu roules avec quoi ?" : "Tu cours avec quoi ?"}</h2><p>Pour que je voie tes sorties tout seul.</p>${chips("watch", [["garmin", "Garmin"], ["coros", "Coros"], ["suunto", "Suunto"], ["polar", "Polar"], ["decathlon", "Decathlon"], ["phone", "Mon téléphone"], ["strava", "Strava"], ["autre", S.why === "bike" ? "Autre compteur" : "Autre montre"], ["none", "Rien du tout"]])}${S.watch ? gary(typeof WATCH[S.watch] === "function" ? WATCH[S.watch]() : WATCH[S.watch]) : ""}`;
    if (k === "gate") {
      if (S.gateDone) { body = gary("Parfait ! On se retrouve dans l'appli.") + `<h2>Ouvre Gary depuis ton écran d'accueil</h2><p>Gary est installé. Ferme cette page et touche l'icône Gary sur ton écran d'accueil : on reprend les questions là bas.</p>${S.os === "ios" && isFriend() ? `<p class="ob-note"><b>Tu as reçu un lien d'invitation ?</b> Garde le : dans l'appli, tu le colleras dans Réglages, carte Strava.</p>` : ""}`; next = ""; }
      else { body = gary("Avant tout, installe moi sur ton téléphone. C'est là que je garde tes courses.") + `<h2>Installe Gary</h2><p>Comme une vraie appli, en plein écran, en 10 secondes. Ensuite tu l'ouvres depuis ton écran d'accueil.</p>${installHtml(S.os, "obInstall")}<button type="button" class="ob-noinst" data-ob="noinst">Je ne peux pas l'installer</button>`; next = "C'est fait"; }
    }
    if (k === "hello" && mobileBrowser()) skip = "";
    if (k === "install") body = `<h2>Mets Gary sur ton écran d'accueil</h2><p>Comme une vraie appli, en plein écran. Tu as quel téléphone ?</p>${chips("os", [["ios", "iPhone"], ["android", "Android"], ["desk", "Ordinateur"]])}
      ${installHtml(S.os, "obInstall")}`;
    if (k === "ready") {
      const say = S.why === "race" ? "Ton plan est prêt. Pas de dispense !" : S.why === "bike" && S.cyclo === "oui" ? "Ton plan vélo est prêt. En selle !" : "Ton objectif de la semaine est posé. On s'y tient !";
      body = gary(say) + `<h2>C'est parti !</h2><p>Avant de te lâcher, je te fais faire le tour du propriétaire. Trente secondes, promis.</p>`; next = "Faire la visite"; skip = "";
    }
    el.innerHTML = nbsp(`<div class="ob-card"><div class="ob-dots" aria-hidden="true">${steps.map((_, i) => `<i class="${i === S.step ? "on" : i < S.step ? "done" : ""}"></i>`).join("")}</div>
      <div class="ob-body">${body}</div>
      <div class="ob-act">${S.step > 0 && (!last || k === "gate") ? `<button type="button" class="btn ghost" data-ob="back">Retour</button>` : skip ? `<button type="button" class="btn ghost" data-ob="skip">${skip}</button>` : "<span></span>"}${next ? `<button type="button" class="btn primary" data-ob="next">${next}</button>` : ""}</div></div>`);
  }
  function save() {
    const v = id => { const x = $(id); return x ? x.value.trim() : null; };
    [["obdMon", "dMon"], ["obbMon", "bMon"], ["obName", "name"], ["obDate", "date"], ["obKm", "km"], ["obT10", "t10"], ["obBName", "bName"], ["obBDate", "bDate"], ["obBKm", "bKm"]].forEach(([id, key]) => { const x = v(id); if (x !== null) S[key] = x; });
  }
  function finish(made) {
    try { localStorage.setItem("cr.onboarded", "1"); } catch (e) { /* rien */ }
    const it = $("installTip"); if (it) it.remove();
    el.classList.add("out"); document.body.classList.remove("ob-open"); setTimeout(() => el.remove(), 300);
    if (made) setTimeout(() => garyTour(S.why === "race" ? "#plan" : "#plan"), 350);
  }
  function uid(name, date) { let id = slug(name) + "-" + date.slice(0, 4); while (races().some(r => r.id === id)) id += "x"; return id; }
  function build() {
    if (S.why === "race") {
      const km = S.dist === "trail" || S.dist === "autre" ? (parseFloat(String(S.km).replace(",", ".")) || 30) : +S.dist;
      const ap = S.dM === "approx", date = ap ? approxDate(S.dMon, S.dPart) : S.date;
      const id = uid(S.name, date);
      DATA.races.push({ id, name: S.name, date, ...(ap ? { approx: approxLabel(S.dMon, S.dPart) } : {}), type: S.dist === "trail" || (S.dist === "autre" && km > 42.2) ? "trail" : "route", status: "inscrit", distance: String(km).replace(".", ",") + " km", role: "objectif" });
      if (S.t10 && parseTime(fixTime(S.t10, 10)) > 0) DATA.refs = Object.assign({}, DATA.refs, { 10: fixTime(S.t10, 10) });
      delete DATA.free;
      persist(true); render();
      // Le plan est créé par le générateur habituel, avec les réponses de la personne
      renderGen(); const g = $("gRace"); g.value = id; g.dispatchEvent(new Event("change"));
      $("gGoal").value = S.goal; $("gRuns").value = S.runs; $("gGoal").dispatchEvent(new Event("input"));
      if (genWeeks()) $("gSave").click();
      return;
    }
    DATA.free = { sport: S.why === "bike" ? "bike" : "run", n: +S.n || 3 };
    const bap = S.bM === "approx", bDate = bap ? (S.bMon ? approxDate(S.bMon, S.bPart) : "") : S.bDate;
    const cy = S.why === "bike" && S.cyclo === "oui" && S.bName && bDate ? uid(S.bName, bDate) : null;
    if (cy) DATA.races.push({ id: cy, name: S.bName, date: bDate, ...(bap ? { approx: approxLabel(S.bMon, S.bPart) } : {}), type: "velo", status: "inscrit", distance: String(parseFloat(String(S.bKm).replace(",", ".")) || 100).replace(".", ",") + " km", role: "objectif" });
    persist(true); render();
    if (cy) { renderGen(); const g = $("gRace"); g.value = cy; g.dispatchEvent(new Event("change")); $("gType").value = "velo"; $("gGoal").value = "finisher"; $("gRuns").value = S.n; $("gGoal").dispatchEvent(new Event("input")); if (genWeeks()) $("gSave").click(); }
  }
  // Date : on affiche la date choisie en clair (sur iPhone, le champ natif vide est presque invisible)
  el.addEventListener("input", e => { const b = e.target.closest(".ob-datebox"); if (!b) return; const v = e.target.value; b.classList.toggle("on", !!v); b.querySelector(".ob-dtxt").textContent = v ? fmtD(v) : "Choisir la date"; });
  el.addEventListener("click", async e => {
    const c = e.target.closest(".ob-chip");
    if (c) { save(); S[c.dataset.k] = c.dataset.v; buzz(); view(); return; }
    if (e.target.closest("#obCoros")) {
      save(); try { localStorage.setItem("cr.obResume", JSON.stringify({ S: Object.assign({}, S, { step: flow().indexOf("coros") }) })); } catch (x) { /* rien */ }
      try { const r = await capi("/coros/link", { method: "POST" }); if (r.body && r.body.url) { location.href = r.body.url; return; } } catch (x) { /* rien */ }
      try { localStorage.removeItem("cr.obResume"); } catch (x) { /* rien */ }
      $("obErr").textContent = "Coros ne répond pas pour le moment : tu pourras le faire plus tard dans Réglages.";
      return;
    }
    if (e.target.id === "obInstall" && installEvt) { let ok = false; installEvt.prompt(); try { ok = (await installEvt.userChoice).outcome === "accepted"; } catch (x) { /* rien */ } installEvt = null; if (flow()[S.step] === "gate") { if (ok) S.gateDone = true; } else S.step++; view(); return; }
    const a = e.target.closest("[data-ob]"); if (!a) return;
    save(); const steps = flow(), k = steps[S.step];
    if (a.dataset.ob === "noinst") { S.noInstall = true; S.step = 1; view(); return; }
    if (k === "gate" && a.dataset.ob === "next") { if (isStandalone()) { S.noInstall = true; S.step = 1; } else S.gateDone = true; view(); return; }
    if (a.dataset.ob === "skip") { finish(false); return; }
    if (a.dataset.ob === "back" && k === "gate" && S.gateDone) { S.gateDone = false; view(); return; }
    if (a.dataset.ob === "back") { S.step = Math.max(0, S.step - 1); view(); return; }
    const fail = m => { $("obErr").textContent = m; };
    if (k === "why" && !S.why) return fail("Choisis ce qui te ressemble le plus.");
    if (k === "race") {
      const err = !S.name ? "Donne un nom à ta course." : dateErr("d", S.date) || (!S.dist ? "Choisis la distance." : (S.dist === "trail" || S.dist === "autre") && !(parseFloat(S.km) > 0) ? "Indique le nombre de km." : "");
      if (err) return fail(err);
    }
    if (k === "bike" && S.cyclo === "oui") {
      const err = !S.bName ? "Donne un nom à ta cyclo, ou choisis « Pas pour l'instant »." : dateErr("b", S.bDate);
      if (err) return fail(err);
    }
    if (k === "level" && S.t10 && !(parseTime(S.t10) > 0)) S.t10 = "";
    if (k === "ready") { finish(true); return; }
    if (steps[S.step + 1] === "ready") build();
    S.step++; view();
  });
  view();
  // De retour de Coros : on vérifie la connexion, on présélectionne la montre et on lance la lecture des sorties
  if (isFriend() && flow().includes("coros")) capi("/coros/status").then(r => {
    S.corosOn = !!(r.body && r.body.connected);
    if (S.corosOn) { S.watch = S.watch || "coros"; if (S.corosBack) syncCoros(false); }
    if (document.body.contains(el)) view();
  }).catch(() => {});
}

/* ---------- Visite guidée : Gary montre l'appli, en simple puis en complet ---------- */
function tourSteps(level) {
  const free = DATA && DATA.free, bike = free && free.sport === "bike", hasPlan = (DATA.plans || []).length > 0;
  const T = s => `.tabs [data-tab="${s}"]`;
  if (level !== "full") return [
    { tab: "courses", sel: T("courses"), name: "Courses", txt: "Ton calendrier. Ajoute les courses qui te tentent, je compte les jours. Touche une course pour la modifier ou la renommer." },
    { tab: "plan", sel: T("plan"), name: "Plan", txt: free && !hasPlan ? `Ton objectif : ${free.n} sorties par semaine. Je compte tes ${bike ? "sorties vélo" : "sorties"} et je fais le bilan chaque lundi.` : "Ta semaine d'entraînement : ce qui est au programme, et ce que tu as fait. Touche une semaine pour le détail." },
    { tab: "entrainement", sel: T("entrainement"), name: "Strava", txt: "Tes sorties, tes kilomètres et tes records, dès que ta montre est branchée." },
    { tab: "outils", sel: T("outils"), name: "Outils", txt: "Le prédicteur de chrono, calé sur tes sorties Strava ou sur les chronos que tu me donnes. Et le générateur de plan : un plan par course, prépare en autant que tu veux." },
    { tab: "guide", sel: T("guide"), name: "Guide", txt: "Douleurs, renfo, nutrition, allures : tout ce que je sais, avec mes sources." },
    { tab: "reglages", sel: T("reglages"), name: "Réglages", txt: "Ta montre, tes sauvegardes, le thème. Et les tutos, si tu as un trou de mémoire." }
  ];
  return [
    { tab: "courses", sel: "#addRace", name: "Ajouter une course", txt: "Le bouton « + Course ». Mets la date exacte si tu la connais, sinon une date à peu près : tu la corrigeras plus tard." },
    { tab: "courses", sel: "#filters", name: "Trier tes courses", txt: "À venir, à t'inscrire, simples idées. Je te rappelle l'ouverture des inscriptions si tu me donnes la date." },
    { tab: "courses", sel: "#raceList .row", name: "Le détail d'une course", txt: "Touche une course : date, distance, lien, logistique (transport, dodo, dossard) et la météo du jour J quand elle approche." },
    { tab: "plan", sel: "#planTop", name: "Ta semaine", txt: free && !hasPlan ? "Ton objectif de sorties. Tu peux changer le chiffre ici quand tu veux." : "La semaine en cours : ce qui est visé et où tu en es. Si une date est approximative, un triangle te le rappelle." },
    { tab: "plan", sel: "#planWeeks", name: "Les semaines", txt: "Touche une semaine : au programme d'un côté, ce que tu as fait de l'autre. Chaque lundi, je fais le bilan de la semaine passée." },
    { tab: "entrainement", sel: "#fame", name: "Le mur des records", txt: "Tes meilleurs chronos sur chaque distance. Je te préviens dès que tu en bats un." },
    { tab: "outils", sel: "#preds", name: "Le prédicteur de chrono", txt: "Il part de tes sorties Strava, ou des chronos que tu tapes juste au dessus. Il te donne un temps réaliste sur 5 km, 10 km, semi et marathon." },
    { tab: "outils", sel: "#pcDist", name: "Allure et temps de passage", txt: "Une distance, un temps visé : je te donne l'allure et les temps de passage à imprimer dans ta tête." },
    { tab: "outils", sel: "#gRace", name: "Le générateur de plan", txt: "Choisis une course, ton objectif, tes sorties par semaine : je fais le plan. Un plan par course, et tu passes de l'un à l'autre dans l'onglet Plan." },
    { tab: "guide", sel: "#guide > details", name: "Le guide", txt: "Douleurs et renfo avec le bonhomme, séances types, nutrition, et les règles de mes plans avec leurs sources." },
    { tab: "reglages", sel: "#impFile", name: "Importer des sorties", txt: "Pas de montre branchée ? Dépose ici les fichiers de ta montre (FIT, GPX) et je les compte." },
    { tab: "reglages", sel: "#exportBtn", name: "Ta sauvegarde", txt: "Exporte tes données de temps en temps : c'est ta ceinture de sécurité si tu changes de téléphone." }
  ];
}
function garyTour(end, level) {
  if (document.querySelector(".tour")) return;
  const steps = tourSteps(level), full = level === "full";
  let i = 0;
  const el = document.createElement("div"); el.className = "tour"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Visite guidée");
  el.innerHTML = `<div class="tour-hole"></div><div class="tour-pop"><div class="tour-g">${garyHtml()}</div><div class="tour-c"><div class="tour-n"></div><h3></h3><p></p><div class="tour-a"><button type="button" class="btn ghost" data-t="skip">Passer</button><button type="button" class="btn primary" data-t="next">Suivant</button></div></div></div>`;
  document.body.appendChild(el); document.body.classList.add("ob-open");
  const hole = el.querySelector(".tour-hole"), pop = el.querySelector(".tour-pop");
  const find = st => { const x = document.querySelector(st.sel); if (!x) return null; const r = x.getBoundingClientRect(); return r.width && r.height ? x : null; };
  function show() {
    const st = steps[i], last = i === steps.length - 1;
    if (location.hash !== "#" + st.tab) location.hash = "#" + st.tab;
    setTimeout(() => {
      const a = find(st);
      if (!a) { if (!last) { i++; show(); } else close(); return; }
      if (!st.sel.startsWith(".tabs")) { a.scrollIntoView({ block: "center" }); }
      el.querySelector(".tour-n").textContent = (full ? "Tuto complet · " : "") + (i + 1) + " sur " + steps.length;
      el.querySelector("h3").textContent = st.name; el.querySelector("p").textContent = nbsp(st.txt);
      const nx = el.querySelector('[data-t="next"]'), sk = el.querySelector('[data-t="skip"]');
      nx.textContent = last ? (full ? "À moi de jouer" : "Continuer le tuto") : "Suivant";
      sk.textContent = last && !full ? "J'ai compris" : "Passer";
      requestAnimationFrame(() => place(a));
    }, 260);
  }
  function place(a) {
    const r0 = a.getBoundingClientRect(), pad = 6, vh = innerHeight;
    // Les grands blocs : on n'éclaire que le haut, pour garder la place de la bulle
    const top = Math.max(8, r0.top), bot = Math.min(r0.bottom, top + vh * 0.38, vh - 8);
    const r = { left: r0.left, width: r0.width, top, bottom: bot, height: bot - top };
    Object.assign(hole.style, { left: r.left - pad + "px", top: r.top - pad + "px", width: r.width + pad * 2 + "px", height: r.height + pad * 2 + "px" });
    const pw = Math.min(360, innerWidth - 24), below = vh - r.bottom > r.top;
    const left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2));
    Object.assign(pop.style, { width: pw + "px", left: left + "px", top: below ? r.bottom + 14 + "px" : "auto", bottom: below ? "auto" : vh - r.top + 14 + "px" });
    pop.style.setProperty("--ax", Math.max(18, Math.min(pw - 18, r.left + r.width / 2 - left)) + "px"); pop.classList.toggle("below", below);
    pop.classList.remove("in"); void pop.offsetWidth; pop.classList.add("in");
  }
  function close(next) {
    el.classList.add("out"); document.body.classList.remove("ob-open"); removeEventListener("resize", onResize);
    setTimeout(() => { el.remove(); if (next) garyTour(end, "full"); else if (end) { location.hash = end; window.scrollTo(0, 0); } }, 300);
  }
  const onResize = () => { const a = find(steps[i]); if (a) place(a); };
  el.addEventListener("click", e => {
    const b = e.target.closest("[data-t]"); if (!b) return;
    const last = i === steps.length - 1;
    if (b.dataset.t === "skip") { close(); return; }
    if (last) { close(!full); return; }
    i++; buzz(); show();
  });
  addEventListener("resize", onResize);
  show();
}

/* ---------- Plan : date approximative, date changée ---------- */
function regenPlan(p) {
  const keep = readGen(); writeGen(Object.assign({}, p.params || {}, { gStart: "" }));
  const g = genWeeks(); writeGen(keep); syncCross("gCross"); renderGen();
  if (!g || g.err) { toast(g ? g.err : "Impossible de recaler ce plan."); return false; }
  Object.assign(p, { weeks: g.weeks, goal: g.goal }); UI.openWeek = undefined; saveUI(); persist(true); render();
  return true;
}
// Passer une course de Chrono à Prépa (ou l'inverse) depuis le plan : on recalcule les semaines autour d'elle seulement
function retune(p, id, v) {
  const keep = readGen(), m = tuneMap(p.params && p.params.gTune); m[id] = v;
  writeGen(Object.assign({}, p.params || {}, { gRace: p.race, gStart: p.weeks.slice().sort((a, b) => a.start.localeCompare(b.start))[0].start, gTune: tuneStr(m) }));
  const g = genWeeks(); writeGen(keep); syncCross("gCross"); renderGen();
  if (!g || g.err) { toast(g ? g.err : "Impossible de recalculer ce plan."); return; }
  const r = races().find(x => x.id === id), wi = g.weeks.findIndex(w => pd(r.date) >= pd(w.start) && pd(r.date) < new Date(pd(w.start).getTime() + 7 * 864e5));
  const ids = new Set(g.weeks.slice(Math.max(0, wi - 1), wi + 3).map(w => w.id));
  p.weeks = p.weeks.map(w => ids.has(w.id) ? g.weeks.find(x => x.id === w.id) || w : w);
  p.params = Object.assign({}, p.params, { gTune: tuneStr(Object.assign(m, g.tune)) });
  persist(true); renderPlan(); buzz();
  toast((v === "rp" ? "Chrono" : "Endurance") + " pour " + r.name + " : semaines autour recalculées.");
}
document.addEventListener("click", e => { const b = e.target.closest("[data-retune]"); if (!b || b.getAttribute("aria-pressed") === "true") return; e.stopPropagation(); const p = curPlan(); if (p) retune(p, b.dataset.retune, b.dataset.v); }, true);
function planAlert(p) {
  const r = races().find(x => x.id === p.race); if (!r || !r.date || !p.weeks.length) return "";
  const lastW = p.weeks.slice().sort((a, b) => a.start.localeCompare(b.start)).pop();
  if (r.approx) return `<div class="plan-alert">${icon("alert")}<div><b>Date approximative : ${esc(r.approx)}</b><span>Ton plan est calé sur le ${fmtD(r.date)}. Indique la date exacte pour le peaufiner.</span></div><button type="button" class="btn ghost" data-open-race="${esc(r.id)}">Indiquer la date</button></div>`;
  if (lastW.start !== iso(monday(pd(r.date)))) return `<div class="plan-alert">${icon("alert")}<div><b>La date de ${esc(r.name)} a changé</b><span>Le plan finit encore la semaine du ${fmtD(lastW.start)}.</span></div><button type="button" class="btn ghost" data-regen="${esc(p.id)}">Recaler le plan</button></div>`;
  return "";
}
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open-race]"); if (o) { openRace(o.dataset.openRace); return; }
  const g = e.target.closest("[data-regen]"); if (g) { const p = (DATA.plans || []).find(x => x.id === g.dataset.regen); if (p && regenPlan(p)) toast("Plan recalé sur la nouvelle date."); }
});

/* ---------- Objectif de la semaine, sans course à préparer ---------- */
function freeCard() {
  const f = DATA.free; if (!f) return "";
  const a = monday(today()), b = new Date(a); b.setDate(b.getDate() + 7);
  const list = (f.sport === "bike" ? rides() : runs()).filter(x => { const d = pd(x.date); return d >= a && d < b; });
  const n = list.length, km = list.reduce((s, x) => s + (+x.km || 0), 0), left = Math.max(0, f.n - n);
  const dots = Array.from({ length: Math.max(f.n, n) }, (_, j) => `<i class="${j < n ? "on" : ""}"></i>`).join("");
  const say = n >= f.n ? "Semaine remplie. Bravo !" : n === 0 ? `${f.n} ${f.sport === "bike" ? "sorties vélo" : "sorties"} cette semaine, c'est l'objectif.` : `Encore ${left} pour remplir la semaine.`;
  return `<div class="card free-card"><div class="lab">Cette semaine · objectif ${f.n} sorties${f.sport === "bike" ? " vélo" : ""}</div><div class="free-big">${n}<span> / ${f.n}</span></div><div class="free-dots">${dots}</div><p>${esc(say)}${km ? ` ${fr1(km)} km au compteur.` : ""}</p><div class="free-n"><span>Sorties par semaine</span>${[2, 3, 4, 5].map(v => `<button type="button" class="chip" data-free="${v}" aria-pressed="${f.n === v}">${v}</button>`).join("")}</div></div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-free]"); if (!b || !DATA.free) return;
  DATA.free.n = +b.dataset.free; persist(true); renderPlan();
});

$("obAgain").onclick = () => onboarding(true);
$("tourAgain").onclick = () => garyTour("#reglages");
/* ---------- Bilan de la semaine passée, par Gary ---------- */
// Durée de la sortie longue prévue, lue dans le texte du week end (« Sortie longue de 2h10 », « Sortie de 45 min »)
const plannedLong = t => { const m = String(t || "").match(/(\d+)h(\d{2})?|(\d+) min/); return m ? (m[3] ? +m[3] / 60 : +m[1] + (+m[2] || 0) / 60) : 0; };
function weekReview(p) {
  if (!p || !hasActs()) return null;
  const last = monday(today()); last.setDate(last.getDate() - 7);
  const w = p.weeks.find(x => x.start === iso(last)); if (!w || w.phase === "Course") return null;
  // Le bilan juge la course seule (km + D+) : le vélo est un bonus, il ne valide pas la semaine et ne déclenche jamais « trop de km »
  const q = weekEq(w.start, p.type), rs = weekRuns(w.start, p.type), km = q.total - q.bike, tgt = +w.km || 0;
  const longDone = Math.max(0, ...rs.map(r => (r.sec || 0) / 3600)), longPlan = plannedLong(w.weekend);
  const ratio = tgt ? km / tgt : 1;
  const lvl = ratio > 1.15 ? "trop" : ratio >= 0.9 ? "ok" : ratio >= 0.7 ? "moyen" : "bas";
  const longOk = !longPlan || longDone >= longPlan * 0.85;
  const K = Math.round(km), T = Math.round(tgt);
  const say = {
    ok: longOk ? `Semaine validée : ${K} km sur ${T}, sortie longue comprise. Continue comme ça !` : `${K} km sur ${T}, c'est bien. Par contre, la sortie longue a manqué : c'est elle qui compte le plus.`,
    trop: `${K} km au lieu de ${T}. Doucement : les kilomètres en trop ne rapportent rien, ils fatiguent.`,
    moyen: `${K} km sur ${T}. Pas mal, mais cette semaine on ne lâche rien !` + (longOk ? "" : " Et on n'oublie pas la sortie longue."),
    bas: `${K} km sur ${T}. Ça a coincé ? On reprend tranquillement, sans chercher à rattraper.`
  }[lvl];
  return { w, km, tgt, bike: q.bike, bikeKm: q.bikeKm || 0, n: rs.length, runs: w.runs || 0, longDone, longPlan, longOk, lvl, say };
}
function renderReview(p) {
  const el = $("planReview"); if (!el) return;
  const R = weekReview(p); if (!R) { el.innerHTML = ""; return; }
  const pct = R.tgt ? Math.min(100, R.km / R.tgt * 100) : 0;
  const hT = h => { const m = Math.round(h * 60); return m < 60 ? m + " min" : Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : ""); };
  el.innerHTML = `<section class="card review review-${R.lvl}"><div class="rv-head"><img src="img/gary.png" alt="" class="rv-gary"><div><div class="sub">Bilan de la semaine dernière · ${esc(R.w.label)}</div><p class="rv-say"></p></div></div>
  <div class="rv-bar" role="img" aria-label="${Math.round(R.km)} km faits sur ${Math.round(R.tgt)}"><i style="width:${pct}%"></i></div>
  <div class="rv-stats"><span><b>${fr1(R.km)}</b> / ${R.tgt} km</span><span><b>${R.n}</b>${R.runs ? " / " + R.runs : ""} sorties</span>${R.bike >= .5 ? `<span>${icon("bike")}${Math.round(R.bikeKm)} km de vélo en bonus</span>` : ""}${R.longPlan ? `<span class="${R.longOk ? "ok" : "ko"}">${icon(R.longOk ? "flag" : "alert")}Sortie longue ${R.longDone ? hT(R.longDone) : "non faite"} / ${hT(R.longPlan)}</span>` : ""}</div></section>`;
  el.querySelector(".rv-say").textContent = nbsp(R.say);
}
function reviewCheer() {
  const p = curPlan(), R = weekReview(p); if (!R) return;
  if (UI.reviewSeen === R.w.start) return;
  UI.reviewSeen = R.w.start; saveUI();
  setTimeout(() => garyCheer(R.say, 5200), calm() ? 300 : 2100);
}

/* ---------- Gary fête les nouveaux records ---------- */
function noteRecords(list) {
  if (!hasActs()) return;
  const first = !ACTS.recSeen; ACTS.recSeen = ACTS.recSeen || {};
  const lim = today() - 21 * 864e5, msgs = [];
  list.forEach(([l, d, key, x]) => {
    if (!x) return; const prev = ACTS.recSeen[key];
    if (prev == null || x.t < prev - 1) {
      // On ne fête que les vrais chronos : meilleur effort Strava ou sortie de la bonne distance, pas une estimation
      if (!first && prev != null && pd(x.a.date) >= lim && (x.exact || Math.abs(x.a.km - d) / d < 0.02)) msgs.push(`Nouveau record sur ${l} : ${hms(x.t)} ! Là, je suis fier de toi.`);
      ACTS.recSeen[key] = x.t;
    }
  });
  save(K.acts, ACTS);
  if (msgs.length) setTimeout(() => garyCheer(msgs[0], 5200), calm() ? 300 : 2100);
}

/* ---------- Gary, le coach : écran d'ouverture et encouragements ---------- */
const GARY = {
  race: ["Course ajoutée. Maintenant, on s'entraîne !", "Inscrit ? Alors plus d'excuses !", "Une de plus au calendrier. Allez, en piste !"],
  plan: ["Plan créé. Pas de dispense !", "C'est parti, et on ne triche pas !", "Plan prêt. Lundi, au boulot !"]
};
const garyHtml = () => `<div class="gw" aria-hidden="true"><img class="gb" src="img/gary.png" alt=""><img class="gx" src="img/gary-blast.png" alt=""></div>`;
const calm = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
let garyBusy = 0;
function garyCheer(kind, ms) {
  const list = GARY[kind] || [kind], msg = list[Math.floor(Math.random() * list.length)], dur = ms || 2800;
  // Une bulle à la fois : la suivante attend que la précédente soit partie
  const wait = Math.max(0, garyBusy - Date.now()); garyBusy = Date.now() + wait + dur + 450;
  setTimeout(() => {
    document.querySelectorAll(".gary-cheer").forEach(x => x.remove());
    const el = document.createElement("div"); el.className = "gary-cheer"; el.setAttribute("role", "status");
    el.innerHTML = `<div class="say"></div>${garyHtml()}`; el.querySelector(".say").textContent = nbsp(msg);
    el.addEventListener("click", () => el.remove());
    document.body.appendChild(el); buzz();
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 320); }, dur);
  }, wait);
}
function garySplash() {
  if (calm()) return;
  try { if (sessionStorage.getItem("cr.splash")) return; sessionStorage.setItem("cr.splash", "1"); } catch (e) { /* pas grave */ }
  const el = document.createElement("div"); el.className = "gary-splash"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="gs-in">${garyHtml()}<div class="gs-name">Gary</div></div>`;
  el.addEventListener("click", () => el.remove());
  document.body.appendChild(el); setTimeout(() => el.remove(), 1900);
}
garySplash();
// Le logo ramène à l'accueil (Courses)
{ const mk = document.querySelector(".brand .mark"); if (mk) { mk.setAttribute("role", "link"); mk.setAttribute("tabindex", "0"); mk.setAttribute("aria-label", "Retour à l'accueil"); mk.style.cursor = "pointer"; const go = () => { if (location.hash !== "#courses") location.hash = "#courses"; else window.scrollTo({ top: 0, behavior: "smooth" }); }; mk.addEventListener("click", go); mk.addEventListener("keydown", e => { if (e.key === "Enter") go(); }); } }
boot().then(() => acceptInvite()).then(() => setTimeout(() => onboarding(false), calm() ? 200 : 1600));
reviewCheer();
})();

