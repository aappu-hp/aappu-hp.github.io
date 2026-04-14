import { Github, Linkedin, Twitter } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-term-border bg-term-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Logo / name */}
        <span className="font-mono text-term-green text-sm font-bold tracking-wider">
          appu.hp<span className="animate-blink">_</span>
        </span>

        {/* Copyright */}
        <span className="font-mono text-term-muted text-xs text-center">
          © {new Date().getFullYear()} Appu H P
        </span>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-term-muted hover:text-term-green transition-colors duration-200 hover:drop-shadow-[0_0_6px_rgba(0,255,159,0.7)]"
          >
            <Github size={16} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-term-muted hover:text-term-cyan transition-colors duration-200 hover:drop-shadow-[0_0_6px_rgba(0,212,255,0.7)]"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={personalInfo.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter / X"
            className="text-term-muted hover:text-term-green transition-colors duration-200 hover:drop-shadow-[0_0_6px_rgba(0,255,159,0.7)]"
          >
            <Twitter size={16} />
          </a>
        </div>

      </div>
    </footer>
  )
}
