import React from 'react'

export default function Hero({ resultCount }) {
  return (
  <section className="relative overflow-hidden border-b border-ledger-line dark:border-ledger-lineDark">
    <div className="absolute inset-0 bg-grain pointer-events-none" />
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
      <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] max-w-3xl">
          Every address,
          <br />
          <span className="italic text-ledger-gold">accounted for.</span>
        </h1>
        <p className="mt-6 max-w-xl text-ledger-navy/70 dark:text-ledger-bg/70 font-body text-base sm:text-lg">
          A running ledger of {resultCount} homes, offices, and plots currently on the market —
          search, filter, and compare without the noise.
        </p>
      </div>
    </section>
  )
}
