import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

// Fades and lifts its children in once, when scrolled into view.
export function Reveal({ as = 'div', delay = 0, y = 24, className = '', children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
