import { At, Ball, BlockTree, Cloud, g, Glow, Head, Island, Leaf, Panel, Pen, Pivot, Scene, Shoe, Sparkle, Swatch, Tube } from './parts'

/* The river is two banks with matching Bézier points. Anything between them
   (colour bands, flow lines) is interpolated, so it follows the bends and perspective. */
const LEFT = [[432, 214], [330, 224], [250, 246], [300, 268], [352, 290], [420, 300], [340, 322], [240, 346], [104, 350], [106, 425], [112, 500], [270, 490], [330, 610]]
const RIGHT = [[474, 216], [420, 224], [380, 236], [420, 248], [500, 262], [650, 270], [622, 306], [590, 340], [450, 350], [455, 410], [470, 470], [720, 480], [800, 610]]
const between = (t) => LEFT.map(([x, y], i) => [x + (RIGHT[i][0] - x) * t, y + (RIGHT[i][1] - y) * t].map((n) => n.toFixed(1)).join(' '))
const curve = ([first, ...rest], cmd = 'M') => `${cmd}${first}C${rest.join(' ')}`
const flow = (t) => curve(between(t))
const band = (a, b) => `${flow(a)}${curve(between(b).reverse(), 'L')}Z`

const BANDS = ['#bff0e6', '#a9e6e2', '#b7e3f4', '#c3cdf6', '#d3bdf3', '#ecbdec', '#f5c4e4', '#cfd3f7', '#b9ebe8']
const BUBBLES = [[172, 398, 20], [207, 390, 15], [184, 412, 14], [242, 494, 28], [512, 400, 12], [526, 418, 14], [544, 300, 10], [560, 301, 8], [173, 303, 11], [222, 258, 7], [208, 240, 6]]
const TILE = ['#f3a9c4', '#f7d59c', '#b9e6c8', '#a9c6f2', '#cdbcf2', '#f4c7de', '#e4dbf5', '#c9efe4']

function Raft({ x, y, s, d }) {
  return (
    <At x={x} y={y} s={s} a="il-raft" d={d} t={7}>
      <g transform="matrix(1 0.1 -0.38 0.5 0 0)">
        <Panel w={150} h={96}>
          {TILE.map((c, i) => (
            <Swatch key={c} x={12 + (i % 4) * 33} y={28 + Math.floor(i / 4) * 31} size={26} fill={c} d={i * -0.4} />
          ))}
        </Panel>
      </g>
    </At>
  )
}

function Crystal({ x, y, s, d, stroke = '#fff', fill = '#d9c8f7' }) {
  return (
    <At x={x} y={y} s={s} a="il-tumble" d={d} t={8}>
      <g stroke={stroke} strokeWidth="3" strokeLinejoin="round">
        <path d="M-18-10L4-18L20-8L18 14L-4 22L-20 10Z" fill={fill} fillOpacity="0.85" />
        <path d="M-18-10L-2-2L20-8M-2-2L-4 22" fill="none" />
      </g>
    </At>
  )
}

function QuoteIllustration() {
  return (
    <Scene viewBox="0 0 1024 559" label="Animated illustration of a designer sketching on a tablet beside a flowing pastel river">
      <defs>
        <linearGradient id="quote-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4cee6" />
          <stop offset="0.4" stopColor="#eed9ec" />
          <stop offset="1" stopColor="#f2dcee" />
        </linearGradient>
        <linearGradient id="quote-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8ecd9" />
          <stop offset="1" stopColor="#9ed5bb" />
        </linearGradient>
        <linearGradient id="quote-cliff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6a9d5" />
          <stop offset="1" stopColor="#f7cbe5" />
        </linearGradient>
        <radialGradient id="quote-sun">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="quote-river">
          <path d={band(0, 1)} />
        </clipPath>
      </defs>
      <rect width="1024" height="559" fill="url(#quote-bg)" />
      <ellipse className="il-halo" cx="450" cy="212" rx="150" ry="42" fill="url(#quote-sun)" />

      <Cloud x={234} y={22} s={0.45} tone="aqua" d={-5} t={19} />
      <Cloud x={142} y={50} s={0.58} tone="blue" d={-1} t={23} />
      <Cloud x={744} y={22} s={0.49} tone="aqua" d={-8} t={20} />
      <Cloud x={644} y={36} s={0.62} tone="blue" d={-3} t={25} />

      {/* Ground */}
      <path d="M838 320C840 240 900 210 950 240C990 200 1024 210 1040 230V360H838Z" fill={g('leaf')} />
      <path d="M82 310C84 270 120 256 142 272C170 256 226 270 236 306Z" fill={g('leaf')} />
      <path d="M0 332C80 286 160 292 232 262C300 232 380 210 452 211C560 212 620 250 700 262C800 276 900 280 1024 310V600H0Z" fill="url(#quote-ground)" />
      <path d="M0 340C80 296 160 300 236 268C300 240 370 220 440 216" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="4" />

      {/* River */}
      <g clipPath="url(#quote-river)">
        {BANDS.map((c, i) => (
          <path key={c} d={band(i / BANDS.length - 0.004, (i + 1) / BANDS.length + 0.004)} fill={c} />
        ))}
        <g fill="none" stroke="#fff" strokeLinecap="round">
          {[0.09, 0.2, 0.31, 0.42, 0.55, 0.66, 0.77, 0.88].map((t, i) => (
            <path key={t} className="il-flow" style={{ animationDuration: `${7 + (i % 3) * 2}s`, animationDelay: `${i * -1.7}s` }} pathLength="1" d={flow(t)} strokeWidth={i % 2 ? 3 : 5} strokeOpacity={i % 2 ? 0.8 : 0.45} />
          ))}
        </g>
      </g>
      <g fill="none" stroke="#fff" strokeLinecap="round">
        <path d={flow(0)} strokeWidth="12" strokeOpacity="0.28" />
        <path d={flow(0)} strokeWidth="4" />
        <path d={flow(1)} strokeWidth="12" strokeOpacity="0.28" />
        <path d={flow(1)} strokeWidth="4" />
      </g>

      <Raft x={262} y={346} s={0.52} d={-1} />
      <Raft x={300} y={416} s={0.8} d={-3} />
      <Raft x={532} y={474} s={0.92} d={-5} />
      <Raft x={472} y={308} s={0.36} d={-2} />

      {/* Trees and islands */}
      <BlockTree x={103} y={258} s={0.5} d={-1} pencil />
      <BlockTree x={314} y={210} s={0.19} d={-4} pencil />
      <Pivot x={239} y={252} a="il-sway" d={-2} t={7}>
        <Tube d="M239 226Q206 222 208 186M239 218Q268 214 266 184" w={6} color="#b98f98" light="#e0c0c6" />
        <path d="M230 164L239 148L248 164V240L239 254L230 240Z" fill={g('lilac')} />
        <path d="M230 164L239 148L248 164Z" fill="#8fa0df" />
        <path d="M230 240L239 254L248 240Z" fill={g('cream')} />
        <path d="M236 168V236" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
        <rect x="200" y="154" width="17" height="19" rx="5" fill={g('mint')} />
        <rect x="258" y="164" width="14" height="14" rx="4" fill={g('pink')} />
        <Leaf x={209} y={198} len={16} w={6} r={-55} tone="aqua" />
        <Leaf x={266} y={200} len={16} w={6} r={55} tone="aqua" />
      </Pivot>
      <Island x={852} y={36} s={0.59} d={-2} t={7.5} />
      <Island x={550} y={168} s={0.29} d={-4} t={6} tones={['lilac', 'aqua', 'rose', 'lilac']} />
      <Island x={484} y={200} s={0.2} d={-1} t={6.8} tones={['violet', 'lilac', 'aqua', 'violet']} />

      {/* Right bank */}
      <path d="M578 340C566 380 572 410 640 440C710 468 752 500 772 562H1024V360Z" fill="url(#quote-cliff)" />
      <path d="M612 400C680 430 760 460 800 540M700 420C780 450 840 480 860 550" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="9" strokeLinecap="round" />
      <path d="M620 304C680 274 800 268 1024 304V470C960 470 900 430 820 412C740 396 660 404 604 378C566 360 578 322 620 304Z" fill="url(#quote-ground)" />
      <path d="M604 378C660 404 740 396 820 412C900 430 960 470 1024 470" fill="none" stroke="#83c2a4" strokeWidth="5" opacity="0.5" />

      <path d="M850 318L862 274L894 260L926 268L944 318Z" fill={g('lilac')} />
      <path d="M894 260L926 268L944 318H908Z" fill="#6d5aa8" opacity="0.12" />
      <Pivot x={952} y={318} a="il-sway" d={-2} t={6}>
        <Tube d="M948 318C946 280 954 250 962 222M944 318C930 296 918 280 906 262M956 318C968 296 978 280 984 262" w={6} />
        <Crystal x={964} y={204} s={0.95} d={-1} fill="#c8c6f6" />
        <Crystal x={902} y={248} s={0.8} d={-3} fill="#b6e4ea" />
        <Crystal x={986} y={250} s={0.75} d={-5} fill="#f3c7d6" />
      </Pivot>
      <Leaf x={946} y={322} len={48} w={13} r={-34} />
      <Leaf x={952} y={322} len={56} w={13} r={0} tone="mint" d={-1} />
      <Leaf x={960} y={322} len={48} w={13} r={36} d={-2} />
      <Leaf x={914} y={374} len={38} w={11} r={-42} tone="mint" />
      <Leaf x={916} y={374} len={36} w={11} r={8} d={-1} />
      <Leaf x={920} y={374} len={32} w={9} r={52} tone="mint" d={-2} />
      <Leaf x={644} y={328} len={30} w={9} r={-22} tone="mint" />
      <Leaf x={647} y={328} len={24} w={8} r={28} d={-1} />

      {/* The designer, seated */}
      <ellipse cx="800" cy="352" rx="78" ry="12" fill="#4d8f73" opacity="0.22" />
      <Pivot x={742} y={352} a="il-kick" d={-1.5}>
        <Tube d="M818 336L752 350L738 408" w={39} color="#eeb3d0" light="#fbd6e7" />
        <rect x="718" y="404" width="42" height="19" rx="8" fill={g('pants')} transform="rotate(8 738 412)" />
        <Shoe x={722} y={434} s={0.72} r={6} />
      </Pivot>
      <Pivot x={704} y={344} a="il-kick">
        <Tube d="M812 326L712 338L688 384" w={37} color="#f5bfd9" light="#fddeec" />
        <rect x="668" y="378" width="42" height="19" rx="8" fill={g('pants')} transform="rotate(18 688 388)" />
        <Shoe x={668} y={408} s={0.72} r={12} />
      </Pivot>
      <g className="il-breathe">
        <Tube d="M778 244C760 262 748 264 738 250" w={27} color="#ae99e4" light="#cfc0f8" />
        <path d="M780 222C764 236 760 262 760 290C756 322 760 344 776 346H826C842 346 846 328 842 300C842 268 838 236 818 222Z" fill={g('hoodie')} />
        <path d="M790 206H808V226H790Z" fill="#d38f67" />
        <path d="M772 226C772 216 784 218 798 222C812 218 826 216 827 226C822 236 808 232 800 238C792 232 778 236 772 226Z" fill={g('hoodie')} />
        <path d="M792 234L790 256M806 234L808 256" stroke="#f6f1ff" strokeWidth="3" strokeLinecap="round" />
        <g transform="translate(798 212) scale(0.7) translate(-710 -250)">
          <Head />
        </g>

        <path d="M646 236L736 246Q744 247 747 254L778 318Q780 327 770 326L678 316Q670 315 667 308L640 246Q638 236 646 236Z" fill="#dff3f4" fillOpacity="0.72" stroke="#fff" strokeWidth="2.5" />
        <circle cx="654" cy="243" r="2.5" fill="#f0859b" />
        <circle cx="662" cy="244" r="2.5" fill="#f7d27c" />
        <circle cx="670" cy="245" r="2.5" fill="#8ed6a6" />
        <Glow d="M676 262L730 268M702 265C690 278 698 296 720 308C732 296 726 276 702 265M720 308L708 284" w={2} color="#8a78cf" />

        {/* Pen hand */}
        <Pivot x={740} y={252} a="il-arm-draw">
          <g transform="translate(702 250) rotate(-54) scale(0.58)">
            <Pen />
          </g>
          <ellipse cx="724" cy="234" rx="14" ry="12" fill={g('skin')} />
          <path d="M712 230Q718 224 725 229M712 237Q718 232 725 236" fill="none" stroke="#c07e58" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
          <rect x="729" y="230" width="19" height="29" rx="9" fill={g('hoodie')} transform="rotate(-28 738 244)" />
        </Pivot>
        {/* Holding hand */}
        <Tube d="M824 246C842 276 834 306 796 304" w={31} color="#bba8ee" light="#dacffb" />
        <rect x="777" y="288" width="17" height="31" rx="8" fill={g('hoodie')} transform="rotate(6 785 303)" />
        <ellipse cx="766" cy="300" rx="15" ry="12" fill={g('skin')} />
        <path d="M752 296H764M752 303H764" stroke="#c07e58" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      </g>

      {/* Front garden */}
      <Pivot x={48} y={368} a="il-sway" d={-1} t={6}>
        <Tube d="M48 368C52 340 48 310 47 290M52 368C66 350 80 330 90 312M44 368C36 350 28 336 22 326" w={5} color="#a3d6bf" light="#d9f5e8" />
        <Crystal x={46} y={280} s={0.85} d={-2} fill="#b8f0ea" />
        <Ball x={91} y={308} r={16} tone="orchid" />
        <Crystal x={22} y={318} s={0.7} d={-4} fill="#f3c9d6" />
      </Pivot>
      <Pivot x={122} y={326} a="il-sway" d={-3} t={6.6}>
        <Tube d="M122 326C124 300 140 288 156 266" w={5} />
        <Ball x={161} y={254} r={22} tone="lilac" />
      </Pivot>
      <Leaf x={46} y={370} len={54} w={13} r={-32} />
      <Leaf x={52} y={370} len={62} w={13} r={4} tone="mint" d={-1} />
      <Leaf x={58} y={370} len={54} w={13} r={40} d={-2} />
      <Crystal x={45} y={420} s={1.6} d={-3} fill="#f0c4e6" />
      <path d="M100 566L114 504L146 486L172 500L184 566Z" fill={g('lilac')} />
      <Pivot x={64} y={548} a="il-sway" d={-2} t={5.6}>
        <Tube d="M64 548C64 520 56 496 50 476M68 548C76 516 86 490 93 466" w={6} />
        <Ball x={49} y={470} r={12} tone="pink" />
        <Ball x={95} y={458} r={12} tone="lilac" />
      </Pivot>
      <Leaf x={56} y={566} len={66} w={17} r={-34} />
      <Leaf x={66} y={566} len={72} w={17} r={0} tone="mint" d={-1} />
      <Leaf x={78} y={566} len={72} w={17} r={30} d={-2} />
      <Leaf x={206} y={566} len={64} w={17} r={-26} tone="mint" />
      <Leaf x={214} y={566} len={68} w={17} r={16} d={-2} />

      <Pivot x={1000} y={562} a="il-sway" d={-3} t={6.4}>
        <Tube d="M986 562C980 510 984 450 990 410" w={9} color="#a3d6bf" light="#d9f5e8" />
        <Tube d="M1006 562C996 500 982 430 1012 424C1040 424 1040 466 1016 464C1000 460 1006 442 1018 446" w={10} />
        <Ball x={990} y={389} r={32} tone="pink" />
      </Pivot>
      <Pivot x={902} y={516} a="il-bob" t={5}>
        <path d="M842 446C832 426 860 412 872 432C880 446 884 456 880 466H858Z" fill={g('pink')} />
        <Ball x={855} y={459} r={13} tone="rose" />
        <Ball x={889} y={447} r={9} tone="orchid" />
        <Leaf x={888} y={484} len={24} w={9} r={-34} tone="aqua" />
        <path d="M868 480C888 486 914 478 922 464C930 456 938 468 935 480C930 504 912 514 898 513C882 511 870 498 868 480Z" fill={g('sky')} />
      </Pivot>
      <path d="M856 562L870 526L904 508L938 514L958 562Z" fill={g('lilac')} />
      <Leaf x={840} y={564} len={58} w={16} r={-28} />
      <Leaf x={852} y={564} len={62} w={16} r={10} tone="mint" d={-1} />
      <Leaf x={962} y={564} len={80} w={19} r={-10} d={-2} />
      <Leaf x={1000} y={566} len={84} w={20} r={30} tone="mint" d={-3} />

      {BUBBLES.map(([x, y, r], i) => (
        <g key={`${x}-${y}`} className="il-bubble" style={{ animationDelay: `${i * -1.1}s`, animationDuration: `${6 + (i % 4)}s` }}>
          <circle cx={x} cy={y} r={r} fill={g('bubble')} stroke="#fff" strokeOpacity="0.8" strokeWidth="1.4" />
          <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.22} ry={r * 0.13} fill="#fff" />
        </g>
      ))}
      <Sparkle x={420} y={180} s={0.7} />
      <Sparkle x={610} y={130} s={0.6} d={-1.4} />
      <Sparkle x={380} y={90} s={0.5} d={-2.6} />
      <Sparkle x={330} y={450} s={0.6} d={-0.7} />
      <Sparkle x={620} y={520} s={0.7} d={-3} />
    </Scene>
  )
}

export default QuoteIllustration
