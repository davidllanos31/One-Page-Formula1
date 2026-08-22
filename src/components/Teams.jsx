import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { TEAMS } from '../data/f1.js'
import { SectionHeader, TiltCard, Counter } from './ui/Primitives.jsx'
import Flag from './ui/Flag.jsx'

/* silueta cenital estilizada */
function MiniCar({ color, className = '' }) {
  return (
    <svg viewBox="0 0 240 100" className={className} aria-hidden="true">
      <rect x="4" y="28" width="11" height="44" rx="3" fill={color} opacity="0.9" />
      <path d="M15 44 L58 38 L58 62 L15 56 Z" fill={color} opacity="0.55" />
      <rect x="46" y="10" width="30" height="16" rx="6" fill="#15181e" />
      <rect x="46" y="74" width="30" height="16" rx="6" fill="#15181e" />
      <rect x="156" y="6" width="34" height="20" rx="7" fill="#15181e" />
      <rect x="156" y="74" width="34" height="20" rx="7" fill="#15181e" />
      <path d="M58 40 L96 34 L160 32 L188 42 L188 58 L160 68 L96 66 L58 60 Z" fill={color} />
      <path d="M96 34 L150 32 L150 68 L96 66 Z" fill={color} opacity="0.65" />
      <circle cx="92" cy="50" r="9" fill="#0a0c10" />
      <circle cx="92" cy="50" r="4" fill={color} />
      <rect x="196" y="18" width="13" height="64" rx="4" fill={color} />
      <rect x="212" y="26" width="7" height="48" rx="3" fill={color} opacity="0.5" />
    </svg>
  )
}

function TeamCard({ team, index, onOpen }) {
  const [hover, setHover] = useState(false)
  return (
    <TiltCard className="h-full">
      <motion.button
        layoutId={`team-${team.id}`}
        onClick={() => onOpen(team)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, delay: (index % 4) * 0.06 }}
        className="glass group relative h-full w-full overflow-hidden rounded-2xl p-5 text-left"
        style={{ borderColor: hover ? `${team.color}66` : undefined }}
        data-cursor
      >
        {/* halo de color */}
        <motion.div
          className="absolute -right-20 -top-24 h-56 w-56 rounded-full blur-3xl"
          animate={{ opacity: hover ? 0.42 : 0.14, scale: hover ? 1.15 : 1 }}
          style={{ background: team.color }}
          transition={{ duration: 0.5 }}
        />
        <span className="absolute left-0 top-0 h-full w-[3px]" style={{ background: team.color }} />

        <div className="relative flex items-start justify-between">
          <div>
            <p className="tech text-[9px] text-white/35">{String(index + 1).padStart(2, '0')}</p>
            <h3 className="display mt-1 text-2xl leading-none md:text-[28px]">{team.name}</h3>
            <p className="tech mt-1.5 flex items-center gap-1.5 text-[9px] text-white/40">
              <Flag code={team.country} className="h-2.5 w-[15px]" /> {team.base}
            </p>
          </div>
          <motion.div animate={{ x: hover ? 6 : 0, opacity: hover ? 1 : 0.5 }} className="text-white/50">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H9M17 7v8" />
            </svg>
          </motion.div>
        </div>

        <motion.div animate={{ x: hover ? 8 : 0 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }}>
          <MiniCar color={team.color} className="my-4 h-14 w-full" />
        </motion.div>

        <div className="relative space-y-1.5">
          {team.drivers.map((d) => (
            <div key={d.n} className="flex items-center gap-2.5">
              <span
                className="tech w-9 shrink-0 rounded px-1 py-0.5 text-center text-[10px] font-bold"
                style={{ background: `${team.color}22`, color: team.color }}
              >
                {d.n}
              </span>
              <span className="flex min-w-0 items-center gap-2 text-[13px] text-white/80">
                <Flag code={d.flag} className="h-3 w-[18px]" />
                <span className="truncate">{d.name}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="relative mt-4 flex items-center justify-between border-t border-white/8 pt-3">
          <p className="tech text-[9px] text-white/35">Desde {team.debut}</p>
          <p className="tech text-[9px]" style={{ color: team.color }}>
            {team.titlesC} 🏆 constructores
          </p>
        </div>
      </motion.button>
    </TiltCard>
  )
}

function TeamModal({ team, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <motion.div
        layoutId={`team-${team.id}`}
        className="glass relative max-h-[86vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-7 md:p-10"
      >
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: team.color, opacity: 0.28 }}
        />
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 hover:bg-white/10"
          aria-label="Cerrar"
        >
          ✕
        </button>

        <div className="relative">
          <span className="tech text-[10px]" style={{ color: team.color }}>
            {team.full}
          </span>
          <h3 className="display mt-2 text-5xl md:text-7xl">{team.name}</h3>
          <MiniCar color={team.color} className="my-6 h-24 w-full max-w-md" />
          <p className="max-w-xl text-sm leading-relaxed text-white/65 md:text-base">{team.blurb}</p>

          <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ['Chasis', team.chassis],
              ['Unidad de potencia', team.power],
              ['Base', team.base],
              ['Debut', team.debut],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                <p className="tech text-[9px] text-white/40">{k}</p>
                <p className="mt-1 text-sm font-semibold">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {team.drivers.map((d) => (
              <div
                key={d.n}
                className="flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.03] p-4"
              >
                <span className="display text-5xl" style={{ color: team.color }}>
                  {d.n}
                </span>
                <div>
                  <p className="flex items-center gap-2 text-base font-bold">
                    <Flag code={d.flag} className="h-4 w-6" /> {d.name}
                  </p>
                  {d.note && <p className="tech text-[9px] text-white/45">{d.note}</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-8 border-t border-white/10 pt-5">
            <div>
              <p className="display text-4xl" style={{ color: team.color }}>
                <Counter value={team.titlesC} />
              </p>
              <p className="tech text-[9px] text-white/40">Títulos de constructores</p>
            </div>
            <div>
              <p className="display text-4xl" style={{ color: team.color }}>
                <Counter value={team.titlesD} />
              </p>
              <p className="tech text-[9px] text-white/40">Títulos de pilotos</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Teams() {
  const [open, setOpen] = useState(null)

  return (
    <section id="escuderias" className="relative px-5 py-28 md:px-12 md:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(225,6,0,0.10),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          index="04"
          kicker="Parrilla"
          title="ONCE ESCUDERÍAS"
          sub="La parrilla de 2026 rompe la estructura de diez equipos que definió la era moderna: Audi entra como constructor de fábrica y Cadillac se convierte en el undécimo inscrito. Pulsa cualquier tarjeta para ver la ficha completa."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TEAMS.map((t, i) => (
            <TeamCard key={t.id} team={t} index={i} onOpen={setOpen} />
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <TeamModal team={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
