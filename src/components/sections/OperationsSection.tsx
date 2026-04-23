'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { AnimatedText } from '../ui/AnimatedText'

const OperationsScene = dynamic(() => import('../three/scenes/OperationsScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-[#0D1117]" />,
})

const STATUS_ITEMS = [
  { label: 'Active Units', value: '24', color: '#00CC66' },
  { label: 'Docks Occupied', value: '6/8', color: '#0088FF' },
  { label: 'Queue Depth', value: '12', color: '#FF8800' },
  { label: 'Avg Dwell (min)', value: '18', color: '#AA44FF' },
]

export function OperationsSection() {
  return (
    <section
      className="relative w-full min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#080E1A' }}
    >
      {/* Header */}
      <div className="relative z-10 px-8 md:px-16 pt-24 pb-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedText
            as="p"
            className="text-blue-400 text-sm tracking-widest uppercase mb-4"
          >
            Operations Console
          </AnimatedText>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <AnimatedText
              as="h2"
              className="text-white text-4xl md:text-5xl font-bold leading-tight max-w-2xl"
            >
              Single pane of glass visibility of all yard operations
            </AnimatedText>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-white/50 text-sm max-w-xs"
            >
              Highly configurable to all terminals in your network.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="relative z-10 px-8 md:px-16 py-4 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-8 flex-wrap"
          >
            {STATUS_ITEMS.map(({ label, value, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                <div>
                  <div className="text-white font-bold text-xl">{value}</div>
                  <div className="text-white/40 text-xs">{label}</div>
                </div>
              </motion.div>
            ))}

            <div className="ml-auto flex items-center gap-2 text-green-400 text-xs font-mono">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              LIVE
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="relative flex-1" style={{ minHeight: '55vh' }}>
        <OperationsScene />

        {/* HUD overlays */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, #080E1A 95%)'
        }} />

        {/* HUD labels — aligned to max-w-7xl mx-auto same as section headings */}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between py-5 z-10">
          <div className="px-8 md:px-16">
            <div className="max-w-7xl mx-auto font-mono text-xs text-blue-400/60 space-y-1">
              <div>TERMINAL_ID: TYO-001</div>
              <div>ZONE: ACTIVE_YARD</div>
              <div>REFRESH: 100ms</div>
            </div>
          </div>
          <div className="px-8 md:px-16">
            <div className="max-w-7xl mx-auto flex justify-end">
              <div className="font-mono text-xs space-y-1">
                {[
                  { color: '#00CC66', label: 'INBOUND' },
                  { color: '#0088FF', label: 'DOCKING' },
                  { color: '#FF8800', label: 'OUTBOUND' },
                ].map(({ color, label }) => (
                  <div key={label} className="flex items-center gap-2 text-white/50">
                    <div className="w-3 h-1.5" style={{ backgroundColor: color }} />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom feature grid */}
      <div className="relative z-10 px-8 md:px-16 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '⬡', title: 'Gate Management', desc: 'Automated check-in and appointment scheduling' },
            { icon: '⬡', title: 'Dock Scheduling', desc: 'AI-optimized dock door assignment in real time' },
            { icon: '⬡', title: 'Asset Tracking', desc: 'GPS + sensor fusion across all yard equipment' },
            { icon: '⬡', title: 'Exception Alerts', desc: 'Proactive notifications for delays and anomalies' },
          ].map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-white/8 p-6 hover:border-blue-500/30 transition-colors"
            >
              <div className="text-blue-400 text-2xl mb-3">{icon}</div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
