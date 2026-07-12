import React from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function SearchBar() {
  const { query, setQuery } = useApp()

  return (
    <div className="relative w-full">
      <label htmlFor="search" className="sr-only">Search by name, city, or location</label>
      <input
        id="search"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by property name, city, or location…"
        className="w-full h-13 py-3.5 pl-11 pr-4 rounded-full card-surface font-body text-sm placeholder:text-ledger-navy/40 dark:placeholder:text-ledger-bg/40 focus:outline-none focus:ring-2 focus:ring-ledger-gold/40"
      />
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ledger-navy/50 dark:text-ledger-bg/50"
        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
      </svg>
      {query && (
        <button
          onClick={() => setQuery('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-ledger-navy/40 dark:text-ledger-bg/40 hover:text-ledger-gold text-sm"
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  )
}
