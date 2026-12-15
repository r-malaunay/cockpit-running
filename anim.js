/* RunHub : petits bonshommes animés qui montrent chaque exercice (vue de profil, deux positions qui alternent). */
(function () {
  // Position debout de référence. h tête, n épaules, p hanches, k genou, f cheville, t pointe de pied, e coude, w main. Le 2 désigne le membre opposé.
  const S = { h: [60, 12], n: [60, 22], p: [60, 46], k: [60, 64], f: [60, 82], t: [67, 84], e: [60, 35], w: [60, 47] };
  const P = (o, base = S) => Object.assign({}, base, o);
  const A = {
    squat: { prop: "kb", a: P({ e: [64, 31], w: [67, 25] }), b: P({ h: [56, 30], n: [55, 40], p: [46, 60], k: [64, 64], e: [61, 47], w: [65, 41] }) },
    iso: { prop: "band", a: P({ h: [55, 30], n: [54, 40], p: [45, 59], k: [62, 64], e: [62, 46], w: [68, 44] }), b: P({ h: [54, 32], n: [53, 42], p: [44, 61], k: [62, 65], e: [62, 48], w: [68, 46] }) },
    lunge: { prop: "kb", a: P({ e: [64, 31], w: [67, 25] }), b: P({ h: [59, 24], n: [59, 34], p: [58, 58], k: [74, 62], f: [74, 82], t: [81, 84], k2: [48, 80], f2: [34, 80], t2: [30, 84], e: [63, 44], w: [66, 38] }) },
    step: { prop: "box", a: P({ h: [56, 14], n: [56, 24], p: [56, 48], k: [70, 52], f: [74, 70], t: [81, 72], k2: [55, 66], f2: [52, 82], t2: [59, 84] }), b: P({ h: [72, 0], n: [72, 10], p: [72, 34], k: [73, 52], f: [74, 70], t: [81, 72], k2: [70, 52], f2: [70, 70], t2: [77, 72], e: [72, 23], w: [72, 35] }) },
    bridge: { a: { h: [18, 75], n: [28, 78], p: [54, 79], k: [70, 64], f: [82, 82], t: [89, 84], e: [40, 82], w: [52, 83] }, b: { h: [18, 75], n: [28, 76], p: [54, 62], k: [72, 58], f: [82, 82], t: [89, 84], e: [40, 82], w: [52, 83] } },
    hipthrust: { prop: "bench", a: { h: [20, 50], n: [30, 56], p: [48, 74], k: [68, 62], f: [80, 82], t: [87, 84], e: [34, 66], w: [40, 72] }, b: { h: [20, 50], n: [30, 56], p: [52, 56], k: [70, 56], f: [80, 82], t: [87, 84], e: [40, 58], w: [50, 58] } },
    sideabd: { a: { h: [16, 72], n: [26, 76], p: [52, 79], k: [72, 80], f: [92, 81], t: [97, 84], k2: [72, 77], f2: [92, 78], t2: [97, 81], e: [30, 70], w: [38, 80] }, b: { h: [16, 72], n: [26, 76], p: [52, 79], k: [72, 80], f: [92, 81], t: [97, 84], k2: [71, 66], f2: [89, 54], t2: [94, 52], e: [30, 70], w: [38, 80] } },
    plank: { a: { h: [22, 58], n: [30, 62], p: [60, 67], k: [78, 73], f: [96, 80], t: [99, 84], e: [30, 82], w: [42, 82] }, b: { h: [22, 57], n: [30, 61], p: [60, 64], k: [78, 72], f: [96, 80], t: [99, 84], e: [30, 82], w: [42, 82] } },
    swing: { prop: "kb", a: { h: [82, 34], n: [74, 38], p: [50, 50], k: [56, 66], f: [56, 82], t: [63, 84], e: [68, 52], w: [60, 66] }, b: P({ h: [57, 12], n: [58, 22], p: [58, 46], k: [58, 64], f: [58, 82], t: [65, 84], e: [70, 25], w: [82, 24] }) },
    rdl: { prop: "kb", a: P({ w: [60, 48] }), b: { h: [84, 36], n: [76, 38], p: [54, 48], k: [58, 65], f: [58, 82], t: [65, 84], e: [74, 52], w: [72, 64] } },
    row: { prop: "kb", bench: 1, a: { h: [82, 40], n: [74, 42], p: [46, 46], k: [44, 65], f: [44, 82], t: [51, 84], e: [74, 55], w: [74, 67], e2: [80, 50], w2: [82, 58] }, b: { h: [82, 40], n: [74, 42], p: [46, 46], k: [44, 65], f: [44, 82], t: [51, 84], e: [62, 36], w: [66, 48], e2: [80, 50], w2: [82, 58] } },
    shrug: { prop: "kb", a: P({ w: [60, 48] }), b: P({ n: [60, 18], e: [60, 31], w: [60, 44] }) },
    chintuck: { a: { h: [17, 76], n: [28, 78], p: [54, 79], k: [70, 64], f: [82, 82], t: [89, 84], e: [40, 82], w: [52, 83] }, b: { h: [20, 74], n: [28, 78], p: [54, 79], k: [70, 64], f: [82, 82], t: [89, 84], e: [40, 82], w: [52, 83] } },
    extrot: { front: 1, prop: "bandside", a: { h: [60, 12], n: [60, 22], p: [60, 46], k: [55, 64], f: [54, 82], k2: [65, 64], f2: [66, 82], e: [51, 34], w: [57, 41], e2: [69, 34], w2: [69, 46] }, b: { h: [60, 12], n: [60, 22], p: [60, 46], k: [55, 64], f: [54, 82], k2: [65, 64], f2: [66, 82], e: [51, 34], w: [39, 37], e2: [69, 34], w2: [69, 46] } },
    pushup: { prop: "table", a: { h: [30, 28], n: [36, 34], p: [66, 58], k: [83, 70], f: [98, 82], t: [103, 84], e: [32, 45], w: [28, 56] }, b: { h: [34, 40], n: [40, 45], p: [68, 64], k: [84, 73], f: [98, 82], t: [103, 84], e: [46, 48], w: [28, 56] } },
    calf: { prop: "kb", a: P({ w: [60, 48] }), b: P({ h: [60, 8], n: [60, 18], p: [60, 42], k: [60, 60], f: [62, 77], t: [67, 84], e: [60, 31], w: [60, 44] }) },
    seatcalf: { prop: "seat", a: { h: [40, 20], n: [40, 30], p: [42, 56], k: [62, 56], f: [62, 80], t: [69, 82], e: [50, 44], w: [60, 52] }, b: { h: [40, 18], n: [40, 28], p: [42, 56], k: [62, 52], f: [63, 75], t: [69, 82], e: [50, 42], w: [60, 48] } },
    toe: { prop: "wall", a: P({ t: [67, 84] }), b: P({ t: [65, 75] }) },
    balance: { a: P({ k2: [66, 56], f2: [62, 70], t2: [68, 72], e: [52, 34], w: [46, 42], e2: [68, 34], w2: [74, 42] }), b: P({ h: [62, 12], n: [61, 22], k2: [66, 56], f2: [62, 70], t2: [68, 72], e: [54, 32], w: [47, 38], e2: [70, 34], w2: [76, 44] }) },
    march: { prop: "band", a: P({ k2: [62, 64], f2: [62, 82] }), b: P({ k2: [76, 48], f2: [74, 66], t2: [80, 68] }) },
    birddog: { a: { h: [22, 56], n: [30, 60], p: [62, 60], k: [62, 82], f: [78, 82], t: [80, 84], e: [30, 71], w: [30, 82] }, b: { h: [22, 56], n: [30, 60], p: [62, 60], k: [62, 82], f: [78, 82], t: [80, 84], e: [30, 71], w: [30, 82], e2: [18, 58], w2: [6, 56], k2: [78, 59], f2: [94, 57], t2: [98, 55] } },
    openbook: { a: { h: [22, 56], n: [30, 60], p: [62, 60], k: [62, 82], f: [78, 82], t: [80, 84], e: [30, 71], w: [30, 82], e2: [32, 64], w2: [26, 62] }, b: { h: [24, 52], n: [30, 60], p: [62, 60], k: [62, 82], f: [78, 82], t: [80, 84], e: [30, 71], w: [30, 82], e2: [32, 48], w2: [30, 36] } },
    superman: { a: { h: [18, 79], n: [28, 81], p: [56, 81], k: [74, 82], f: [92, 82], t: [96, 82], e: [18, 82], w: [8, 82] }, b: { h: [18, 72], n: [28, 76], p: [56, 81], k: [74, 79], f: [92, 75], t: [96, 74], e: [18, 70], w: [8, 66] } },
    legcurl: { prop: "seat", a: { h: [44, 20], n: [44, 30], p: [48, 56], k: [68, 56], f: [86, 58], t: [90, 52], e: [54, 44], w: [62, 54] }, b: { h: [44, 20], n: [44, 30], p: [48, 56], k: [68, 56], f: [66, 76], t: [72, 80], e: [54, 44], w: [62, 54] } },
    legext: { prop: "seat", a: { h: [44, 20], n: [44, 30], p: [48, 56], k: [68, 56], f: [68, 76], t: [74, 80], e: [54, 44], w: [62, 54] }, b: { h: [44, 20], n: [44, 30], p: [48, 56], k: [68, 56], f: [84, 66], t: [88, 61], e: [54, 44], w: [62, 54] } },
    legpress: { prop: "press", a: { h: [22, 44], n: [30, 50], p: [50, 66], k: [58, 46], f: [74, 54], t: [76, 47], e: [40, 60], w: [48, 66] }, b: { h: [22, 44], n: [30, 50], p: [50, 66], k: [68, 56], f: [86, 50], t: [88, 43], e: [40, 60], w: [48, 66] } },
    pulldown: { prop: "bar", seat: 1, a: { h: [56, 24], n: [56, 34], p: [56, 58], k: [74, 58], f: [76, 80], t: [83, 82], e: [60, 16], w: [62, 4] }, b: { h: [56, 24], n: [56, 34], p: [56, 58], k: [74, 58], f: [76, 80], t: [83, 82], e: [66, 44], w: [63, 30] } },
    facepull: { prop: "cable", a: P({ e: [72, 24], w: [84, 22] }), b: P({ e: [50, 21], w: [62, 16] }) },
    press: { a: P({ e: [68, 30], w: [64, 18] }), b: P({ e: [63, 9], w: [62, -4] }) },
    nordic: { a: { h: [60, 26], n: [60, 36], p: [60, 60], k: [60, 82], f: [80, 82], t: [82, 78], e: [62, 48], w: [66, 56] }, b: { h: [94, 40], n: [87, 47], p: [72, 66], k: [60, 82], f: [80, 82], t: [82, 78], e: [96, 56], w: [102, 64] } },
    latwalk: { front: 1, prop: "bandknee", a: { h: [56, 12], n: [56, 22], p: [56, 46], k: [48, 63], f: [44, 82], k2: [64, 63], f2: [68, 82], e: [48, 34], w: [50, 45], e2: [64, 34], w2: [62, 45] }, b: { h: [64, 12], n: [64, 22], p: [64, 46], k: [58, 63], f: [58, 82], k2: [70, 63], f2: [70, 82], e: [56, 34], w: [58, 45], e2: [72, 34], w2: [70, 45] } },
    abdmachine: { front: 1, prop: "seatfront", a: { h: [60, 18], n: [60, 28], p: [60, 52], k: [52, 56], f: [52, 78], k2: [68, 56], f2: [68, 78], e: [50, 40], w: [48, 52], e2: [70, 40], w2: [72, 52] }, b: { h: [60, 18], n: [60, 28], p: [60, 52], k: [40, 56], f: [44, 78], k2: [80, 56], f2: [76, 78], e: [50, 40], w: [48, 52], e2: [70, 40], w2: [72, 52] } },
    jump: { a: P({ e: [52, 34], w: [46, 44], e2: [68, 34], w2: [74, 44] }), b: P({ h: [60, 6], n: [60, 16], p: [60, 40], k: [61, 58], f: [60, 75], t: [66, 79], e: [52, 28], w: [46, 38], e2: [68, 28], w2: [74, 38] }) },
    hanging: { prop: "pull", a: { h: [60, 10], n: [60, 20], p: [60, 44], k: [60, 62], f: [60, 80], t: [66, 82], e: [56, 10], w: [58, -2] }, b: { h: [60, 10], n: [60, 20], p: [60, 44], k: [76, 44], f: [76, 62], t: [82, 64], e: [56, 10], w: [58, -2] } },
    walk: { prop: "tread", a: P({ k: [66, 63], f: [70, 80], t: [77, 82], k2: [56, 64], f2: [48, 80], t2: [55, 84], e: [56, 34], w: [52, 44], e2: [64, 34], w2: [70, 42] }), b: P({ k: [56, 64], f: [48, 80], t: [55, 84], k2: [66, 63], f2: [70, 80], t2: [77, 82], e: [64, 34], w: [70, 42], e2: [56, 34], w2: [52, 44] }) }
  };
  // Nom de l'exercice vers animation (premier motif qui correspond)
  const MAP = [
    [/squat espagnol|chaise contre/, "iso"], [/bulgare|fente|psoas/, "lunge"], [/squat/, "squat"],
    [/descente|montée sur|box aux/, "step"], [/hip thrust/, "hipthrust"], [/pont/, "bridge"],
    [/abduction couché/, "sideabd"], [/machine (abducteurs|adducteurs)/, "abdmachine"], [/planche|gainage/, "plank"],
    [/swing/, "swing"], [/soulevé de terre|roumain|banc à lombaires/, "rdl"], [/rowing kettlebell/, "row"],
    [/rowing assis|tirage horizontal|face pull|pallof/, "facepull"], [/tirage vertical/, "pulldown"],
    [/mollets? à la presse|mollets à la presse/, "calf"], [/presse/, "legpress"], [/développé/, "press"],
    [/haussements|shrugs/, "shrug"], [/menton/, "chintuck"], [/rotation externe/, "extrot"], [/pompes/, "pushup"],
    [/mollets assis|genou plié/, "seatcalf"], [/relevés de pointe|talons|orteils relevés|pied court|serviette|4 directions/, "toe"],
    [/mollet|pointe/, "calf"], [/équilibre/, "balance"], [/montée de genou/, "march"], [/bird dog/, "birddog"],
    [/rotation du thorax/, "openbook"], [/superman|y t w/, "superman"], [/leg curl/, "legcurl"], [/leg extension/, "legext"],
    [/nordic/, "nordic"], [/marche latérale/, "latwalk"], [/corde|sauts/, "jump"], [/relevés de genoux/, "hanging"], [/tapis/, "walk"]
  ];
  window.animFor = name => { const n = String(name || "").toLowerCase(); const m = MAP.find(([re]) => re.test(n)); return m ? m[1] : null; };

  const props = (k, a) => {
    const g = 'fill="var(--sunk-2)" stroke="var(--line-2)" stroke-width="1"';
    switch (a.prop) {
      case "box": return `<rect x="64" y="70" width="34" height="14" rx="2" ${g}/>`;
      case "bench": return `<rect x="6" y="58" width="30" height="8" rx="2" ${g}/>`;
      case "table": return `<rect x="14" y="56" width="18" height="28" rx="2" ${g}/>`;
      case "seat": return `<rect x="34" y="56" width="26" height="6" rx="2" ${g}/><rect x="30" y="20" width="6" height="40" rx="2" ${g}/>`;
      case "seatfront": return `<rect x="44" y="52" width="32" height="6" rx="2" ${g}/>`;
      case "press": return `<path d="M14 40 L46 70" stroke="var(--line-2)" stroke-width="6" stroke-linecap="round"/>`;
      case "wall": return `<rect x="46" y="0" width="4" height="84" ${g}/>`;
      case "pull": return `<rect x="40" y="-6" width="40" height="3" rx="1.5" ${g}/>`;
      case "tread": return `<path d="M30 86 L100 80" stroke="var(--line-2)" stroke-width="3" stroke-linecap="round"/>`;
      default: return "";
    }
  };
  const SEG = [["n", "p"], ["p", "k"], ["k", "f"], ["f", "t"], ["p", "k2"], ["k2", "f2"], ["f2", "t2"], ["n", "e"], ["e", "w"], ["n", "e2"], ["e2", "w2"]];
  const fill = o => { const r = Object.assign({}, o); r.k2 = r.k2 || r.k; r.f2 = r.f2 || r.f; r.t2 = r.t2 || r.t || r.f; r.t = r.t || r.f; r.e2 = r.e2 || r.e; r.w2 = r.w2 || r.w; return r; };
  window.animSvg = function (key) {
    const a = A[key]; if (!a) return "";
    const back = SEG.map(([x, y], i) => `<line data-s="${i}" class="${/2/.test(x + y) ? "far" : ""}" stroke-linecap="round"/>`).join("");
    const g = 'fill="var(--sunk-2)" stroke="var(--line-2)" stroke-width="1"';
    const extra = (a.bench ? `<rect x="76" y="58" width="26" height="26" rx="2" ${g}/>` : "") + (a.seat ? `<rect x="44" y="58" width="24" height="26" rx="2" ${g}/>` : "");
    return `<svg class="anim" data-anim="${key}" viewBox="0 -10 120 98" aria-hidden="true">${props(key, a)}${extra}<line x1="2" y1="84.5" x2="118" y2="84.5" stroke="var(--line-2)" stroke-width="1.2"/>${back}<circle class="hd" r="5.5"/>${a.prop === "kb" ? '<g class="kb"><circle r="4.2"/><path d="M-2.5 -4 Q0 -8 2.5 -4" fill="none" stroke-width="1.6"/></g>' : ""}${/band|cable|bar/.test(a.prop || "") ? '<line class="band"/>' : ""}</svg>`;
  };
  const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function frame(ts) {
    document.querySelectorAll("svg.anim").forEach(svg => {
      const a = A[svg.dataset.anim]; if (!a) return;
      const ph = reduce ? 1 : ease((Math.sin(ts / 2600 * Math.PI * 2 - Math.PI / 2) + 1) / 2);
      const pa = fill(a.a), pb = fill(a.b), q = {};
      for (const j in pa) q[j] = [pa[j][0] + (pb[j][0] - pa[j][0]) * ph, pa[j][1] + (pb[j][1] - pa[j][1]) * ph];
      svg.querySelectorAll("line[data-s]").forEach(l => { const [x, y] = SEG[+l.dataset.s]; l.setAttribute("x1", q[x][0]); l.setAttribute("y1", q[x][1]); l.setAttribute("x2", q[y][0]); l.setAttribute("y2", q[y][1]); });
      const hd = svg.querySelector(".hd"); hd.setAttribute("cx", q.h[0]); hd.setAttribute("cy", q.h[1]);
      const kb = svg.querySelector(".kb"); if (kb) kb.setAttribute("transform", `translate(${q.w[0]} ${q.w[1] + 4})`);
      const bd = svg.querySelector(".band"); if (bd) {
        const tgt = a.prop === "cable" ? [116, q.w[1]] : a.prop === "bar" ? [q.w[0] - 14, q.w[1]] : a.prop === "bandknee" ? [q.k2[0], q.k2[1]] : a.prop === "bandside" ? [10, q.w[1]] : [q.w[0], 84];
        const from = a.prop === "bandknee" ? q.k : a.prop === "bar" ? [q.w[0] + 14, q.w[1]] : q.w;
        bd.setAttribute("x1", from[0]); bd.setAttribute("y1", from[1]); bd.setAttribute("x2", tgt[0]); bd.setAttribute("y2", tgt[1]);
      }
    });
    if (!reduce) requestAnimationFrame(frame);
  }
  if (reduce) setInterval(() => frame(0), 500); else requestAnimationFrame(frame);
})();
