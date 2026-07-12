import React, { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Filters from '../components/Filters.jsx'
import PropertyGrid from '../components/PropertyGrid.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function Home() {
  const { filteredProperties, favorites, properties, setFilters, setQuery } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()
  const favoritesOnly = searchParams.get('favorites') === '1'

  const list = useMemo(() => {
    if (!favoritesOnly) return filteredProperties
    return filteredProperties.filter((p) => favorites.includes(p.id))
  }, [favoritesOnly, filteredProperties, favorites])

  const clearFilters = () => {
    setFilters({ type: 'All', priceRange: 'All', bedrooms: 'All', city: 'All' })
    setQuery('')
    if (favoritesOnly) setSearchParams({})
  }

  return (
    <>
      <Hero resultCount={properties.length} />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 -mt-8 sm:-mt-10 relative z-10">
        <div className="card-surface rounded-2xl p-4 sm:p-5 shadow-sm">
          <SearchBar />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-6">
        <Filters />
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-8 mb-24">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-ledger-navy/60 dark:text-ledger-bg/60">
            {favoritesOnly ? (
              <>Showing <strong className="text-ledger-navy dark:text-ledger-bg">{list.length}</strong> favorited {list.length === 1 ? 'property' : 'properties'}</>
            ) : (
              <>Showing <strong className="text-ledger-navy dark:text-ledger-bg">{list.length}</strong> of {properties.length} properties</>
            )}
          </p>
          {favoritesOnly && (
            <button
              onClick={() => setSearchParams({})}
              className="text-xs font-medium text-ledger-gold hover:underline"
            >
              ← Back to all listings
            </button>
          )}
        </div>
        <PropertyGrid properties={list} onClearFilters={clearFilters} />
      </section>
    </>
  )
}
