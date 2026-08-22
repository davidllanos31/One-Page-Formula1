import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { RULES_2026 } from '../data/f1.js'

function RuleCard({ rule, i }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.05 }}
      whileHover={{ y: -8 }}
      className="glass group relative flex h-[26rem] w-[20rem] shrink-0 flex-col justify-between overflow-hidden rounded-3xl p-7 md:w-[24rem]"
      data-cursor
    >
      <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-speed/10 blur-3xl transition-all duration-700 group-hover:bg-speed/25" />
      <div className="relative">
        <span className="display text-7xl text-white/8 transition-colors duration-500 group-hover:text-speed/25">
          {rule.tag}
        </span>
        <h3 className="mt-2 text-2xl font-bold leading-tight">{rule.title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-white/55">{rule.text}</p>
      </div>
      <div className="relative border-t border-white/10 pt-4">
        <p className="display text-4xl text-speed">{rule.metric}</p>
        <p className="tech mt-1 text-[10px] text-white/40">{rule.metricLabel}</p>
      </div>
    </motion.article>
  )
}

export default function Rules2026() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 })
  const x = useTransform(p, [0, 1], ['0%', '-50%'])
  const titleX = useTransform(p, [0, 1], [0, -40])
  const titleOpacity = useTransform(p, [0, 0.35], [1, 0.35])

  return (
    <section id="reglamento" ref={ref} className="relative" style={{ height: '340vh' }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(0,224,255,0.10),transparent_60%)]" />

        <motion.div style={{ x: titleX, opacity: titleOpacity }} className="relative mb-10 px-5 md:px-12">
          <p className="tech text-[10px] text-speed md:text-xs">03 — Reglamento</p>
          <h2 className="display mt-3 text-5xl md:text-7xl">
            EL RESET DE <span className="text-speed">2026</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm text-white/55 md:text-base">
            El mayor cambio técnico de la historia del campeonato: motores mitad eléctricos,
            combustible sostenible, alas móviles y once equipos en parrilla.
          </p>
        </motion.div>

        <motion.div style={{ x }} className="relative flex gap-6 px-5 md:px-12">
          {RULES_2026.map((r, i) => (
            <RuleCard key={r.tag} rule={r} i={i} />
          ))}
          <div className="flex h-[26rem] w-[20rem] shrink-0 items-center justify-center rounded-3xl border border-dashed border-white/12 md:w-[24rem]">
            <p className="tech max-w-[14rem] text-center text-[11px] leading-relaxed text-white/40">
              Un reglamento diseñado para acercar a los equipos y devolver el protagonismo al piloto.
            </p>
          </div>
        </motion.div>

        <div className="relative mt-10 px-5 md:px-12">
          <div className="h-[2px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full bg-speed" style={{ scaleX: p, transformOrigin: '0% 50%' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
