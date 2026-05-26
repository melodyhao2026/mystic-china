'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Sparkles, Heart, Star, ArrowRight, Moon, Sun } from 'lucide-react'
import { getZodiacSignByDate, getZodiacSign, ZODIAC_TRAITS } from '@/lib/chinese-zodiac'

export default function HomePage() {
  const [year, setYear] = useState('')
  const [month, setMonth] = useState('')
  const [day, setDay] = useState('')
  const [result, setResult] = useState<{ animal: string; emoji: string; traits: typeof ZODIAC_TRAITS[string] } | null>(null)

  function handleQuickRead(e: React.FormEvent) {
    e.preventDefault()
    const y = parseInt(year)
    const m = parseInt(month)
    const d = parseInt(day)
    if (!y || !m || !d) return

    const sign = getZodiacSignByDate(y, m, d)
    const traits = ZODIAC_TRAITS[sign.animal]
    setResult({ animal: sign.animal, emoji: sign.emoji, traits })
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-gold animate-float" />
          <div className="absolute top-40 right-[15%] w-20 h-20 rounded-full bg-red-primary animate-float-delayed" />
          <div className="absolute bottom-32 left-[30%] w-16 h-16 rounded-full bg-gold animate-float" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full text-xs tracking-widest uppercase mb-6">
              <Star size={14} /> Ancient Chinese Wisdom
            </div>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-ink leading-tight mb-6">
              Discover the <span className="text-red-primary">Mystic</span> Wisdom<br />
              of the East
            </h1>
            <p className="text-lg md:text-xl text-ink/60 max-w-xl mx-auto mb-10 leading-relaxed">
              For thousands of years, the Chinese zodiac has guided emperors, generals, and seekers.
              Unlock the secrets written in your birth year.
            </p>

            {/* Quick read form */}
            <form onSubmit={handleQuickRead} className="max-w-md mx-auto">
              <div className="bg-white mystic-glow rounded-xl p-6 mb-6">
                <p className="text-sm text-ink/50 mb-4 tracking-wide uppercase">Enter your birth date</p>
                <div className="flex gap-3 mb-4">
                  <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="flex-1 bg-parchment border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="">Month</option>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                  <select
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    className="flex-1 bg-parchment border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-gold transition-colors"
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
                    className="flex-[1.5] bg-parchment border border-gold/20 rounded-lg px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-primary text-white py-3 rounded-lg text-sm tracking-wide hover:bg-red-dark transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} />
                  Reveal Your Zodiac Sign
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Quick result */}
        {result && (
          <div className="max-w-md mx-auto px-4 pb-20 animate-fade-in-up">
            <div className="bg-white mystic-glow rounded-xl p-8 text-center">
              <div className="text-6xl mb-4 animate-stamp">{result.emoji}</div>
              <span className="inline-block bg-red-primary/10 text-red-primary text-xs px-3 py-1 rounded-full tracking-widest uppercase mb-3">
                Year of the {result.animal}
              </span>
              <h2 className="font-serif text-2xl text-ink mb-2">You are a {result.animal}</h2>
              <p className="text-sm text-ink/60 mb-6">{result.traits.description}</p>
              <div className="grid grid-cols-2 gap-3 text-left mb-6">
                <div className="bg-parchment rounded-lg p-3">
                  <p className="text-xs text-ink/40 uppercase tracking-wide">Element</p>
                  <p className="text-sm font-medium text-ink">{result.traits.element}</p>
                </div>
                <div className="bg-parchment rounded-lg p-3">
                  <p className="text-xs text-ink/40 uppercase tracking-wide">Lucky Number</p>
                  <p className="text-sm font-medium text-ink">{result.traits.lucky.number}</p>
                </div>
                <div className="bg-parchment rounded-lg p-3">
                  <p className="text-xs text-ink/40 uppercase tracking-wide">Lucky Color</p>
                  <p className="text-sm font-medium text-ink">{result.traits.lucky.color}</p>
                </div>
                <div className="bg-parchment rounded-lg p-3">
                  <p className="text-xs text-ink/40 uppercase tracking-wide">Best Match</p>
                  <p className="text-sm font-medium text-ink">{result.traits.bestMatch.join(', ')}</p>
                </div>
              </div>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 bg-gold/10 text-gold px-6 py-3 rounded-lg text-sm tracking-wide hover:bg-gold/20 transition-colors"
              >
                Get Your Full Reading <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}

        {/* If no result yet, show the zodiac signs grid */}
        {!result && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
            <div className="text-center mb-8">
              <div className="pattern-divider mx-auto max-w-xs mb-4" />
              <p className="text-xs text-ink/40 tracking-widest uppercase">The 12 Animals of the Chinese Zodiac</p>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
              {[
                ['Rat 🐀', 'Ox 🐂', 'Tiger 🐅', 'Rabbit 🐇'],
                ['Dragon 🐉', 'Snake 🐍', 'Horse 🐎', 'Goat 🐐'],
                ['Monkey 🐒', 'Rooster 🐓', 'Dog 🐕', 'Pig 🐖'],
              ].flat().map((item) => (
                <div key={item} className="bg-white/60 mystic-glow rounded-lg p-4 text-center hover:bg-white transition-all hover:-translate-y-0.5 cursor-default">
                  <span className="text-xl">{item.split(' ')[1]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Features */}
      <section className="bg-white/50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-ink mb-4">What the Stars Reveal</h2>
            <p className="text-ink/50 max-w-xl mx-auto">Your complete guide to the wisdom of the East</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Moon size={24} />,
                title: 'Ba Zi Reading',
                desc: 'The Four Pillars of Destiny — your life mapped through the Heavenly Stems and Earthly Branches.',
                price: 'Free',
              },
              {
                icon: <Heart size={24} />,
                title: 'Love Compatibility',
                desc: 'Which signs match your energy? Find your perfect zodiac partner.',
                price: 'Premium',
              },
              {
                icon: <Sun size={24} />,
                title: 'Daily Fortune',
                desc: 'Personalized horoscopes updated every day. Know what the universe has in store.',
                price: 'Premium',
              },
            ].map((f) => (
              <div key={f.title} className="bg-white mystic-glow rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/10 text-gold mb-4">
                  {f.icon}
                </div>
                <h3 className="font-serif text-xl text-ink mb-3">{f.title}</h3>
                <p className="text-sm text-ink/60 mb-4">{f.desc}</p>
                <span className={`text-xs px-3 py-1 rounded-full tracking-wider uppercase ${
                  f.price === 'Free' ? 'bg-jade/10 text-jade' : 'bg-red-primary/10 text-red-primary'
                }`}>
                  {f.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/5 to-transparent" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative">
          <div className="text-4xl mb-6">☯</div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink mb-4">
            The Universe Has a Plan for You
          </h2>
          <p className="text-ink/60 mb-10 max-w-lg mx-auto">
            Subscribe for full readings, daily fortunes, and deeper insights into your destiny.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 bg-red-primary text-white px-8 py-3.5 rounded-lg text-base tracking-wide hover:bg-red-dark transition-colors"
          >
            Start Your Journey <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
