import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { MOMENTS } from '../data/f1.js'
import { SectionHeader } from './ui/Primitives.jsx'

function Moment({ m, i }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center 55%'] })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1])
  const x = useTransform(scrollYProgress, [0, 1], [i % 2 ? 40 : -40, 0])
  const dot = useTransform(scrollYProgress, [0.4, 1], [0.6, 1])

  return (
    <motion.div ref={ref} style={{ opacity }} className="relative grid gap-4 pl-14 md:grid-cols-[120px_1fr] md:gap-10 md:pl-24">
      <motion.span
        style={{ scale: dot }}
        className="absolute left-[26px] top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-speed bg-ink md:left-[42px]"
      />
      <motion.p style={{ x }} className="display text-4xl text-speed md:text-5xl">
        {m.year}
      </motion.p>
      <motion.div style={{ x }}>
        <h3 className="text-xl font-bold md:text-2xl">{m.title}</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55 md:text-[15px]">{m.text}</p>
      </motion.div>
    </motion.div>
  )
}

export default function History() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 28 })

  return (
    <section id="historia" className="relative px-5 py-28 md:px-12 md:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          index="08"
          kicker="Historia"
          title="SIETE MOMENTOS QUE LO CAMBIARON TODO"
          sub="La Fórmula 1 se ha reinventado cada década. Estos son los puntos de inflexión."
        />

        <div ref={ref} className="relative mt-16 space-y-16 md:space-y-20">
          <div className="absolute left-[26px] top-0 h-full w-px bg-white/10 md:left-[42px]" />
          <motion.div
            style={{ scaleY: h, transformOrigin: 'top' }}
            className="absolute left-[26px] top-0 h-full w-px bg-gradient-to-b from-speed via-speed to-acid md:left-[42px]"
          />
          {MOMENTS.map((m, i) => (
            <Moment key={m.year} m={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
