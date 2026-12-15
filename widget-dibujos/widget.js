// Dibujos al azar: un dibujo original y sencillo, elegido al azar. Cambia solo cada 4 horas, o al tocar "Otro dibujo".
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o = {}) => Button({ action, args }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const GROUND = P("#FFFFFF", "#141414"), INK = P("#151515", "#EDEDED"), WELL = P("#F1F1F1", "#262626");
const { t, second, main, root: base } = system({ ground: GROUND, well: WELL, ink: INK, gray: P("#151515B3", "#EDEDEDB3"), muted: P("#1515159E", "#EDEDED8C"), accent: INK });
const COLORS = ["#FF6B6B", "#4D96FF", "#2BB673", "#FFC93C", "#A77BF3", "#FF922B"];
const BLOCK = 4 * 3600000;   // un dibujo nuevo cada 4 horas

// Cada dibujo: capas [tipo, trazo]. a = relleno de color, p = relleno de papel, k = relleno de tinta, s = línea de tinta, ps = línea de papel. O cx cy r = un círculo.
const CAT = "M .2 .38 L .24 .12 L .4 .28 Q .5 .25 .6 .28 L .76 .12 L .8 .38 Q .9 .62 .74 .78 Q .5 .92 .26 .78 Q .1 .62 .2 .38 Z";
const FISH = "M .12 .5 Q .4 .18 .68 .5 Q .4 .82 .12 .5 Z M .66 .5 L .9 .3 L .87 .7 Z";
const PETALS = "O .5 .23 .1 O .624 .32 .1 O .576 .465 .1 O .424 .465 .1 O .376 .32 .1";
const LEAF = "M .49 .78 Q .64 .64 .74 .7 Q .64 .82 .49 .78 Z";
const ROCKET = "M .5 .08 Q .68 .24 .64 .64 L .36 .64 Q .32 .24 .5 .08 Z";
const CROWN = "M .3 .52 Q .18 .36 .34 .28 Q .38 .1 .56 .14 Q .74 .14 .74 .32 Q .88 .46 .72 .58 Q .6 .68 .5 .6 Q .38 .68 .3 .52 Z";
const CUP = "M .24 .4 L .7 .4 L .66 .78 Q .47 .86 .28 .78 Z";
const MOON = "M .56 .14 Q .2 .2 .22 .56 Q .28 .86 .7 .84 Q .4 .72 .4 .48 Q .4 .26 .56 .14 Z";
const HULL = "M .14 .6 L .86 .6 L .72 .78 L .28 .78 Z", SAILS = "M .54 .18 L .54 .54 L .8 .54 Z M .46 .24 L .46 .54 L .26 .54 Z";
const BALLOON = "M .5 .08 Q .8 .08 .77 .38 Q .73 .58 .5 .66 Q .27 .58 .23 .38 Q .2 .08 .5 .08 Z M .46 .7 L .5 .66 L .54 .7 Z";
const SNAIL = "M .1 .78 Q .08 .64 .2 .62 L .28 .62 Q .34 .72 .44 .72 L .84 .72 Q .92 .74 .86 .8 L .16 .8 Q .1 .8 .1 .78 Z";
const CONE = "M .35 .5 L .5 .92 L .65 .5 Z", SCOOP = "M .32 .52 Q .24 .4 .35 .32 Q .38 .18 .5 .18 Q .63 .18 .65 .32 Q .76 .4 .68 .52 Z";
const CAP = "M .16 .52 Q .18 .16 .5 .14 Q .82 .16 .84 .52 Z", STEM = "M .39 .52 L .37 .84 Q .5 .9 .63 .84 L .61 .52 Z", SPOTS = "O .36 .36 .05 O .58 .27 .04 O .67 .42 .045";
const ART = [
  { name: "Gato", layers: [["a", CAT], ["s", CAT], ["k", "O .38 .5 .035 O .62 .5 .035 M .46 .6 L .54 .6 L .5 .65 Z"], ["s", "M .3 .64 L .1 .6 M .3 .7 L .11 .74 M .7 .64 L .9 .6 M .7 .7 L .89 .74 M .44 .7 Q .5 .74 .5 .66 Q .5 .74 .56 .7"]] },
  { name: "Pez", layers: [["a", FISH], ["s", FISH + " M .42 .37 Q .5 .5 .42 .63 O .22 .24 .035 O .3 .12 .025"], ["k", "O .27 .46 .035"]] },
  { name: "Casa", layers: [["p", "M .26 .5 L .74 .5 L .74 .84 L .26 .84 Z"], ["a", "M .16 .52 L .5 .2 L .84 .52 Z M .63 .32 L .63 .2 L .7 .2 L .7 .39 Z"], ["s", "M .26 .5 L .26 .84 L .74 .84 L .74 .5 M .16 .52 L .5 .2 L .84 .52 Z M .63 .32 L .63 .2 L .7 .2 L .7 .39 M .44 .84 L .44 .66 L .56 .66 L .56 .84 M .31 .6 L .39 .6 L .39 .68 L .31 .68 Z M .61 .6 L .69 .6 L .69 .68 L .61 .68 Z M .08 .84 L .92 .84 M .67 .15 Q .63 .11 .68 .08 Q .73 .05 .7 .03"]] },
  { name: "Flor", layers: [["a", PETALS + " " + LEAF], ["s", PETALS + " M .5 .56 Q .47 .74 .5 .92 " + LEAF], ["p", "O .5 .36 .065"], ["s", "O .5 .36 .065"]] },
  { name: "Cohete", layers: [["p", ROCKET], ["a", "M .36 .46 L .22 .7 L .37 .64 Z M .64 .46 L .78 .7 L .63 .64 Z M .42 .66 Q .5 .94 .58 .66 Z O .5 .34 .065"], ["s", ROCKET + " M .36 .46 L .22 .7 L .37 .64 M .64 .46 L .78 .7 L .63 .64 M .42 .66 Q .5 .94 .58 .66 O .5 .34 .065"], ["k", "O .2 .2 .015 O .82 .3 .015 O .8 .1 .012"]] },
  { name: "Árbol", layers: [["a", CROWN], ["p", "O .42 .38 .03 O .6 .3 .03 O .62 .48 .03"], ["s", CROWN + " M .46 .9 L .47 .62 M .54 .9 L .53 .62 M .5 .7 L .6 .6 M .1 .9 L .9 .9"]] },
  { name: "Taza", layers: [["a", CUP], ["s", CUP + " M .69 .48 Q .86 .48 .82 .62 Q .78 .7 .67 .7 M .38 .32 Q .33 .25 .39 .19 Q .44 .13 .4 .06 M .55 .32 Q .5 .25 .56 .19 Q .61 .13 .57 .06 M .14 .88 L .8 .88"]] },
  { name: "Sol", layers: [["a", "O .5 .5 .2"], ["s", "O .5 .5 .2 M .5 .22 L .5 .1 M .5 .78 L .5 .9 M .22 .5 L .1 .5 M .78 .5 L .9 .5 M .3 .3 L .22 .22 M .7 .3 L .78 .22 M .3 .7 L .22 .78 M .7 .7 L .78 .78 M .42 .55 Q .5 .63 .58 .55"], ["k", "O .43 .46 .025 O .57 .46 .025"]] },
  { name: "Luna", layers: [["a", MOON], ["s", MOON + " M .72 .24 L .72 .36 M .66 .3 L .78 .3 M .8 .52 L .8 .6 M .76 .56 L .84 .56"], ["k", "O .64 .62 .015"]] },
  { name: "Barco", layers: [["a", HULL], ["p", SAILS], ["s", HULL + " M .5 .6 L .5 .12 " + SAILS + " M .5 .12 L .62 .16 L .5 .2 M .08 .88 Q .19 .82 .3 .88 Q .41 .94 .52 .88 Q .63 .82 .74 .88 Q .85 .94 .92 .88"]] },
  { name: "Globo", layers: [["a", BALLOON], ["s", BALLOON + " M .5 .7 Q .43 .78 .52 .84 Q .6 .9 .5 .96"], ["ps", "M .34 .3 Q .35 .2 .43 .16"]] },
  { name: "Caracol", layers: [["p", SNAIL], ["s", SNAIL + " M .17 .62 L .13 .46 M .24 .62 L .26 .46"], ["k", "O .13 .45 .025 O .26 .45 .025"], ["a", "O .56 .5 .22"], ["s", "O .56 .5 .22 M .56 .5 Q .62 .42 .67 .5 Q .69 .63 .55 .64 Q .41 .62 .42 .48 Q .45 .32 .62 .33"]] },
  { name: "Helado", layers: [["p", CONE], ["s", CONE + " M .42 .52 L .56 .82 M .58 .52 L .44 .82"], ["a", SCOOP], ["s", SCOOP + " M .53 .09 Q .56 .03 .62 .04"], ["k", "O .52 .13 .045"]] },
  { name: "Seta", layers: [["a", CAP], ["p", STEM + " " + SPOTS], ["s", CAP + " " + STEM + " " + SPOTS + " M .1 .88 L .9 .88"]] },
];
const N = ART.length, ARGS = { M: 2, L: 2, Q: 4, C: 6, A: 5, Z: 0, O: 3 }, CACHE = new Map();
const parse = str => { if (CACHE.has(str)) return CACHE.get(str); const tk = str.trim().split(/\s+/), out = [];
  for (let i = 0; i < tk.length;) { const c = tk[i++], a = tk.slice(i, i + ARGS[c]).map(Number); i += ARGS[c];
    if (c === "O") out.push(["M", a[0] + a[2], a[1]], ["A", a[0], a[1], a[2], 0, 360], ["Z"]); else out.push([c, ...a]); }
  CACHE.set(str, out); return out; };
const blockOf = now => Math.floor((now - new Date(now).getTimezoneOffset() * 60000) / BLOCK);
const nextAt = now => (blockOf(now) + 1) * BLOCK + new Date(now).getTimezoneOffset() * 60000;
const pick = (seed, block) => { const r = dice((seed * 7919 + block * 104729) % 2147483646 + 1); r(); r(); return { i: Math.floor(r() * N), c: Math.floor(r() * COLORS.length), tilt: [-6, 0, 6][Math.floor(r() * 3)] }; };
const add = (list, i) => (list.includes(i) ? list : [...list, i]);
const drawing = ({ i, c, tilt }, size, label = true) => { const lw = Math.min(5, Math.max(1.5, size / 48));
  return ZStack({ width: size, height: size, rotation: tilt, label: label ? "Dibujo: " + ART[i].name : undefined },
    ART[i].layers.map(([k, d]) => Path({ d: parse(d), width: size, height: size, ...(k === "s" || k === "ps" ? { stroke: k === "s" ? INK : GROUND, lineWidth: lw, lineCap: "round" } : { fill: k === "a" ? COLORS[c] : k === "k" ? INK : GROUND }) }))); };

widget = {
  layout: 2,
  initialState: { seed: 1, seen: [], count: 0 },
  refreshMinutes: 720,
  async load(ctx) { const s = ctx.state; if (!s.count) { s.seed = ctx.now % 100000 + 1; s.count = 1; } s.seen = add(s.seen, pick(s.seed, blockOf(ctx.now)).i); },
  timeline(ctx) { const first = nextAt(ctx.now); return Array.from({ length: 12 }, (_, k) => ({ at: first + k * BLOCK + 1000, state: {} })); },
  actions: {
    shuffle(ctx) { const s = ctx.state, b = blockOf(ctx.now), cur = pick(s.seed, b).i; s.seen = add(s.seen, cur);
      let n = 0; do { s.seed++; } while (pick(s.seed, b).i === cur && ++n < 30);
      s.seen = add(s.seen, pick(s.seed, b).i); s.count = (s.count || 0) + 1; },
  },
  render(ctx) { const s = ctx.state, f = ctx.family, h = ctx.height - 40, w = ctx.width - 40, cur = pick(s.seed, blockOf(ctx.now)), name = ART[cur.i].name;
    const seen = new Set([...s.seen, cur.i]), root = { ...base, design: "rounded" };
    const clock = new Intl.DateTimeFormat(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units.hours === 12, timeZone: ctx.timeZone }).format(new Date(nextAt(ctx.now)));
    const art = size => ZStack({ maxWidth: "infinity", height: size }, drawing(cur, size));
    const wide = main("Otro dibujo", "shuffle", undefined, { icon: "shuffle", maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } });
    if (f === "small") return VStack({ ...root, spacing: 8 }, art(h - 44),
      HStack({ spacing: 8, height: 36, maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } },
        t(name, 17, "semibold", { padding: { leading: 4 }, accentable: true, ...LEFT }),
        Button({ action: "shuffle" }, Icon("shuffle", { label: "Otro dibujo", font: 17, weight: "bold", color: GROUND, background: INK, width: 36, height: 36, clip: "circle" }))));
    if (f === "medium") return HStack({ ...root, spacing: 16 }, VStack({ width: h, height: h }, drawing(cur, h)),
      VStack({ align: "leading", spacing: 2, ...FULL, frameAlign: "leading" }, second("Dibujo al azar"), t(name, 28, "bold", { accentable: true }), Spacer({ minLength: 0 }),
        main("Otro dibujo", "shuffle", undefined, { maxWidth: "infinity", margin: { trailing: -4, bottom: -4 } })));
    const xl = f === "extraLarge", tw = (w - 48) / 7, coll = xl ? 2 * tw + 8 : 18, size = Math.min(w / 1.12, h - (12 + 34 + 12 + 16 + 8 + coll + 16 + 40));   // room for the tilt
    const labels = HStack({ spacing: 8, maxWidth: "infinity" }, second(seen.size + " de " + N + " vistos", 13, LEFT), second("Otro a las " + clock, 13, { fixedSize: true }));
    const dots = Dots({ data: ART.map((_, i) => (seen.has(i) ? 1 : 0)), columns: N, gap: 0.3, color: INK, today: cur.i, label: seen.size + " de " + N + " dibujos vistos", maxWidth: "infinity", height: 18 });
    const tile = i => ZStack({ width: tw, height: tw, background: WELL, cornerRadius: 10 }, seen.has(i) ? drawing({ i, c: i % COLORS.length, tilt: 0 }, tw - 6, false) : t("?", 15, "semibold", { color: { color: INK, opacity: 0.5 } }));
    const gallery = VStack({ spacing: 8, label: seen.size + " de " + N + " dibujos vistos" }, [0, 7].map(o => HStack({ spacing: 8 }, ART.slice(o, o + 7).map((_, k) => tile(o + k)))));
    return VStack({ ...root, spacing: 0 }, art(size), Spacer({ minLength: 12 }),
      t(name, 28, "bold", { accentable: true, ...LEFT }), Spacer({ minLength: 12 }),
      VStack({ spacing: 8, maxWidth: "infinity" }, labels, xl ? gallery : dots), Spacer({ minLength: 16 }), wide);
  },
};
