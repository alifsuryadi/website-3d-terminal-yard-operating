'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'

const YOSScene = dynamic(() => import('../three/scenes/YOSScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
})

const YOS_LETTERS = ['Y', 'O', 'S']

export function YOSSection() {
  return (
    <section
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#1B4332' }}
    >
      {/* Grid background canvas */}
      <div className="absolute inset-0 opacity-15">
        <YOSScene />
      </div>

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(45,106,79,0.6) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-8">
        {/* "That's the..." */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-white/50 text-lg md:text-xl tracking-widest uppercase mb-3"
        >
          That&apos;s the...
        </motion.p>

        {/* "Terminal Operations System" */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white text-xl md:text-2xl font-light tracking-[0.3em] uppercase mb-10"
        >
          Terminal Operations System
        </motion.p>

        {/* YOS letters */}
        <div className="flex items-center justify-center gap-4 md:gap-8 relative">
          {YOS_LETTERS.map((letter, i) => (
            <motion.span
              key={letter}
              initial={{ opacity: 0, scale: 0.4, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.6 + i * 0.15,
                type: 'spring',
                stiffness: 100,
                damping: 15,
              }}
              className="text-white font-black select-none"
              style={{
                fontSize: 'clamp(7rem, 20vw, 18rem)',
                lineHeight: 0.85,
                letterSpacing: '-0.02em',
                textShadow: '0 0 60px rgba(45,106,79,0.8), 0 0 120px rgba(45,106,79,0.4)',
              }}
            >
              {letter}
            </motion.span>
          ))}

          {/* Hand cursor */}
          <motion.div
            animate={{ x: [0, 12, 0], y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="absolute -right-8 top-1/2 -translate-y-1/2 text-white/30 text-4xl pointer-events-none"
          >
            ☛
          </motion.div>
        </div>

        {/* Sub text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-white/50 text-lg md:text-xl tracking-widest mt-8 uppercase"
        >
          the operating system for your terminal.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-12 flex items-center justify-center gap-4"
        >
          <button className="px-8 py-4 bg-white text-[#1B4332] font-semibold text-sm tracking-wide hover:bg-white/90 transition-colors">
            Request Demo
          </button>
          <button className="px-8 py-4 border border-white/30 text-white text-sm tracking-wide hover:border-white/60 transition-colors">
            View Docs
          </button>
        </motion.div>
      </div>

      {/* Bottom footer bar */}
      <div className="absolute bottom-0 left-0 right-0 px-8 md:px-16 py-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-white/30 text-sm">© 2026 Terminal Yard Operating. All rights reserved.</span>
          <div className="flex items-center gap-6 text-white/30 text-sm">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/60 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </section>
  )
}
