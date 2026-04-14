'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, Cloud, Code2, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillsTree } from '@/data/portfolio'

interface FolderMeta { icon: LucideIcon; color: string }

const META: Record<string, FolderMeta> = {
  'ai-ml':        { icon: Brain,  color: '#00d4ff' },
  'cloud-devops': { icon: Cloud,  color: '#ffb347' },
  'languages':    { icon: Code2,  color: '#00ff9f' },
  'tools':        { icon: Wrench, color: '#a78bfa' },
}

const container = {
  hidden: {},
  show:   { transition: { delayChildren: 0.2, staggerChildren: 0.05 } },
}
const lineV = {
  hidden: { opacity: 0, x: -12 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' as const } },
}

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const totalFiles = skillsTree.reduce((sum, f) => sum + f.files.length, 0)

  return (
    <section id="skills" className="py-28 bg-term-bg relative">
      <div className="absolute inset-0 bg-grid opacity-25" />

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto px-6 md:px-12">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-term-muted text-xs tracking-widest uppercase">
            {'// section-03'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
            <span className="text-term-green">{'>'}</span> skills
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

          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="p-5 font-mono text-sm overflow-x-auto"
          >
            {/* $ tree skills/ */}
            <motion.div variants={lineV} className="flex items-center gap-2 mb-3">
              <span className="text-term-green select-none">$</span>
              <span className="text-term-text">tree skills/</span>
            </motion.div>

            {/* skills/ root */}
            <motion.div variants={lineV} className="text-term-green font-bold leading-6 mb-0.5">
              skills/
            </motion.div>

            {/* Folders + files */}
            {skillsTree.map((folder, fi) => {
              const isLastFolder = fi === skillsTree.length - 1
              const meta         = META[folder.folder] ?? { icon: Wrench, color: '#8b949e' }
              const Icon         = meta.icon

              // Tree connector characters — included as ONE string so monospace alignment holds
              const folderConn = isLastFolder ? '└── ' : '├── '
              const filePipe   = isLastFolder ? '    ' : '│   '

              return (
                <div key={folder.folder}>

                  {/* ── Folder line (flex needed for the icon) ── */}
                  <motion.div
                    variants={lineV}
                    className="flex items-center leading-7 rounded-md px-1 hover:bg-white/[0.03] group cursor-default select-none transition-colors"
                  >
                    {/* Connector — single span, no gap applied here */}
                    <span className="text-term-border whitespace-pre">{folderConn}</span>
                    <Icon
                      size={13}
                      style={{ color: meta.color }}
                      className="shrink-0 mr-1.5 transition-all group-hover:drop-shadow-[0_0_5px_currentColor]"
                    />
                    <span
                      style={{ color: meta.color }}
                      className="font-semibold transition-all group-hover:brightness-125"
                    >
                      {folder.folder}/
                    </span>
                  </motion.div>

                  {/* ── File lines (inline — no flex, perfect monospace alignment) ── */}
                  {folder.files.map((file, ffi) => {
                    const isLastFile = ffi === folder.files.length - 1
                    const fileConn   = isLastFile ? '└── ' : '├── '

                    return (
                      <motion.div
                        key={file}
                        variants={lineV}
                        className="leading-7 rounded-md px-1 hover:bg-term-green/[0.05] group cursor-default transition-colors"
                      >
                        {/* All connector chars in ONE span — guarantees │ aligns with ├ above */}
                        <span className="text-term-border/60 select-none whitespace-pre">
                          {filePipe}{fileConn}
                        </span>
                        {/* Permission string — same font-size as rest, differentiated by opacity only */}
                        <span className="text-term-muted/30 select-none">-rw-r--r--{'  '}</span>
                        {/* Skill name */}
                        <span className="text-term-text group-hover:text-term-green transition-colors duration-150">
                          {file}
                        </span>
                        {/* Extension */}
                        <span className="text-term-muted/40">.md</span>
                      </motion.div>
                    )
                  })}

                </div>
              )
            })}

            {/* Summary */}
            <motion.div
              variants={lineV}
              className="mt-5 pt-3 border-t border-term-border/40 text-term-muted text-xs"
            >
              <span className="text-term-green font-semibold">{skillsTree.length}</span> directories,{' '}
              <span className="text-term-green font-semibold">{totalFiles}</span> files
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}
