import { createElement, useRef, type CSSProperties } from 'react'
import { motion, useInView } from 'framer-motion'

export interface TextSegment {
  text: string
  /** Applied to every word produced by this segment. */
  className?: string
  /** Forces this segment to start on a fresh line inside the wrapping flex row. */
  newLine?: boolean
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[]
  /** Element rendered around the words — lets callers keep headings semantic. */
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p'
  /** Applied to the wrapping block element. */
  className?: string
  /** Inline styles for the wrapping block element — used for the cream text colour. */
  style?: CSSProperties
  /** Applied to the inline flex row — override to change word alignment. */
  wrapperClassName?: string
  delay?: number
  stagger?: number
}

/**
 * Same pull-up motion as `WordsPullUp`, but the copy is supplied as styled
 * segments so a single animated block can mix weights, fonts and colours.
 */
export default function WordsPullUpMultiStyle({
  segments,
  as = 'div',
  className = '',
  style,
  wrapperClassName = 'inline-flex flex-wrap justify-center gap-x-[0.25em]',
  delay = 0,
  stagger = 0.08,
}: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  // Flatten every segment into words while keeping each word's styling, so the
  // stagger runs continuously across segment boundaries.
  const words = segments.flatMap((segment, segmentIndex) =>
    segment.text
      .split(' ')
      .filter(Boolean)
      .map((word, wordIndex) => ({
        word,
        className: segment.className ?? '',
        breakBefore: Boolean(segment.newLine) && wordIndex === 0 && segmentIndex > 0,
      })),
  )

  return createElement(
    as,
    { ref, className, style },
    <span className={wrapperClassName}>
      {words.map(({ word, className: wordClassName, breakBefore }, i) => (
        <span key={`${word}-${i}`} className="contents">
          {breakBefore && <span aria-hidden="true" className="w-full basis-full" />}
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              duration: 0.8,
              delay: delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`inline-block ${wordClassName}`}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>,
  )
}
