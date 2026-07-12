import React, { useEffect, useState } from 'react'
import PropertyCard from './PropertyCard.jsx'
import SkeletonCard from './SkeletonCard.jsx'
import EmptyState from './EmptyState.jsx'
import { useApp } from '../context/AppContext.jsx'

const PAGE_SIZE = 8

export default function PropertyGrid({ properties, onClearFilters }) {
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [properties])

  useEffect(() => {
    setPage(1)
  }, [properties])

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div className="grid grid-cols-1">
        <EmptyState
          title="No properties match your search"
          message="Try widening your price range, clearing a filter, or searching a different city."
          actionLabel="Clear all filters"
          onAction={onClearFilters}
        />
      </div>
    )
  }

  const visible = properties.slice(0, page * PAGE_SIZE)
  const hasMore = visible.length < properties.length

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visible.map((p, i) => (
          <PropertyCard key={p.id} property={p} index={i % PAGE_SIZE} />
        ))}
      </div>
      {hasMore && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-6 py-3 rounded-full border border-ledger-navy dark:border-ledger-bg text-sm font-medium hover:bg-ledger-navy hover:text-white dark:hover:bg-ledger-bg dark:hover:text-ledger-navy transition-colors"
          >
            Load More ({properties.length - visible.length} remaining)
          </button>
        </div>
      )}
    </div>
  )
}
