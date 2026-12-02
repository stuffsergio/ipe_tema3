import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

export function Page({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Button({ variant = 'primary', className, children, type = 'button', ...props }) {
  const styles = {
    primary: 'bg-accent text-soot hover:bg-accent/80',
    ghost: 'bg-transparent text-ink hover:bg-ink/5',
    soft: 'bg-accent/30 text-ink hover:bg-accent/50',
    danger: 'bg-ink/10 text-ink hover:bg-ink/15',
    quiet: 'bg-card text-ink border border-line hover:border-ink',
  }
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export function Ring({ value, label }) {
  const radius = 36
  const circ = 2 * Math.PI * radius
  const safe = Math.max(0, Math.min(100, value || 0))
  return (
    <svg width="104" height="104" viewBox="0 0 104 104" role="img" aria-label={label}>
      <circle cx="52" cy="52" r={radius} fill="none" stroke="rgb(var(--c-ink) / 0.12)" strokeWidth="8" />
      <circle
        cx="52"
        cy="52"
        r={radius}
        fill="none"
        stroke="#FAC30F"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${(safe / 100) * circ} ${circ}`}
        transform="rotate(-90 52 52)"
      />
      <text x="52" y="56" textAnchor="middle" fill="currentColor" fontSize="16" fontFamily="Valencia Serial, Georgia, serif">
        {Math.round(safe)}%
      </text>
    </svg>
  )
}
