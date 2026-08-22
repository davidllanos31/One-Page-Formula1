import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Marquee } from './ui/Primitives.jsx'

/* ------------------ semáforo de salida ------------------ */
function StartLights() {
  const [lit, setLit] = useState(0)
  const [out, setOut] = useState(false)

  useEffect(() => {
    let timers = []
    const run = () => {
      setOut(false)
      setLit(0)
      for (let i = 1; i <= 5; i++) timers.push(setTimeout(() => setLit(i), 700 + i * 620))
      timers.push(setTimeout(() => setOut(true), 700 + 6 * 620 + 500))
      timers.push(setTimeout(run, 700 + 6 * 620 + 3200))
    }
    run()
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1.5 rounded-lg border border-white/10 bg-black/60 p-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex flex-col gap-1">
            {[0, 1].map((row) => (
              <motion.span
                key={row}
                className="block h-2.5 w-2.5 rounded-full"
                animate={{
                  backgroundColor: !out && lit >= i ? '#e10600' : '#1b1f27',
                  boxShadow: !out && lit >= i ? '0 0 12px 2px rgba(225,6,0,0.85)' : '0 0 0 0 rgba(0,0,0,0)',
                }}
                transition={{ duration: 0.12 }}
              />
            ))}
          </div>
        ))}
      </div>
      <motion.span
        className="tech text-[10px]"
        animate={{ color: out ? '#d7ff3a' : '#6b7280' }}
      >
        {out ? '¡Lights out!' : `Formación · ${lit}/5`}
      </motion.span>
    </div>
  )
}

/* ------------------ estelas de velocidad ------------------ */
function SpeedStreaks() {
  const lines = Array.from({ length: 16 })
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {lines.map((_, i) => {
        const top = (i * 6.4 + 4) % 100
        const dur = 1.6 + ((i * 7) % 9) * 0.32
        const w = 12 + ((i * 13) % 40)
        return (
          <motion.span
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-speed to-transparent"
            style={{ top: `${top}%`, width: `${w}%`, opacity: 0.35 }}
            initial={{ x: '-40vw' }}
            animate={{ x: '140vw' }}
            transition={{ duration: dur, repeat: Infinity, delay: (i % 6) * 0.7, ease: 'easeIn' }}
          />
        )
      })}
    </div>
  )
}

export default function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 900], [0, 220])
  const y2 = useTransform(scrollY, [0, 900], [0, -120])
  const fade = useTransform(scrollY, [0, 520], [1, 0])
  const blur = useTransform(scrollY, [0, 520], ['blur(0px)', 'blur(10px)'])

  return (
    <section id="inicio" className="noise relative flex h-screen min-h-[680px] w-full items-center overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(225,6,0,0.28),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(0,224,255,0.12),transparent_55%)]" />
      <SpeedStreaks />

      {/* asfalto */}
      <motion.div
        style={{ y: y2 }}
        className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black via-black/80 to-transparent"
      />

      <motion.div style={{ opacity: fade, filter: blur }} className="relative z-10 w-full px-5 md:px-12">
        <motion.div style={{ y: y1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 flex flex-wrap items-center gap-4"
          >
            <span className="tech rounded-full border border-speed/40 bg-speed/10 px-3 py-1 text-[10px] text-speed">
              Temporada 2026 · 11 equipos
            </span>
            <StartLights />
          </motion.div>

          <h1 className="display select-none text-[19vw] leading-[0.78] md:text-[15vw] lg:text-[13.5vw]">
            {'FÓRMULA'.split('').map((c, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: 140, opacity: 0, rotate: 6 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.06 * i, ease: [0.16, 1, 0.3, 1] }}
              >
                {c}
              </motion.span>
            ))}
            <span className="ml-[0.06em] inline-flex items-baseline">
              <motion.span
                className="inline-block text-speed"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ originY: 1 }}
              >
                1
              </motion.span>
            </span>
          </h1>

          <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9 }}
              className="max-w-md text-sm leading-relaxed text-white/60 md:text-base"
            >
              Setenta y seis temporadas, treinta y cinco campeones y una obsesión: la décima.
              Un recorrido visual por la máquina, los equipos y la historia del automovilismo más
              rápido del planeta.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.05 }}
              className="flex gap-8"
            >
              {[
                ['1950', 'Primer GP'],
                ['76', 'Temporadas'],
                ['11', 'Escuderías'],
                ['22', 'Grandes Premios'],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="display text-3xl md:text-4xl">{v}</p>
                  <p className="tech mt-1 text-[9px] text-white/40">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* marquee inferior */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-y border-white/10 bg-black/50 py-3 backdrop-blur">
        <Marquee
          speed={30}
          items={[
            <span key="a" className="tech text-[11px] text-white/70">Monza · Templo de la velocidad</span>,
            <span key="b" className="tech text-[11px] text-white/70">Mónaco · 78 vueltas de precisión</span>,
            <span key="c" className="tech text-[11px] text-speed">Spa · Eau Rouge</span>,
            <span key="d" className="tech text-[11px] text-white/70">Suzuka · El ocho</span>,
            <span key="e" className="tech text-[11px] text-white/70">Interlagos · Senna S</span>,
            <span key="f" className="tech text-[11px] text-white/70">Silverstone · Casa de la F1</span>,
          ]}
        />
      </div>

      {/* indicador de scroll */}
      <motion.div
        className="absolute bottom-16 right-6 z-10 hidden flex-col items-center gap-2 md:flex"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="tech text-[9px] text-white/40">Scroll</span>
        <span className="h-12 w-px bg-gradient-to-b from-speed to-transparent" />
      </motion.div>
    </section>
  )
}
