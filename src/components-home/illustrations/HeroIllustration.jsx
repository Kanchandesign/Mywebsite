import { At, Ball, BlockTree, Cloud, Cursor, g, Glow, Head, Island, Leaf, Panel, Pen, Pivot, Scene, Shoe, Sparkle, Swatch, Tube } from './parts'

const flower = (cx, cy, k) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3 - Math.PI / 2
    const at = (r, off) => `${(cx + Math.cos(a + off) * r * k).toFixed(1)} ${(cy + Math.sin(a + off) * r * k).toFixed(1)}`
    return `M${at(9, 0)}C${at(26, -0.62)} ${at(50, -0.42)} ${at(42, 0)}C${at(50, 0.42)} ${at(26, 0.62)} ${at(9, 0)}`
  }).join('')

const gridPath = (w, h, step) => {
  let d = ''
  for (let x = 0; x <= w; x += step) d += `M${x} 0V${h}`
  for (let y = 0; y <= h; y += step) d += `M0 ${y}H${w}`
  return d
}

const SWATCHES = ['#e2a3d4', '#f0859b', '#f7cf8e', '#f8eec6', '#9fdcb4', '#8fb8ee', '#d0bff2', '#e9edf4', '#f3cfe2', '#e2cdee', '#efd3e2', '#f2dbe6']

function HeroIllustration() {
  return (
    <Scene viewBox="0 0 1408 768" label="Animated illustration of a designer sketching glowing flowers in a pastel garden">
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eec4d5" />
          <stop offset="0.72" stopColor="#efbfd3" />
          <stop offset="0.86" stopColor="#ebb0ca" />
          <stop offset="1" stopColor="#f0bdd4" />
        </linearGradient>
      </defs>
      <rect width="1408" height="768" fill="url(#hero-bg)" />

      <Cloud x={322} y={38} s={0.68} tone="aqua" d={-6} t={19} />
      <Cloud x={160} y={86} s={1.02} tone="blue" d={-2} t={23} />
      <Cloud x={840} y={32} s={1} tone="violet" d={-9} t={21} />

      <BlockTree x={153} y={562} s={1} d={-3} />

      {/* Back hills */}
      <path d="M34 640C30 590 60 570 92 570C100 500 200 500 212 566C250 560 284 590 284 640Z" fill={g('aqua')} />
      <path d="M940 656C950 560 1010 530 1052 548C1100 560 1110 620 1112 656Z" fill={g('pink')} />
      <path d="M848 640C850 604 880 596 896 598C912 556 990 556 1008 610C1036 594 1054 616 1054 642Z" fill={g('leaf')} />

      <Island x={1100} y={64} s={1} d={-1} t={7} />
      <Island x={1070} y={307} s={1.27} d={-4} t={8.5} tones={['lilac', 'cream', 'lilac', 'rose']} />

      {/* App windows */}
      <At x={456} y={77} a="il-float-sm" d={-2} t={6}>
        <Panel w={163} h={95}>
          <Swatch x={13} y={36} size={39} fill="#f5c6da" />
          <Swatch x={62} y={36} size={39} fill="#c3b5f1" d={-1.3} />
          <Swatch x={111} y={36} size={39} fill="#c0e6d2" d={-2.6} />
        </Panel>
      </At>
      <At x={346} y={230} a="il-float-sm" d={-4} t={7}>
        <Panel w={113} h={123}>
          {SWATCHES.map((c, i) => (
            <Swatch key={c + i} x={11 + (i % 4) * 24} y={31 + Math.floor(i / 4) * 29} size={19} fill={c} d={i * -0.35} />
          ))}
        </Panel>
      </At>
      <At x={849} y={186} a="il-float-sm" d={-1} t={6.5}>
        <Panel w={182} h={97}>
          <Swatch x={7} y={33} size={52} fill="#c9ecd8" />
          <Swatch x={66} y={33} size={52} fill="#c3b5f1" d={-1.3} />
          <Swatch x={125} y={33} size={52} fill="#f5c6da" d={-2.6} />
          <g fill="none" stroke="#4f4a86" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <path d="M18 74L22 63L41 44L48 51L29 70ZM37 48L44 55M18 76H42" />
            <path d="M92 48L102 62L98 72H86L82 62ZM92 50V62M78 47H106M86 76H98" />
            <circle cx="92" cy="64" r="2.4" />
            <circle cx="76" cy="47" r="2.4" />
            <circle cx="108" cy="47" r="2.4" />
            <path d="M134 46H142M138 42V50" />
            <path d="M152 49L166 45L172 57L163 70L148 66Z" fill="#8f7cc9" />
            <circle cx="146" cy="60" r="9" />
          </g>
        </Panel>
      </At>

      {/* Bézier path, left */}
      <g fill="none" stroke="#5d5796" strokeWidth="2">
        <path d="M335 387H438" />
        <path className="il-trace" pathLength="1" d="M335 441C335 405 358 387 386 387C416 387 438 408 438 441C438 476 414 495 387 495" />
      </g>
      <g fill="#cfe0fb" stroke="#5d5796" strokeWidth="2">
        <circle cx="335" cy="387" r="4.5" />
        <circle cx="438" cy="387" r="4.5" />
        <rect x="381" y="382" width="10" height="10" />
        <rect x="330" y="437" width="10" height="10" />
        <rect x="382" y="490" width="10" height="10" />
      </g>
      <At x={435} y={430} a="il-cursor-a">
        <Cursor />
      </At>

      {/* Bézier path, right */}
      <circle className="il-pulse" cx="985" cy="349" r="35" fill="#fbf0d3" />
      <g fill="none" stroke="#5d5796" strokeWidth="2">
        <path d="M1018 265L1065 352M1066 302V352M949 352V408" />
        <path className="il-trace" style={{ animationDelay: '-3s' }} pathLength="1" d="M887 366C890 300 946 300 949 352C953 390 985 405 1006 405C1040 404 1064 384 1065 352" />
      </g>
      <g fill="#cfe0fb" stroke="#5d5796" strokeWidth="2">
        <rect x="944" y="348" width="10" height="10" />
        <rect x="1060" y="348" width="10" height="10" />
        <rect x="1001" y="400" width="9" height="9" />
        <circle cx="1066" cy="301" r="4.5" />
        <circle cx="949" cy="408" r="4.5" />
      </g>
      <At x={1016} y={336} s={0.85} a="il-cursor-b">
        <Cursor fill="#cdeedd" />
      </At>

      {/* Type tiles */}
      <g fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" textAnchor="middle">
        <At x={857} y={460} a="il-float-sm" d={-3} t={5.5}>
          <rect x="-5" y="-5" width="70" height="70" rx="13" fill="#fff" opacity="0.25" />
          <rect width="60" height="59" rx="9" fill="#d3c3ee" stroke="#fff" strokeOpacity="0.8" />
          <text x="30" y="46" fontSize="48" fill="#f3a9de">T</text>
        </At>
        <At x={935} y={453} a="il-float-sm" d={-1} t={6.2}>
          <rect x="-5" y="-5" width="70" height="70" rx="13" fill="#fff" opacity="0.25" />
          <rect width="60" height="59" rx="9" fill="#efc9dd" stroke="#fff" strokeOpacity="0.8" />
          <text x="26" y="45" fontSize="42" fill="#fff">A</text>
          <path className="il-caret" d="M47 13V48" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </At>
      </g>

      {/* Growing plant under the drawn flower */}
      <Pivot x={544} y={712} a="il-sway" d={-2} t={7}>
        <Tube d="M544 712C552 640 500 560 495 490C493 440 506 410 516 382" w={11} color="#a3d6bf" light="#d9f5e8" />
        <Tube d="M503 510C508 478 522 458 546 446" w={7} color="#a3d6bf" light="#d9f5e8" />
        <Leaf x={502} y={418} len={58} w={24} r={-42} tone="mint" />
        <Leaf x={510} y={482} len={42} w={12} r={82} tone="mint" d={-1} />
        <Leaf x={536} y={602} len={116} w={36} r={34} tone="mint" d={-2} />
        <Leaf x={534} y={628} len={108} w={27} r={-72} tone="aqua" d={-3} />
      </Pivot>
      <Leaf x={542} y={720} len={36} w={14} r={-42} tone="mint" />
      <Leaf x={546} y={720} len={36} w={14} r={36} tone="mint" d={-2} />
      <path transform="translate(419 552) skewY(4)" d={gridPath(119, 119, 17)} fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.8" />
      <path transform="translate(821 550)" d={gridPath(144, 102, 14.4)} fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.7" />
      <Glow d={flower(514, 338, 1)} />
      <Glow d={flower(580, 432, 0.78)} delay={-4.5} w={2.6} />
      <Glow d="M536 156C468 160 456 206 520 200C566 194 604 190 598 222" a="il-trail" w={3.4} />

      {/* The designer */}
      <ellipse cx="722" cy="694" rx="150" ry="20" fill={g('shadow')} />
      <rect x="664" y="600" width="25" height="40" fill={g('skin')} />
      <rect x="734" y="600" width="25" height="40" fill={g('skin')} />
      <Shoe x={650} y={637} />
      <Shoe x={764} y={638} flip />
      <path d="M648 420H716L702 600H632Z" fill={g('pants')} />
      <path d="M708 420H774L787 600H716Z" fill={g('pants')} />
      <path d="M711 440L709 590" stroke="#cf86ae" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
      <rect x="628" y="591" width="77" height="30" rx="11" fill={g('pants')} />
      <rect x="712" y="591" width="77" height="30" rx="11" fill={g('pants')} />
      <path d="M636 594H698M720 594H781" stroke="#d58fb4" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />

      <g className="il-breathe">
        {/* Resting arm */}
        <Pivot x={764} y={290} a="il-arm-rest">
          <path d="M806 434C802 452 806 464 812 470C808 480 814 490 822 486C832 480 836 456 830 432Z" fill={g('skin')} />
          <path d="M812 470C815 462 816 456 815 450" fill="none" stroke="#b97650" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <path d="M744 266C784 278 806 318 820 354C830 380 835 398 832 414L797 432C784 410 768 380 760 344Z" fill={g('hoodie')} />
          <rect x="792" y="408" width="44" height="25" rx="11" fill={g('hoodie')} transform="rotate(-18 814 420)" />
        </Pivot>

        <path d="M676 262C656 270 652 290 650 318C646 350 634 380 636 408C637 424 644 434 656 434H764C776 434 780 424 779 408C780 370 772 330 768 300C764 276 756 266 740 262Z" fill={g('hoodie')} />
        <path d="M640 417Q708 424 778 417" fill="none" stroke="#8c75c9" strokeWidth="2" opacity="0.4" />
        <path d="M671 357H738C740 376 750 388 760 394C760 408 752 415 742 415H662C654 415 651 408 652 398C664 388 670 374 671 357Z" fill="#c9b8f5" stroke="#9d87d8" strokeOpacity="0.55" strokeWidth="2" />
        <path d="M762 304C768 330 772 360 777 386" fill="none" stroke="#8c75c9" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
        <path d="M674 258C678 246 740 246 750 258C744 270 722 268 712 276C700 268 682 270 674 258Z" fill="#8d79c6" />
        <path d="M697 238H724V262Q711 274 697 262Z" fill="#d38f67" />
        <path d="M670 262C668 250 680 249 688 252C692 264 704 270 712 272C722 268 732 262 736 251C746 249 754 254 751 264C742 276 722 272 712 281C700 272 678 276 670 262Z" fill={g('hoodie')} />
        <path d="M698 272C694 286 695 298 694 307M715 272C717 286 716 298 716 307" fill="none" stroke="#f6f1ff" strokeWidth="4" strokeLinecap="round" />
        <Head />

        {/* Drawing arm */}
        <Pivot x={660} y={290} a="il-arm-draw">
          <path d="M672 266C644 278 630 298 618 312L592 280L558 300C564 322 580 346 602 353C624 358 640 350 654 340C664 320 672 296 672 266Z" fill={g('hoodie')} />
          <path d="M618 312C614 318 612 326 614 334" fill="none" stroke="#8c75c9" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
          <path d="M560 284C548 272 540 256 544 246C550 236 566 238 576 246C588 254 590 268 586 276Z" fill={g('skin')} />
          <rect x="553" y="270" width="45" height="22" rx="10" fill={g('hoodie')} transform="rotate(-28 575 281)" />
          <g transform="translate(528 297) rotate(-47)">
            <Pen />
          </g>
          <path d="M546 251Q552 243 562 250M544 260Q551 252 562 259M547 269Q554 262 563 267" fill="none" stroke="#e8a87d" strokeWidth="9" strokeLinecap="round" />
          <path d="M548 255Q554 250 561 254M548 264Q554 259 561 263" fill="none" stroke="#c07e58" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
          <circle className="il-tip" cx="528" cy="297" r="6" fill="#fff" />
        </Pivot>
      </g>

      {/* Front garden, left */}
      <Pivot x={170} y={770} a="il-sway" d={-1} t={6.5}>
        <Tube d="M168 770C160 690 130 620 100 560" w={13} color="#a9d9c4" light="#ddf6ea" />
        <Tube d="M170 770C166 690 196 610 230 530" w={13} />
        <Leaf x={200} y={594} len={62} w={24} r={-28} />
        <Leaf x={190} y={628} len={76} w={22} r={72} d={-2} />
        <Ball x={84} y={528} r={54} tone="pink" />
        <Ball x={244} y={498} r={50} tone="lilac" />
      </Pivot>
      <Pivot x={150} y={770} a="il-sway" d={-4} t={5.5}>
        <Tube d="M152 770C182 700 176 588 122 588C78 588 70 656 112 660C148 662 146 612 121 616C104 620 108 640 122 638" w={16} />
      </Pivot>
      <Pivot x={294} y={770} a="il-sway" d={-2.6} t={5.8}>
        <Tube d="M292 770C272 720 280 670 306 620" w={16} />
        <Tube d="M296 770C290 700 300 664 328 662C362 664 360 710 332 710C312 708 316 684 332 688" w={13} />
        <Leaf x={280} y={690} len={56} w={18} r={-46} />
        <Ball x={327} y={587} r={42} tone="orchid" />
      </Pivot>
      <Leaf x={136} y={778} len={92} w={26} r={-28} />
      <Leaf x={196} y={778} len={92} w={26} r={28} d={-1.5} />
      <Leaf x={164} y={780} len={112} w={20} r={8} tone="mint" d={-3} />

      {/* Front garden, right */}
      <Pivot x={1090} y={656} a="il-sway" d={-2} t={6}>
        <Tube d="M1092 652C1094 620 1088 600 1084 580" w={12} />
        <Ball x={1096} y={559} r={40} tone="lilac" />
        <Ball x={1052} y={552} r={19} tone="lilac" />
        <Ball x={1053} y={530} r={19} tone="sky" />
        <Ball x={1021} y={538} r={14} tone="cream" />
        <Ball x={1127} y={552} r={15} tone="cream" />
      </Pivot>
      <Pivot x={1290} y={770} a="il-sway" d={-3} t={6.8}>
        <Tube d="M1300 770C1290 700 1250 640 1262 580C1276 526 1354 524 1350 584C1344 632 1284 626 1290 588C1298 562 1326 574 1316 594" w={18} />
      </Pivot>
      <Leaf x={1276} y={778} len={128} w={34} r={-18} />
      <Leaf x={1310} y={778} len={108} w={30} r={30} d={-2} />
      <Pivot x={1186} y={712} a="il-bob" d={-1} t={5}>
        <path d="M1108 600C1100 566 1140 556 1152 588C1160 606 1172 622 1164 640L1130 636Z" fill={g('pink')} />
        <Ball x={1118} y={631} r={21} tone="rose" />
        <Ball x={1175} y={610} r={16} tone="orchid" />
        <Leaf x={1158} y={672} len={42} w={16} r={-40} tone="aqua" />
        <Leaf x={1186} y={668} len={42} w={16} r={-8} tone="aqua" d={-1} />
        <path d="M1130 668C1160 678 1200 664 1212 640C1222 630 1234 646 1230 664C1222 700 1192 712 1172 710C1150 708 1132 692 1130 668Z" fill={g('sky')} />
      </Pivot>
      <path d="M1118 770L1136 732L1184 706L1236 712L1264 770Z" fill={g('lilac')} />
      <path d="M1184 706L1236 712L1264 770H1212Z" fill="#6d5aa8" opacity="0.12" />
      <Leaf x={1096} y={778} len={88} w={24} r={-14} />
      <Leaf x={1112} y={780} len={86} w={22} r={24} d={-1} />
      <Leaf x={1080} y={780} len={56} w={18} r={-52} tone="mint" d={-2} />
      <Leaf x={876} y={714} len={82} w={24} r={34} tone="mint" />
      <Leaf x={874} y={716} len={30} w={12} r={-48} tone="mint" d={-1} />

      <Sparkle x={1290} y={650} s={1.6} />
      <Sparkle x={640} y={110} s={0.7} d={-1} />
      <Sparkle x={300} y={300} s={0.6} d={-2.2} />
      <Sparkle x={470} y={560} s={0.7} d={-3} />
      <Sparkle x={858} y={130} s={0.6} d={-1.6} />
      <Sparkle x={1040} y={470} s={0.8} d={-2.8} />
      <Sparkle x={52} y={90} s={0.7} d={-0.6} />
    </Scene>
  )
}

export default HeroIllustration
