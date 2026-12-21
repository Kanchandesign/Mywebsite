import { useEffect, useRef } from 'react'
import './Illustrations.css'

/* Soft-3D palette: [light, base, shade]. Referenced as g('name'). */
const PALETTE = {
  mint: ['#c9efdc', '#a5dcc2', '#7dbfa2'],
  leaf: ['#b4e4cb', '#8ecbab', '#6cae8d'],
  tree: ['#a9dfc0', '#86c7a2', '#64a785'],
  aqua: ['#d3f4ec', '#b0e4da', '#8accc3'],
  lilac: ['#d8ccfb', '#bfaeef', '#9e8bd8'],
  hoodie: ['#d6c8fb', '#c0adf1', '#a18bdc'],
  pink: ['#fbd3e6', '#f2b4d2', '#d98fb5'],
  pants: ['#fbcfe3', '#f5bbd7', '#e09cbf'],
  orchid: ['#eec1f1', '#d9a0e0', '#b97cc6'],
  cream: ['#fffaf0', '#f6ead9', '#dcc8b4'],
  rose: ['#f6e3df', '#e6cbc8', '#cbaaab'],
  skin: ['#f6c39c', '#e8a87d', '#cd8860'],
  hair: ['#5d4a52', '#3a2c33', '#231a20'],
  trunk: ['#c49088', '#a87470', '#875a59'],
  sky: ['#d6ecf8', '#b5d8ee', '#a3b9e6'],
  butter: ['#ffeab0', '#f9cf78', '#e0a552'],
  peach: ['#ffd9c2', '#f8b596', '#e08d74'],
  stone: ['#b9aede', '#8d80c0', '#665a9c'],
  plum: ['#7b6bb8', '#574a94', '#3b3170'],
  violet: ['#d9cdfa', '#c1b4f0', '#a493dc'],
}
export const g = (name) => `url(#il-${name})`

/** Shared gradients. Rendered once on the homepage; both scenes point at these ids. */
export function IllustrationDefs() {
  return (
    <svg className="il-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(PALETTE).map(([name, [light, base, shade]]) => (
          <radialGradient key={name} id={`il-${name}`} cx="0.36" cy="0.24" r="0.92">
            <stop offset="0" stopColor={light} />
            <stop offset="0.5" stopColor={base} />
            <stop offset="1" stopColor={shade} />
          </radialGradient>
        ))}
        <linearGradient id="il-cloud-blue" x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#c9ecf0" />
          <stop offset="1" stopColor="#b1b7ef" />
        </linearGradient>
        <linearGradient id="il-cloud-aqua" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#cdf0ec" />
          <stop offset="1" stopColor="#a9d0ea" />
        </linearGradient>
        <linearGradient id="il-cloud-violet" x1="0" y1="0" x2="0.1" y2="1">
          <stop offset="0" stopColor="#d5cbfa" />
          <stop offset="1" stopColor="#b7a0e8" />
        </linearGradient>
        <linearGradient id="il-pen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c4f0f3" />
          <stop offset="0.5" stopColor="#dcb8f3" />
          <stop offset="1" stopColor="#a9c8f7" />
        </linearGradient>
        <radialGradient id="il-shadow">
          <stop offset="0" stopColor="#b06a92" stopOpacity="0.38" />
          <stop offset="1" stopColor="#b06a92" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="il-ember">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#ff9f6b" stopOpacity="0.25" />
          <stop offset="1" stopColor="#ff9f6b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="il-bubble" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.55" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/** SVG scene that only animates while it is on screen. */
export function Scene({ viewBox, label, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle('is-paused', !entry.isIntersecting)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <svg ref={ref} className="il-scene" viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

/** Runs animation class `a` around the point (x, y); children keep scene coordinates. */
export function Pivot({ x, y, a, d = 0, t, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={a} style={{ animationDelay: `${d}s`, animationDuration: t ? `${t}s` : undefined }}>
        <g transform={`translate(${-x} ${-y})`}>{children}</g>
      </g>
    </g>
  )
}

/** Places children at (x, y) with scale/rotation, with an optional animation inside. */
export function At({ x, y, s = 1, r = 0, a, d = 0, t, children }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g className={a} style={a ? { animationDelay: `${d}s`, animationDuration: t ? `${t}s` : undefined } : undefined}>
        {children}
      </g>
    </g>
  )
}

export function Cloud({ x, y, s, tone, d, t }) {
  return (
    <At x={x} y={y} s={s} a="il-drift" d={d} t={t}>
      <path
        d="M30 104C-8 104-8 52 32 54C36 28 56 22 72 30C84-10 146-10 156 28C182 18 200 34 200 60C246 56 246 104 206 104Z"
        fill={g(`cloud-${tone}`)}
      />
      <ellipse cx="108" cy="22" rx="30" ry="12" fill="#fff" opacity="0.28" />
      <ellipse cx="50" cy="48" rx="14" ry="7" fill="#fff" opacity="0.22" />
      <ellipse cx="180" cy="42" rx="12" ry="6" fill="#fff" opacity="0.18" />
    </At>
  )
}

export function Leaf({ x, y, len, w, r = 0, tone = 'leaf', d = 0 }) {
  return (
    <At x={x} y={y} r={r} a="il-leaf" d={d}>
      <path
        d={`M0 0C${-w} ${-len * 0.3} ${-w * 0.75} ${-len * 0.85} 0 ${-len}C${w * 0.75} ${-len * 0.8} ${w} ${-len * 0.28} 0 0Z`}
        fill={g(tone)}
      />
      <path d={`M0 ${-len * 0.12}Q${w * 0.12} ${-len * 0.5} 0 ${-len * 0.84}`} fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
    </At>
  )
}

/** Rounded tube: base colour, plus a lighter line that reads as a highlight. */
export function Tube({ d, w = 16, color = '#8ecbab', light = '#c4ebd6' }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={color} strokeWidth={w} />
      <path d={d} stroke={light} strokeWidth={w * 0.3} opacity="0.65" transform={`translate(${-w * 0.16} ${-w * 0.12})`} />
    </g>
  )
}

export function Ball({ x, y, r, tone }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={g(tone)} />
      <ellipse cx={x - r * 0.34} cy={y - r * 0.45} rx={r * 0.26} ry={r * 0.16} fill="#fff" opacity="0.35" transform={`rotate(-30 ${x - r * 0.34} ${y - r * 0.45})`} />
    </>
  )
}

export function Island({ x, y, s, d, t, tones = ['rose', 'lilac', 'aqua', 'cream'] }) {
  return (
    <At x={x} y={y} s={s} a="il-float" d={d} t={t}>
      <path d="M8 122C14 158 44 166 70 184C96 202 120 222 150 214C180 206 188 178 214 162C236 150 240 136 242 122Z" fill={g('pink')} />
      <path d="M70 184C84 168 82 150 96 136M150 214C156 184 176 166 182 140" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="7" strokeLinecap="round" />
      <path d="M78 114L92 14Q94 8 100 6L126 0Q132 0 134 6L148 114Z" fill={g(tones[0])} />
      <path d="M130 1Q133 1 134 6L148 114H124L118 18Z" fill="#7c5c78" opacity="0.12" />
      <path d="M130 114L138 56Q140 48 148 48L178 54Q184 56 186 62L198 114Z" fill={g(tones[1])} />
      <path d="M180 54Q184 56 186 62L198 114H176L170 66Z" fill="#5d4a8a" opacity="0.13" />
      <path d="M56 112L62 90Q64 86 70 84L88 80L106 86L116 100L112 114Z" fill={g(tones[2])} />
      <path d="M116 114L124 94L142 88L156 96L164 114Z" fill={g(tones[3])} />
      <rect y="106" width="250" height="32" rx="16" fill={g('mint')} />
      <path d="M22 113H190" stroke="#fff" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
      <Leaf x={176} y={110} len={26} w={7} r={-18} />
      <Leaf x={178} y={110} len={34} w={8} r={8} d={-1} />
      <Leaf x={181} y={110} len={24} w={7} r={34} d={-2} />
    </At>
  )
}

const HAIR_BACK = [
  [672, 220, 20], [668, 201, 17], [682, 238, 14], [757, 224, 24], [770, 205, 18], [764, 236, 14], [742, 238, 15],
  [686, 168, 24], [712, 160, 26], [740, 168, 25], [760, 186, 20], [773, 222, 14],
]
const HAIR_FRONT = [
  [668, 180, 13], [679, 164, 18], [697, 149, 20], [724, 147, 18], [742, 157, 18], [757, 172, 16], [768, 190, 15],
  [692, 166, 14], [716, 169, 14], [737, 173, 14], [752, 186, 12], [708, 156, 15],
]

/** The designer's head, in hero coordinates (chin about 710,248). */
export function Head() {
  return (
    <Pivot x={712} y={250} a="il-head">
      {HAIR_BACK.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={g('hair')} />
      ))}
      <ellipse cx="755" cy="205" rx="9" ry="12" fill={g('skin')} />
      <ellipse cx="756" cy="206" rx="4" ry="6.5" fill="#cd8860" opacity="0.55" />
      <path d="M664 198C664 168 684 156 710 156C738 156 754 174 754 202C754 232 736 249 709 249C680 249 664 228 664 198Z" fill={g('skin')} />
      <circle cx="674" cy="220" r="8" fill="#f58d86" opacity="0.62" />
      <circle cx="717" cy="221" r="9" fill="#f58d86" opacity="0.62" />
      <g className="il-blink" fill="#2b2026">
        <ellipse cx="678" cy="205" rx="2.7" ry="4.2" />
        <ellipse cx="706" cy="205" rx="2.7" ry="4.2" />
      </g>
      <path d="M673 196Q677 193 681 195M702 195Q706 192 711 195" fill="none" stroke="#2b2026" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="691" cy="211" r="4.6" fill="#e58a6a" />
      <path d="M690 222Q696 225 700 220" fill="none" stroke="#2b2026" strokeWidth="1.9" strokeLinecap="round" />
      {HAIR_FRONT.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill={g('hair')} />
          <ellipse cx={x - r * 0.3} cy={y - r * 0.45} rx={r * 0.3} ry={r * 0.16} fill="#fff" opacity="0.12" />
        </g>
      ))}
      <rect x="752" y="216" width="5" height="10" rx="2.5" fill="#eef3ff" />
    </Pivot>
  )
}

/** Chunky sneaker, toe pointing left. */
export function Shoe({ x, y, s = 1, r = 0, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-42 44C-44 22-26 12-10 2C-2-8 12-12 28-10C42-8 43 6 43 22V46Z" fill={g('cream')} />
      <rect x="-44" y="38" width="88" height="19" rx="9" fill="#efe0ce" />
      <path d="M-34 41H34" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <path d="M-14 6Q-4 18 10 14M-22 14Q-10 26 4 22" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </g>
  )
}

/** Digital pen, tip at the origin, body along +x. */
export function Pen() {
  return (
    <g>
      <path d="M0 0L14-6V6Z" fill="#a8dfe6" />
      <rect x="12" y="-7" width="82" height="14" rx="6" fill={g('pen')} />
      <rect x="76" y="-7" width="5" height="14" fill="#fff" opacity="0.8" />
      <path d="M20-3.5H70" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    </g>
  )
}

/** Block-shaped tree. Origin is the trunk's base. */
export function BlockTree({ x, y, s, d, pencil = false }) {
  return (
    <At x={x} y={y} s={s} a="il-sway" d={d} t={9}>
      {pencil ? <path d="M-22-24L0 14L22-24Z" fill={g('cream')} /> : null}
      {pencil ? <path d="M-7 2L0 14L7 2Z" fill="#4c3d57" /> : null}
      <Tube d="M-74-150V-118Q-74-94-48-94H-10M82-150V-122Q82-106 58-106H20" w={24} color="#a87470" light="#d0a29a" />
      <rect x="-26" y="-210" width="52" height="188" rx="8" fill={g('trunk')} />
      <rect x="28" y="-262" width="126" height="122" rx="32" fill={g('tree')} />
      <rect x="-104" y="-380" width="200" height="190" rx="38" fill={g('tree')} />
      <rect x="-156" y="-264" width="146" height="136" rx="36" fill={g('tree')} />
      <path d="M-70-364H40M-126-250H-46" stroke="#fff" strokeOpacity="0.3" strokeWidth="9" strokeLinecap="round" />
      {[
        [-30, -326, 38, '#8cc06a'], [10, -342, 24, '#b9d989'], [46, -278, 34, '#6db594'], [-90, -300, 22, '#6db594'],
        [-104, -234, 32, '#b9d989'], [-58, -186, 32, '#74bd92'], [112, -234, 28, '#b9d989'], [74, -200, 25, '#74bd92'],
      ].map(([px, py, size, fill], i) => (
        <rect key={`${px}${py}`} className="il-pulse" style={{ animationDelay: `${i * -0.9}s` }} x={px} y={py} width={size} height={size} rx={size * 0.24} fill={fill} />
      ))}
    </At>
  )
}

export function Sparkle({ x, y, s = 1, d = 0 }) {
  return (
    <At x={x} y={y} s={s} a="il-twinkle" d={d}>
      <path d="M0-16Q2-2 16 0Q2 2 0 16Q-2 2-16 0Q-2-2 0-16Z" fill="#fff" />
    </At>
  )
}

/** Neon stroke that draws itself in a loop: a soft wide line under a crisp one. */
export function Glow({ d, a = 'il-draw', delay = 0, w = 3, color = '#fff' }) {
  const style = { animationDelay: `${delay}s` }
  return (
    <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      <path className={a} style={style} pathLength="1" d={d} strokeWidth={w * 4.5} strokeOpacity="0.16" />
      <path className={a} style={style} pathLength="1" d={d} strokeWidth={w * 2.4} strokeOpacity="0.3" />
      <path className={a} style={style} pathLength="1" d={d} strokeWidth={w} />
    </g>
  )
}

/** Translucent app window. */
export function Panel({ w, h, children }) {
  return (
    <>
      <rect width={w} height={h} rx="12" fill="#fff" fillOpacity="0.24" stroke="#fff" strokeOpacity="0.65" strokeWidth="1.5" />
      {['#f0859b', '#f7d27c', '#8ed6a6'].map((c, i) => (
        <circle key={c} cx={14 + i * 12} cy="13" r="4" fill={c} />
      ))}
      {children}
    </>
  )
}

export function Swatch({ x, y, size, fill, d = 0 }) {
  return (
    <g className="il-pulse" style={{ animationDelay: `${d}s` }}>
      <rect x={x} y={y} width={size} height={size} rx={size * 0.2} fill={fill} stroke="#fff" strokeOpacity="0.55" />
      <path d={`M${x + size * 0.25} ${y + size * 0.14}H${x + size * 0.75}`} stroke="#fff" strokeOpacity="0.5" strokeWidth={size * 0.06} strokeLinecap="round" />
    </g>
  )
}

export function Cursor({ fill = '#d3c9f7' }) {
  return <path d="M0 0L38 34L18 37L6 53Z" fill={fill} stroke="#4f4a86" strokeWidth="2.4" strokeLinejoin="round" />
}
