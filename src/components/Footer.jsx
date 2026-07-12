import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-ledger-line dark:border-ledger-lineDark mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <span className="font-display text-lg italic">
            Estate<span className="text-ledger-gold not-italic">Ledger</span>
          </span>
          <p className="text-xs text-ledger-navy/55 dark:text-ledger-bg/55 mt-3 max-w-xs">
            A tidy record of homes, offices, and plots on the market — built as a
            technical assessment project.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-3">Browse</p>
          <ul className="text-sm space-y-2 text-ledger-navy/70 dark:text-ledger-bg/70">
            <li>Apartments</li>
            <li>Villas</li>
            <li>Independent Houses</li>
            <li>Commercial</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Contact</p>
          <ul className="text-sm space-y-2 text-ledger-navy/70 dark:text-ledger-bg/70">
            <li>mani@estateledger.com</li>
            <li>+91 70328 85222</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ledger-line dark:border-ledger-lineDark py-5 text-center text-xs text-ledger-navy/45 dark:text-ledger-bg/45">
        © {new Date().getFullYear()} Estate Ledger. All data shown is sample content.
      </div>
    </footer>
  )
}
