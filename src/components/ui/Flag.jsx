/**
 * Banderas en SVG.
 * Windows no renderiza los emoji de banderas (los muestra como «GB», «ES»…),
 * así que se dibujan a mano en un lienzo de 30 × 20.
 */

const V = (a, b, c) => (
  <>
    <rect width="10" height="20" fill={a} />
    <rect x="10" width="10" height="20" fill={b} />
    <rect x="20" width="10" height="20" fill={c} />
  </>
)

const H = (a, b, c) => (
  <>
    <rect width="30" height="6.67" fill={a} />
    <rect y="6.67" width="30" height="6.67" fill={b} />
    <rect y="13.34" width="30" height="6.66" fill={c} />
  </>
)

const H2 = (a, b) => (
  <>
    <rect width="30" height="10" fill={a} />
    <rect y="10" width="30" height="10" fill={b} />
  </>
)

// mini Union Jack para el cantón de AU y NZ
const CANTON = (
  <g>
    <rect width="15" height="10" fill="#012169" />
    <path d="M0 0 L15 10 M15 0 L0 10" stroke="#fff" strokeWidth="2.2" />
    <path d="M0 0 L15 10 M15 0 L0 10" stroke="#C8102E" strokeWidth="1" />
    <path d="M7.5 0 V10 M0 5 H15" stroke="#fff" strokeWidth="3" />
    <path d="M7.5 0 V10 M0 5 H15" stroke="#C8102E" strokeWidth="1.5" />
  </g>
)

const star = (cx, cy, r, fill = '#fff') => {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.42
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`)
  }
  return <polygon points={pts.join(' ')} fill={fill} />
}

const FLAGS = {
  ae: (
    <>
      {H('#00732F', '#FFFFFF', '#000000')}
      <rect width="8" height="20" fill="#FF0000" />
    </>
  ),
  ar: (
    <>
      {H('#74ACDF', '#FFFFFF', '#74ACDF')}
      <circle cx="15" cy="10" r="2.6" fill="#F6B40E" />
    </>
  ),
  at: H('#ED2939', '#FFFFFF', '#ED2939'),
  au: (
    <>
      <rect width="30" height="20" fill="#00247D" />
      {CANTON}
      {star(6, 15.5, 2.4)}
      {star(24, 5, 1.5)}
      {star(26, 11, 1.5)}
      {star(21.5, 13.5, 1.3)}
      {star(24.5, 16.5, 1.2)}
    </>
  ),
  az: (
    <>
      {H('#00B5E2', '#EF3340', '#509E2F')}
      <circle cx="14" cy="10" r="2.8" fill="#fff" />
      <circle cx="15.2" cy="10" r="2.3" fill="#EF3340" />
      {star(19, 10, 1.6)}
    </>
  ),
  be: V('#000000', '#FDDA24', '#EF3340'),
  br: (
    <>
      <rect width="30" height="20" fill="#009B3A" />
      <polygon points="15,2.5 27.5,10 15,17.5 2.5,10" fill="#FEDF00" />
      <circle cx="15" cy="10" r="4.4" fill="#002776" />
      <path d="M10.8 8.6 A6 6 0 0 1 19.3 9.6" stroke="#fff" strokeWidth="1.1" fill="none" />
    </>
  ),
  ca: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="7.5" height="20" fill="#FF0000" />
      <rect x="22.5" width="7.5" height="20" fill="#FF0000" />
      <path d="M15 4.5 L16.4 8 L19.5 6.8 L18.2 10 L21 11 L18 12.4 L18.6 15.5 L15 14 L11.4 15.5 L12 12.4 L9 11 L11.8 10 L10.5 6.8 L13.6 8 Z" fill="#FF0000" />
    </>
  ),
  ch: (
    <>
      <rect width="30" height="20" fill="#FF0000" />
      <rect x="13" y="4.5" width="4" height="11" fill="#fff" />
      <rect x="9.5" y="8" width="11" height="4" fill="#fff" />
    </>
  ),
  cn: (
    <>
      <rect width="30" height="20" fill="#EE1C25" />
      {star(6, 6, 3.4, '#FFDE00')}
      {star(11.5, 2.6, 1.2, '#FFDE00')}
      {star(13.5, 5, 1.2, '#FFDE00')}
      {star(13.5, 8, 1.2, '#FFDE00')}
      {star(11.5, 10.4, 1.2, '#FFDE00')}
    </>
  ),
  de: H('#000000', '#DD0000', '#FFCE00'),
  es: (
    <>
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
      <rect x="6" y="7.5" width="3.6" height="5" rx="0.6" fill="#AD1519" opacity="0.85" />
    </>
  ),
  fi: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect x="8.5" width="4.5" height="20" fill="#003580" />
      <rect y="7.75" width="30" height="4.5" fill="#003580" />
    </>
  ),
  fr: V('#002395', '#FFFFFF', '#ED2939'),
  gb: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0 L30 20 M30 0 L0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0 L30 20 M30 0 L0 20" stroke="#C8102E" strokeWidth="1.8" />
      <path d="M15 0 V20 M0 10 H30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0 V20 M0 10 H30" stroke="#C8102E" strokeWidth="3.4" />
    </>
  ),
  hu: H('#CD2A3E', '#FFFFFF', '#436F4D'),
  it: V('#009246', '#FFFFFF', '#CE2B37'),
  jp: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <circle cx="15" cy="10" r="5.6" fill="#BC002D" />
    </>
  ),
  mc: H2('#CE1126', '#FFFFFF'),
  mx: (
    <>
      {V('#006847', '#FFFFFF', '#CE1126')}
      <circle cx="15" cy="10" r="2.4" fill="none" stroke="#8B5A2B" strokeWidth="1.1" />
      <circle cx="15" cy="10" r="0.9" fill="#006847" />
    </>
  ),
  nl: H('#AE1C28', '#FFFFFF', '#21468B'),
  nz: (
    <>
      <rect width="30" height="20" fill="#00247D" />
      {CANTON}
      {star(22, 4.5, 1.6, '#CC142B')}
      {star(25.5, 9.5, 1.6, '#CC142B')}
      {star(21, 11.5, 1.4, '#CC142B')}
      {star(24, 15.5, 1.6, '#CC142B')}
    </>
  ),
  qa: (
    <>
      <rect width="30" height="20" fill="#8A1538" />
      <path d="M0 0 H8 L11 2.2 L8 4.4 L11 6.6 L8 8.9 L11 11.1 L8 13.3 L11 15.5 L8 17.8 L11 20 H0 Z" fill="#fff" />
    </>
  ),
  sg: (
    <>
      {H2('#EE2536', '#FFFFFF')}
      <circle cx="8" cy="5" r="3.4" fill="#fff" />
      <circle cx="9.8" cy="5" r="3" fill="#EE2536" />
      {star(13, 3.2, 1.1)}
      {star(15.4, 5, 1.1)}
      {star(14.5, 7.8, 1.1)}
      {star(11.5, 7.8, 1.1)}
      {star(10.6, 5, 1.1)}
    </>
  ),
  th: (
    <>
      <rect width="30" height="20" fill="#A51931" />
      <rect y="3.34" width="30" height="13.32" fill="#F4F5F8" />
      <rect y="6.67" width="30" height="6.66" fill="#2D2A4A" />
    </>
  ),
  us: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * 1.538} width="30" height="1.538" fill="#B22234" />
      ))}
      <rect width="13" height="10.77" fill="#3C3B6E" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => star(2 + c * 3.2 + (r % 2) * 1.6, 2 + r * 3.2, 1.05)),
      )}
    </>
  ),
  za: (
    <>
      <rect width="30" height="20" fill="#002395" />
      <rect width="30" height="10" fill="#DE3831" />
      <path d="M0 0 L11 10 L0 20 Z" fill="#007A4D" />
      <path d="M0 2.4 L8.4 10 L0 17.6 Z" fill="#000" />
      <path d="M0 8 H30 M0 12 H30" stroke="#fff" strokeWidth="0" />
      <path d="M2.5 0 L13.5 10 L2.5 20" stroke="#FFB612" strokeWidth="0" />
      <path d="M11 10 H30" stroke="#007A4D" strokeWidth="4" />
      <path d="M11 10 H30" stroke="#fff" strokeWidth="0" />
    </>
  ),
}

export default function Flag({ code, className = '', title }) {
  const shape = FLAGS[code?.toLowerCase()]
  if (!shape) {
    return <span className={`tech text-[9px] text-white/50 ${className}`}>{code?.toUpperCase()}</span>
  }
  return (
    <svg
      viewBox="0 0 30 20"
      className={`inline-block shrink-0 rounded-[2px] ring-1 ring-white/15 ${className}`}
      role="img"
      aria-label={title ?? code}
    >
      {shape}
    </svg>
  )
}
