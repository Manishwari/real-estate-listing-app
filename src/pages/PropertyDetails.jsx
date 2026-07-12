import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

function formatPrice(price) {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`
  return `₹${price.toLocaleString('en-IN')}`
}

export default function PropertyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { properties, favorites, toggleFavorite, markViewed } = useApp()
  const property = properties.find((p) => p.id === id)
  const [activeImage, setActiveImage] = useState(0)
  const [toast, setToast] = useState(false)

  useEffect(() => {
    if (property) markViewed(property.id)
    window.scrollTo(0, 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  if (!property) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-24 text-center">
        <h2 className="font-display text-2xl mb-3">We couldn't find that listing</h2>
        <p className="text-sm text-ledger-navy/60 dark:text-ledger-bg/60 mb-6">
          It may have been sold or the link is incorrect.
        </p>
        <Link to="/" className="text-ledger-gold font-medium hover:underline">
          ← Back to listings
        </Link>
      </div>
    )
  }

  const isFav = favorites.includes(property.id)

  const handleContact = () => {
    setToast(true)
    setTimeout(() => setToast(false), 2500)
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-ledger-navy/60 dark:text-ledger-bg/60 hover:text-ledger-gold mb-6 inline-flex items-center gap-1.5"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Gallery */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl overflow-hidden aspect-[4/3] card-surface">
            <img
              src={property.gallery[activeImage]}
              alt={`${property.name} view ${activeImage + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-3 mt-3">
            {property.gallery.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                  i === activeImage ? 'border-ledger-gold' : 'border-transparent'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2 flex flex-col">
          <span className="font-mono text-[11px] uppercase tracking-wide px-2.5 py-1 rounded-full bg-ledger-navy text-white w-fit">
            {property.type}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl mt-4">{property.name}</h1>
          <p className="text-sm text-ledger-navy/60 dark:text-ledger-bg/60 mt-2">{property.location}</p>
          <p className="font-mono text-2xl text-ledger-gold mt-4">{formatPrice(property.price)}</p>

          <div className="grid grid-cols-3 gap-3 mt-6 border-y border-ledger-line dark:border-ledger-lineDark py-5">
            <div>
              <p className="text-xs text-ledger-navy/50 dark:text-ledger-bg/50">Bedrooms</p>
              <p className="font-display text-lg mt-1">{property.bedrooms || '—'}</p>
            </div>
            <div>
              <p className="text-xs text-ledger-navy/50 dark:text-ledger-bg/50">Bathrooms</p>
              <p className="font-display text-lg mt-1">{property.bathrooms}</p>
            </div>
            <div>
              <p className="text-xs text-ledger-navy/50 dark:text-ledger-bg/50">Area</p>
              <p className="font-display text-lg mt-1">{property.area.toLocaleString('en-IN')} sq.ft.</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-ledger-navy/75 dark:text-ledger-bg/75 mt-6">
            {property.description}
          </p>

          <div className="mt-6">
            <p className="eyebrow mb-3">Amenities</p>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((a) => (
                <span
                  key={a}
                  className="text-xs px-3 py-1.5 rounded-full card-surface"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={handleContact}
              className="flex-1 rounded-full bg-ledger-navy dark:bg-ledger-gold text-white dark:text-ledger-navy font-medium py-3 text-sm hover:opacity-90 transition-opacity"
            >
              Contact Agent
            </button>
            <button
              onClick={() => toggleFavorite(property.id)}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${
                isFav ? 'border-ledger-coral bg-ledger-coral/10' : 'border-ledger-navy dark:border-ledger-bg'
              }`}
              aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg
                className={`w-5 h-5 ${isFav ? 'fill-ledger-coral stroke-ledger-coral' : 'fill-none stroke-current'}`}
                viewBox="0 0 24 24" strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7.5-4.7-10-9.3C.3 7.9 2.3 4 6 4c2.1 0 3.6 1.2 4.5 2.5C11.4 5.2 12.9 4 15 4c3.7 0 5.7 3.9 4 7.7C19.5 16.3 12 21 12 21z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-ledger-navy text-white text-sm px-5 py-3 rounded-full shadow-lg fade-up z-50">
          Agent notified — this is a UI-only demo action.
        </div>
      )}
    </div>
  )
}
