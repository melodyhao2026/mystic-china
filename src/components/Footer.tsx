export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink text-parchment/60 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">☯</span>
            <span className="font-serif text-sm tracking-wider">
              Mystic <span className="text-gold-light">Orient</span>
            </span>
          </div>
          <div className="flex gap-6 text-xs tracking-wide uppercase">
            <span>© 2026 Mystic Orient</span>
            <button className="hover:text-parchment transition-colors">Privacy</button>
            <button className="hover:text-parchment transition-colors">Terms</button>
          </div>
          <p className="text-xs text-parchment/40">
            Ancient wisdom for the modern soul. 𓆃
          </p>
        </div>
      </div>
    </footer>
  )
}
