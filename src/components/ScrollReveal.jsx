import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function ScrollReveal({ children, className = '', delay = 0, direction = 'up', duration = 0.7, distance = 60 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const directionVariants = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: { opacity: 0 },
  }

  return (
    <motion.div
      ref={ref}
      initial={{ ...directionVariants[direction], opacity: 0 }}
      animate={isInView ? { x: 0, y: 0, opacity: 1 } : { ...directionVariants[direction], opacity: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
