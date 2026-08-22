import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react'

import { Nav, ScrollProgress, Cursor } from './components/Chrome.jsx'
import Hero from './components/Hero.jsx'
import CarAnatomy from './components/CarAnatomy.jsx'
import Rules2026 from './components/Rules2026.jsx'
import Teams from './components/Teams.jsx'
import Calendar from './components/Calendar.jsx'
import Champions from './components/Champions.jsx'
import Records from './components/Records.jsx'
import History from './components/History.jsx'
import Footer from './components/Footer.jsx'
import { SplitText } from './components/ui/Primitives.jsx'

/* ---------------- scroll suave ---------------- */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true })
    let id
    const raf = (time) => {
      lenis.raf(time)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])
}

/* ---------------- pantalla de carga ---------------- */
function Loader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1500)
      setN(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 350)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex items-end gap-4">
        <span className="display text-[18vw] leading-none text-white md:text-[10vw]">{String(n).padStart(3, '0')}</span>
        <span className="tech mb-4 text-xs text-speed">%</span>
      </div>
      <div className="mt-6 h-[2px] w-56 overflow-hidden bg-white/10">
        <motion.div className="h-full bg-speed" style={{ width: `${n}%` }} />
      </div>
      <p className="tech mt-5 text-[10px] text-white/35">Calentando neumáticos…</p>
    </motion.div>
  )
}

/* ---------------- cita a pantalla completa ---------------- */
function Quote() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['18%', '-18%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.15])

  return (
    <section ref={ref} className="relative flex h-[70vh] items-center justify-center overflow-hidden px-5">
      <motion.div style={{ scale }} className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,6,0,0.20),transparent_60%)]" />
      <div className="absolute inset-0 grid-lines opacity-15" />
      <motion.blockquote style={{ y }} className="relative max-w-4xl text-center">
        <p className="display text-3xl leading-[1.05] md:text-6xl">
          <SplitText text="“SI YA NO VAS A POR UN HUECO QUE EXISTE, HAS DEJADO DE SER PILOTO DE CARRERAS.”" />
        </p>
        <footer className="tech mt-8 text-[10px] text-speed">Ayrton Senna · 3× campeón del mundo</footer>
      </motion.blockquote>
    </section>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  useSmoothScroll()

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" onDone={() => setLoading(false)} />}</AnimatePresence>

      <Cursor />
      <ScrollProgress />
      <Nav />

      <main className="relative">
        <Hero />
        <CarAnatomy />
        <Rules2026 />
        <Teams />
        <Quote />
        <Calendar />
        <Champions />
        <Records />
        <History />
      </main>

      <Footer />
    </>
  )
}
