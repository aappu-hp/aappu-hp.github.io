'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { experience } from '@/data/portfolio'

const container = {
  hidden: {},
  show:   { transition: { delayChildren: 0.15, staggerChildren: 0.18 } },
}
const entryV = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export default function Experience() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="experience" className="py-28 bg-term-bg relative">
      <div className="absolute inset-0 bg-grid opacity-25" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 md:px-12">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-term-muted text-xs tracking-widest uppercase">
            {'// section-04'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
            <span className="text-term-green">{'>'}</span> experience
          </h2>
          <div className="w-14 h-0.5 bg-term-green mt-3 opacity-50" />
        </motion.div>

        {/* Terminal window */}
        <div className="bg-term-window border border-term-border rounded-lg overflow-hidden shadow-2xl">

          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-term-titlebar border-b border-term-border">
            <span className="w-3 h-3 rounded-full bg-term-red"         />
            <span className="w-3 h-3 rounded-full bg-term-yellow"      />
            <span className="w-3 h-3 rounded-full bg-term-brightgreen" />
            <span className="ml-3 text-xs font-mono text-term-muted">~/appu-hp — zsh</span>
          </div>

          <div className="p-5 font-mono text-sm">

            {/* Command line */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="text-term-green select-none">$</span>
              <span className="text-term-text">git log --all --pretty=full</span>
            </motion.div>

            {/* Commit entries */}
            <motion.div
              variants={container}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
            >
              {experience.map((entry, ei) => {
                const isLast = ei === experience.length - 1

                return (
                  <motion.div key={entry.hash} variants={entryV}>

                    {/* ── Commit header row ── */}
                    <div className="flex items-center gap-2 flex-wrap mb-3">
                      {/* Commit dot */}
                      <div className={`w-3 h-3 rounded-full shrink-0 ring-2 ring-offset-2 ring-offset-term-window ${
                        entry.current
                          ? 'bg-term-green ring-term-green/40'
                          : 'bg-term-border ring-term-border/40'
                      }`} />

                      {/* Hash — hidden on mobile (decorative only) */}
                      <span className="hidden sm:inline text-term-muted/60 text-xs select-none">{entry.hash}</span>
                      <span className="hidden sm:inline text-term-muted">──</span>
                      <span className="text-term-text font-semibold">{entry.period}</span>

                      {/* HEAD badge */}
                      {entry.current && (
                        <span className="text-[11px] font-mono bg-term-green/15 text-term-green border border-term-green/30 px-2 py-0.5 rounded">
                          HEAD → main
                        </span>
                      )}
                    </div>

                    {/* ── Card body (indented under the │ line) ── */}
                    <div className="flex gap-0">

                      {/* Vertical git graph line */}
                      <div className="flex flex-col items-center mr-4 shrink-0">
                        <div className={`w-px flex-1 ${isLast ? 'bg-transparent' : 'bg-term-border/40'}`} />
                      </div>

                      {/* Content card */}
                      <div className="flex-1 mb-8 bg-term-bg/50 border border-term-border/60 rounded-lg p-4 hover:border-term-green/30 transition-colors duration-300">

                        {/* Company + location */}
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 mb-3">
                          <h3 className="text-white font-bold text-base">{entry.company}</h3>
                          {entry.location && (
                            <span className="flex items-center gap-1 text-term-muted text-xs sm:shrink-0">
                              <MapPin size={11} />
                              {entry.location}
                            </span>
                          )}
                        </div>

                        {/* Roles */}
                        <div className="mb-3 space-y-1">
                          {entry.roles.map((role, ri) => {
                            const isLastRole = ri === entry.roles.length - 1
                            const connector  = entry.roles.length > 1
                              ? (isLastRole ? '└─ ' : '├─ ')
                              : ''
                            return (
                              <div key={ri} className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2 text-xs font-mono">
                                <div className="flex items-center gap-2">
                                  {connector && (
                                    <span className="text-term-border/70 select-none whitespace-pre">
                                      {connector}
                                    </span>
                                  )}
                                  <span className="text-term-cyan font-semibold">{role.title}</span>
                                  {role.type && (
                                    <span className="text-term-muted/60 text-[11px]">· {role.type}</span>
                                  )}
                                </div>
                                <span className="sm:ml-auto text-term-muted/60 pl-4 sm:pl-0">{role.period}</span>
                              </div>
                            )
                          })}
                        </div>

                        {/* Description */}
                        <p className="text-term-muted leading-6 text-xs mb-4 border-l-2 border-term-green/20 pl-3">
                          {entry.description}
                        </p>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-2">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] font-mono px-2 py-0.5 rounded border border-term-border text-term-muted hover:border-term-green/50 hover:text-term-green transition-colors duration-150"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                      </div>
                    </div>

                  </motion.div>
                )
              })}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
