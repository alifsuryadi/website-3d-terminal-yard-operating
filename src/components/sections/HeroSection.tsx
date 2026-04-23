'use client'

import { useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { motion } from 'framer-motion'
import { Navbar } from '../layout/Navbar'

gsap.registerPlugin(ScrollTrigger)

const HeroScene = dynamic(() => import('../three/scenes/HeroScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full" style={{ background: 'linear-gradient(180deg, #1A0A1E 0%, #FF6B35 40%, #FFD166 70%, #FF8C00 100%)' }} />
  ),
})

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useGSAP(() => {
    if (!sectionRef.current) return

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '+=250%',
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        setScrollProgress(self.progress)
      },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <HeroScene scrollProgress={scrollProgress} />
      </div>

      {/* Navbar overlay */}
      <Navbar />

      {/* Hero tagline */}
      <div className="absolute bottom-0 left-0 right-0 pb-16 px-8 md:px-16 bg-gradient-to-t from-black/70 via-black/20 to-transparent pt-24">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-white font-bold text-3xl md:text-5xl lg:text-6xl max-w-4xl leading-tight"
        >
          We have reinvented the future of logistics through autonomous, agentic AI-driven workflows
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-8 flex items-center gap-6"
        >
          <button className="px-8 py-3 bg-white text-black font-semibold text-sm tracking-wide hover:bg-white/90 transition-colors">
            Get Started
          </button>
          <button className="px-8 py-3 border border-white/60 text-white text-sm tracking-wide hover:border-white transition-colors">
            Learn More
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  )
}
