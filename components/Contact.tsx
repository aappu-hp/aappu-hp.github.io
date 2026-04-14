'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, Twitter, MapPin } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

const container = {
  hidden: {},
  show:   { transition: { delayChildren: 0.2, staggerChildren: 0.07 } },
}
const lineV = {
  hidden: { opacity: 0, x: -10 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' as const } },
}

const contacts = [
  {
    key:   'email',
    icon:  Mail,
    value: personalInfo.email,
    href:  `mailto:${personalInfo.email}`,
  },
  {
    key:   'github',
    icon:  Github,
    value: 'github.com/aappu-hp',
    href:  personalInfo.github,
  },
  {
    key:   'linkedin',
    icon:  Linkedin,
    value: 'linkedin.com/in/appuhp9686',
    href:  personalInfo.linkedin,
  },
  {
    key:   'twitter',
    icon:  Twitter,
    value: 'x.com/hp__appu',
    href:  personalInfo.twitter,
  },
  {
    key:   'location',
    icon:  MapPin,
    value: personalInfo.location,
    href:  null,
  },
]

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contact" className="py-28 bg-term-bg relative">
      <div className="absolute inset-0 bg-grid opacity-25" />

      <div ref={ref} className="relative z-10 max-w-2xl mx-auto px-6 md:px-12">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-term-muted text-xs tracking-widest uppercase">
            {'// section-06'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
            <span className="text-term-green">{'>'}</span> contact
          </h2>
          <div className="w-14 h-0.5 bg-term-green mt-3 opacity-50" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-mono text-term-muted text-sm leading-7 mb-10"
        >
          Open to new opportunities, collaborations, and interesting problems.
          <br />
          <span className="text-term-green">Feel free to reach out.</span>
        </motion.p>

        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-term-window border border-term-border rounded-lg overflow-hidden shadow-2xl"
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-term-titlebar border-b border-term-border">
            <span className="w-3 h-3 rounded-full bg-term-red"         />
            <span className="w-3 h-3 rounded-full bg-term-yellow"      />
            <span className="w-3 h-3 rounded-full bg-term-brightgreen" />
            <span className="ml-3 text-xs font-mono text-term-muted">~/appu-hp — zsh</span>
          </div>

          <div className="p-5 font-mono text-sm">

            {/* Command */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="text-term-green select-none">$</span>
              <span className="text-term-text">cat contact.json</span>
            </motion.div>

            {/* JSON output */}
            <motion.div
              variants={container}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="pl-2"
            >
              {/* Opening brace */}
              <motion.div variants={lineV} className="text-term-muted mb-1">{'{'}</motion.div>

              {contacts.map((item, i) => {
                const Icon      = item.icon
                const isLast    = i === contacts.length - 1

                return (
                  <motion.div
                    key={item.key}
                    variants={lineV}
                    className="flex items-center gap-3 py-1.5 pl-4 pr-2 rounded-md hover:bg-term-green/[0.04] group transition-colors"
                  >
                    {/* JSON key */}
                    <span className="text-term-cyan select-none shrink-0">
                      &quot;{item.key}&quot;
                    </span>
                    <span className="text-term-muted select-none">:</span>

                    {/* JSON value — clickable if href exists */}
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('mailto') ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 min-w-0 text-term-green hover:text-glow-green transition-all duration-150 group-hover:underline underline-offset-2"
                      >
                        <Icon size={13} className="shrink-0" />
                        <span className="break-all">&quot;{item.value}&quot;</span>
                      </a>
                    ) : (
                      <span className="flex items-center gap-2 min-w-0 text-term-text">
                        <Icon size={13} className="shrink-0 text-term-muted" />
                        <span className="break-all">&quot;{item.value}&quot;</span>
                      </span>
                    )}

                    {/* Trailing comma */}
                    {!isLast && <span className="text-term-muted select-none">,</span>}
                  </motion.div>
                )
              })}

              {/* Status line */}
              <motion.div
                variants={lineV}
                className="flex items-center gap-3 py-1.5 pl-4 pr-2 rounded-md"
              >
                <span className="text-term-cyan select-none">&quot;status&quot;</span>
                <span className="text-term-muted select-none">:</span>
                <span className="text-term-brightgreen">
                  &quot;open to opportunities ✓&quot;
                </span>
              </motion.div>

              {/* Closing brace */}
              <motion.div variants={lineV} className="text-term-muted mt-1">{'}'}</motion.div>

              {/* Blinking cursor */}
              <motion.div variants={lineV} className="flex items-center gap-2 mt-3">
                <span className="text-term-green select-none">$</span>
                <span className="inline-block w-2 h-4 bg-term-green animate-blink align-middle" />
              </motion.div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
