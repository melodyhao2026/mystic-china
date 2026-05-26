'use client'

import { useState } from 'react'
import { getZodiacSignByDate, getLoveMatchScore, ZODIAC_TRAITS } from '@/lib/chinese-zodiac'
import { Heart, Sparkles } from 'lucide-react'

export default function LoveMatchPage() {
  const [p1, setP1] = useState({ year: '', month: '', day: '' })
  const [p2, setP2] = useState({ year: '', month: '', day: '' })
  const [match, setMatch] = useState<{
    s1: string; e1: string; s2: string; e2: string
    score: number
  } | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const y1 = parseInt(p1.year); const m1 = parseInt(p1.month); const d1 = parseInt(p1.day)
    const y2 = parseInt(p2.year); const m2 = parseInt(p2.month); const d2 = parseInt(p2.day)
    if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return

    const sign1 = getZodiacSignByDate(y1, m1, d1)
    const sign2 = getZodiacSignByDate(y2, m2, d2)
    const score = getLoveMatchScore(sign1.animal, sign2.animal)

    setMatch({ s1: sign1.animal, e1: sign1.emoji, s2: sign2.animal, e2: sign2.emoji, score })
  }

  function PersonForm({ label, state, setState }: {
    label: string
    state: typeof p1
    setState: (v: typeof p1) => void
  }) {
    return (
      <div className="bg-white mystic-glow rounded-xl p-6">
        <p className="text-sm text-ink/50 mb-4 tracking-wide uppercase">{label}</p>
        <div className="flex gap-2">
          <select
            value={state.month}
            onChange={(e) => setState({ ...state, month: e.target.value })}
            className="flex-1 bg-parchment border border-gold/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-gold"
          >
            <option value="">M</option>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>
          <select
            value={state.day}
            onChange={(e) => setState({ ...state, day: e.target.value })}
            className="flex-1 bg-parchment border border-gold/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-gold"
          >
            <option value="">D</option>
            {Array.from({ length: 31 }, (_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>
          <input
            type="number" placeholder="Year"
            value={state.year}
            onChange={(e) => setState({ ...state, year: e.target.value.slice(0, 4) })}
            className="flex-[1.5] bg-parchment border border-gold/20 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-gold"
          />
        </div>
      </div>
    )
  }

  function getScoreLabel(score: number): string {
    if (score >= 85) return 'Destined Match 🔥'
    if (score >= 70) return 'Strong Connection 💫'
    if (score >= 55) return 'Good Chemistry ✨'
    if (score >= 40) return 'Needs Work 🌙'
    return 'Challenging ⚡'
  }

  function getScoreColor(score: number): string {
    if (score >= 85) return 'text-red-primary'
    if (score >= 70) return 'text-gold'
    if (score >= 55) return 'text-jade'
    return 'text-ink/40'
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <div className="text-center mb-10">
        <h1 className="font-serif text-3xl md:text-5xl text-ink mb-4">Love Compatibility</h1>
        <p className="text-ink/50 max-w-lg mx-auto">
          Discover the cosmic connection between two zodiac signs.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 mb-12">
        <div className="grid sm:grid-cols-2 gap-4">
          <PersonForm label="Person One" state={p1} setState={setP1} />
          <PersonForm label="Person Two" state={p2} setState={setP2} />
        </div>
        <div className="text-center">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-red-primary text-white px-8 py-3.5 rounded-lg text-sm tracking-wide hover:bg-red-dark transition-colors"
          >
            <Heart size={16} />
            Check Compatibility
          </button>
        </div>
      </form>

      {match && (
        <div className="animate-fade-in-up space-y-6">
          <div className="bg-white mystic-glow rounded-xl p-8 md:p-12 text-center">
            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="text-center">
                <div className="text-5xl mb-2">{match.e1}</div>
                <p className="text-sm font-medium text-ink">{match.s1}</p>
              </div>
              <div className="text-3xl text-gold animate-float"><Heart size={32} /></div>
              <div className="text-center">
                <div className="text-5xl mb-2">{match.e2}</div>
                <p className="text-sm font-medium text-ink">{match.s2}</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="text-5xl font-serif mb-2">{match.score}%</div>
              <p className={`text-sm tracking-wide uppercase ${getScoreColor(match.score)}`}>
                {getScoreLabel(match.score)}
              </p>
            </div>

            {/* Score bar */}
            <div className="max-w-xs mx-auto bg-parchment rounded-full h-2 mb-8">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-red-primary via-gold to-red-dark transition-all duration-1000"
                style={{ width: `${match.score}%` }}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-parchment rounded-lg p-4 text-left">
                <p className="text-xs text-ink/40 uppercase tracking-wide mb-1">{match.s1}</p>
                <p className="text-sm text-ink">{ZODIAC_TRAITS[match.s1]?.description}</p>
              </div>
              <div className="bg-parchment rounded-lg p-4 text-left">
                <p className="text-xs text-ink/40 uppercase tracking-wide mb-1">{match.s2}</p>
                <p className="text-sm text-ink">{ZODIAC_TRAITS[match.s2]?.description}</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gold/5 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles size={16} className="text-gold" />
                <p className="text-sm text-ink/70">
                  {match.score >= 70
                    ? 'These two signs share a powerful cosmic bond. The universe smiles upon your connection.'
                    : match.score >= 50
                    ? 'A balanced pairing with room for growth. Different energies can complement each other beautifully.'
                    : 'Opposites attract, but this match requires patience and understanding from both sides.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
