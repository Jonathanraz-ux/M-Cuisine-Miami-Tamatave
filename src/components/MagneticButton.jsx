import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function MagneticButton({ children, className = '', href, onClick, variant = 'primary' }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    const x = (clientX - (left + width / 2)) * 0.3
    const y = (clientY - (top + height / 2)) * 0.3
    setPosition({ x, y })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  const baseStyles = 'relative inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer overflow-hidden'

  const variantStyles = {
    primary: 'bg-gold text-navy hover:bg-gold-light',
    outline: 'border-2 border-white/60 text-white hover:border-white hover:bg-white/10',
    dark: 'border-2 border-gold text-gold hover:bg-gold hover:text-navy',
  }

  const Tag = href ? 'a' : motion.button

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 600 }}
      className="inline-block"
    >
      <Tag
        href={href}
        onClick={onClick}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      >
        {children}
      </Tag>
    </motion.div>
  )
}
