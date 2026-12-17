// Import de sorties depuis des fichiers (secours quand la montre ne se connecte pas) :
// FIT (Garmin, Coros, Polar, Suunto…), GPX, et le .zip de « Exporter l'original » de Garmin Connect.
// Tout est lu sur l'appareil : rien n'est envoyé nulle part.
(function () {
  const RAD = Math.PI / 180;
  const hav = (a, b) => { const dLat = (b[0] - a[0]) * RAD, dLon = (b[1] - a[1]) * RAD, s = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.sin(dLon / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(s))); };
  // D+ avec un seuil de 3 m pour ne pas compter le bruit de l'altimètre
  const climb = eles => { let up = 0, ref = null; for (const e of eles) { if (e == null || isNaN(e)) continue; if (ref == null) { ref = e; continue; } if (e - ref >= 3) { up += e - ref; ref = e; } else if (ref - e >= 3) ref = e; } return Math.round(up); };

  function parseGPX(text, name) {
    const doc = new DOMParser().parseFromString(text, "application/xml");
    const pts = [...doc.getElementsByTagName("trkpt")];
    if (pts.length < 2) throw new Error("Aucun tracé dans " + name);
    let dist = 0, prev = null; const eles = [], times = [];
    for (const p of pts) {
      const c = [+p.getAttribute("lat"), +p.getAttribute("lon")]; if (prev) dist += hav(prev, c); prev = c;
      const e = p.getElementsByTagName("ele")[0], t = p.getElementsByTagName("time")[0];
      eles.push(e ? parseFloat(e.textContent) : null); if (t) times.push(Date.parse(t.textContent));
    }
    const t0 = times.find(x => !isNaN(x)), t1 = [...times].reverse().find(x => !isNaN(x));
    if (!t0) throw new Error("Pas d'heure dans " + name);
    const typ = ((doc.getElementsByTagName("type")[0] || {}).textContent || "").toLowerCase();
    const title = ((doc.querySelector("trk > name") || doc.querySelector("metadata > name") || {}).textContent || "").trim();
    return { start: t0, sec: Math.round((t1 - t0) / 1000), km: dist / 1000, dplus: climb(eles), sport: /trail/.test(typ) ? "trail" : /bik|cycl|ride/.test(typ) ? "bike" : /run/.test(typ) ? "run" : "", title };
  }

  // Lecteur FIT minimal : on ne garde que les messages « session » (résumé de la sortie)
  function parseFIT(buf, name) {
    const dv = new DataView(buf), hs = dv.getUint8(0);
    if (String.fromCharCode(dv.getUint8(8), dv.getUint8(9), dv.getUint8(10), dv.getUint8(11)) !== ".FIT") throw new Error(name + " n'est pas un fichier FIT");
    const end = Math.min(buf.byteLength, hs + dv.getUint32(4, true)); let o = hs;
    const defs = {}, sessions = [];
    const rd = (size, le, base) => {
      if (size === 1) return dv.getUint8(o); if (size === 2) return dv.getUint16(o, le); if (size === 4) return (base & 0x1f) === 5 ? dv.getInt32(o, le) : dv.getUint32(o, le); return null;
    };
    while (o < end) {
      const h = dv.getUint8(o++);
      if (h & 0x80) { const d = defs[(h >> 5) & 3]; if (!d) break; if (d.g === 18) sessions.push(readMsg(d)); else o += d.len; continue; }
      if (h & 0x40) {
        const loc = h & 0x0f, dev = h & 0x20; o++; const le = dv.getUint8(o++) === 0, g = dv.getUint16(o, le); o += 2;
        const n = dv.getUint8(o++), fields = []; let len = 0;
        for (let i = 0; i < n; i++) { const f = { num: dv.getUint8(o), size: dv.getUint8(o + 1), base: dv.getUint8(o + 2) }; o += 3; fields.push(f); len += f.size; }
        if (dev) { const nd = dv.getUint8(o++); for (let i = 0; i < nd; i++) { len += dv.getUint8(o + 1); o += 3; } }
        defs[loc] = { le, g, fields, len }; continue;
      }
      const d = defs[h & 0x0f]; if (!d) break;
      if (d.g === 18) sessions.push(readMsg(d)); else o += d.len;
    }
    function readMsg(d) {
      const m = {}, start = o;
      for (const f of d.fields) { m[f.num] = rd(f.size, d.le, f.base); o += f.size; }
      o = start + d.len; return m;
    }
    if (!sessions.length) throw new Error("Pas de résumé de sortie dans " + name);
    const s = sessions[0], ok = v => v != null && v !== 0xffffffff && v !== 0xffff && v !== 0xff;
    const sport = ok(s[5]) ? s[5] : 0, sub = ok(s[6]) ? s[6] : 0;
    return {
      start: (s[2] + 631065600) * 1000,
      sec: Math.round((ok(s[8]) ? s[8] : s[7]) / 1000),
      km: ok(s[9]) ? s[9] / 100000 : 0,
      dplus: ok(s[22]) ? s[22] : 0,
      sport: sport === 1 ? (sub === 3 ? "trail" : "run") : sport === 2 ? "bike" : sport === 11 ? "walk" : sport === 17 ? "hike" : "other", title: ""
    };
  }

  // .zip : lecture du répertoire central puis décompression (méthode « deflate »)
  async function unzip(buf) {
    const dv = new DataView(buf); let e = buf.byteLength - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error("Archive zip illisible");
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const out = [];
    for (let i = 0; i < n; i++) {
      const meth = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      const name = new TextDecoder().decode(new Uint8Array(buf, p + 46, nl)); p += 46 + nl + xl + cl;
      if (!/\.(fit|gpx)$/i.test(name)) continue;
      const lo = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true), raw = new Uint8Array(buf, lo, csize);
      let data;
      if (meth === 0) data = raw.slice().buffer;
      else if (meth === 8 && typeof DecompressionStream !== "undefined") data = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
      else throw new Error("Format de compression non pris en charge dans " + name);
      out.push({ name, data });
    }
    return out;
  }

  const TYPE = { run: "Run", trail: "TrailRun", bike: "Ride", walk: "Walk", hike: "Hike", other: "Workout", "": "Run" };
  const label = a => a.title || (({ Run: "Course à pied", TrailRun: "Trail", Ride: "Vélo", Walk: "Marche", Hike: "Randonnée" }[a.type] || "Sortie") + " (fichier)");
  function toAct(r) {
    let type = TYPE[r.sport] || "Run";
    if (type === "Run" && r.km > 3 && r.dplus / r.km > 25) type = "TrailRun";
    const d = new Date(r.start), date = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const a = { id: "imp-" + Math.round(r.start / 1000), imp: true, type, date, km: Math.round(r.km * 100) / 100, sec: r.sec, dplus: r.dplus, title: r.title };
    a.name = label(a); return a;
  }
  async function readFile(f) {
    const buf = await f.arrayBuffer(), n = f.name.toLowerCase();
    if (n.endsWith(".zip")) { const inner = await unzip(buf), res = []; for (const x of inner) res.push(...await readOne(x.name, x.data)); return res; }
    return readOne(f.name, buf);
  }
  async function readOne(name, buf) {
    const n = name.toLowerCase();
    if (n.endsWith(".fit")) return [toAct(parseFIT(buf, name))];
    if (n.endsWith(".gpx")) return [toAct(parseGPX(new TextDecoder().decode(buf), name))];
    throw new Error(name + " : format non reconnu (FIT, GPX ou ZIP)");
  }
  window.IMPORTER = { readFile };
})();
