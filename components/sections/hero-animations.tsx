"use client"

import { motion, type Variants } from "framer-motion"
import type { ReactNode } from "react"

interface HeroAnimationsProps {
  children: ReactNode
}

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export function HeroAnimations({ children }: HeroAnimationsProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="contents"
    >
      {Array.isArray(children) ? (
        children.map((child, i) => (
          <motion.div key={i} variants={fadeSlideUp}>
            {child}
          </motion.div>
        ))
      ) : (
        <motion.div variants={fadeSlideUp}>{children}</motion.div>
      )}
    </motion.div>
  )
}
