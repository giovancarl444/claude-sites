import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import AnimatedLetter from './AnimatedLetter'
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle'

const PARAGRAPH =
  'Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals.'

export default function About() {
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  })

  const chars = PARAGRAPH.split('')

  return (
    <section className="bg-black px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl rounded-2xl bg-[#101010] px-5 py-16 text-center sm:px-8 sm:py-20 md:rounded-[2rem] md:px-12 md:py-28">
        <p className="text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs">Visual arts</p>

        <WordsPullUpMultiStyle
          as="h2"
          className="mx-auto mt-8 max-w-3xl text-3xl leading-[0.95] sm:text-4xl sm:leading-[0.9] md:text-5xl lg:text-6xl xl:text-7xl"
          style={{ color: '#E1E0CC' }}
          segments={[
            { text: 'I am Marcus Chen,', className: 'font-normal' },
            { text: 'a self-taught director.', className: 'italic font-serif' },
            {
              text: 'I have skills in color grading, visual effects, and narrative design.',
              className: 'font-normal',
            },
          ]}
        />

        <p
          ref={paragraphRef}
          className="mx-auto mt-10 max-w-2xl whitespace-pre-wrap text-xs leading-relaxed text-[#DEDBC8] sm:mt-12 sm:text-sm md:text-base"
        >
          {chars.map((char, i) => (
            <AnimatedLetter
              key={i}
              char={char}
              index={i}
              totalChars={chars.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    </section>
  )
}
