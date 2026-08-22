import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react'

const LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'anatomia', label: 'Anatomía' },
  { id: 'reglamento', label: '2026' },
  { id: 'escuderias', label: 'Escuderías' },
  { id: 'calendario', label: 'Calendario' },
  { id: 'campeones', label: 'Campeones' },
  { id: 'historia', label: 'Historia' },
]

/* -------------------- barra de progreso -------------------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      style={{ scaleX: x, transformOrigin: '0% 50%' }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-speed via-speed-soft to-acid"
    />
  )
}

/* ------------------------- cursor -------------------------- */
export function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [big, setBig] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
      const el = e.target
      setBig(!!el.closest('a, button, [data-cursor]'))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  if (!visible) return null

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[70] hidden h-2 w-2 rounded-full bg-speed md:block"
        animate={{ x: pos.x - 4, y: pos.y - 4 }}
        transition={{ type: 'spring', stiffness: 1200, damping: 60, mass: 0.2 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[70] hidden rounded-full border border-speed/60 md:block"
        animate={{
          x: pos.x - (big ? 26 : 16),
          y: pos.y - (big ? 26 : 16),
          width: big ? 52 : 32,
          height: big ? 52 : 32,
          opacity: big ? 1 : 0.5,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      />
    </>
  )
}

/* --------------------------- nav --------------------------- */
export function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? 'border-b border-white/10 bg-black/70 backdrop-blur-xl' : ''
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 md:px-12">
          <button onClick={() => go('inicio')} className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-speed">
              <span className="display text-lg leading-none text-white">A</span>
            </span>
            <span className="display text-lg tracking-tight">
              APEX<span className="text-speed">.</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="group relative px-3 py-2"
              >
                <span
                  className={`tech text-[10px] transition-colors ${
                    active === l.id ? 'text-white' : 'text-white/45 hover:text-white/80'
                  }`}
                >
                  {l.label}
                </span>
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-x-2 -bottom-0.5 h-[2px] bg-speed"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="tech hidden text-[10px] text-white/40 md:block">EST. 1950</span>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md border border-white/12 lg:hidden"
              aria-label="Menú"
            >
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} className="block h-px w-4 bg-white" />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }} className="block h-px w-4 bg-white" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed inset-x-0 top-[64px] z-40 border-b border-white/10 bg-black/95 px-5 py-6 backdrop-blur-xl lg:hidden"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => go(l.id)}
                className="display block w-full py-2 text-left text-3xl text-white/80"
              >
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
