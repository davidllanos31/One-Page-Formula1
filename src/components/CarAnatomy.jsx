import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent, AnimatePresence } from 'motion/react'
import { PARTS } from '../data/carParts.js'
import { SHAPES, CarDefs, CAR_VIEWBOX } from './car/CarShapes.jsx'

/* --------------------------------------------------------------- */
/*  Una pieza: se traslada y gira según el progreso del scroll      */
/* --------------------------------------------------------------- */
function Part({ part, t, i, active, dim, onHover }) {
  const [dx, dy, rot] = part.d
  const start = i * 0.018
  const end = 0.62 + i * 0.014

  const p = useTransform(t, [start, end], [0, 1], { clamp: true })
  const x = useTransform(p, (v) => dx * v)
  const y = useTransform(p, (v) => dy * v)
  const r = useTransform(p, (v) => rot * v)
  const labelOpacity = useTransform(p, [0.35, 0.75], [0, 1])
  const labelScale = useTransform(p, [0.35, 0.85], [0.85, 1])
  // la carrocería es translúcida con el coche montado: deja ver los internos
  const panelOpacity = useTransform(p, [0, 0.4], [part.panel ? 0.5 : 1, 1])

  const [cx, cy] = part.c
  const [lx, ly] = part.lp
  const tx = cx + lx
  const ty = cy + ly

  return (
    <motion.g
      style={{ x, y }}
      onHoverStart={() => onHover(part.id)}
      onHoverEnd={() => onHover(null)}
      onFocus={() => onHover(part.id)}
      className="cursor-pointer"
      tabIndex={-1}
    >
      <motion.g
        style={{ rotate: r, opacity: panelOpacity, transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={{ filter: dim ? 'saturate(0.2) brightness(0.45)' : 'none' }}
        transition={{ duration: 0.3 }}
      >
        {active && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ filter: 'url(#fGlow)' }}
            className="pointer-events-none"
          >
            {SHAPES[part.id]}
          </motion.g>
        )}
        {SHAPES[part.id]}
      </motion.g>

      {/* etiqueta guía */}
      <motion.g style={{ opacity: labelOpacity, scale: labelScale, transformBox: 'fill-box', transformOrigin: 'center' }}>
        <line
          x1={cx}
          y1={cy}
          x2={tx}
          y2={ty}
          stroke={active ? '#e10600' : '#39414d'}
          strokeWidth="1.6"
          strokeDasharray="6 5"
        />
        <circle cx={cx} cy={cy} r={active ? 6 : 4} fill={active ? '#e10600' : '#6a7382'} />
        <circle cx={tx} cy={ty} r="2.5" fill={active ? '#e10600' : '#6a7382'} />
        <text
          x={part.a === 'end' ? tx - 12 : tx + 12}
          y={ty + 6}
          textAnchor={part.a}
          fontFamily="Chakra Petch, monospace"
          fontSize="21"
          letterSpacing="1"
          fill={active ? '#ffffff' : '#8d97a6'}
        >
          <tspan fill={active ? '#e10600' : '#4f5866'}>{part.n} </tspan>
          {part.name.toUpperCase()}
        </text>
      </motion.g>
    </motion.g>
  )
}

/* --------------------------------------------------------------- */
export default function CarAnatomy() {
  const ref = useRef(null)
  const [hoverId, setHoverId] = useState(null)
  const [scrollIdx, setScrollIdx] = useState(0)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const t = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 })

  useMotionValueEvent(t, 'change', (v) => {
    const idx = Math.min(PARTS.length - 1, Math.max(0, Math.floor(v * PARTS.length * 1.08)))
    setScrollIdx(idx)
  })

  const activeId = hoverId ?? (scrollYProgress.get() > 0.04 ? PARTS[scrollIdx].id : null)
  const activePart = PARTS.find((p) => p.id === activeId) ?? null

  // cámara: leve zoom y desplazamiento mientras se abre el despiece
  const scale = useTransform(t, [0, 0.25, 1], [1.35, 1.12, 0.98])
  const camX = useTransform(t, [0, 1], [40, 0])
  const camY = useTransform(t, [0, 1], [30, 0])
  const gridOpacity = useTransform(t, [0, 0.4], [0.1, 0.35])
  const pctRaw = useTransform(t, (v) => Math.round(Math.min(1, Math.max(0, v)) * 100))
  const [pct, setPct] = useState(0)
  useMotionValueEvent(pctRaw, 'change', setPct)

  const barWidth = useTransform(t, (v) => `${Math.min(100, Math.max(0, v * 100))}%`)
  const titleOpacity = useTransform(t, [0.05, 0.28], [1, 0])
  const shadowOpacity = useTransform(t, [0, 0.4], [0.22, 0])

  // el orden de dibujo (z) es independiente del orden de las etiquetas
  const drawOrder = PARTS.map((part, i) => ({ part, i })).sort((a, b) => a.part.z - b.part.z)

  return (
    <section id="anatomia" ref={ref} className="relative" style={{ height: '460vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* fondo */}
        <motion.div className="absolute inset-0 grid-lines" style={{ opacity: gridOpacity }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(225,6,0,0.16),transparent_62%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />

        {/* encabezado de la sección — se desvanece al abrirse el despiece */}
        <motion.div
          style={{ opacity: titleOpacity }}
          className="pointer-events-none absolute left-0 top-0 z-20 px-5 pt-24 md:px-12 md:pt-28"
        >
          <p className="tech text-[10px] text-speed md:text-xs">02 — Ingeniería</p>
          <h2 className="display mt-2 text-4xl md:text-6xl">
            ANATOMÍA DE UN
            <br />
            <span className="stroke-text">MONOPLAZA</span>
          </h2>
        </motion.div>

        {/* telemetría del despiece */}
        <div className="pointer-events-none absolute bottom-8 right-6 z-20 hidden text-right md:block md:bottom-12 md:right-12">
          <p className="tech text-[10px] text-white/40">Progreso del despiece</p>
          <p className="display text-5xl tabular-nums text-white">{String(pct).padStart(3, '0')}%</p>
          <div className="ml-auto mt-2 h-[3px] w-44 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full bg-speed" style={{ width: barWidth }} />
          </div>
          <p className="tech mt-2 text-[10px] text-white/35">
            {pct < 8 ? 'Coche ensamblado' : pct > 92 ? 'Despiece completo' : 'Desmontando…'}
          </p>
        </div>

        {/* el coche */}
        <motion.svg
          viewBox={CAR_VIEWBOX}
          className="absolute inset-0 h-full w-full"
          style={{ scale, x: camX, y: camY }}
          aria-label="Despiece interactivo de un monoplaza de Fórmula 1"
        >
          <CarDefs />
          {/* sombra en pista */}
          <motion.ellipse
            cx="700"
            cy="486"
            rx="620"
            ry="22"
            fill="#e10600"
            style={{ opacity: shadowOpacity }}
            filter="url(#fGlow)"
          />
          {drawOrder.map(({ part, i }) => (
            <Part
              key={part.id}
              part={part}
              i={i}
              t={t}
              active={activeId === part.id}
              dim={!!hoverId && hoverId !== part.id}
              onHover={setHoverId}
            />
          ))}
        </motion.svg>

        {/* ficha de la pieza activa */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 pb-8 md:px-12 md:pb-12">
          <AnimatePresence mode="wait">
            {activePart ? (
              <motion.div
                key={activePart.id}
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                transition={{ duration: 0.32 }}
                className="glass pointer-events-auto max-w-xl rounded-2xl p-5 md:p-6"
              >
                <div className="flex items-baseline gap-3">
                  <span className="display text-5xl text-speed">{activePart.n}</span>
                  <div>
                    <h3 className="text-xl font-bold md:text-2xl">{activePart.name}</h3>
                    <p className="tech text-[10px] text-white/45">Peso aprox. {activePart.weight}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-[15px]">{activePart.spec}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activePart.tags.map((tag) => (
                    <span key={tag} className="tech rounded-full border border-white/12 px-3 py-1 text-[10px] text-white/60">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="tech max-w-md text-[11px] leading-relaxed text-white/45"
              >
                Sigue bajando: el coche se desmonta pieza a pieza. Vuelve a subir y se reconstruye.
                Pasa el cursor sobre cualquier componente para fijarlo.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* índice lateral de piezas */}
        <div className="pointer-events-auto absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-[3px] lg:flex">
          {PARTS.map((p) => (
            <button
              key={p.id}
              onMouseEnter={() => setHoverId(p.id)}
              onMouseLeave={() => setHoverId(null)}
              className="group flex items-center justify-end gap-2"
              aria-label={p.name}
            >
              <span
                className={`tech text-[9px] transition-all ${
                  activeId === p.id ? 'text-white opacity-100' : 'text-white/40 opacity-0 group-hover:opacity-100'
                }`}
              >
                {p.name}
              </span>
              <span
                className={`h-[2px] transition-all duration-300 ${
                  activeId === p.id ? 'w-8 bg-speed' : 'w-4 bg-white/25 group-hover:w-6 group-hover:bg-white/60'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
