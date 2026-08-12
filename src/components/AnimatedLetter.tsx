import { motion, useTransform, type MotionValue } from 'framer-motion'

interface AnimatedLetterProps {
  char: string
  index: number
  totalChars: number
  /** Scroll progress of the paragraph this letter belongs to. */
  progress: MotionValue<number>
}

/**
 * A single character whose opacity is driven by scroll position. Each character
 * lights up slightly after the one before it, so the sentence reveals itself
 * left to right as the paragraph moves through the viewport.
 */
export default function AnimatedLetter({
  char,
  index,
  totalChars,
  progress,
}: AnimatedLetterProps) {
  const charProgress = index / totalChars
  const opacity = useTransform(progress, [charProgress - 0.1, charProgress + 0.05], [0.2, 1])

  return <motion.span style={{ opacity }}>{char}</motion.span>
}
