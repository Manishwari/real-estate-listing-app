import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-32 text-center">
      <p className="font-mono text-ledger-gold text-sm mb-4">404</p>
      <h1 className="font-display text-3xl sm:text-4xl mb-4">This page isn't in the ledger</h1>
      <p className="text-sm text-ledger-navy/60 dark:text-ledger-bg/60 mb-8">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link
        to="/"
        className="inline-flex rounded-full bg-ledger-navy dark:bg-ledger-gold text-white dark:text-ledger-navy font-medium px-6 py-3 text-sm hover:opacity-90 transition-opacity"
      >
        Back to Listings
      </Link>
    </div>
  )
}
