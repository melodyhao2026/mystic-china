'use client'

import { useState } from 'react'
import { getZodiacSignByDate, ZODIAC_TRAITS, getDailyFortune } from '@/lib/chinese-zodiac'
import { Sparkles, ArrowRight, Heart, Briefcase, Activity } from 'lucide-react'
import Link from 'next/link'

export default function ZodiacPage() {
  const [year, setYear] = useState('')
  const [month, setMonth] = useState('')
  const [day, setDay] = useState('')
  const [result, setResult] = useState<{
    animal: string
    emoji: string
    traits: typeof ZODIAC_TRAITS[string]
    fortune: ReturnType<typeof getDailyFortune>
  } | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const y = parseInt(year)
    const m = parseInt(month)
    const d = parseInt(day)
    if (!y || !m || !d) return

    const sign = getZodiacSignByDate(y, m, d)
    const traits = ZODIAC_TRAITS[sign.animal]
    const fortune = getDailyFortune(sign.animal)
    setResult({ animal: sign.animal, emoji: sign.emoji, traits, fortune })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <div className="text-center mb-10">
        <h1 className="font-serif text-3xl md:text-5xl text-ink mb-4">Your Chinese Zodiac</h1>
        <p className="text-ink/50 max-w-lg mx-auto">
          Enter your birth date and discover the animal that shapes your destiny.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-sm mx-auto mb-12">
        <div className="bg-white mystic-glow rounded-xl p-6">
          <p className="text-xs text-ink/40 uppercase tracking-wider mb-4">Your birth date</p>
          <div className="flex gap-3 mb-4">
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="flex-1 bg-parchment border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-gold"
            >
              <option value="">Month</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))}
            </select>
            <select
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="flex-1 bg-parchment border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-gold"
            >
              <option value="">Day</option>
              {Array.from({ length: 31 }, (_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Year"
              value={year}
              onChange={(e) => setYear(e.target.value.slice(0, 4))}
              className="flex-[1.5] bg-parchment border border-gold/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-red-primary text-white py-3 rounded-lg text-sm tracking-wide hover:bg-red-dark transition-colors flex items-center justify-center gap-2"
          >
            <Sparkles size={16} />
            Reveal My Sign
          </button>
        </div>
      </form>

      {result && (
        <div className="space-y-8 animate-fade-in-up">
          {/* Hero Card */}
          <div className="bg-white mystic-glow rounded-xl p-8 md:p-12 text-center">
            <div className="text-7xl mb-4 animate-stamp">{result.emoji}</div>
            <span className="inline-block bg-red-primary/10 text-red-primary text-xs px-4 py-1.5 rounded-full tracking-widest uppercase mb-4">
              Year of the {result.animal}
            </span>
            <h2 className="font-serif text-3xl text-ink mb-3">You are a {result.animal}</h2>
            <p className="text-ink/60 max-w-lg mx-auto">{result.traits.description}</p>
          </div>

          {/* Traits Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {result.traits.personality.map((trait) => (
              <div key={trait} className="bg-white/80 mystic-glow rounded-lg p-4 text-center">
                <p className="text-sm font-medium text-ink">{trait}</p>
              </div>
            ))}
          </div>

          {/* Lucky Info */}
          <div className="bg-white mystic-glow rounded-xl p-6 md:p-8">
            <h3 className="font-serif text-xl text-ink mb-4 text-center">Your Lucky Charms</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Number', value: result.traits.lucky.number },
                { label: 'Color', value: result.traits.lucky.color },
                { label: 'Flower', value: result.traits.lucky.flower },
                { label: 'Direction', value: result.traits.lucky.direction },
              ].map((item) => (
                <div key={item.label} className="bg-parchment rounded-lg p-4 text-center">
                  <p className="text-xs text-ink/40 uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-lg font-serif text-ink">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Career */}
          <div className="bg-white mystic-glow rounded-xl p-6 md:p-8">
            <h3 className="font-serif text-xl text-ink mb-3">Your Career Path</h3>
            <p className="text-ink/60">{result.traits.career}</p>
          </div>

          {/* Daily Fortune (preview) */}
          <div className="bg-white mystic-glow rounded-xl p-6 md:p-8">
            <h3 className="font-serif text-xl text-ink mb-6 text-center">Today&apos;s Fortune</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                { icon: <Sparkles size={16} />, label: 'Overall', text: result.fortune.overall },
                { icon: <Heart size={16} />, label: 'Love', text: result.fortune.love },
                { icon: <Briefcase size={16} />, label: 'Career', text: result.fortune.career },
                { icon: <Activity size={16} />, label: 'Health', text: result.fortune.health },
              ].map((f) => (
                <div key={f.label} className="bg-parchment rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gold">{f.icon}</span>
                    <span className="text-xs text-ink/40 uppercase tracking-wide">{f.label}</span>
                  </div>
                  <p className="text-sm text-ink">{f.text}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 bg-gold/10 text-gold px-6 py-3 rounded-lg text-sm tracking-wide hover:bg-gold/20 transition-colors"
              >
                Subscribe for Daily Updates <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Love Match */}
          <div className="bg-white mystic-glow rounded-xl p-6 md:p-8 text-center">
            <h3 className="font-serif text-xl text-ink mb-2">Your Best Matches</h3>
            <p className="text-ink/60 text-sm mb-4">
              Most compatible: {result.traits.bestMatch.join(', ')}
            </p>
            <Link
              href="/love-match"
              className="inline-flex items-center gap-2 bg-red-primary/10 text-red-primary px-6 py-3 rounded-lg text-sm tracking-wide hover:bg-red-primary/20 transition-colors"
            >
              <Heart size={16} /> Check Love Compatibility
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
