'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/zodiac', label: 'Your Zodiac' },
    { href: '/love-match', label: 'Love Match' },
    { href: '/pricing', label: 'Subscribe' },
  ]

  return (
    <header className="border-b border-gold/20 bg-parchment/95 backdrop-blur-sm sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">☯</span>
          <span className="font-serif text-xl tracking-wider text-ink group-hover:text-red-primary transition-colors">
            Mystic <span className="text-red-primary">Orient</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm tracking-wide text-ink/70 hover:text-red-primary transition-colors uppercase"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/pricing"
            className="bg-red-primary text-white px-5 py-2 rounded text-sm tracking-wide hover:bg-red-dark transition-colors"
          >
            Get Your Reading
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-ink" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden border-t border-gold/20 px-4 py-4 space-y-3 bg-parchment">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-sm tracking-wide text-ink/70 hover:text-red-primary transition-colors uppercase py-1"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/pricing"
            onClick={() => setOpen(false)}
            className="block bg-red-primary text-white px-5 py-2 rounded text-sm tracking-wide text-center"
          >
            Get Your Reading
          </Link>
        </div>
      )}
    </header>
  )
}
