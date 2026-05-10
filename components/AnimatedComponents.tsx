'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

// Page transition animation
export const PageTransition = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

// Staggered list animation
export const StaggerContainer = ({
  children,
  staggerDelay = 0.1,
}: {
  children: ReactNode
  staggerDelay?: number
}) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: staggerDelay,
          delayChildren: 0.2,
        },
      },
    }}
  >
    {children}
  </motion.div>
)

// Individual item for stagger
export const StaggerItem = ({ children }: { children: ReactNode }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: 'easeOut' },
      },
    }}
  >
    {children}
  </motion.div>
)

// Floating animation for hero elements
export const FloatingElement = ({
  children,
  duration = 4,
}: {
  children: ReactNode
  duration?: number
}) => (
  <motion.div
    animate={{
      y: [0, -15, 0],
      rotate: [0, 2, -2, 0],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  >
    {children}
  </motion.div>
)

// Pulse animation for CTAs
export const PulseElement = ({ children }: { children: ReactNode }) => (
  <motion.div
    animate={{
      scale: [1, 1.05, 1],
      opacity: [1, 0.8, 1],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  >
    {children}
  </motion.div>
)

// Gradient shift animation
export const GradientShift = ({
  children,
  duration = 5,
}: {
  children: ReactNode
  duration?: number
}) => (
  <motion.div
    animate={{
      backgroundPosition: ['0% center', '100% center', '0% center'],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'linear',
    }}
    className="bg-gradient-to-r from-primary via-accent to-secondary bg-[length:200%_200%]"
  >
    {children}
  </motion.div>
)

// Skeleton loader
export const SkeletonLoader = ({
  width = 'w-full',
  height = 'h-4',
  count = 3,
}: {
  width?: string
  height?: string
  count?: number
}) => (
  <div className="space-y-3">
    {[...Array(count)].map((_, i) => (
      <motion.div
        key={i}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className={`${width} ${height} bg-gradient-to-r from-muted to-muted-foreground rounded-lg`}
      />
    ))}
  </div>
)

// Shimmer effect
export const ShimmerEffect = ({ children }: { children: ReactNode }) => (
  <motion.div
    animate={{
      backgroundPosition: ['0% center', '100% center'],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: 'linear',
    }}
    className="relative overflow-hidden bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:200%_100%]"
  >
    {children}
  </motion.div>
)

// Scale up on hover
export const ScaleOnHover = ({ children }: { children: ReactNode }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
  >
    {children}
  </motion.div>
)

// Slide in from side
export const SlideInFromLeft = ({
  children,
  delay = 0,
}: {
  children: ReactNode
  delay?: number
}) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

export const SlideInFromRight = ({
  children,
  delay = 0,
}: {
  children: ReactNode
  delay?: number
}) => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

// Count up animation
export const CountUp = ({
  end,
  duration = 2,
  suffix = '',
}: {
  end: number
  duration?: number
  suffix?: string
}) => {
  const [count, setCount] = motion.useMotionValue(0)

  return (
    <motion.div
      onViewportEnter={() => {
        motion.animate(count, end, {
          duration,
          ease: 'easeOut',
          onUpdate: (value) => setCount(Math.round(value)),
        })
      }}
    >
      <motion.span>{count}</motion.span>
      {suffix}
    </motion.div>
  )
}

// Modal/Dialog animation
export const ModalAnimation = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9, y: 20 }}
    transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
  >
    {children}
  </motion.div>
)

// Rotate animation
export const RotateAnimation = ({ children }: { children: ReactNode }) => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
  >
    {children}
  </motion.div>
)

// Bounce animation
export const BounceAnimation = ({ children }: { children: ReactNode }) => (
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
)
