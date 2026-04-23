'use client'

import { useRef } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { AnimatedText } from '../ui/AnimatedText'

const YardScene = dynamic(() => import('../three/scenes/YardScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-[#030A18]" />,
})

export function VisualizationSection() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#020810' }}
    >
      {/* Top text */}
      <div className="relative z-10 px-8 md:px-16 pt-24 pb-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedText
            as="p"
            className="text-cyan-400 text-sm tracking-widest uppercase mb-4"
          >
            Yard Visualization
          </AnimatedText>
        </div>
      </div>

      {/* 3D Canvas - takes most of the height */}
      <div className="relative flex-1" style={{ minHeight: '60vh' }}>
        <YardScene />

        {/* Overlay gradient for depth */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, #020810 90%)'
        }} />

        {/* HUD labels — aligned to max-w-7xl mx-auto same as section headings */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between py-5 z-10">
          <div className="px-8 md:px-16">
            <div className="max-w-7xl mx-auto flex items-start justify-between">
              <span className="text-cyan-500/50 text-xs font-mono tracking-wider">
                YARD_VIEW — ORTHOGRAPHIC
              </span>
              <span className="text-cyan-500/50 text-xs font-mono tracking-wider">
                6 UNITS ACTIVE
              </span>
            </div>
          </div>
          <div className="px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <span className="text-cyan-500/50 text-xs font-mono tracking-wider">
                STATUS: OPERATIONAL
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom text */}
      <div className="relative z-10 px-8 md:px-16 py-16">
        <div className="max-w-7xl mx-auto text-center">
          <AnimatedText
            as="h2"
            className="text-white text-4xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto"
          >
            Imagine the yard as an intelligent bridge seamlessly connecting highway to warehouse.
          </AnimatedText>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
          >
            {[
              { title: 'Real-time tracking', desc: 'Every asset tracked at sub-meter accuracy across the entire yard.' },
              { title: 'Predictive routing', desc: 'AI assigns optimal lanes and docks before trucks even arrive at the gate.' },
              { title: 'Zero touch ops', desc: 'From gate-in to dock seal, zero human dispatching required.' },
            ].map(({ title, desc }) => (
              <div key={title} className="border-t border-white/10 pt-6">
                <h3 className="text-white font-semibold text-lg mb-3">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
