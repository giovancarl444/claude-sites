import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle'

const FEATURE_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4'

const CREAM = '#E1E0CC'
const CARD_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface FeatureCard {
  number: string
  title: string
  icon: string
  items: string[]
}

const CARDS: FeatureCard[] = [
  {
    number: '01',
    title: 'Project Storyboard.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85',
    items: [
      'Drag and drop shot sequencing',
      'Frame accurate scene annotations',
      'Version history on every cut',
      'Shareable review links for clients',
    ],
  },
  {
    number: '02',
    title: 'Smart Critiques.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85',
    items: [
      'AI analysis of pacing and composition',
      'Creative notes written in your voice',
      'Integrations with the tools you edit in',
    ],
  },
  {
    number: '03',
    title: 'Immersion Capsule.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85',
    items: [
      'Notification silencing while you cut',
      'Ambient soundscapes for deep focus',
      'Schedule syncing across the collective',
    ],
  },
]

export default function Features() {
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(gridRef, { once: true, margin: '-100px' })

  const cardMotion = (index: number) => ({
    initial: { scale: 0.95, opacity: 0 },
    animate: isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 },
    transition: { duration: 0.8, delay: index * 0.15, ease: CARD_EASE },
  })

  return (
    <section className="relative min-h-screen bg-black px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.15]" />

      <div className="relative mx-auto max-w-7xl">
        <WordsPullUpMultiStyle
          as="h2"
          className="text-center text-xl font-normal sm:text-2xl md:text-3xl lg:text-4xl"
          segments={[
            {
              text: 'Studio-grade workflows for visionary creators.',
              className: 'text-primary',
            },
            {
              text: 'Built for pure vision. Powered by art.',
              className: 'text-gray-500',
              newLine: true,
            },
          ]}
        />

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-3 sm:gap-2 md:mt-16 md:grid-cols-2 md:gap-1 lg:h-[480px] lg:grid-cols-4"
        >
          {/* Video card */}
          <motion.div
            {...cardMotion(0)}
            className="relative h-full min-h-[340px] overflow-hidden rounded-2xl"
          >
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={FEATURE_VIDEO}
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <p
              className="absolute bottom-0 left-0 right-0 p-5 text-lg sm:p-6 sm:text-xl"
              style={{ color: CREAM }}
            >
              Your creative canvas.
            </p>
          </motion.div>

          {CARDS.map((card, i) => (
            <motion.div
              key={card.number}
              {...cardMotion(i + 1)}
              className="flex h-full min-h-[340px] flex-col rounded-2xl bg-[#212121] p-5 sm:p-6"
            >
              <img
                src={card.icon}
                alt=""
                loading="lazy"
                className="h-10 w-10 rounded-lg object-cover sm:h-12 sm:w-12"
              />

              <h3 className="mt-6 flex items-start gap-2 text-lg sm:text-xl" style={{ color: CREAM }}>
                {card.title}
                <span className="text-[10px] text-primary/50 sm:text-xs">{card.number}</span>
              </h3>

              <ul className="mt-5 space-y-3">
                {card.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-[3px] h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
                    <span className="text-xs text-gray-400 sm:text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="group mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-xs text-primary transition-colors duration-300 hover:text-primary/70 sm:text-sm"
              >
                Learn more
                <ArrowRight className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
