'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, GitBranch } from 'lucide-react'
import { projects } from '@/data/portfolio'

const container = {
  hidden: {},
  show:   { transition: { delayChildren: 0.15, staggerChildren: 0.1 } },
}
const cardV = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
}

export default function Projects() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" className="py-28 bg-term-bg relative">
      <div className="absolute inset-0 bg-grid opacity-25" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-term-muted text-xs tracking-widest uppercase">
            {'// section-05'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
            <span className="text-term-green">{'>'}</span> projects
          </h2>
          <div className="w-14 h-0.5 bg-term-green mt-3 opacity-50" />
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {projects.map((project) => (
            <motion.div
              key={project.name}
              variants={cardV}
              className="group flex flex-col bg-term-window border border-term-border rounded-lg overflow-hidden hover:border-term-green/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,159,0.07)]"
            >
              {/* Terminal title bar */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-term-titlebar border-b border-term-border shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-term-red"         />
                <span className="w-2.5 h-2.5 rounded-full bg-term-yellow"      />
                <span className="w-2.5 h-2.5 rounded-full bg-term-brightgreen" />
                <span className="ml-2 text-xs font-mono text-term-muted truncate">
                  ~/projects/<span className="text-term-text">{project.name}</span>
                </span>

                {/* WIP badge */}
                {project.wip && (
                  <span className="ml-auto flex items-center gap-1 text-[10px] font-mono text-term-yellow bg-term-yellow/10 border border-term-yellow/30 px-1.5 py-0.5 rounded shrink-0">
                    <GitBranch size={9} />
                    WIP
                  </span>
                )}
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-4 font-mono">

                {/* Command */}
                <div className="flex items-center gap-2 mb-3 text-xs">
                  <span className="text-term-green select-none">$</span>
                  <span className="text-term-muted">cat README.md</span>
                </div>

                {/* Project title */}
                <h3 className="text-white font-bold text-sm mb-2 group-hover:text-term-green transition-colors duration-200">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-term-muted text-xs leading-5 flex-1 mb-4">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded border border-term-border text-term-muted/80 hover:border-term-green/40 hover:text-term-green transition-colors duration-150"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* GitHub link */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-term-muted hover:text-term-green transition-colors duration-150 mt-auto border-t border-term-border/50 pt-3"
                >
                  <Github size={13} />
                  View on GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
