import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react'

/* --------------------------- Reveal --------------------------- */
export function Reveal({ children, delay = 0, y = 34, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ---------------------- Texto por palabras --------------------- */
export function SplitText({ text, className = '', delay = 0 }) {
  return (
    <span className={className}>
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', rotate: 4 }}
            whileInView={{ y: '0%', rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: delay + i * 0.055, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* -------------------------- Cabecera --------------------------- */
export function SectionHeader({ index, kicker, title, sub, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <Reveal>
        <p className="tech text-[10px] text-speed md:text-xs">
          {index} — {kicker}
        </p>
      </Reveal>
      <h2 className="display mt-3 text-4xl leading-[0.9] md:text-6xl lg:text-7xl">
        <SplitText text={title} />
      </h2>
      {sub && (
        <Reveal delay={0.15}>
          <p className={`mt-5 max-w-2xl text-sm leading-relaxed text-white/55 md:text-base ${align === 'center' ? 'mx-auto' : ''}`}>
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  )
}

/* -------------------------- Contador --------------------------- */
export function Counter({ value, suffix = '', duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / (duration * 1000))
      const eased = 1 - Math.pow(1 - p, 3)
      setN(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  const decimals = Number.isInteger(value) ? 0 : 1
  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}

/* --------------------------- Marquee --------------------------- */
export function Marquee({ items, speed = 26, reverse = false, className = '' }) {
  const row = [...items, ...items]
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <motion.div
        className="flex shrink-0 items-center gap-10 pr-10"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            {item}
            <span className="h-1.5 w-1.5 rotate-45 bg-speed" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* ------------------------ Tarjeta con tilt --------------------- */
export function TiltCard({ children, className = '', intensity = 12 }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 250, damping: 22 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 250, damping: 22 })

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
