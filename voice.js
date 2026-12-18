/* Dictée d'une course : transforme une phrase en champs de la fiche, avec des règles simples (pas d'IA).
   Ex. « Semi de Paris le 7 mars 2027, 300 mètres de dénivelé, inscrit » → nom, date, distance, D+, statut. */
(function () {
  const MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
  const MOIS_AFF = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const NOMBRES = { un: 1, une: 1, premier: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, cent: 100 };
  const pad = n => String(n).padStart(2, "0");
  const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  // Minuscules sans accents, en gardant la même longueur que le texte d'origine (pour pouvoir découper le texte d'origine aux mêmes endroits)
  const fold = s => s.toLowerCase().replace(/[àâä]/g, "a").replace(/[éèêë]/g, "e").replace(/[îï]/g, "i").replace(/[ôö]/g, "o").replace(/[ùûü]/g, "u").replace(/ç/g, "c").replace(/œ/g, "o");
  const num = w => { if (w == null) return NaN; const n = parseFloat(String(w).replace(",", ".")); return isNaN(n) ? (NOMBRES[w] || NaN) : n; };

  window.parseRaceSpeech = function (text, now) {
    now = now || new Date();
    const out = {}, cut = []; // cut : morceaux du texte déjà compris, retirés du nom
    const src = " " + String(text || "").replace(/\s+/g, " ").trim() + " ";
    const t = fold(src);
    const take = (re, fn) => { const m = re.exec(t); if (!m) return null; cut.push([m.index, m.index + m[0].length]); return fn ? fn(m) : m; };
    const M = "(" + MOIS.join("|") + ")";
    const Y = "(?:\\s+(20\\d\\d))?";

    // Date approximative : « début avril », « mi mai 2027 », « fin juin »
    take(new RegExp("\\b(?:le |en |a |au |pour )?(debut|mi|milieu|fin)(?: de| d')?\\s*" + M + Y + "\\b"), m => {
      const part = m[1] === "milieu" ? "mi" : m[1], mo = MOIS.indexOf(m[2]);
      let y = m[3] ? +m[3] : now.getFullYear();
      const day = { debut: 5, mi: 15, fin: 24 }[part];
      let d = new Date(y, mo, day); if (!m[3] && d < now) d = new Date(++y, mo, day);
      d.setDate(d.getDate() + (7 - d.getDay()) % 7); // le dimanche qui suit
      out.date = iso(d); out.approx = ({ debut: "début", mi: "mi", fin: "fin" })[part] + " " + MOIS_AFF[mo];
    });
    // Date exacte : « le 7 mars 2027 », « 1er avril », « samedi 12 octobre »
    if (!out.date) take(new RegExp("\\b(?:le |du )?(?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) )?(\\d{1,2}|1er|premier)\\s+" + M + Y + "\\b"), m => {
      const dd = /^\d/.test(m[1]) ? parseInt(m[1], 10) : 1, mo = MOIS.indexOf(m[2]);
      let y = m[3] ? +m[3] : now.getFullYear(), d = new Date(y, mo, dd);
      if (!m[3] && d < new Date(now.getFullYear(), now.getMonth(), now.getDate())) d = new Date(++y, mo, dd);
      if (d.getMonth() === mo) out.date = iso(d);
    });
    // Date avec des chiffres : « le 07/03/2027 »
    if (!out.date) take(/\b(\d{1,2})[/.-](\d{1,2})[/.-](20\d\d)\b/, m => { const d = new Date(+m[3], +m[2] - 1, +m[1]); if (d.getMonth() === +m[2] - 1) out.date = iso(d); });

    // Dénivelé : « 300 mètres de dénivelé », « 1200 de D+ », « D+ 800 »
    take(/\b(\d[\d ]*)\s*(?:m|metres?)?\s*(?:de |d')?\s*(?:denivele(?: positif)?|d ?\+|d plus)\b/, m => { out.dplus = m[1].replace(/\s/g, ""); }) ||
    take(/\b(?:denivele(?: positif)?|d ?\+|d plus)\s*(?:de )?(\d[\d ]*)\s*(?:m|metres?)?\b/, m => { out.dplus = m[1].replace(/\s/g, ""); });

    // Distance : « 21 km », « 80 kilomètres », « dix bornes » ; « semi » et « marathon » restent dans le nom
    take(/\b(\d+(?:[.,]\d+)?|[a-z]+)\s*(?:km|kms|kilometres?|kilo|bornes)\b/, m => { const n = num(m[1]); if (n > 0) { out.distance = String(n).replace(".", ",") + " km"; if (m.index <= 1) cut.pop(); } });
    if (!out.distance) {
      if (/\bsemi(?:[ -]marathon)?\b/.test(t)) out.distance = "21,1 km";
      else if (/\bmarathon\b/.test(t)) out.distance = "42,195 km";
      else if (/\b(?:dix|10) ?k\b/.test(t)) out.distance = "10 km";
    }

    // Discipline
    const km = parseFloat((out.distance || "").replace(",", "."));
    if (/\b(cyclo|cyclosportive|velo|gravel|vtt)\b/.test(t)) out.type = "velo";
    else if (/\btriathlon\b/.test(t)) out.type = "triathlon";
    else if (/\b(ultra[ -]?trail|ultra)\b/.test(t) && /\btrail\b/.test(t)) out.type = "ultra";
    else if (/trail/.test(t)) out.type = km > 42.2 ? "ultra" : "trail";
    else if (km > 42.2 || /\bultra\b/.test(t)) out.type = "ultra_route";
    else out.type = "route";

    // Statut
    take(/\b(?:je suis |deja )?(?:pas encore inscrit|a m'inscrire|je dois m'inscrire|inscription a faire|inscriptions? (?:pas encore )?ouvertes?)e?\b/, () => { out.status = "a_inscrire"; }) ||
    take(/\b(?:liste d'attente|en attente)\b/, () => { out.status = "attente"; }) ||
    take(/\b(?:je suis |deja )?inscrite?s?\b/, () => { out.status = "inscrit"; }) ||
    take(/\b(?:juste |c'est )?une idee\b/, () => { out.status = "idee"; });

    // Lieu : « à Lons-le-Saunier » (après avoir retiré la date)
    const rest = t.split("").map((c, i) => cut.some(([a, b]) => i >= a && i < b) ? " " : c).join("");
    const pl = /\b(?:a|au|aux|en|sur|vers) ([a-z][a-z'-]+(?: (?:de |du |des |la |le |les |l'|sur |en )?[a-z][a-z'-]+){0,3})/.exec(rest);
    if (pl) {
      const word = src.slice(pl.index + pl[0].length - pl[1].length, pl.index + pl[0].length);
      // Un lieu commence par une majuscule dans la dictée ; sinon on ne prend pas le risque
      if (/^[A-ZÀ-Ý]/.test(word.trim())) { out.place = word.trim().replace(/[.,;]+$/, ""); cut.push([pl.index, pl.index + pl[0].length]); }
    }

    // Nom : ce qui reste, sans les mots d'introduction
    let name = src.split("").map((c, i) => cut.some(([a, b]) => i >= a && i < b) ? " " : c).join("");
    for (let k = 0; k < 3; k++) name = name.replace(/^\s*(?:ajoute(?:r)?|nouvelle|course|c'est|je fais|je cours|je vais courir|il y a)\s*(?:la |le |l'|les |une |un )?/i, "");
    name = name.replace(/\s+(?:trail|route|velo|vélo)\s*$/i, "")
      .replace(/\b(?:et|avec|le|la|de|du)\s*[,.]?\s*$/i, "").replace(/[\s,.;:]+/g, " ").replace(/\s+(?:et|avec|le|la|de|du)$/i, "").trim();
    if (name) out.name = name.charAt(0).toUpperCase() + name.slice(1);
    return out;
  };
})();
