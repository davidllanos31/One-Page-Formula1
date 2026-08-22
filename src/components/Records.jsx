import { RECORDS } from '../data/f1.js'
import { motion } from 'motion/react'
import { Counter, SectionHeader } from './ui/Primitives.jsx'

export default function Records() {
  return (
    <section className="relative overflow-hidden px-5 py-24 md:px-12 md:py-32">
      <div className="absolute inset-0 grid-lines opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          index="07"
          kicker="Cifras"
          title="LOS NÚMEROS DE LA F1"
          sub="Datos que explican por qué este deporte vive en el límite de lo que la física permite."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-3">
          {RECORDS.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative bg-ink p-7 transition-colors duration-500 hover:bg-carbon"
              data-cursor
            >
              <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-speed transition-transform duration-500 group-hover:scale-x-100" />
              <p className="display text-5xl md:text-6xl">
                <Counter value={r.value} suffix={r.suffix} />
              </p>
              <p className="tech mt-3 text-[10px] text-speed">{r.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/45">{r.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
