import { g, Head, Shoe, Tube } from '../components-home/illustrations/parts'

/** One leg, hanging from (0, 0) at the hip. */
function Leg({ side, far }) {
  const color = far ? '#e3a3c3' : '#f3b8d5'
  const light = far ? '#efc0d7' : '#fddbea'
  return (
    <g data-rig={`leg${side}`}>
      <Tube d="M0 0V72" w={46} color={color} light={light} />
      <g transform="translate(0 72)">
        <g data-rig={`knee${side}`}>
          <Tube d="M0 0V52" w={42} color={color} light={light} />
          <rect x="-10" y="64" width="20" height="18" fill={g('skin')} />
          <rect x="-25" y="48" width="50" height="22" rx="9" fill={g('pants')} />
          <Shoe x={8} y={78} s={0.6} flip />
        </g>
      </g>
    </g>
  )
}

function Arm({ side, far }) {
  return (
    <g data-rig={`arm${side}`}>
      <ellipse cx="10" cy="118" rx="12" ry="14" fill={g('skin')} />
      <Tube d="M0 8C-4 50-2 74 8 98" w={38} color={far ? '#a894dd' : '#bda9f0'} light={far ? '#bfb0ea' : '#d8cbfb'} />
      <rect x="-10" y="92" width="38" height="18" rx="8" fill={g('hoodie')} transform="rotate(-10 9 101)" />
    </g>
  )
}

/** The designer walking to the right, with a backpack and a very large pencil. Feet at y = 476. */
function Walker({ innerRef, className = '' }) {
  return (
    <svg ref={innerRef} className={`st-walker ${className}`} viewBox="0 0 260 480" aria-hidden="true">
      <g data-rig="flip">
        <ellipse cx="132" cy="474" rx="84" ry="9" fill="#3b2a63" opacity="0.18" />
        <g data-rig="body">
          <g transform="translate(140 206)">
            <Arm side="Far" far />
          </g>
          <g transform="translate(136 312)">
            <Leg side="Far" far />
          </g>
          <g transform="translate(126 312)">
            <Leg side="Near" />
          </g>
          {/* Backpack */}
          <g transform="rotate(-6 70 240)">
            <g transform="translate(44 118) rotate(-14)">
              <rect x="-11" y="0" width="22" height="120" fill={g('butter')} />
              <path d="M-11 0L0-30L11 0Z" fill={g('cream')} />
              <path d="M-4-20L0-30L4-20Z" fill="#4c3d57" />
              <path d="M-4 4V110" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" />
            </g>
            <rect x="36" y="192" width="74" height="112" rx="26" fill={g('peach')} />
            <rect x="28" y="246" width="50" height="46" rx="14" fill={g('butter')} />
            <path d="M44 216H88" stroke="#fff" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
          </g>
          {/* Hoodie */}
          <path
            d="M104 178C84 192 78 226 78 262C78 292 76 312 82 326C86 334 94 336 104 336H164C176 336 182 330 184 318C186 288 186 250 178 214C172 190 164 178 150 174Z"
            fill={g('hoodie')}
          />
          <path d="M84 320Q132 328 183 318" fill="none" stroke="#8c75c9" strokeWidth="2.4" opacity="0.4" />
          <path d="M128 272H172C176 288 180 298 184 304" fill="none" stroke="#9d87d8" strokeWidth="2.4" opacity="0.6" />
          <path d="M104 186C100 220 102 250 96 282" fill="none" stroke="#e08d74" strokeWidth="10" strokeLinecap="round" />
          <rect x="118" y="146" width="28" height="36" rx="8" fill="#d38f67" />
          <path d="M98 184C98 168 116 170 132 176C148 170 166 168 164 184C158 200 142 194 134 202C124 194 104 200 98 184Z" fill={g('hoodie')} />
          <path d="M140 198L144 228M128 198L126 226" stroke="#f6f1ff" strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(134 162) scale(-1.02 1.02) translate(-710 -250)">
            <Head />
          </g>
          <g transform="translate(122 206)">
            <Arm side="Near" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default Walker
