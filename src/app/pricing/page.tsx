'use client'

import { Check, Sparkles, Star, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    description: 'Get a taste of ancient wisdom',
    features: [
      'Your zodiac sign & traits',
      'Basic personality profile',
      'Love compatibility check',
      'Limited daily fortune',
    ],
    cta: 'Try Now',
    href: '/zodiac',
    featured: false,
  },
  {
    name: 'Premium',
    price: '$9.99',
    period: '/month',
    description: 'Full access to your destiny',
    features: [
      'Everything in Starter',
      'Complete Ba Zi reading',
      'Daily personalized fortune',
      'Unlimited love matches',
      'Career & life path guidance',
      'Monthly lucky predictions',
    ],
    cta: 'Subscribe',
    href: '#',
    featured: true,
  },
  {
    name: 'Pro',
    price: '$19.99',
    period: '/month',
    description: 'The complete mystic experience',
    features: [
      'Everything in Premium',
      'Weekly detailed horoscope',
      'Feng Shui guidance',
      'Personalized blessing PDFs',
      'Email oracle — ask 3 questions/month',
      'Priority new content access',
    ],
    cta: 'Go Pro',
    href: '#',
    featured: false,
  },
]

export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full text-xs tracking-widest uppercase mb-4">
          <Star size={14} /> Unlock the Full Experience
        </div>
        <h1 className="font-serif text-3xl md:text-5xl text-ink mb-4">
          Choose Your Path
        </h1>
        <p className="text-ink/50 max-w-lg mx-auto">
          The first reading is on us. Subscribe for the full journey.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-xl p-6 md:p-8 ${
              plan.featured
                ? 'bg-ink text-parchment mystic-glow ring-2 ring-gold scale-105 md:scale-110'
                : 'bg-white mystic-glow'
            }`}
          >
            {plan.featured && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-ink text-xs px-4 py-1 rounded-full tracking-widest uppercase font-medium">
                Most Popular
              </div>
            )}

            <div className={`mb-6 ${plan.featured ? 'text-parchment' : 'text-ink'}`}>
              <h2 className="font-serif text-xl mb-1">{plan.name}</h2>
              <div className="flex items-baseline gap-1 mt-3">
                <span className="text-3xl font-serif">{plan.price}</span>
                {plan.period && <span className="text-sm opacity-60">{plan.period}</span>}
              </div>
              <p className={`text-sm mt-2 ${plan.featured ? 'text-parchment/60' : 'text-ink/50'}`}>
                {plan.description}
              </p>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-start gap-3 text-sm ${
                  plan.featured ? 'text-parchment/80' : 'text-ink/70'
                }`}>
                  <Check size={16} className={`mt-0.5 shrink-0 ${
                    plan.featured ? 'text-gold-light' : 'text-jade'
                  }`} />
                  {f}
                </li>
              ))}
            </ul>

            {plan.featured ? (
              <button
                disabled
                className="w-full bg-gold text-ink py-3 rounded-lg text-sm tracking-wide font-medium opacity-50 cursor-not-allowed"
              >
                {plan.cta} — Coming Soon
              </button>
            ) : (
              <Link
                href={plan.href}
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm tracking-wide transition-colors ${
                  plan.featured
                    ? 'bg-white/10 text-parchment hover:bg-white/20'
                    : 'bg-red-primary text-white hover:bg-red-dark'
                }`}
              >
                {plan.cta} <ArrowRight size={16} />
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <div className="pattern-divider max-w-xs mx-auto mb-6" />
        <p className="text-xs text-ink/40 tracking-wider max-w-md mx-auto">
          All subscriptions are billed monthly. Cancel anytime.
          Powered by Stripe for secure payments.
        </p>
      </div>
    </div>
  )
}
