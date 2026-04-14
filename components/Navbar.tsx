'use client'

import { useState, useEffect } from 'react'
import { Github, Linkedin, Twitter } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

const navItems = [
  { label: 'About',      href: '#about'      },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Contact',    href: '#contact'    },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-term-bg/95 backdrop-blur-md border-b border-term-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          className="font-mono text-term-green text-lg font-bold tracking-wider hover:text-glow-green transition-all"
        >
          appu.hp<span className="animate-blink">_</span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1 bg-term-window border border-term-border rounded-full px-2 py-1.5">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-4 py-1.5 rounded-full text-sm font-mono text-term-muted hover:text-term-green hover:bg-term-green/10 transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Social icons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-term-muted hover:text-term-green transition-colors duration-200 hover:drop-shadow-[0_0_6px_rgba(0,255,159,0.7)]"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-term-muted hover:text-term-cyan transition-colors duration-200 hover:drop-shadow-[0_0_6px_rgba(0,212,255,0.7)]"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={personalInfo.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-term-muted hover:text-term-green transition-colors duration-200 hover:drop-shadow-[0_0_6px_rgba(0,255,159,0.7)]"
            aria-label="Twitter / X"
          >
            <Twitter size={18} />
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-0 p-1 cursor-pointer"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-term-green transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-term-green transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-term-green transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-term-window border-t border-term-border px-6 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2.5 rounded-lg text-sm font-mono text-term-muted hover:text-term-green hover:bg-term-green/10 transition-all"
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-5 pt-3 px-4 border-t border-term-border mt-2">
            <a href={personalInfo.github}   target="_blank" rel="noopener noreferrer" className="text-term-muted hover:text-term-green transition-colors" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-term-muted hover:text-term-cyan transition-colors" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={personalInfo.twitter}  target="_blank" rel="noopener noreferrer" className="text-term-muted hover:text-term-green transition-colors" aria-label="Twitter / X">
              <Twitter size={18} />
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
