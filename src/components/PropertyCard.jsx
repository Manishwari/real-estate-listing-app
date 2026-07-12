import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

function formatPrice(price) {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`
  return `₹${price.toLocaleString('en-IN')}`
}

export default function PropertyCard({ property, index = 0 }) {
  const { favorites, toggleFavorite } = useApp()
  const isFav = favorites.includes(property.id)
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className="group card-surface rounded-2xl overflow-hidden flex flex-col fade-up"
      style={{ animationDelay: `${Math.min(index * 40, 300)}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ledger-line dark:bg-ledger-lineDark">
        {!loaded && <div className="absolute inset-0 animate-pulse bg-ledger-line dark:bg-ledger-lineDark" />}
        <img
          src={property.image}
          alt={property.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <span className="absolute top-3 left-3 font-mono text-[11px] uppercase tracking-wide px-2.5 py-1 rounded-full bg-ledger-navy/85 text-white">
          {property.type}
        </span>
        <button
          onClick={() => toggleFavorite(property.id)}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-ledger-navy/90 flex items-center justify-center transition-transform hover:scale-110"
        >
          <svg
            className={`w-4 h-4 ${isFav ? 'fill-ledger-coral stroke-ledger-coral' : 'fill-none stroke-ledger-navy dark:stroke-ledger-bg'}`}
            viewBox="0 0 24 24" strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7.5-4.7-10-9.3C.3 7.9 2.3 4 6 4c2.1 0 3.6 1.2 4.5 2.5C11.4 5.2 12.9 4 15 4c3.7 0 5.7 3.9 4 7.7C19.5 16.3 12 21 12 21z" />
          </svg>
        </button>
      </div>

      <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display text-lg leading-tight">{property.name}</h3>
          <p className="text-xs text-ledger-navy/55 dark:text-ledger-bg/55 mt-1">{property.location}</p>
        </div>

        <p className="font-mono text-lg text-ledger-gold">{formatPrice(property.price)}</p>

        <div className="flex items-center gap-4 text-xs text-ledger-navy/70 dark:text-ledger-bg/70 border-t border-ledger-line dark:border-ledger-lineDark pt-3">
          {property.bedrooms > 0 && <span>{property.bedrooms} Bed</span>}
          <span>{property.bathrooms} Bath</span>
          <span>{property.area.toLocaleString('en-IN')} sq.ft.</span>
        </div>

        <Link
          to={`/property/${property.id}`}
          className="mt-auto inline-flex items-center justify-center rounded-full border border-ledger-navy dark:border-ledger-bg text-sm font-medium py-2.5 hover:bg-ledger-navy hover:text-white dark:hover:bg-ledger-bg dark:hover:text-ledger-navy transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}
