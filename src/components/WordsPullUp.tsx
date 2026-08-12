import { createElement, useRef, type CSSProperties } from 'react'
import { motion, useInView } from 'framer-motion'

interface WordsPullUpProps {
  text: string
  /** Element rendered around the words — lets callers keep headings semantic. */
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p'
  /** Applied to the wrapping block element. */
  className?: string
  /** Inline styles for the wrapping block element — used for the cream text colour. */
  style?: CSSProperties
  /** Renders a superscript asterisk hanging off the last character of the final word. */
  showAsterisk?: boolean
  /** Seconds added before the first word starts. */
  delay?: number
  /** Seconds between consecutive words. */
  stagger?: number
}

/**
 * Splits `text` on spaces and slides each word up into place, one after another,
 * the first time the block scrolls into view.
 */
export default function WordsPullUp({
  text,
  as = 'div',
  className = '',
  style,
  showAsterisk = false,
  delay = 0,
  stagger = 0.08,
}: WordsPullUpProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })
  const words = text.split(' ')

  return createElement(
    as,
    { ref, className, style },
    <span className="inline-flex flex-wrap gap-x-[0.25em]">
      {words.map((word, i) => {
        const isLastWord = i === words.length - 1

        return (
          <motion.span
            key={`${word}-${i}`}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              duration: 0.8,
              delay: delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
          >
            {showAsterisk && isLastWord ? (
              <>
                {word.slice(0, -1)}
                <span className="relative inline-block">
                  {word.slice(-1)}
                  <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
                </span>
              </>
            ) : (
              word
            )}
          </motion.span>
        )
      })}
    </span>,
  )
}
