'use client'

import { useRef } from 'react'
import dynamic from 'next/dynamic'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { AnimatedText } from '../ui/AnimatedText'

gsap.registerPlugin(ScrollTrigger)

const NetworkScene = dynamic(() => import('../three/scenes/NetworkScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-[#05091A]" />,
})

export function AINetworkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasWrapRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!canvasWrapRef.current) return

    gsap.fromTo(
      canvasWrapRef.current,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
        },
      }
    )
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #000000 0%, #050920 50%, #000000 100%)' }}
    >
      {/* Background canvas */}
      <div ref={canvasWrapRef} className="absolute inset-0">
        <NetworkScene />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 w-full px-8 md:px-16 py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: spacer for 3D visual */}
          <div className="hidden md:block" />

          {/* Right: text content */}
          <div>
            <AnimatedText
              as="p"
              className="text-blue-400 text-sm tracking-widest uppercase mb-4"
            >
              Technology
            </AnimatedText>

            <AnimatedText
              as="h2"
              className="text-white text-4xl md:text-5xl font-bold leading-tight mb-6"
              delay={0.1}
            >
              AI-native technology that turns manual tasks into intelligent automation
            </AnimatedText>

            <AnimatedText
              as="p"
              className="text-white/60 text-lg leading-relaxed mb-8"
              delay={0.2}
            >
              Our platform leverages large language models and autonomous agents to orchestrate complex yard operations — from gate-in to dock assignment — without human intervention.
            </AnimatedText>

            <AnimatedText delay={0.3} as="div" className="grid grid-cols-2 gap-6">
              {[
                { label: '99.8%', desc: 'Uptime SLA' },
                { label: '<2s', desc: 'Decision latency' },
                { label: '40%', desc: 'Cost reduction' },
                { label: '10×', desc: 'Throughput increase' },
              ].map(({ label, desc }) => (
                <div key={label} className="border border-white/10 p-4">
                  <div className="text-white text-2xl font-bold">{label}</div>
                  <div className="text-white/50 text-sm mt-1">{desc}</div>
                </div>
              ))}
            </AnimatedText>
          </div>
        </div>
      </div>
    </section>
  )
}
