'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ExternalLink, ChevronDown } from 'lucide-react'
import TerminalWindow from './TerminalWindow'
import { personalInfo } from '@/data/portfolio'

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 20 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.5, delay },
})

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Solid dark base */}
      <div className="absolute inset-0 bg-term-bg" />
      {/* Background image at very low opacity — just a faint texture */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.18]"
        style={{ backgroundImage: 'url(/images/bg_image.webp)' }}
      />
      {/* Bottom fade — bg fades into dark as it goes down */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-term-bg" />
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-28 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* ── Left column ─────────────────────────────── */}
          <div className="space-y-6">

            {/* Status pill */}
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 border border-term-green/30 bg-term-green/10 text-term-green font-mono text-xs px-4 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-term-brightgreen animate-pulse" />
                Available for new projects
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)} className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Appu{' '}
              <span className="text-term-green text-glow-green">H P</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="font-mono text-term-muted text-base max-w-md leading-relaxed">
              {personalInfo.tagline}
            </motion.p>

            <motion.div {...fadeUp(0.3)}>
              <TerminalWindow />
            </motion.div>

            <motion.div {...fadeUp(0.4)} className="flex items-center gap-4 flex-wrap">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2
                  bg-term-green text-term-bg
                  font-mono font-semibold text-sm
                  px-6 py-3 rounded-lg
                  hover:bg-term-green/90
                  hover:shadow-[0_0_22px_rgba(0,255,159,0.45)]
                  transition-all duration-200
                "
              >
                See Resume
                <ExternalLink size={14} />
              </a>

              <a
                href="#projects"
                className="
                  inline-flex items-center gap-2
                  border border-term-border text-term-muted
                  font-mono text-sm
                  px-6 py-3 rounded-lg
                  hover:border-term-green hover:text-term-green
                  transition-all duration-200
                "
              >
                View Projects
              </a>
            </motion.div>
          </div>

          {/* ── Right column ─────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer decorative rings */}
              <div className="absolute -inset-4  rounded-full border border-term-green/15 animate-pulse" />
              <div className="absolute -inset-8  rounded-full border border-term-green/[0.08]" />

              {/* Profile photo */}
              <div className="relative w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-term-green/40 box-glow-green animate-glow-pulse">
                <Image
                  src="/images/profile_image.webp"
                  alt="Appu H P"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Status badge */}
              <div className="absolute -bottom-3 -right-3 bg-term-window border border-term-border rounded-lg px-3 py-2 font-mono text-xs shadow-lg">
                <span className="text-term-muted">status: </span>
                <span className="text-term-brightgreen">● available</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-term-muted"
      >
        <span className="font-mono text-sm tracking-widest">scroll</span>
        <ChevronDown size={22} className="animate-bounce" />
      </motion.div>
    </section>
  )
}
