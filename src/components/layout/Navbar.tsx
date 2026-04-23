'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const NAV_LINKS = ['System', 'Markets', 'Resources', 'About']

export function Navbar() {
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!navRef.current) return

    ScrollTrigger.create({
      start: 'top -80px',
      onEnter: () => {
        gsap.to(navRef.current, {
          backgroundColor: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(12px)',
          duration: 0.3,
        })
      },
      onLeaveBack: () => {
        gsap.to(navRef.current, {
          backgroundColor: 'rgba(0,0,0,0)',
          backdropFilter: 'blur(0px)',
          duration: 0.3,
        })
      },
    })
  }, [])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center px-8 py-5 transition-all"
      style={{ backgroundColor: 'rgba(0,0,0,0)' }}
    >
      <span className="text-white font-bold text-xl tracking-tight mr-auto">Terminal</span>

      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            className="text-white/80 hover:text-white text-sm tracking-wide transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      <button className="ml-8 text-white/80 hover:text-white transition-colors">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </button>
    </nav>
  )
}
