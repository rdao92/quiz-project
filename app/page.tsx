'use client'

import { useState } from 'react'
import Image from 'next/image'

type PersonalityKey = 'bold' | 'nightowl' | 'indulgent' | 'zen'

const personalities: Record<PersonalityKey, { name: string; coffee: string; tagline: string; image: string }> = {
  bold: {
    name: 'Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You live for intensity',
    image: '/images/espresso.jpg',
  },
  nightowl: {
    name: 'Night Owl',
    coffee: 'Red Eye (coffee + espresso shot)',
    tagline: 'Sleep is optional',
    image: '/images/red-eye.jpg',
  },
  indulgent: {
    name: 'Indulgent Treat',
    coffee: 'Mocha with Whip',
    tagline: 'Coffee is dessert',
    image: '/images/mocha.jpg',
  },
  zen: {
    name: 'Zen Minimalist',
    coffee: 'Black Coffee, Single Origin',
    tagline: 'Simple. Clean. Perfect.',
    image: '/images/black-coffee.jpg',
  },
}

const questions: { text: string; options: { label: string; key: PersonalityKey }[] }[] = [
  {
    text: "It's Friday night. What are you actually doing?",
    options: [
      { label: 'Researching the most intense hiking trail I can find this weekend', key: 'bold' },
      { label: "Still at my desk at midnight, I'll sleep when I'm dead", key: 'nightowl' },
      { label: 'Ordering dessert before dinner because life is short', key: 'indulgent' },
      { label: 'Sitting in silence with a good book and zero notifications', key: 'zen' },
    ],
  },
  {
    text: 'Pick a Netflix show to binge:',
    options: [
      { label: 'Alone (survival show, extreme conditions)', key: 'bold' },
      { label: 'Midnight Mass (best watched at 2am)', key: 'nightowl' },
      { label: 'The Great British Bake Off', key: 'indulgent' },
      { label: 'A nature documentary with no plot', key: 'zen' },
    ],
  },
  {
    text: 'You have a free Saturday with no plans. What happens?',
    options: [
      { label: 'I book something spontaneous within the hour', key: 'bold' },
      { label: 'I sleep until noon and feel zero guilt', key: 'nightowl' },
      { label: 'I treat myself to a long, indulgent brunch', key: 'indulgent' },
      { label: "I do absolutely nothing and it's perfect", key: 'zen' },
    ],
  },
  {
    text: 'Pick a color that speaks to you:',
    options: [
      { label: 'Blazing orange', key: 'bold' },
      { label: 'Deep midnight blue', key: 'nightowl' },
      { label: 'Rich chocolate brown', key: 'indulgent' },
      { label: 'Clean white', key: 'zen' },
    ],
  },
  {
    text: "What's your relationship with mornings?",
    options: [
      { label: 'I wake up early and attack the day', key: 'bold' },
      { label: "Mornings are a myth I don't believe in", key: 'nightowl' },
      { label: 'Mornings are for pastries and taking my time', key: 'indulgent' },
      { label: 'Coffee first, everything else later', key: 'zen' },
    ],
  },
  {
    text: "You're stranded on a desert island. You get one item:",
    options: [
      { label: 'A map and compass', key: 'bold' },
      { label: 'Night-vision goggles', key: 'nightowl' },
      { label: 'A 5-star chef', key: 'indulgent' },
      { label: 'Nothing - finally some peace and quiet', key: 'zen' },
    ],
  },
]

type Screen = 'intro' | 'quiz' | 'results'

export default function Home() {
  const [screen, setScreen] = useState<Screen>('intro')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<PersonalityKey[]>([])
  const [selected, setSelected] = useState<PersonalityKey | null>(null)

  function startQuiz() {
    setScreen('quiz')
    setCurrentQuestion(0)
    setAnswers([])
    setSelected(null)
  }

  function handleNext() {
    if (!selected) return
    const newAnswers = [...answers, selected]
    if (currentQuestion < questions.length - 1) {
      setAnswers(newAnswers)
      setCurrentQuestion(currentQuestion + 1)
      setSelected(null)
    } else {
      setAnswers(newAnswers)
      setScreen('results')
    }
  }

  function getResults() {
    const counts: Record<PersonalityKey, number> = { bold: 0, nightowl: 0, indulgent: 0, zen: 0 }
    for (const a of answers) counts[a]++
    return (Object.keys(counts) as PersonalityKey[])
      .map((key) => ({
        key,
        count: counts[key],
        percentage: Math.round((counts[key] / questions.length) * 100),
      }))
      .sort((a, b) => b.percentage - a.percentage)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (screen === 'intro') {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6">
        <div className="max-w-lg w-full text-center">
          <h1 className="text-4xl font-semibold mb-4" style={{ fontFamily: 'Lora, serif', color: '#3d2b1a' }}>
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="mb-10" style={{ color: '#9a7355', fontFamily: 'DM Sans, sans-serif', fontSize: '1.05rem' }}>
            6 questions. One perfect cup. Find out what your coffee says about you.
          </p>
          <button
            onClick={startQuiz}
            className="px-10 py-3 text-white font-medium text-base"
            style={{ backgroundColor: '#c8824a', fontFamily: 'DM Sans, sans-serif' }}
          >
            Start Quiz
          </button>
        </div>
      </main>
    )
  }

  if (screen === 'quiz') {
    const q = questions[currentQuestion]
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6">
        <div className="max-w-lg w-full">
          {/* Progress bar */}
          <div className="w-full mb-8" style={{ height: '3px', backgroundColor: '#ecdfd0' }}>
            <div
              className="h-full transition-all duration-300"
              style={{ width: `${progress}%`, backgroundColor: '#c8824a' }}
            />
          </div>

          <p className="text-xs mb-3 uppercase tracking-widest" style={{ color: '#9a7355', fontFamily: 'DM Sans, sans-serif' }}>
            Question {currentQuestion + 1} of {questions.length}
          </p>

          <h2 className="text-2xl font-medium mb-8" style={{ fontFamily: 'Lora, serif', color: '#3d2b1a' }}>
            {q.text}
          </h2>

          <div style={{ borderTop: '1px solid #ecdfd0' }}>
            {q.options.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setSelected(opt.key)}
                className="w-full text-left py-4 flex items-center gap-3 transition-colors"
                style={{
                  borderBottom: '1px solid #ecdfd0',
                  fontFamily: 'DM Sans, sans-serif',
                  color: selected === opt.key ? '#c8824a' : '#3d2b1a',
                  backgroundColor: 'transparent',
                }}
              >
                <span
                  className="flex-shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                  style={{
                    borderColor: selected === opt.key ? '#c8824a' : '#9a7355',
                  }}
                >
                  {selected === opt.key && (
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#c8824a' }} />
                  )}
                </span>
                {opt.label}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <button
              onClick={handleNext}
              disabled={!selected}
              className="px-10 py-3 text-white font-medium text-base disabled:opacity-40"
              style={{ backgroundColor: '#c8824a', fontFamily: 'DM Sans, sans-serif' }}
            >
              {currentQuestion < questions.length - 1 ? 'Next' : 'See Results'}
            </button>
          </div>
        </div>
      </main>
    )
  }

  // Results screen
  const results = getResults()
  const top = results[0]
  const p = personalities[top.key]
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full">
        <h2
          className="text-sm uppercase tracking-widest mb-2"
          style={{ color: '#9a7355', fontFamily: 'DM Sans, sans-serif' }}
        >
          Your coffee personality
        </h2>
        <h1 className="text-3xl font-semibold mb-8" style={{ fontFamily: 'Lora, serif', color: '#3d2b1a' }}>
          {p.name}
        </h1>

        <div className="p-5" style={{ backgroundColor: '#fffaf4', border: '1px solid #ecdfd0' }}>
          <div className="relative w-full h-56 mb-5 overflow-hidden">
            <Image src={p.image} alt={p.coffee} fill className="object-cover" />
          </div>
          <p className="text-base font-medium mb-1" style={{ color: '#c8824a', fontFamily: 'DM Sans, sans-serif' }}>{p.coffee}</p>
          <p className="text-base italic" style={{ color: '#9a7355', fontFamily: 'DM Sans, sans-serif' }}>&ldquo;{p.tagline}&rdquo;</p>
        </div>

        <div className="mt-10">
          <button
            onClick={startQuiz}
            className="px-10 py-3 text-white font-medium text-base"
            style={{ backgroundColor: '#c8824a', fontFamily: 'DM Sans, sans-serif' }}
          >
            Retake Quiz
          </button>
        </div>
      </div>
    </main>
  )
}
