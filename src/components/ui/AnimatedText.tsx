'use client'

import { motion } from 'framer-motion'

interface AnimatedTextProps {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
}

const animProps = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' as const },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
})

export function AnimatedText({ children, className, delay = 0, as = 'p' }: AnimatedTextProps) {
  const props = { ...animProps(delay), className }

  if (as === 'h1') return <motion.h1 {...props}>{children}</motion.h1>
  if (as === 'h2') return <motion.h2 {...props}>{children}</motion.h2>
  if (as === 'h3') return <motion.h3 {...props}>{children}</motion.h3>
  if (as === 'span') return <motion.span {...props}>{children}</motion.span>
  if (as === 'div') return <motion.div {...props}>{children}</motion.div>
  return <motion.p {...props}>{children}</motion.p>
}
