import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { CALENDAR } from '../data/f1.js'
import { SectionHeader } from './ui/Primitives.jsx'
import Flag from './ui/Flag.jsx'

function Row({ race, i, hovered, setHovered }) {
  const isOn = hovered === i
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (i % 8) * 0.035 }}
      onMouseEnter={() => setHovered(i)}
      onMouseLeave={() => setHovered(null)}
      className="group relative border-b border-white/8"
      data-cursor
    >
      <motion.div
        className="absolute inset-0 origin-left"
        style={{ background: 'linear-gradient(90deg, rgba(225,6,0,0.20), transparent 70%)' }}
        initial={false}
        animate={{ scaleX: isOn ? 1 : 0, opacity: isOn ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="relative flex items-center gap-4 px-2 py-4 md:gap-6 md:py-5">
        <span className={`tech w-8 text-[11px] transition-colors ${isOn ? 'text-speed' : 'text-white/30'}`}>
          {String(race.r).padStart(2, '0')}
        </span>

        <motion.span animate={{ scale: isOn ? 1.25 : 1 }} className="block shrink-0">
          <Flag code={race.flag} className="h-[18px] w-[27px] md:h-5 md:w-[30px]" title={race.gp} />
        </motion.span>

        <motion.h3
          animate={{ x: isOn ? 10 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="display flex-1 truncate text-xl md:text-3xl"
        >
          {race.gp}
        </motion.h3>

        {race.sprint && (
          <span className="tech hidden shrink-0 rounded-full border border-acid/40 bg-acid/10 px-2.5 py-1 text-[9px] text-acid sm:block">
            Sprint
          </span>
        )}

        <span className="tech hidden w-56 shrink-0 text-[10px] text-white/40 lg:block">{race.circuit}</span>
        <span className="tech w-24 shrink-0 text-right text-[10px] text-white/60 md:w-32 md:text-[11px]">
          {race.date}
        </span>
      </div>

      <AnimatePresence>
        {isOn && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 px-2 pb-4 pl-14 md:pl-[4.5rem]">
              <p className="tech text-[10px] text-white/50">{race.circuit}</p>
              <p className="tech text-[10px] text-white/30">{race.city}</p>
              <p className="tech text-[10px] text-white/30">
                Ronda {race.r} de {CALENDAR.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Calendar() {
  const [hovered, setHovered] = useState(null)
  const [onlySprint, setOnlySprint] = useState(false)
  const list = onlySprint ? CALENDAR.filter((r) => r.sprint) : CALENDAR
  const sprints = CALENDAR.filter((r) => r.sprint).length

  return (
    <section id="calendario" className="relative px-5 py-28 md:px-12 md:py-36">
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="05"
            kicker="Calendario"
            title="22 CITAS"
            sub="De Melbourne a Yas Marina, nueve meses y cinco continentes. Calendario provisional de la temporada 2026."
          />
          <div className="flex shrink-0 gap-2">
            {[
              { k: false, l: `Todas · ${CALENDAR.length}` },
              { k: true, l: `Sprint · ${sprints}` },
            ].map((o) => (
              <button
                key={String(o.k)}
                onClick={() => setOnlySprint(o.k)}
                className={`tech relative rounded-full border px-4 py-2 text-[10px] transition-colors ${
                  onlySprint === o.k
                    ? 'border-speed/50 text-white'
                    : 'border-white/12 text-white/45 hover:text-white/80'
                }`}
              >
                {onlySprint === o.k && (
                  <motion.span layoutId="cal-pill" className="absolute inset-0 rounded-full bg-speed/15" />
                )}
                <span className="relative">{o.l}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-12 border-t border-white/8">
          {/* número gigante de fondo */}
          <AnimatePresence>
            {hovered !== null && list[hovered] && (
              <motion.span
                key={list[hovered].r}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 0.055, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="display pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[22rem] leading-none text-white"
              >
                {String(list[hovered].r).padStart(2, '0')}
              </motion.span>
            )}
          </AnimatePresence>

          {list.map((race, i) => (
            <Row key={race.r} race={race} i={i} hovered={hovered} setHovered={setHovered} />
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ['22', 'Grandes Premios'],
            [String(sprints), 'Fines de semana Sprint'],
            ['5', 'Continentes'],
            ['9', 'Meses de campeonato'],
          ].map(([v, l]) => (
            <motion.div
              key={l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-xl p-4"
            >
              <p className="display text-3xl text-speed">{v}</p>
              <p className="tech mt-1 text-[9px] text-white/40">{l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
