import { motion } from 'motion/react'
import { Marquee } from './ui/Primitives.jsx'

const SOURCES = [
  { label: 'Wikipedia · Campeones de pilotos', url: 'https://en.wikipedia.org/wiki/List_of_Formula_One_World_Drivers%27_Champions' },
  { label: 'Wikipedia · Campeones de constructores', url: "https://en.wikipedia.org/wiki/List_of_Formula_One_World_Constructors'_Champions" },
  { label: 'Wikipedia · Temporada 2026', url: 'https://en.wikipedia.org/wiki/2026_Formula_One_World_Championship' },
  { label: 'Sky Sports · Calendario y parrilla 2026', url: 'https://www.skysports.com/f1' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black pt-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-speed to-transparent" />

      <Marquee
        speed={22}
        items={[
          <span key="1" className="display text-6xl text-white/10 md:text-8xl">FÓRMULA 1</span>,
          <span key="2" className="display text-6xl text-speed/25 md:text-8xl">1950 — 2026</span>,
          <span key="3" className="display text-6xl text-white/10 md:text-8xl">APEX</span>,
        ]}
        className="py-6"
      />

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 md:px-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-speed">
                <span className="display text-lg leading-none text-white">A</span>
              </span>
              <span className="display text-xl">
                APEX<span className="text-speed">.</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/45">
              Proyecto editorial y de diseño sobre la Fórmula 1. Sin afiliación con Formula One World
              Championship Limited ni con la FIA. Contenido divulgativo con fines demostrativos.
            </p>
          </div>

          <div>
            <p className="tech text-[10px] text-white/35">Secciones</p>
            <ul className="mt-4 space-y-2">
              {[
                ['anatomia', 'Anatomía del monoplaza'],
                ['reglamento', 'Reglamento 2026'],
                ['escuderias', 'Escuderías'],
                ['calendario', 'Calendario'],
                ['campeones', 'Campeones'],
              ].map(([id, label]) => (
                <li key={id}>
                  <button
                    onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="group flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-speed transition-all duration-300 group-hover:w-4" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="tech text-[10px] text-white/35">Fuentes de los datos</p>
            <ul className="mt-4 space-y-2">
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-2 text-sm text-white/55 transition-colors hover:text-white"
                  >
                    <span className="mt-2 h-px w-3 shrink-0 bg-white/25 transition-all group-hover:w-5 group-hover:bg-speed" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-white/30 md:flex-row md:items-center md:justify-between">
          <p className="tech text-[9px]">© {new Date().getFullYear()} APEX — Maqueta de diseño</p>
          <motion.button
            whileHover={{ y: -3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="tech text-[9px] text-white/45 hover:text-speed"
          >
            ↑ Volver al inicio
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
