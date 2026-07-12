import React from 'react'
import { useApp } from '../context/AppContext.jsx'

const priceRanges = [
  { value: 'All', label: 'Any price' },
  { value: 'under50l', label: 'Under ₹50 Lakhs' },
  { value: '50lto1cr', label: '₹50 Lakhs – ₹1 Crore' },
  { value: 'above1cr', label: 'Above ₹1 Crore' },
]

const bedroomOptions = [
  { value: 'All', label: 'Any BHK' },
  { value: '1', label: '1 BHK' },
  { value: '2', label: '2 BHK' },
  { value: '3', label: '3 BHK' },
  { value: '4', label: '4+ BHK' },
]

const sortOptions = [
  { value: 'newest', label: 'Newest Listings' },
  { value: 'priceLowHigh', label: 'Price: Low to High' },
  { value: 'priceHighLow', label: 'Price: High to Low' },
]

function Select({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11px] font-mono uppercase tracking-wide text-ledger-navy/50 dark:text-ledger-bg/50">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="card-surface rounded-lg text-sm px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-ledger-gold/40 cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
    </div>
  )
}

export default function Filters() {
  const { filters, setFilters, sortBy, setSortBy, types, cities } = useApp()

  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }))

  const reset = () =>
    setFilters({ type: 'All', priceRange: 'All', bedrooms: 'All', city: 'All' })

  const activeCount = Object.values(filters).filter((v) => v !== 'All').length

  return (
    <div className="card-surface rounded-2xl p-5 sm:p-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <Select
          label="Property Type"
          value={filters.type}
          onChange={(v) => update('type', v)}
          options={types}
        />
        <Select
          label="Price Range"
          value={filters.priceRange}
          onChange={(v) => update('priceRange', v)}
          options={priceRanges}
        />
        <Select
          label="Bedrooms"
          value={filters.bedrooms}
          onChange={(v) => update('bedrooms', v)}
          options={bedroomOptions}
        />
        <Select
          label="City"
          value={filters.city}
          onChange={(v) => update('city', v)}
          options={cities}
        />
        <Select
          label="Sort By"
          value={sortBy}
          onChange={setSortBy}
          options={sortOptions}
        />
      </div>

      {activeCount > 0 && (
        <div className="mt-4 flex items-center gap-3">
          <span className="text-xs text-ledger-navy/50 dark:text-ledger-bg/50">
            {activeCount} filter{activeCount > 1 ? 's' : ''} applied
          </span>
          <button
            onClick={reset}
            className="text-xs font-medium text-ledger-coral hover:underline"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  )
}
