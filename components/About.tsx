'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { about } from '@/data/portfolio'

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 28 },
  transition: { duration: 0.55, delay },
})

export default function About() {
  const ref     = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 bg-term-bg relative">
      <div className="absolute inset-0 bg-grid opacity-25" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">

        {/* Section heading */}
        <motion.div
          {...fadeUp(0)}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-14"
        >
          <span className="font-mono text-term-muted text-xs tracking-widest uppercase">{'// section-02'}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
            <span className="text-term-green">{'>'}</span> about
          </h2>
          <div className="w-14 h-0.5 bg-term-green mt-3 opacity-50" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* ── Terminal: about.txt ──────────────────────── */}
          <motion.div
            {...fadeUp(0.1)}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="bg-term-window border border-term-border rounded-lg overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 bg-term-titlebar border-b border-term-border">
              <span className="w-3 h-3 rounded-full bg-term-red"         />
              <span className="w-3 h-3 rounded-full bg-term-yellow"      />
              <span className="w-3 h-3 rounded-full bg-term-brightgreen" />
              <span className="ml-3 text-xs font-mono text-term-muted">about.txt</span>
            </div>

            <div className="p-5 font-mono text-sm space-y-4">
              {/* cat about.txt */}
              <div className="flex gap-2">
                <span className="text-term-green select-none">$</span>
                <span className="text-term-text">cat about.txt</span>
              </div>
              <p className="pl-4 text-term-muted leading-7 border-l-2 border-term-green/20">
                {about.bio}
              </p>

              {/* cat location.txt */}
              <div className="flex gap-2 pt-1">
                <span className="text-term-green select-none">$</span>
                <span className="text-term-text">cat location.txt</span>
              </div>
              <div className="pl-4 text-term-muted">
                <span className="text-term-cyan">📍</span>&nbsp;Hassan, Karnataka, India
              </div>

              {/* blinking cursor */}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-term-green select-none">$</span>
                <span className="inline-block w-2 h-4 bg-term-green animate-blink align-middle" />
              </div>
            </div>
          </motion.div>

          {/* ── Right column ────────────────────────────── */}
          <div className="space-y-6">

            {/* Stats row */}
            <motion.div
              {...fadeUp(0.2)}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="grid grid-cols-3 gap-4"
            >
              {about.stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-term-window border border-term-border rounded-lg p-4 text-center hover:border-term-green/50 transition-colors duration-200 group"
                >
                  <div className="text-2xl font-bold text-term-green font-mono group-hover:text-glow-green transition-all">
                    {stat.value}
                  </div>
                  <div className="text-xs text-term-muted font-mono mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Terminal: current_focus */}
            <motion.div
              {...fadeUp(0.3)}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="bg-term-window border border-term-border rounded-lg overflow-hidden"
            >
              <div className="flex items-center gap-2 px-4 py-3 bg-term-titlebar border-b border-term-border">
                <span className="w-3 h-3 rounded-full bg-term-red"         />
                <span className="w-3 h-3 rounded-full bg-term-yellow"      />
                <span className="w-3 h-3 rounded-full bg-term-brightgreen" />
                <span className="ml-3 text-xs font-mono text-term-muted">current_focus.sh</span>
              </div>

              <div className="p-5 font-mono text-sm space-y-3">
                <div className="flex gap-2">
                  <span className="text-term-green select-none">$</span>
                  <span className="text-term-text">./current_focus.sh</span>
                </div>
                <ul className="pl-4 space-y-2">
                  {about.currentFocus.map((item, i) => (
                    <li key={i} className="text-term-muted">
                      <span className="text-term-cyan">▸</span>&nbsp;{item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
