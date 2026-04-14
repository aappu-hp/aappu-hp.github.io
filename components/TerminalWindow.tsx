'use client'

import { useState, useEffect } from 'react'

interface Line {
  type:   'command' | 'output' | 'gap'
  text:   string
  color?: string
  delay:  number
}

const LINES: Line[] = [
  { type: 'command', text: 'whoami',         delay:  400 },
  { type: 'output',  text: 'Appu H P',       delay:  750, color: '#00ff9f' },
  { type: 'gap',     text: '',               delay:  900 },
  { type: 'command', text: 'cat role.txt',   delay: 1100 },
  { type: 'output',  text: 'AI/ML Engineer', delay: 1450, color: '#00d4ff' },
  { type: 'gap',     text: '',               delay: 1600 },
  { type: 'command', text: 'cat skills.txt', delay: 1800 },
  { type: 'output',  text: 'Python · LangChain · Azure · Docker · LanceDB', delay: 2150, color: '#c9d1d9' },
  { type: 'gap',     text: '',               delay: 2300 },
  { type: 'command', text: 'cat status.txt', delay: 2500 },
  { type: 'output',  text: '✓ Open to new opportunities', delay: 2850, color: '#28ca41' },
]

export default function TerminalWindow() {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    const timers = LINES.map((line, i) =>
      setTimeout(() => setVisible(i + 1), line.delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="bg-term-window border border-term-border rounded-lg overflow-hidden shadow-2xl box-glow-green w-full max-w-lg">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-term-titlebar border-b border-term-border">
        <span className="w-3 h-3 rounded-full bg-term-red"         />
        <span className="w-3 h-3 rounded-full bg-term-yellow"      />
        <span className="w-3 h-3 rounded-full bg-term-brightgreen" />
        <span className="ml-3 text-xs font-mono text-term-muted">~/appu-hp — zsh</span>
      </div>

      {/* Body */}
      <div className="p-5 font-mono text-sm min-h-[220px]">
        {LINES.slice(0, visible).map((line, i) => {
          if (line.type === 'gap') return <div key={i} className="h-2" />

          if (line.type === 'command') {
            return (
              <div key={i} className="flex items-center gap-2 leading-6">
                <span className="text-term-green select-none">$</span>
                <span className="text-term-text">{line.text}</span>
              </div>
            )
          }

          return (
            <div key={i} className="pl-4 leading-6" style={{ color: line.color }}>
              → {line.text}
            </div>
          )
        })}

        {/* Blinking cursor once all lines are shown */}
        {visible >= LINES.length && (
          <div className="flex items-center gap-2 leading-6 mt-1">
            <span className="text-term-green select-none">$</span>
            <span className="inline-block w-2 h-4 bg-term-green animate-blink align-middle" />
          </div>
        )}
      </div>
    </div>
  )
}
