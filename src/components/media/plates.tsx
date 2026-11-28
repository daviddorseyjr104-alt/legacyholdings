"use client";

/**
 * TEMPORARY GENERATIVE PLATES
 * ---------------------------------------------------------------------------
 * Original, procedurally drawn SVG scenes used as stand-ins until licensed
 * photography/footage is supplied. They are deterministic (seeded) so server
 * and client renders match. Replace them by adding real media in
 * `src/content/media.ts` — see MEDIA.md. No third-party imagery is used here.
 */

import { useId, type ReactNode } from "react";

export type PlateId =
  | "horizon"
  | "warehouse"
  | "workshop"
  | "rooftop"
  | "founder"
  | "factory"
  | "conduit"
  | "facility"
  | "docks"
  | "office";

const C = {
  obsidian: "#080a0b",
  ink: "#050607",
  charcoal: "#171b1d",
  steel: "#858b90",
  bronze: "#a38b62",
  bronzeLight: "#d9c49a",
  ivory: "#f2f0e9",
};

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => Math.round(n * 10) / 10;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type Pt = [number, number];
const pts = (p: Pt[]) => p.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function Blur({ id, s }: { id: string; s: number }) {
  return (
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={s} />
    </filter>
  );
}

/* ------------------------------------------------------------------------ */
/* 1. Industrial horizon at sunrise                                          */
/* ------------------------------------------------------------------------ */
function Horizon({ p }: { p: string }) {
  const R = rng(7);
  let far = "M0 662";
  for (let x = 0; x < 1600; ) {
    const w = 18 + R() * 70;
    const h = 6 + R() * 34;
    far += ` L${f(x)} ${f(662 - h)} L${f(x + w)} ${f(662 - h)}`;
    x += w;
  }
  far += " L1600 662 L1600 700 L0 700 Z";

  const stacks: [number, number, number][] = [
    [420, 18, 372],
    [468, 13, 430],
    [962, 22, 330],
    [1012, 15, 408],
  ];
  const tanks = [618, 700, 782];
  const poles = [-40, 470, 980, 1490];

  return (
    <Frame>
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060809" />
          <stop offset="0.42" stopColor="#13171a" />
          <stop offset="0.62" stopColor="#3b3326" />
          <stop offset="0.73" stopColor="#8c7450" />
          <stop offset="0.78" stopColor="#1a1a17" />
        </linearGradient>
        <radialGradient id={`${p}sun`} cx="1415" cy="660" r="700" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={C.bronzeLight} stopOpacity="0.85" />
          <stop offset="0.12" stopColor={C.bronze} stopOpacity="0.55" />
          <stop offset="0.5" stopColor={C.bronze} stopOpacity="0.12" />
          <stop offset="1" stopColor={C.bronze} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.bronze} stopOpacity="0" />
          <stop offset="0.6" stopColor={C.bronze} stopOpacity="0.22" />
          <stop offset="1" stopColor={C.bronze} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0f10" />
          <stop offset="1" stopColor={C.ink} />
        </linearGradient>
        <Blur id={`${p}b20`} s={20} />
        <Blur id={`${p}b6`} s={6} />
      </defs>

      <rect width="1600" height="900" fill={`url(#${p}sky)`} />
      <rect width="1600" height="900" fill={`url(#${p}sun)`} />
      <circle cx="1415" cy="652" r="30" fill="#f6ebd2" opacity="0.95" />
      <path d={far} fill="#2a261f" opacity="0.9" />
      <rect y="560" width="1600" height="150" fill={`url(#${p}haze)`} />

      {/* plumes */}
      <g filter={`url(#${p}b20)`} fill={C.ivory}>
        {stacks.map(([x, w, top], i) => (
          <g key={i} opacity={0.07 + i * 0.015}>
            <ellipse cx={x + w / 2 + 40} cy={top - 50} rx={70} ry={34} />
            <ellipse cx={x + w / 2 + 140} cy={top - 110} rx={120} ry={46} />
          </g>
        ))}
      </g>

      {/* industrial complex */}
      <g fill="#111415">
        <rect x="250" y="598" width="310" height="110" />
        <rect x="560" y="622" width="190" height="86" />
        <rect x="870" y="588" width="270" height="120" />
        <rect x="1140" y="632" width="210" height="76" />
        <path d="M250 598 L300 572 L510 572 L560 598 Z" />
        {stacks.map(([x, w, top], i) => (
          <g key={i}>
            <path d={`M${x} 600 L${x + 2} ${top} L${x + w - 2} ${top} L${x + w} 600 Z`} />
            <rect x={x - 2} y={top - 6} width={w + 4} height={8} />
          </g>
        ))}
        {tanks.map((x) => (
          <g key={x}>
            <rect x={x - 34} y={560} width={68} height={70} />
            <ellipse cx={x} cy={560} rx={34} ry={8} />
          </g>
        ))}
        {/* water tower */}
        <g stroke="#111415" strokeWidth="4">
          <line x1="150" y1="700" x2="166" y2="540" />
          <line x1="230" y1="700" x2="214" y2="540" />
          <line x1="156" y1="640" x2="224" y2="600" />
          <line x1="224" y1="640" x2="156" y2="600" />
        </g>
        <rect x="150" y="490" width="80" height="54" rx="4" />
        <path d="M146 492 L190 462 L234 492 Z" />
      </g>
      {/* gantry crane */}
      <g stroke="#111415" fill="none">
        <path d="M1196 708 L1216 468 M1306 708 L1286 468" strokeWidth="9" />
        <path d="M1140 468 L1440 468" strokeWidth="11" />
        <path d="M1216 468 L1251 420 L1286 468" strokeWidth="4" />
        <path d="M1380 474 L1380 560" strokeWidth="2" />
      </g>
      <rect x="1364" y="474" width="34" height="18" fill="#111415" />
      {/* pipe rack */}
      <g stroke="#111415" strokeWidth="3">
        <line x1="560" y1="640" x2="870" y2="640" />
        <line x1="560" y1="650" x2="870" y2="650" />
      </g>

      {/* rim light on facing edges */}
      <g fill={C.bronzeLight} opacity="0.35">
        {stacks.map(([x, w, top], i) => (
          <rect key={i} x={x + w - 3} y={top} width={1.5} height={600 - top} />
        ))}
        <rect x="1138" y="588" width="2" height="120" />
      </g>

      {/* foreground ground */}
      <path d="M0 708 Q400 694 800 704 T1600 700 L1600 900 L0 900 Z" fill={`url(#${p}ground)`} />
      <ellipse cx="1415" cy="760" rx="60" ry="140" fill={C.bronze} opacity="0.16" filter={`url(#${p}b20)`} />

      {/* transmission line */}
      <g stroke="#050607" fill="none">
        {poles.map((x) => (
          <g key={x}>
            <line x1={x} y1="900" x2={x} y2="528" strokeWidth="9" />
            <line x1={x - 58} y1="548" x2={x + 58} y2="548" strokeWidth="6" />
            <line x1={x - 38} y1="578" x2={x + 38} y2="578" strokeWidth="5" />
          </g>
        ))}
        {poles.slice(0, -1).map((x, i) => {
          const nx = poles[i + 1];
          return (
            <g key={x} strokeWidth="1.4" opacity="0.9">
              {[-56, 0, 56].map((o) => (
                <path key={o} d={`M${x + o} 548 Q${(x + nx) / 2 + o} 620 ${nx + o} 548`} />
              ))}
              {[-36, 36].map((o) => (
                <path key={o} d={`M${x + o} 578 Q${(x + nx) / 2 + o} 640 ${nx + o} 578`} />
              ))}
            </g>
          );
        })}
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 2. Warehouse interior with skylight shafts                                */
/* ------------------------------------------------------------------------ */
function Warehouse({ p }: { p: string }) {
  const R = rng(21);
  const VX = 800;
  const VY = 450;
  const N = 13;
  const ds = Array.from({ length: N }, (_, i) => 1 / (1 + i * 0.55));
  const y = (h: number, d: number) => VY - h * d;
  const levels = [-420, -232, -44, 144, 332];
  const sides = [-1, 1] as const;

  const boxes: { poly: string; fill: string; lit: boolean }[] = [];
  for (const s of sides) {
    for (let i = 0; i < N - 1; i++) {
      const [d0, d1] = [ds[i], ds[i + 1]];
      const x0 = VX + s * 760 * d0;
      const x1 = VX + s * 760 * d1;
      for (let k = 0; k < levels.length - 1; k++) {
        if (R() < 0.18) continue;
        const h0 = levels[k] + 8;
        const h1 = levels[k] + 8 + 110 + R() * 50;
        const inset = 0.08;
        const xa = lerp(x0, x1, inset);
        const xb = lerp(x0, x1, 1 - inset);
        const da = lerp(d0, d1, inset);
        const db = lerp(d0, d1, 1 - inset);
        boxes.push({
          poly: pts([
            [xa, y(h0, da)],
            [xb, y(h0, db)],
            [xb, y(h1, db)],
            [xa, y(h1, da)],
          ]),
          fill: ["#15191b", "#1b2022", "#121517", "#1f2325"][Math.floor(R() * 4)],
          lit: R() < 0.25,
        });
      }
    }
  }
  const dEnd = ds[N - 1];
  const skylights = [1, 3, 5, 7, 9];

  return (
    <Frame>
      <defs>
        <radialGradient id={`${p}glow`} cx={VX} cy={VY} r="700" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={C.bronzeLight} stopOpacity="0.55" />
          <stop offset="0.25" stopColor={C.bronze} stopOpacity="0.18" />
          <stop offset="1" stopColor={C.obsidian} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}shaft`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.ivory} stopOpacity="0.2" />
          <stop offset="1" stopColor={C.ivory} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1b19" />
          <stop offset="1" stopColor={C.ink} />
        </linearGradient>
        <Blur id={`${p}b10`} s={10} />
        <Blur id={`${p}b30`} s={30} />
      </defs>
      <rect width="1600" height="900" fill="#0b0d0e" />
      <polygon points={pts([[0, 900], [1600, 900], [VX + 760 * dEnd, y(-420, dEnd)], [VX - 760 * dEnd, y(-420, dEnd)]])} fill={`url(#${p}floor)`} />
      <rect width="1600" height="900" fill={`url(#${p}glow)`} />
      {/* far door */}
      <rect x={VX - 62} y={y(140, dEnd)} width={124} height={y(-420, dEnd) - y(140, dEnd)} fill="#efe2c4" opacity="0.92" />
      <ellipse cx={VX} cy={y(-420, dEnd) + 120} rx="120" ry="220" fill={C.bronze} opacity="0.18" filter={`url(#${p}b30)`} />
      {/* aisle markings */}
      <g stroke={C.bronze} strokeOpacity="0.35" strokeWidth="3" strokeDasharray="38 26">
        <line x1={VX - 230} y1="900" x2={VX - 18} y2={y(-420, dEnd)} />
        <line x1={VX + 230} y1="900" x2={VX + 18} y2={y(-420, dEnd)} />
      </g>
      {/* ceiling beams */}
      <g stroke="#1c2022" strokeWidth="2">
        {ds.map((d, i) => (
          <line key={i} x1={VX - 760 * d} y1={y(520, d)} x2={VX + 760 * d} y2={y(520, d)} strokeWidth={Math.max(1, 14 * d)} />
        ))}
      </g>
      {/* skylights + shafts */}
      {skylights.map((i) => {
        const [d0, d1] = [ds[i], ds[i + 1]];
        const w0 = 150 * d0;
        const w1 = 150 * d1;
        const top: Pt[] = [
          [VX - w0, y(520, d0)],
          [VX + w0, y(520, d0)],
          [VX + w1, y(520, d1)],
          [VX - w1, y(520, d1)],
        ];
        const shift = 260;
        const floorPts: Pt[] = [
          [VX - w0 + shift * d0, y(-420, d0)],
          [VX + w0 + shift * d0, y(-420, d0)],
          [VX + w1 + shift * d1, y(-420, d1)],
          [VX - w1 + shift * d1, y(-420, d1)],
        ];
        return (
          <g key={i}>
            <polygon points={pts(top)} fill={C.ivory} opacity="0.75" />
            <polygon
              points={pts([top[0], top[1], floorPts[1], floorPts[2], floorPts[3], floorPts[0]])}
              fill={`url(#${p}shaft)`}
              filter={`url(#${p}b10)`}
            />
            <polygon points={pts(floorPts)} fill={C.ivory} opacity="0.07" filter={`url(#${p}b10)`} />
          </g>
        );
      })}
      {/* racking */}
      {boxes.map((b, i) => (
        <polygon key={i} points={b.poly} fill={b.fill} stroke={b.lit ? C.bronze : "none"} strokeOpacity="0.35" strokeWidth="1" />
      ))}
      <g fill="#0e1112">
        {sides.map((s) =>
          ds.map((d, i) => (
            <rect key={`${s}${i}`} x={VX + s * 760 * d - 13 * d} y={y(520, d)} width={26 * d} height={940 * d} />
          )),
        )}
      </g>
      <g stroke="#0e1112">
        {sides.map((s) =>
          levels.map((h) => (
            <line key={`${s}${h}`} x1={VX + s * 760 * ds[0]} y1={y(h, ds[0])} x2={VX + s * 760 * dEnd} y2={y(h, dEnd)} strokeWidth="5" />
          )),
        )}
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 3. Craftsmanship: machined flange close-up                                */
/* ------------------------------------------------------------------------ */
function Workshop({ p }: { p: string }) {
  const R = rng(3);
  const cx = 1060;
  const cy = 470;
  const teeth = 72;
  let gear = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.18) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.68) / teeth) * Math.PI * 2;
    const ro = 575;
    const ri = 540;
    const P = (a: number, r: number) => `${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`;
    gear += `${i === 0 ? "M" : "L"}${P(a0, ri)} L${P(a1, ro)} L${P(a2, ro)} L${P(a3, ri)} `;
  }
  gear += "Z";
  const rings = Array.from({ length: 42 }, (_, i) => ({ r: 300 + i * 4.3, o: 0.015 + R() * 0.045 }));
  const sparkOrigin: Pt = [f(cx + Math.cos(Math.PI * 1.1) * 560), f(cy + Math.sin(Math.PI * 1.1) * 560)];
  const sparks = Array.from({ length: 34 }, () => {
    const a = Math.PI * (0.88 + R() * 0.32);
    const len = 60 + R() * 300;
    const start = 10 + R() * 40;
    return {
      x1: f(sparkOrigin[0] + Math.cos(a) * start),
      y1: f(sparkOrigin[1] + Math.sin(a) * start),
      x2: f(sparkOrigin[0] + Math.cos(a) * (start + len)),
      y2: f(sparkOrigin[1] + Math.sin(a) * (start + len) + len * 0.25),
      o: f(0.3 + R() * 0.7),
      w: f(0.8 + R() * 1.6),
    };
  });
  const bokeh = Array.from({ length: 14 }, () => ({ x: R() * 520, y: R() * 900, r: 10 + R() * 50, o: 0.05 + R() * 0.12 }));

  return (
    <Frame>
      <defs>
        <radialGradient id={`${p}bg`} cx="300" cy="300" r="900" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#24221d" />
          <stop offset="1" stopColor={C.ink} />
        </radialGradient>
        <linearGradient id={`${p}metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3d3e" />
          <stop offset="0.35" stopColor="#1d2022" />
          <stop offset="0.6" stopColor="#2b2e30" />
          <stop offset="1" stopColor="#0b0d0e" />
        </linearGradient>
        <linearGradient id={`${p}face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2c2f30" />
          <stop offset="1" stopColor="#0e1011" />
        </linearGradient>
        <linearGradient id={`${p}spec`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0.3" stopColor={C.ivory} stopOpacity="0" />
          <stop offset="0.45" stopColor={C.ivory} stopOpacity="0.12" />
          <stop offset="0.55" stopColor={C.ivory} stopOpacity="0" />
        </linearGradient>
        <Blur id={`${p}b3`} s={3} />
        <Blur id={`${p}b16`} s={16} />
      </defs>
      <rect width="1600" height="900" fill={`url(#${p}bg)`} />
      <g filter={`url(#${p}b16)`}>
        {bokeh.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={C.bronze} opacity={b.o} />
        ))}
      </g>
      <path d={gear} fill={`url(#${p}metal)`} />
      <circle cx={cx} cy={cy} r="520" fill={`url(#${p}face)`} />
      <g fill="none" stroke={C.ivory}>
        {rings.map((r, i) => (
          <circle key={i} cx={cx} cy={cy} r={r.r} strokeOpacity={r.o} strokeWidth="1" />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="296" fill="#141718" stroke="#2c3032" strokeWidth="3" />
      <circle cx={cx} cy={cy} r="190" fill={`url(#${p}metal)`} />
      <circle cx={cx} cy={cy} r="112" fill={C.ink} stroke="#34383a" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <g key={i}>
            <circle cx={f(cx + Math.cos(a) * 412)} cy={f(cy + Math.sin(a) * 412)} r="20" fill="#050606" />
            <circle cx={f(cx + Math.cos(a) * 412)} cy={f(cy + Math.sin(a) * 412)} r="20" fill="none" stroke={C.bronzeLight} strokeOpacity="0.25" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="520" fill={`url(#${p}spec)`} />
      {/* rim light */}
      <path
        d={`M${cx - 560} ${cy + 40} A560 560 0 0 1 ${cx + 20} ${cy - 560}`}
        stroke={C.bronzeLight}
        strokeWidth="5"
        fill="none"
        opacity="0.8"
        filter={`url(#${p}b3)`}
      />
      <path
        d={`M${cx - 520} ${cy + 30} A520 520 0 0 1 ${cx} ${cy - 520}`}
        stroke={C.bronzeLight}
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      {/* sparks */}
      <circle cx={sparkOrigin[0]} cy={sparkOrigin[1]} r="34" fill={C.bronzeLight} opacity="0.5" filter={`url(#${p}b16)`} />
      <g strokeLinecap="round">
        {sparks.map((s, i) => (
          <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#f6e4bd" strokeOpacity={s.o} strokeWidth={s.w} />
        ))}
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 4. Commercial rooftop HVAC at dawn                                        */
/* ------------------------------------------------------------------------ */
function Rooftop({ p }: { p: string }) {
  const R = rng(11);
  let sky = "M0 600";
  for (let x = 0; x < 1600; ) {
    const w = 30 + R() * 90;
    const h = 20 + R() * (x > 500 && x < 1000 ? 210 : 110);
    sky += ` L${f(x)} ${f(600 - h)} L${f(x + w)} ${f(600 - h)}`;
    x += w + R() * 10;
  }
  sky += " L1600 600 Z";

  const unit = (x: number, base: number, w: number, h: number, d: number, key: string) => {
    const dx = d * 0.62;
    const dy = d * 0.42;
    const top = base - h;
    return (
      <g key={key}>
        <polygon points={pts([[x + w, base], [x + w + dx, base - dy], [x + w + dx, top - dy], [x + w, top]])} fill="#0c0f10" />
        <polygon points={pts([[x, top], [x + w, top], [x + w + dx, top - dy], [x + dx, top - dy]])} fill="#2a2e2f" />
        <rect x={x} y={top} width={w} height={h} fill="#14181a" />
        <g stroke="#0a0c0d" strokeWidth="2">
          {Array.from({ length: Math.floor(h / 14) - 2 }, (_, i) => (
            <line key={i} x1={x + w * 0.08} x2={x + w * 0.62} y1={top + 18 + i * 14} y2={top + 18 + i * 14} />
          ))}
        </g>
        <line x1={x} y1={top + 0.5} x2={x + w} y2={top + 0.5} stroke={C.bronzeLight} strokeOpacity="0.45" />
        {[0.3, 0.7].map((t) => {
          const fx = x + dx * 0.5 + w * t;
          const fy = top - dy * 0.5;
          const r = Math.min(w * 0.17, d * 0.5);
          return (
            <g key={t}>
              <ellipse cx={fx} cy={fy} rx={r} ry={r * 0.42} fill="#0b0d0e" stroke="#3a3f41" strokeWidth="2" />
              {[0, 1, 2, 3].map((k) => (
                <line key={k} x1={fx} y1={fy} x2={f(fx + Math.cos(k * 0.8) * r * 0.9)} y2={f(fy + Math.sin(k * 0.8) * r * 0.38)} stroke="#2a2f31" strokeWidth="2" />
              ))}
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <Frame>
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07090a" />
          <stop offset="0.45" stopColor="#1a1d1f" />
          <stop offset="0.66" stopColor="#6f5c40" />
        </linearGradient>
        <radialGradient id={`${p}sun`} cx="320" cy="580" r="700" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={C.bronzeLight} stopOpacity="0.7" />
          <stop offset="0.3" stopColor={C.bronze} stopOpacity="0.2" />
          <stop offset="1" stopColor={C.bronze} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}roof`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1e1c" />
          <stop offset="1" stopColor="#08090a" />
        </linearGradient>
        <linearGradient id={`${p}duct`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3e40" />
          <stop offset="0.4" stopColor="#1a1d1f" />
          <stop offset="1" stopColor="#0b0d0e" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${p}sky)`} />
      <rect width="1600" height="900" fill={`url(#${p}sun)`} />
      <path d={sky} fill="#1f1e1a" opacity="0.85" />
      <rect y="560" width="1600" height="50" fill={C.bronze} opacity="0.08" />
      <polygon points="0,612 1600,604 1600,900 0,900" fill={`url(#${p}roof)`} />
      <rect x="0" y="600" width="1600" height="12" fill="#111314" />
      <g stroke="#26282a" strokeWidth="1.5" opacity="0.6">
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1={-800 + i * 220} y1="900" x2={500 + i * 50} y2="612" />
        ))}
      </g>
      {/* duct run */}
      <rect x="560" y="640" width="380" height="44" fill={`url(#${p}duct)`} />
      <rect x="600" y="636" width="10" height="52" fill="#0e1011" />
      <rect x="760" y="636" width="10" height="52" fill="#0e1011" />
      {unit(150, 860, 430, 230, 170, "a")}
      {unit(930, 730, 290, 150, 110, "b")}
      {unit(1290, 670, 170, 92, 70, "c")}
      {/* vent stack */}
      <rect x="1494" y="520" width="22" height="150" fill="#121516" />
      <path d="M1484 522 L1505 500 L1526 522 Z" fill="#121516" />
      <rect x="1514" y="520" width="1.5" height="150" fill={C.bronzeLight} opacity="0.35" />
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 5. Owner walking through the facility                                     */
/* ------------------------------------------------------------------------ */
function Founder({ p }: { p: string }) {
  const R = rng(5);
  const motes = Array.from({ length: 70 }, () => ({
    x: 600 + R() * 420,
    y: 260 + R() * 520,
    r: 0.6 + R() * 1.8,
    o: 0.15 + R() * 0.5,
  }));
  // Walking figure, slightly turned, mid-stride. Feet at y=0, ~178 units tall.
  const figure =
    "M-4 -153 L5 -153 L6 -148 Q17 -147 20 -141 L23 -118 L27 -96 L26 -88 L21 -90 L18 -112 L15 -126 L13 -96 L16 -60 L22 -6 L25 0 L13 0 L8 -44 L2 -82 L-3 -48 L-10 -4 L-8 0 L-19 0 L-17 -8 L-13 -54 L-14 -96 L-15 -128 L-17 -108 L-21 -86 L-26 -88 L-24 -110 L-21 -140 Q-17 -147 -6 -148 Z";
  return (
    <Frame>
      <defs>
        <linearGradient id={`${p}door`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3ead6" />
          <stop offset="1" stopColor="#c7ad7c" />
        </linearGradient>
        <linearGradient id={`${p}spill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.bronzeLight} stopOpacity="0.45" />
          <stop offset="1" stopColor={C.bronze} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.ivory} stopOpacity="0.14" />
          <stop offset="1" stopColor={C.ivory} stopOpacity="0" />
        </linearGradient>
        <Blur id={`${p}b30`} s={30} />
        <Blur id={`${p}b8`} s={8} />
        <Blur id={`${p}b1`} s={1} />
      </defs>
      <rect width="1600" height="900" fill="#0a0c0d" />
      {/* walls */}
      <polygon points="0,0 640,250 640,660 0,900" fill="#0f1213" />
      <polygon points="1600,0 960,250 960,660 1600,900" fill="#0d1011" />
      <polygon points="0,0 1600,0 960,250 640,250" fill="#0b0d0e" />
      <polygon points="0,900 1600,900 960,660 640,660" fill="#121413" />
      {/* trusses */}
      <g stroke="#1b1f21" fill="none">
        {[0.12, 0.3, 0.5, 0.72].map((t, i) => {
          const yy = lerp(0, 250, t);
          const xl = lerp(0, 640, t);
          const xr = lerp(1600, 960, t);
          return (
            <g key={i} strokeWidth={Math.max(2, 10 * (1 - t))}>
              <line x1={xl} y1={yy} x2={xr} y2={yy} />
              <path d={`M${xl} ${yy} L${(xl + xr) / 2} ${yy + 60 * (1 - t)} L${xr} ${yy}`} strokeWidth={Math.max(1, 4 * (1 - t))} />
            </g>
          );
        })}
      </g>
      {/* machines along walls */}
      <g fill="#080a0b">
        <polygon points="70,880 300,780 300,560 70,560" />
        <polygon points="350,760 520,700 520,580 350,600" />
        <polygon points="1530,880 1290,780 1290,600 1530,580" />
        <polygon points="1240,760 1080,700 1080,610 1240,620" />
      </g>
      {/* door + light */}
      <rect x="652" y="262" width="296" height="398" fill={`url(#${p}door)`} />
      <rect x="600" y="220" width="400" height="480" fill={C.bronzeLight} opacity="0.25" filter={`url(#${p}b30)`} />
      <polygon points="652,660 948,660 1260,900 340,900" fill={`url(#${p}spill)`} />
      <polygon points="700,262 900,262 1180,900 520,900" fill={`url(#${p}beam)`} filter={`url(#${p}b8)`} />
      {/* door frame mullions */}
      <g fill="#2a2620" opacity="0.6">
        <rect x="798" y="262" width="4" height="398" />
        <rect x="652" y="400" width="296" height="3" />
      </g>
      {/* motes */}
      <g fill={C.ivory}>
        {motes.map((m, i) => (
          <circle key={i} cx={m.x} cy={m.y} r={m.r} opacity={m.o} />
        ))}
      </g>
      {/* figure + shadow */}
      <polygon points="782,700 812,700 930,900 680,900" fill="#000" opacity="0.55" filter={`url(#${p}b8)`} />
      <g transform="translate(796 700) scale(1.12)">
        <g filter={`url(#${p}b1)`}>
          <ellipse cx="1.5" cy="-163" rx="9.5" ry="11" fill="#040505" />
          <path d={figure} fill="#040505" />
        </g>
        <path d="M-21 -140 Q-17 -147 -6 -148 L-4 -153" stroke={C.bronzeLight} strokeOpacity="0.5" strokeWidth="1.2" fill="none" />
        <path d="M20 -141 L23 -118 L27 -96" stroke={C.bronzeLight} strokeOpacity="0.35" strokeWidth="1" fill="none" />
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 6. Sawtooth-roof manufacturing hall at dusk                               */
/* ------------------------------------------------------------------------ */
function Factory({ p }: { p: string }) {
  const R = rng(17);
  const x0 = 110;
  const x1 = 1490;
  const wallTop = 560;
  const base = 712;
  let roof = `M${x0} ${base} L${x0} ${wallTop}`;
  const glaze: string[] = [];
  for (let x = x0; x < x1; x += 100) {
    roof += ` L${x + 14} ${wallTop - 62} L${x + 100} ${wallTop}`;
    glaze.push(pts([[x + 3, wallTop - 4], [x + 14, wallTop - 58], [x + 22, wallTop - 52], [x + 12, wallTop - 2]]));
  }
  roof += ` L${x1} ${base} Z`;
  const windows: { x: number; y: number; lit: boolean }[] = [];
  for (let row = 0; row < 2; row++)
    for (let x = x0 + 30; x < x1 - 40; x += 46)
      windows.push({ x, y: 590 + row * 52, lit: R() < 0.55 });
  const lamps = [60, 520, 980, 1440];

  return (
    <Frame>
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#080a0c" />
          <stop offset="0.5" stopColor="#1a1e21" />
          <stop offset="0.68" stopColor="#4c3f2b" />
          <stop offset="0.8" stopColor="#1a1916" />
        </linearGradient>
        <linearGradient id={`${p}ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141412" />
          <stop offset="1" stopColor={C.ink} />
        </linearGradient>
        <Blur id={`${p}b6`} s={6} />
        <Blur id={`${p}b24`} s={24} />
      </defs>
      <rect width="1600" height="900" fill={`url(#${p}sky)`} />
      <ellipse cx="1200" cy="600" rx="700" ry="160" fill={C.bronze} opacity="0.18" filter={`url(#${p}b24)`} />
      <rect x="1290" y="300" width="34" height="260" fill="#0f1213" />
      <rect x="1286" y="296" width="42" height="10" fill="#0f1213" />
      <ellipse cx="1360" cy="250" rx="110" ry="40" fill={C.ivory} opacity="0.06" filter={`url(#${p}b24)`} />
      <path d={roof} fill="#101315" />
      <g fill={C.bronzeLight}>
        {glaze.map((g, i) => (
          <polygon key={i} points={g} opacity={0.55 + (i % 3) * 0.12} />
        ))}
      </g>
      <g filter={`url(#${p}b6)`} fill={C.bronze} opacity="0.7">
        {windows.filter((w) => w.lit).map((w, i) => (
          <rect key={i} x={w.x - 4} y={w.y - 4} width="32" height="36" />
        ))}
      </g>
      {windows.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width="24" height="28" fill={w.lit ? "#e7d3a6" : "#15191b"} opacity={w.lit ? 0.85 : 1} />
      ))}
      <rect x="700" y="640" width="120" height="72" fill="#d9c49a" opacity="0.8" />
      <polygon points="700,712 820,712 900,900 600,900" fill={C.bronzeLight} opacity="0.1" />
      <polygon points={`0,${base} 1600,${base} 1600,900 0,900`} fill={`url(#${p}ground)`} />
      {lamps.map((x) => (
        <g key={x}>
          <rect x={x - 3} y="560" width="6" height="340" fill="#060708" />
          <rect x={x - 3} y="556" width="34" height="6" fill="#060708" />
          <circle cx={x + 28} cy="566" r="26" fill={C.bronzeLight} opacity="0.35" filter={`url(#${p}b6)`} />
          <circle cx={x + 28} cy="565" r="4" fill="#fff4dc" />
        </g>
      ))}
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 7. Mechanical room: pipes, valves, conduit                                */
/* ------------------------------------------------------------------------ */
function Conduit({ p }: { p: string }) {
  const pipes: [number, number][] = [
    [150, 84],
    [300, 50],
    [376, 50],
    [520, 96],
    [690, 26],
    [736, 26],
    [782, 26],
  ];
  return (
    <Frame>
      <defs>
        <radialGradient id={`${p}light`} cx="380" cy="80" r="1200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2e2b24" />
          <stop offset="0.5" stopColor="#121516" />
          <stop offset="1" stopColor={C.ink} />
        </radialGradient>
        <linearGradient id={`${p}cyl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0d0e" />
          <stop offset="0.22" stopColor="#4a4b47" />
          <stop offset="0.32" stopColor="#7d766a" />
          <stop offset="0.5" stopColor="#2a2d2e" />
          <stop offset="1" stopColor="#070809" />
        </linearGradient>
        <linearGradient id={`${p}copper`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120e09" />
          <stop offset="0.25" stopColor="#7a6240" />
          <stop offset="0.35" stopColor="#c9ad7b" />
          <stop offset="0.55" stopColor="#4a3a25" />
          <stop offset="1" stopColor="#0a0806" />
        </linearGradient>
        <linearGradient id={`${p}cylV`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b0d0e" />
          <stop offset="0.25" stopColor="#5a5850" />
          <stop offset="0.36" stopColor="#7d766a" />
          <stop offset="0.6" stopColor="#24272a" />
          <stop offset="1" stopColor="#070809" />
        </linearGradient>
        <Blur id={`${p}b10`} s={10} />
      </defs>
      <rect width="1600" height="900" fill={`url(#${p}light)`} />
      <g stroke="#ffffff" strokeOpacity="0.025">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="0" x2="1600" y1={i * 110 + 40} y2={i * 110 + 40} />
        ))}
      </g>
      {/* vertical drop */}
      <rect x="1100" y="520" width="96" height="380" fill={`url(#${p}cylV)`} />
      <rect x="1090" y="700" width="116" height="16" fill="#0b0d0e" />
      {pipes.map(([y, h], i) => (
        <g key={i}>
          <rect x="0" y={y} width="1600" height={h} fill={`url(#${p}${i === 3 ? "copper" : "cyl"})`} />
          {i < 4 &&
            [180, 640, 1380].map((x) => (
              <rect key={x} x={x} y={y - 5} width="18" height={h + 10} fill={`url(#${p}cyl)`} opacity="0.9" />
            ))}
        </g>
      ))}
      {/* valve */}
      <rect x="500" y="290" width="70" height="70" fill="#15181a" />
      <rect x="530" y="232" width="10" height="60" fill="#2a2d2e" />
      <g fill="none" stroke="#6f6656" strokeWidth="7">
        <circle cx="535" cy="226" r="48" />
        <line x1="535" y1="178" x2="535" y2="274" strokeWidth="5" />
        <line x1="487" y1="226" x2="583" y2="226" strokeWidth="5" />
      </g>
      {/* gauge */}
      <rect x="895" y="100" width="10" height="52" fill="#2a2d2e" />
      <circle cx="900" cy="72" r="44" fill="#1a1c1d" />
      <circle cx="900" cy="72" r="37" fill="#e9e3d3" opacity="0.88" />
      <g stroke="#1a1c1d" strokeWidth="2">
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI * (0.75 + i * 0.15);
          return <line key={i} x1={f(900 + Math.cos(a) * 28)} y1={f(72 + Math.sin(a) * 28)} x2={f(900 + Math.cos(a) * 34)} y2={f(72 + Math.sin(a) * 34)} />;
        })}
      </g>
      <line x1="900" y1="72" x2="922" y2="54" stroke={C.bronze} strokeWidth="3" />
      {/* junction boxes */}
      {[300, 1300].map((x) => (
        <g key={x}>
          <rect x={x} y="664" width="110" height="148" fill="#1b1f21" stroke="#2d3234" />
          <rect x={x + 10} y="674" width="90" height="128" fill="none" stroke="#0c0e0f" />
          <rect x={x + 40} y="690" width="30" height="6" fill={C.bronze} opacity="0.6" />
        </g>
      ))}
      <ellipse cx="380" cy="120" rx="320" ry="140" fill={C.bronzeLight} opacity="0.08" filter={`url(#${p}b10)`} />
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 8. Commercial facility facade at night                                    */
/* ------------------------------------------------------------------------ */
function Facility({ p }: { p: string }) {
  const R = rng(29);
  const TL: Pt = [150, 40];
  const TR: Pt = [1260, 210];
  const BL: Pt = [150, 860];
  const BR: Pt = [1260, 760];
  const P = (u: number, v: number): Pt => {
    const top: Pt = [lerp(TL[0], TR[0], u), lerp(TL[1], TR[1], u)];
    const bot: Pt = [lerp(BL[0], BR[0], u), lerp(BL[1], BR[1], u)];
    return [lerp(top[0], bot[0], v), lerp(top[1], bot[1], v)];
  };
  const cols = 14;
  const rows = 11;
  const cells: { poly: string; fill: string; o: number }[] = [];
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows - 1; r++) {
      const u0 = c / cols + 0.012;
      const u1 = (c + 1) / cols - 0.012;
      const v0 = r / rows + 0.014;
      const v1 = (r + 1) / rows - 0.014;
      const roll = R();
      cells.push({
        poly: pts([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)]),
        fill: roll < 0.3 ? "#e3cd9d" : roll < 0.38 ? "#9fb0b8" : "#121618",
        o: roll < 0.38 ? 0.55 + R() * 0.35 : 1,
      });
    }
  return (
    <Frame>
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06080a" />
          <stop offset="1" stopColor="#1a1f23" />
        </linearGradient>
        <Blur id={`${p}b8`} s={8} />
        <Blur id={`${p}b30`} s={30} />
      </defs>
      <rect width="1600" height="900" fill={`url(#${p}sky)`} />
      <polygon points="1300,330 1600,300 1600,820 1300,800" fill="#0f1214" />
      <g fill="#cdb98d" opacity="0.4">
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={1320 + (i % 6) * 46} y={360 + Math.floor(i / 6) * 120} width="20" height="40" opacity={(i * 7) % 3 === 0 ? 1 : 0.2} />
        ))}
      </g>
      <polygon points={pts([TL, TR, BR, BL])} fill="#0a0d0e" />
      <polygon points={pts([[60, 70], TL, BL, [60, 870]])} fill="#141819" />
      <g filter={`url(#${p}b8)`}>
        {cells.filter((c) => c.o < 1).map((c, i) => (
          <polygon key={i} points={c.poly} fill={c.fill} opacity={c.o * 0.5} />
        ))}
      </g>
      {cells.map((c, i) => (
        <polygon key={i} points={c.poly} fill={c.fill} opacity={c.o} />
      ))}
      <polygon points={pts([P(0.3, 0.91), P(0.62, 0.91), P(0.62, 1), P(0.3, 1)])} fill="#efdfb9" opacity="0.85" />
      <ellipse cx={P(0.46, 1)[0]} cy={P(0.46, 1)[1]} rx="360" ry="70" fill={C.bronze} opacity="0.3" filter={`url(#${p}b30)`} />
      <polygon points="0,860 1600,770 1600,900 0,900" fill="#070809" />
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 9. Distribution center loading docks                                      */
/* ------------------------------------------------------------------------ */
function Docks({ p }: { p: string }) {
  const doors = Array.from({ length: 8 }, (_, i) => 60 + i * 192);
  const trailers = new Set([1, 2, 4, 6]);
  return (
    <Frame>
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07090a" />
          <stop offset="1" stopColor="#3c3326" />
        </linearGradient>
        <linearGradient id={`${p}cone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.bronzeLight} stopOpacity="0.4" />
          <stop offset="1" stopColor={C.bronzeLight} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}apron`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#181816" />
          <stop offset="1" stopColor={C.ink} />
        </linearGradient>
        <Blur id={`${p}b6`} s={6} />
      </defs>
      <rect width="1600" height="900" fill={`url(#${p}sky)`} />
      <rect y="250" width="1600" height="470" fill="#121517" />
      <rect y="250" width="1600" height="14" fill="#0b0d0e" />
      <g stroke="#0c0f10" strokeWidth="2">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="0" x2="1600" y1={300 + i * 22} y2={300 + i * 22} />
        ))}
      </g>
      <polygon points="0,720 1600,720 1600,900 0,900" fill={`url(#${p}apron)`} />
      {doors.map((x, i) => (
        <g key={x}>
          <rect x={x} y="500" width="132" height="190" fill="#0a0c0d" />
          <rect x={x - 8} y="690" width="148" height="30" fill="#0e1011" />
          <polygon points={`${x + 50},470 ${x + 82},470 ${x + 150},700 ${x - 18},700`} fill={`url(#${p}cone)`} filter={`url(#${p}b6)`} />
          <rect x={x + 52} y="462" width="28" height="8" fill="#fff1d4" />
          {trailers.has(i) ? (
            <g>
              <rect x={x - 12} y="456" width="156" height="244" fill="#1c2023" />
              <line x1={x + 66} y1="460" x2={x + 66} y2="696" stroke="#0c0e0f" strokeWidth="3" />
              {[x + 30, x + 102].map((bx) => (
                <line key={bx} x1={bx} y1="470" x2={bx} y2="690" stroke="#2b3033" strokeWidth="3" />
              ))}
              <rect x={x - 14} y="700" width="160" height="12" fill="#0a0b0c" />
              <rect x={x - 6} y="704" width="10" height="5" fill={C.bronze} />
              <rect x={x + 128} y="704" width="10" height="5" fill={C.bronze} />
              <line x1={x - 12} y1="456.5" x2={x + 144} y2="456.5" stroke={C.bronzeLight} strokeOpacity="0.35" />
            </g>
          ) : (
            <rect x={x + 6} y="508" width="120" height="176" fill="#e9d8b2" opacity="0.14" />
          )}
          <line x1={x + 66} y1="900" x2={x + 66} y2="722" stroke={C.bronze} strokeOpacity="0.25" strokeWidth="3" transform={`rotate(${(i - 3.5) * -4} ${x + 66} 722)`} />
        </g>
      ))}
    </Frame>
  );
}

/* ------------------------------------------------------------------------ */
/* 10. Professional office looking out at the city at dawn                   */
/* ------------------------------------------------------------------------ */
function Office({ p }: { p: string }) {
  const R = rng(41);
  const towers: { x: number; w: number; h: number }[] = [];
  for (let x = -20; x < 1620; ) {
    const w = 50 + R() * 120;
    towers.push({ x, w, h: 120 + R() * (Math.abs(x - 900) < 400 ? 380 : 220) });
    x += w + 6 + R() * 20;
  }
  const lights: { x: number; y: number }[] = [];
  towers.forEach((t) => {
    for (let yy = 700 - t.h + 16; yy < 690; yy += 18)
      for (let xx = t.x + 8; xx < t.x + t.w - 8; xx += 14) if (R() < 0.18) lights.push({ x: xx, y: yy });
  });
  return (
    <Frame>
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0d10" />
          <stop offset="0.55" stopColor="#262a2c" />
          <stop offset="0.78" stopColor="#7a6545" />
        </linearGradient>
        <linearGradient id={`${p}floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1c19" />
          <stop offset="1" stopColor={C.ink} />
        </linearGradient>
        <Blur id={`${p}b14`} s={14} />
      </defs>
      <rect width="1600" height="900" fill={`url(#${p}sky)`} />
      <ellipse cx="1120" cy="700" rx="500" ry="120" fill={C.bronzeLight} opacity="0.25" filter={`url(#${p}b14)`} />
      <g fill="#14171a">
        {towers.map((t, i) => (
          <rect key={i} x={t.x} y={700 - t.h} width={t.w} height={t.h + 10} />
        ))}
      </g>
      <g fill="#e0c995">
        {lights.map((l, i) => (
          <rect key={i} x={l.x} y={l.y} width="5" height="7" opacity="0.7" />
        ))}
      </g>
      <rect y="690" width="1600" height="40" fill={C.bronze} opacity="0.12" />
      {/* interior */}
      <rect y="730" width="1600" height="170" fill={`url(#${p}floor)`} />
      <g fill="#050607">
        {[0, 390, 790, 1190, 1590].map((x) => (
          <rect key={x} x={x - 14} y="0" width="28" height="740" />
        ))}
        <rect y="0" width="1600" height="54" />
        <rect y="150" width="1600" height="12" />
        <rect y="722" width="1600" height="18" />
      </g>
      <polygon points="0,820 980,780 1080,900 0,900" fill="#060708" />
      <line x1="0" y1="820" x2="980" y2="780" stroke={C.bronzeLight} strokeOpacity="0.4" strokeWidth="1.5" />
      <g fill="#030404">
        <rect x="180" y="700" width="120" height="140" rx="10" />
        <rect x="460" y="690" width="120" height="140" rx="10" />
        <rect x="740" y="680" width="120" height="130" rx="10" />
      </g>
    </Frame>
  );
}

const registry: Record<PlateId, (props: { p: string }) => ReactNode> = {
  horizon: Horizon,
  warehouse: Warehouse,
  workshop: Workshop,
  rooftop: Rooftop,
  founder: Founder,
  factory: Factory,
  conduit: Conduit,
  facility: Facility,
  docks: Docks,
  office: Office,
};

export function Plate({ id }: { id: PlateId }) {
  const raw = useId();
  const p = `pl${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const Scene = registry[id];
  return <Scene p={p} />;
}
