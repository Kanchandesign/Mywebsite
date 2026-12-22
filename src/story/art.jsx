import { Ball, BlockTree, Cloud, g, Head, Island, Leaf, Pivot, Sparkle, Tube } from '../components-home/illustrations/parts'

/** A layer drawn in world units: 900 units tall, `w` wide, standing on the bottom of the stage. */
export function World({ w = 1600, h = 900, className = '', innerRef, children }) {
  return (
    <svg ref={innerRef} className={`st-world ${className}`} viewBox={`0 0 ${w} ${h}`} style={{ '--w': w, '--h': h }} aria-hidden="true">
      {children}
    </svg>
  )
}

export function Stars({ w = 1600, h = 620, n = 60 }) {
  return (
    <g fill="#fff8e2">
      {Array.from({ length: n }, (_, i) => {
        const x = (i * 397.3) % w
        const y = ((i * i * 53.7 + i * 91) % h) + 10
        if (x > 40 && x < 660 && y > 110 && y < 500) return null // the narration sits here
        return <circle key={i} className={i % 5 ? undefined : 'st-star'} style={i % 5 ? undefined : { animationDelay: `${(i % 7) * -0.7}s` }} cx={x} cy={y} r={1 + (i % 4) * 0.7} opacity={0.45 + (i % 5) * 0.12} />
      })}
    </g>
  )
}

/** The meadow. It opens the story at dawn and closes it at night (same place, new light). */
export function MeadowBack() {
  return (
    <>
      <Cloud x={850} y={56} s={0.95} tone="aqua" d={-4} t={21} />
      <Cloud x={620} y={60} s={0.7} tone="blue" d={-9} t={25} />
      <Cloud x={1270} y={120} s={1.1} tone="violet" d={-2} t={23} />
      <Island x={1330} y={250} s={0.72} d={-2} t={8} />
      <Island x={890} y={215} s={0.36} d={-5} t={7} tones={['lilac', 'cream', 'aqua', 'rose']} />
      <path d="M-400 900V640C-240 560-100 600 40 560C220 500 340 590 520 560C700 520 820 600 980 570C1160 530 1280 600 1420 560C1580 520 1760 580 2000 540V900Z" fill={g('pink')} />
    </>
  )
}

export function MeadowMid() {
  return (
    <>
      <path d="M-400 900V720C-200 630 20 660 200 690C420 720 560 660 760 690C980 720 1160 650 1400 680C1620 700 1800 650 2000 680V900Z" fill={g('aqua')} />
      <BlockTree x={1470} y={745} s={0.86} d={-3} />
      <BlockTree x={690} y={712} s={0.34} d={-1} />
      <BlockTree x={790} y={704} s={0.2} d={-5} />
    </>
  )
}

export function MeadowGround() {
  return (
    <>
      <path d="M-400 900V790C-100 750 200 770 500 785C800 800 1100 765 1400 780C1600 788 1800 770 2000 776V900Z" fill={g('mint')} />
      <path d="M-400 800C-100 760 200 780 500 795C800 810 1100 775 1400 790C1600 798 1800 780 2000 786" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="5" />
    </>
  )
}

export function MeadowFront() {
  return (
    <>
      <g transform="translate(-70 250)">
      <Pivot x={120} y={920} a="il-sway" d={-1} t={6.5}>
        <Tube d="M112 920C104 820 80 760 60 700" w={15} color="#a9d9c4" light="#ddf6ea" />
        <Tube d="M130 920C126 820 160 740 196 660" w={15} />
        <Leaf x={162} y={730} len={70} w={26} r={-28} />
        <Ball x={52} y={672} r={52} tone="pink" />
        <Ball x={204} y={630} r={46} tone="lilac" />
      </Pivot>
      <Pivot x={330} y={930} a="il-sway" d={-3} t={5.6}>
        <Tube d="M330 930C352 860 350 780 306 780C268 780 264 836 298 838C326 840 326 800 306 802" w={15} />
      </Pivot>
      </g>
      {[[10, -30, 100], [70, 4, 110], [400, -14, 90], [440, 22, 110], [640, -10, 80]].map(([x, r, len], i) => (
        <Leaf key={x} x={x} y={925} len={len} w={36} r={r} d={-i} tone={i % 2 ? 'mint' : 'leaf'} />
      ))}
      <Pivot x={1480} y={930} a="il-sway" d={-2} t={6}>
        <Tube d="M1490 930C1478 850 1440 800 1454 740C1470 684 1550 684 1546 744C1540 792 1480 784 1486 748" w={18} />
        <Tube d="M1420 930C1424 860 1410 800 1392 760" w={13} />
        <Ball x={1386} y={736} r={36} tone="orchid" />
      </Pivot>
      {[[1330, -20, 110], [1440, -34, 140], [1530, 16, 170], [1590, 30, 150]].map(([x, r, len], i) => (
        <Leaf key={x} x={x} y={925} len={len} w={36} r={r} d={-i} tone={i % 2 ? 'leaf' : 'mint'} />
      ))}
    </>
  )
}

/* ---------- The detours: four places along one road ---------- */

function Rail({ x, n = 5 }) {
  return (
    <g fill="#6d62a0">
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x + i * 34} y="640" width="12" height="150" rx="6" />
      ))}
      <rect x={x - 12} y="668" width={n * 34 + 2} height="12" rx="6" />
      <rect x={x - 12} y="744" width={n * 34 + 2} height="12" rx="6" />
    </g>
  )
}

/** 2020: a closed school, one lit window, everything wilted. Centred on x = 1920. */
export function StormPlace() {
  return (
    <>
      <Rail x={1430} />
      <g>
        <rect x="1760" y="430" width="420" height="360" rx="18" fill={g('stone')} />
        <path d="M1730 446L1970 312L2210 446Z" fill={g('plum')} />
        <circle cx="1970" cy="398" r="26" fill="#efe7ff" />
        <path d="M1970 382V398L1981 405" fill="none" stroke="#3b3170" strokeWidth="4" strokeLinecap="round" />
        {[1796, 1888, 2010, 2102].map((x, i) => (
          <g key={x}>
            <rect className={i === 3 ? 'st-window' : undefined} x={x} y="496" width="50" height="66" rx="8" fill={i === 3 ? '#ffd98a' : '#4b3f7e'} />
            <path d={`M${x + 25} 496V562M${x} 529H${x + 50}`} stroke="#8d80c0" strokeWidth="4" />
          </g>
        ))}
        <rect x="1922" y="640" width="96" height="150" rx="10" fill="#453a78" />
        <g transform="rotate(-7 1970 690)">
          <rect x="1908" y="662" width="124" height="48" rx="8" fill={g('cream')} />
          <text x="1970" y="695" textAnchor="middle" fontSize="27" fill="#453a78" className="st-svgtype">CLOSED</text>
        </g>
      </g>
      <Rail x={2250} />
      {/* Wilted flowers */}
      {[[1640, 1], [1690, -1], [2380, 1]].map(([x, dir]) => (
        <g key={x}>
          <Tube d={`M${x} 790C${x} 730 ${x + 10 * dir} 690 ${x + 34 * dir} 690C${x + 52 * dir} 690 ${x + 54 * dir} 706 ${x + 54 * dir} 716`} w={8} color="#7f8fa8" light="#a9b8c8" />
          <Ball x={x + 54 * dir} y={734} r={20} tone="stone" />
        </g>
      ))}
      <ellipse cx="1600" cy="806" rx="90" ry="9" fill="#cfd4f2" opacity="0.55" />
      <ellipse cx="2300" cy="812" rx="120" ry="10" fill="#cfd4f2" opacity="0.55" />
    </>
  )
}

/** 2021: a desk lamp the size of a street lamp, and first logos in its light. Centred on x = 3180. */
export function SparkPlace() {
  return (
    <>
      <path className="st-lampcone" d="M3052 356L2860 790H3560L3226 330Z" fill="#ffe7a0" opacity="0.5" />
      <g>
        <ellipse cx="3520" cy="792" rx="110" ry="24" fill={g('peach')} />
        <Tube d="M3520 780L3580 520L3330 300" w={24} color="#e08d74" light="#ffd9c2" />
        <circle cx="3580" cy="520" r="24" fill={g('butter')} />
        <g transform="rotate(-24 3200 330)">
          <path d="M3110 372C3110 300 3150 262 3200 262C3250 262 3290 300 3290 372Z" fill={g('peach')} />
          <rect x="3100" y="364" width="200" height="22" rx="11" fill={g('butter')} />
          <circle className="st-lampbulb" cx="3200" cy="392" r="26" fill="#fff4c4" />
        </g>
      </g>
      {/* A laptop to walk past */}
      <g>
        <rect x="2900" y="556" width="300" height="200" rx="16" fill={g('plum')} />
        <rect x="2914" y="570" width="272" height="172" rx="8" fill="#fdf6ff" />
        <path d="M2860 792L2892 756H3208L3240 792Z" fill={g('stone')} />
        <path className="st-logo" pathLength="1" d="M3050 604C3096 604 3110 650 3084 676C3064 698 3028 694 3014 668C2998 636 3018 604 3050 604ZM3014 668L3084 612M3050 604V694" fill="none" stroke="#7b5fd0" strokeWidth="7" strokeLinecap="round" />
      </g>
      {[[3290, 560, 'pink', 0], [3400, 470, 'lilac', 1], [3440, 640, 'aqua', 2]].map(([x, y, tone, i]) => (
        <g key={x} className="st-idea">
          <rect x={x - 42} y={y - 42} width="84" height="84" rx="18" fill="#fff" />
          {i === 0 ? <circle cx={x} cy={y} r="24" fill={g(tone)} /> : null}
          {i === 1 ? <path d={`M${x} ${y - 26}L${x + 26} ${y + 20}H${x - 26}Z`} fill={g(tone)} /> : null}
          {i === 2 ? <path d={`M${x - 24} ${y + 22}V${y - 22}H${x}A22 22 0 0 1 ${x} ${y + 22}Z`} fill={g(tone)} /> : null}
        </g>
      ))}
    </>
  )
}

const TOWERS = [
  { x: 4020, w: 150, h: 330, tone: 'sky' },
  { x: 4190, w: 130, h: 460, tone: 'lilac' },
  { x: 4620, w: 160, h: 540, tone: 'pink' },
  { x: 4800, w: 130, h: 400, tone: 'mint' },
]

/** 2022: a city built from interface parts, and a staircase that goes up. Centred on x = 4440. */
export function CityPlace() {
  return (
    <>
      {TOWERS.map((t, i) => (
        <g key={t.x} className="st-tower">
          <rect x={t.x} y={792 - t.h} width={t.w} height={t.h} rx="20" fill={g(t.tone)} />
          <rect x={t.x + 14} y={808 - t.h} width={t.w - 28} height="44" rx="10" fill="#fff" opacity="0.75" />
          {['#f0859b', '#f7d27c', '#8ed6a6'].map((c, k) => (
            <circle key={c} cx={t.x + 32 + k * 16} cy={830 - t.h} r="5" fill={c} />
          ))}
          {Array.from({ length: Math.floor((t.h - 90) / 58) }, (_, r) => (
            <g key={r} fill="#fff" opacity={0.5 + ((r + i) % 3) * 0.18}>
              {(r + i) % 3 === 0 ? (
                <rect x={t.x + 18} y={870 - t.h + r * 58} width={t.w - 36} height="38" rx="9" />
              ) : (
                <>
                  <rect x={t.x + 18} y={870 - t.h + r * 58} width={t.w / 2 - 24} height="38" rx="9" />
                  <rect x={t.x + t.w / 2 + 6} y={870 - t.h + r * 58} width={t.w / 2 - 24} height="38" rx="9" />
                </>
              )}
            </g>
          ))}
        </g>
      ))}
      {/* Intern → full-time → promoted */}
      {[70, 130, 190].map((h, i) => (
        <g key={h} className="st-step">
          <rect x={4350 + i * 84} y={792 - h} width="84" height={h} rx="10" fill={g(['cream', 'butter', 'peach'][i])} />
          <path d={`M${4362 + i * 84} ${802 - h}H${4422 + i * 84}`} stroke="#fff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <g className="st-step">
        <path d="M4560 602V500" stroke="#6d62a0" strokeWidth="8" strokeLinecap="round" />
        <path d="M4564 500C4590 488 4612 516 4644 502V552C4612 566 4590 540 4564 552Z" fill={g('orchid')} />
      </g>
    </>
  )
}

/** 2023: a head that opens, with a garden inside. Centred on x = 5700. */
export function MindPlace() {
  return (
    <g>
      <path d="M5560 792C5570 740 5540 716 5520 690L5476 676C5456 668 5470 640 5480 624C5466 606 5480 594 5474 578C5470 560 5440 566 5444 546C5450 522 5482 500 5482 460H5900C5916 560 5860 610 5840 660C5826 700 5836 750 5850 792Z" fill={g('peach')} />
      <path d="M5530 560Q5548 548 5566 560" fill="none" stroke="#8f4d47" strokeWidth="6" strokeLinecap="round" />
      <path d="M5520 640Q5538 652 5556 642" fill="none" stroke="#8f4d47" strokeWidth="6" strokeLinecap="round" />
      <circle cx="5590" cy="620" r="24" fill="#f58d86" opacity="0.5" />
      <path d="M5760 560C5800 556 5806 610 5774 616C5756 618 5752 600 5764 594" fill="none" stroke="#d17c66" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="5691" cy="462" rx="210" ry="30" fill="#b06a5c" />
      <g className="st-mindgarden">
        {[[5560, -20, 160, 'pink'], [5630, -6, 220, 'butter'], [5700, 4, 180, 'lilac'], [5770, 12, 240, 'orchid'], [5830, 24, 150, 'aqua']].map(([x, r, len, tone], i) => (
          <g key={x} transform={`translate(${x} 468) rotate(${r})`}>
            <g className="st-mindflower">
              <Tube d={`M0 0V${-len + 20}`} w={9} />
              <Leaf x={0} y={-len * 0.4} len={50} w={16} r={i % 2 ? 60 : -60} />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <ellipse key={a} cx="0" cy={-len - 24} rx="14" ry="22" fill={g(tone)} transform={`rotate(${a} 0 ${-len})`} />
              ))}
              <circle cy={-len} r="13" fill={g('cream')} />
            </g>
          </g>
        ))}
      </g>
      <g className="st-mindlid">
        <path d="M5482 458C5490 350 5580 300 5694 300C5810 300 5900 360 5900 458Z" fill={g('peach')} />
        <path d="M5530 410C5550 360 5600 336 5650 330" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="10" strokeLinecap="round" />
      </g>
      <Sparkle x={5480} y={320} s={1.2} />
      <Sparkle x={5960} y={380} s={1} d={-1.5} />
    </g>
  )
}

/** The GiftingCraft stall: handmade flowers and accessories. Only on the About page. */
export function StallPlace() {
  const flower = (x, y, len, tone, r = 0) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
      <g className="st-stallflower">
        <Tube d={`M0 0V${-len}`} w={7} />
        <Leaf x={0} y={-len * 0.35} len={34} w={12} r={r < 0 ? -58 : 58} />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cy={-len - 19} rx="13" ry="18" fill={g(tone)} transform={`rotate(${a} 0 ${-len})`} />
        ))}
        <circle cy={-len} r="9" fill={g('cream')} />
      </g>
    </g>
  )
  return (
    <g>
      <rect x="6722" y="380" width="16" height="410" fill="#a87470" />
      <rect x="7182" y="380" width="16" height="410" fill="#a87470" />
      {/* Accessories on a line: hair bows and a string of beads */}
      <path d="M6738 470Q6960 512 7182 470" fill="none" stroke="#8f5c58" strokeWidth="4" />
      {[[6810, 485, 'pink'], [7110, 485, 'lilac']].map(([x, y, tone]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 14C-20-12-44-8-42 14C-44 38-20 40 0 14C20-12 44-8 42 14C44 38 20 40 0 14Z" fill={g(tone)} />
          <path d="M-4 16L-20 56M4 16L20 56" stroke={g(tone)} strokeWidth="10" strokeLinecap="round" />
          <circle cy="14" r="9" fill="#fff" opacity="0.8" />
        </g>
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const a = (Math.PI * (i + 0.5)) / 9
        return <circle key={i} cx={6960 - Math.cos(a) * 40} cy={496 + Math.sin(a) * 52} r="8" fill={g(['butter', 'aqua', 'orchid'][i % 3])} />
      })}
      {/* Flowers in pots, then the counter in front of them */}
      {flower(6796, 650, 66, 'pink', -14)}
      {flower(6826, 650, 88, 'butter', 6)}
      {flower(6930, 650, 60, 'lilac', -12)}
      {flower(6962, 650, 74, 'peach', 4)}
      {flower(6992, 650, 54, 'orchid', 16)}
      {flower(7096, 650, 84, 'aqua', -6)}
      {flower(7126, 650, 62, 'pink', 14)}
      {[6811, 6961, 7111].map((x, i) => (
        <path key={x} d={`M${x - 40} 632H${x + 40}L${x + 30} 700H${x - 30}Z`} fill={g(['aqua', 'cream', 'butter'][i])} />
      ))}
      <rect x="6690" y="694" width="540" height="24" rx="12" fill="#c49088" />
      <path d="M6712 716H7208V790H6712Z" fill={g('peach')} />
      {[6778, 6869, 6960, 7051, 7142].map((x) => (
        <circle key={x} cx={x} cy="753" r="11" fill="#fff" opacity="0.6" />
      ))}
      <g className="st-awning">
        {Array.from({ length: 6 }, (_, i) => {
          const x = 6678 + i * 94
          return <path key={x} d={`M${x + 18 - i * 6} 316H${x + 106 - i * 6}L${x + 94} 420A47 34 0 0 1 ${x} 420Z`} fill={i % 2 ? '#fff6ee' : g('pink')} />
        })}
      </g>
      <Sparkle x={6630} y={470} s={1} />
      <Sparkle x={7300} y={360} s={1.2} d={-1.5} />
    </g>
  )
}

/* ---------- The grove: one bloom per skill, drawn around (0, 0) ---------- */

const petals = (n, tone, r = 44, rx = 20, ry = 34) =>
  Array.from({ length: n }, (_, i) => <ellipse key={i} cy={-r} rx={rx} ry={ry} fill={g(tone)} transform={`rotate(${(360 / n) * i})`} />)

export const BLOOMS = {
  'Interaction design': (
    <>
      {petals(8, 'sky', 46, 20, 32)}
      <rect x="-38" y="-30" width="76" height="60" rx="12" fill="#fff" />
      <rect x="-30" y="-10" width="32" height="32" rx="7" fill={g('lilac')} />
      <rect x="8" y="-10" width="22" height="13" rx="5" fill={g('pink')} />
      <rect x="8" y="9" width="22" height="13" rx="5" fill={g('mint')} />
      <path d="M-30-20H-6" stroke="#cfc4ee" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  'Information architecture': (
    <>
      {petals(12, 'butter', 52, 14, 28)}
      <circle r="40" fill={g('sky')} />
      <path d="M-40 0H40M0-40C-26-18-26 18 0 40C26 18 26-18 0-40M-34-20H34M-34 20H34" fill="none" stroke="#fff" strokeWidth="4" opacity="0.85" />
    </>
  ),
  Prototyping: (
    <>
      <path d="M0-74L56-18L0 38L-56-18Z" fill={g('orchid')} />
      <path d="M0-74V38M-56-18H56" stroke="#fff" strokeOpacity="0.7" strokeWidth="4" />
      <path d="M0 38C16 56-14 66 2 86" fill="none" stroke="#b97cc6" strokeWidth="5" strokeLinecap="round" />
      <path d="M-14 58L2 62L-10 74ZM18 74L2 76L16 88Z" fill={g('butter')} />
    </>
  ),
  'AI product UX': (
    <>
      {petals(6, 'lilac', 42, 26, 34)}
      <path d="M0-26C-14-40-42-40-52-32V26C-40 18-14 18 0 32C14 18 40 18 52 26V-32C42-40 14-40 0-26Z" fill="#fff" />
      <path d="M0-26V32M-42-18C-32-22-20-20-10-14M-42-2C-32-6-20-4-10 2M42-18C32-22 20-20 10-14M42-2C32-6 20-4 10 2" fill="none" stroke="#a493dc" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  'Design systems': (
    <>
      {[['aqua', 26], ['pink', 8], ['cream', -10]].map(([tone, y], i) => (
        <g key={tone} transform={`translate(0 ${y})`}>
          <path d="M0-44L62-10L0 24L-62-10Z" fill={g(tone)} stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
          {i === 2 ? <path d="M-24-8L-6-22L8-10L18-16L34-6L0 12Z" fill={g('mint')} /> : null}
        </g>
      ))}
    </>
  ),
  'Product design': (
    <>
      {petals(5, 'pink', 30, 24, 30)}
      <rect x="-13" y="-52" width="26" height="66" rx="4" fill={g('butter')} />
      <path d="M-13-52L0-84L13-52Z" fill={g('cream')} />
      <path d="M-5-72L0-84L5-72Z" fill="#4c3d57" />
      <path d="M-5-46V8" stroke="#fff" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
}

/* ---------- The missions: a landmark for each island, drawn in 900 × 760 ---------- */

const LANDMARKS = {
  voice: (
    <>
      {[60, 120, 92, 160, 110].map((h, i) => (
        <rect key={i} className="st-eq" style={{ animationDelay: `${i * -0.35}s` }} x={690 + i * 30} y={452 - h} width="20" height={h} rx="10" fill={g(['lilac', 'orchid', 'pink', 'butter', 'aqua'][i])} />
      ))}
      <rect x="112" y="250" width="66" height="112" rx="33" fill={g('lilac')} />
      <path d="M124 290H166M124 308H166M124 326H166" stroke="#fff" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
      <path d="M92 320C92 404 198 404 198 320M145 384V450" fill="none" stroke="#6d5aa8" strokeWidth="11" strokeLinecap="round" />
    </>
  ),
  phone: (
    <>
      <rect x="690" y="180" width="140" height="272" rx="20" fill={g('peach')} />
      <rect x="708" y="230" width="104" height="180" rx="10" fill="#fff" opacity="0.7" />
      <rect x="702" y="192" width="116" height="26" rx="8" fill="#fff" />
      <text x="760" y="212" textAnchor="middle" fontSize="18" fill="#a4553f" className="st-svgtype">HELLO?</text>
      <path d="M736 300C736 280 784 280 784 300L780 316H766L764 304H756L754 316H740ZM742 324H778L786 360H734Z" fill={g('plum')} />
      <g className="st-ring">
        <path d="M80 250H190Q210 250 210 270V318Q210 338 190 338H132L104 364V338H80Q60 338 60 318V270Q60 250 80 250Z" fill="#fff" />
        {[100, 135, 170].map((x) => (
          <circle key={x} cx={x} cy="294" r="9" fill={g('orchid')} />
        ))}
      </g>
    </>
  ),
  megaphone: (
    <>
      <g className="st-ring">
        <path d="M806 210L700 268V322L806 384Z" fill={g('mint')} />
        <rect x="668" y="266" width="40" height="58" rx="12" fill={g('leaf')} />
        <ellipse cx="808" cy="297" rx="18" ry="88" fill={g('aqua')} />
        <path d="M690 322L704 384H734L722 326Z" fill={g('leaf')} />
        <path d="M850 250L876 236M856 297H888M850 344L876 358" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      </g>
      <path d="M716 384V452" stroke="#6cae8d" strokeWidth="14" strokeLinecap="round" />
      {[[96, 380, 'butter'], [150, 340, 'pink'], [66, 312, 'lilac']].map(([x, y, tone]) => (
        <g key={x}>
          <rect x={x - 32} y={y - 40} width="78" height="96" rx="12" fill="#fff" />
          <circle cx={x + 7} cy={y - 14} r="15" fill={g(tone)} />
          <path d={`M${x - 16} ${y + 18}H${x + 30}M${x - 16} ${y + 34}H${x + 14}`} stroke="#cfc4ee" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
    </>
  ),
  compass: (
    <>
      <circle cx="770" cy="340" r="96" fill={g('butter')} />
      <circle cx="770" cy="340" r="76" fill="#fffaf0" />
      <path d="M770 274V286M770 394V406M704 340H716M824 340H836" stroke="#a87470" strokeWidth="6" strokeLinecap="round" />
      <g className="st-needle">
        <path d="M770 282L786 340H754Z" fill="#f0859b" />
        <path d="M770 398L786 340H754Z" fill={g('plum')} />
        <circle cx="770" cy="340" r="8" fill="#fff" />
      </g>
      <path d="M120 452V260" stroke="#a87470" strokeWidth="14" strokeLinecap="round" />
      <path d="M96 272H190L212 294L190 316H96Z" fill={g('sky')} />
      <path d="M146 334H62L40 354L62 374H146Z" fill={g('pink')} />
    </>
  ),
}

export function MissionIsland({ prop, children }) {
  return (
    <svg className="st-isle__svg" viewBox="0 0 900 800" aria-hidden="true">
      <path d="M36 500C60 580 160 590 250 630C340 672 420 770 520 750C620 730 660 660 740 620C820 580 850 550 866 500Z" fill={g('pink')} />
      <path d="M250 630C300 590 300 540 330 510M520 750C550 660 620 610 640 520M400 700C410 640 440 600 440 540" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="14" strokeLinecap="round" />
      {LANDMARKS[prop]}
      {children}
      <rect x="20" y="440" width="860" height="92" rx="46" fill={g('mint')} />
      <path d="M80 458H700" stroke="#fff" strokeOpacity="0.5" strokeWidth="9" strokeLinecap="round" />
      {[[40, -30], [60, 8], [232, -16], [250, 20], [650, -20], [668, 14], [842, 28]].map(([x, r], i) => (
        <Leaf key={x} x={x} y={456} len={46 + (i % 3) * 14} w={14} r={r} d={-i} tone={i % 2 ? 'mint' : 'leaf'} />
      ))}
    </svg>
  )
}

export function Balloon() {
  return (
    <svg className="st-balloon__svg" viewBox="0 0 300 480" aria-hidden="true">
      <path d="M150 10C246 10 286 84 276 156C266 220 212 262 190 310H110C88 262 34 220 24 156C14 84 54 10 150 10Z" fill={g('pink')} />
      <path d="M150 10C196 10 222 84 214 156C208 220 176 262 170 310H130C124 262 92 220 86 156C78 84 104 10 150 10Z" fill={g('butter')} />
      <path d="M70 70C54 96 50 130 58 160" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="10" strokeLinecap="round" />
      <path d="M112 314L118 380M188 314L182 380" stroke="#a87470" strokeWidth="4" />
      <g transform="translate(150 386) scale(-0.52 0.52) translate(-710 -250)">
        <path d="M664 330C664 280 680 262 710 262C740 262 760 280 760 330Z" fill={g('hoodie')} />
        <Head />
      </g>
      <path d="M100 384H200L190 452Q188 462 176 462H124Q112 462 110 452Z" fill={g('trunk')} />
      <rect x="94" y="376" width="112" height="18" rx="9" fill={g('peach')} />
      <path d="M108 414H192M112 436H188" stroke="#fff" strokeOpacity="0.35" strokeWidth="5" />
    </svg>
  )
}

