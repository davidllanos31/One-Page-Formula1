import { forwardRef, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { CHAMPIONS, ERAS } from '../data/f1.js'
import { SectionHeader, Counter } from './ui/Primitives.jsx'
import Flag from './ui/Flag.jsx'

const TEAM_COLOR = {
  Ferrari: '#E8002D',
  McLaren: '#FF8000',
  Mercedes: '#27F4D2',
  'Red Bull': '#3671C6',
  Williams: '#1868DB',
  Lotus: '#d7ff3a',
  Renault: '#FFD800',
  Brabham: '#7ab8ff',
  Benetton: '#4ade80',
  'Brawn GP': '#b6ff5c',
  'Alfa Romeo': '#c8102e',
  Maserati: '#0ea5e9',
  Cooper: '#22c55e',
  Tyrrell: '#60a5fa',
  Matra: '#818cf8',
  BRM: '#f97316',
}
const colorOf = (t) => TEAM_COLOR[t?.split(' / ')[0]] ?? '#8d97a6'

function rank(list, key) {
  const map = new Map()
  list.forEach((c) => {
    const k = c[key]
    if (!k) return
    map.set(k, (map.get(k) ?? 0) + 1)
  })
  return [...map.entries()].sort((a, b) => b[1] - a[1])
}

function Bars({ data, max, accent }) {
  return (
    <div className="space-y-2.5">
      {data.map(([name, n], i) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="group"
        >
          <div className="flex items-baseline justify-between text-[13px]">
            <span className="truncate text-white/75 group-hover:text-white">{name}</span>
            <span className="tech ml-3 text-[11px]" style={{ color: accent(name) }}>
              {n}
            </span>
          </div>
          <div className="mt-1 h-[5px] overflow-hidden rounded-full bg-white/8">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: n / max }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="h-full origin-left rounded-full"
              style={{ background: accent(name) }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  )
}

const YearCard = forwardRef(function YearCard({ c, i }, ref) {
  const color = colorOf(c.t)
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.4, delay: Math.min(i * 0.015, 0.4) }}
      whileHover={{ y: -5 }}
      className="glass group relative overflow-hidden rounded-xl p-4"
      data-cursor
    >
      <span className="absolute inset-y-0 left-0 w-[3px] transition-all duration-300 group-hover:w-1.5" style={{ background: color }} />
      <div
        className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: color }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="display text-3xl leading-none" style={{ color }}>
            {c.y}
          </p>
          <p className="mt-2 flex items-center gap-2 text-[15px] font-semibold">
            <Flag code={c.n} className="h-3 w-[18px]" />
            <span className="truncate">{c.d}</span>
          </p>
          <p className="tech mt-1 text-[9px] text-white/40">{c.t}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="tech text-[8px] text-white/30">Constructores</p>
          <p className="tech mt-0.5 text-[10px] text-white/65">{c.c ?? '—'}</p>
        </div>
      </div>
    </motion.div>
  )
})

export default function Champions() {
  const [era, setEra] = useState('all')
  const [q, setQ] = useState('')

  const current = ERAS.find((e) => e.id === era)

  const filtered = useMemo(() => {
    return CHAMPIONS.filter((c) => c.y >= current.from && c.y <= current.to).filter((c) =>
      q.trim() ? `${c.d} ${c.t} ${c.c ?? ''} ${c.y}`.toLowerCase().includes(q.toLowerCase()) : true,
    ).reverse()
  }, [current, q])

  const driverRank = useMemo(() => rank(CHAMPIONS, 'd').slice(0, 8), [])
  const consRank = useMemo(() => rank(CHAMPIONS.filter((c) => c.c), 'c').slice(0, 8), [])

  return (
    <section id="campeones" className="relative px-5 py-28 md:px-12 md:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_40%,rgba(215,255,58,0.07),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          index="06"
          kicker="Palmarés"
          title="TODOS LOS CAMPEONES"
          sub="Desde Giuseppe Farina en 1950 hasta Lando Norris en 2025: setenta y seis coronas y treinta y cinco nombres distintos. Filtra por era o busca a tu piloto."
        />

        {/* controles */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {ERAS.map((e) => (
              <button
                key={e.id}
                onClick={() => setEra(e.id)}
                className={`tech relative rounded-full border px-3.5 py-2 text-[10px] transition-colors ${
                  era === e.id ? 'border-speed/50 text-white' : 'border-white/12 text-white/45 hover:text-white/80'
                }`}
              >
                {era === e.id && <motion.span layoutId="era-pill" className="absolute inset-0 rounded-full bg-speed/15" />}
                <span className="relative">{e.label}</span>
              </button>
            ))}
          </div>
          <div className="relative w-full lg:w-72">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar piloto, equipo o año…"
              className="tech w-full rounded-full border border-white/12 bg-white/[0.03] px-4 py-2.5 text-[11px] text-white placeholder:text-white/30 focus:border-speed/50 focus:outline-none"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {current.desc && (
            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="tech mt-4 text-[10px] text-white/40"
            >
              {current.from}–{current.to} · {current.desc}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* rejilla de años */}
          <div>
            <motion.div layout className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((c, i) => (
                  <YearCard key={c.y} c={c} i={i} />
                ))}
              </AnimatePresence>
            </motion.div>
            {filtered.length === 0 && (
              <p className="tech py-16 text-center text-[11px] text-white/35">Sin resultados para «{q}»</p>
            )}
          </div>

          {/* hall of fame */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="glass rounded-2xl p-5">
              <p className="tech text-[10px] text-speed">Más títulos · pilotos</p>
              <div className="mt-4">
                <Bars data={driverRank} max={7} accent={() => '#e10600'} />
              </div>
            </div>
            <div className="glass mt-4 rounded-2xl p-5">
              <p className="tech text-[10px] text-neon">Más títulos · constructores</p>
              <div className="mt-4">
                <Bars data={consRank} max={16} accent={(n) => colorOf(n)} />
              </div>
            </div>
            <div className="glass mt-4 grid grid-cols-2 gap-4 rounded-2xl p-5">
              <div>
                <p className="display text-3xl text-white">
                  <Counter value={35} />
                </p>
                <p className="tech mt-1 text-[9px] text-white/40">Campeones distintos</p>
              </div>
              <div>
                <p className="display text-3xl text-white">
                  <Counter value={16} />
                </p>
                <p className="tech mt-1 text-[9px] text-white/40">Países campeones</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
