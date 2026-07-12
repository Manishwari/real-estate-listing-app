import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function Navbar() {
  const { favorites, isDark, setIsDark } = useApp()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-40 border-b border-ledger-line dark:border-ledger-lineDark bg-ledger-bg/90 dark:bg-ledger-bgDark/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-display text-xl italic text-ledger-navy dark:text-ledger-bg">
            Estate<span className="text-ledger-gold not-italic">Ledger</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm">
          <Link to="/" className="hover:text-ledger-gold transition-colors">Listings</Link>
          <button
            onClick={() => navigate('/?favorites=1')}
            className="hover:text-ledger-gold transition-colors flex items-center gap-1.5"
          >
            Favorites
            {favorites.length > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 text-[11px] rounded-full bg-ledger-gold text-white">
                {favorites.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark mode"
            className="w-9 h-9 rounded-full border border-ledger-line dark:border-ledger-lineDark flex items-center justify-center hover:border-ledger-gold transition-colors"
          >
            {isDark ? '☀' : '☾'}
          </button>
        </nav>

        <button
          className="md:hidden w-9 h-9 flex items-center justify-center"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className="block w-5 h-0.5 bg-current" />
            <span className="block w-5 h-0.5 bg-current" />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ledger-line dark:border-ledger-lineDark px-5 py-4 flex flex-col gap-4 fade-up">
          <Link to="/" onClick={() => setOpen(false)}>Listings</Link>
          <button
            className="text-left"
            onClick={() => {
              setOpen(false)
              navigate('/?favorites=1')
            }}
          >
            Favorites ({favorites.length})
          </button>
          <button className="text-left" onClick={() => setIsDark(!isDark)}>
            {isDark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      )}
    </header>
  )
}
