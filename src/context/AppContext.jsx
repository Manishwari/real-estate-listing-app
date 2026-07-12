import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import properties from '../data/properties.json'

const AppContext = createContext(null)

const FAVORITES_KEY = 'estateLedger.favorites'
const RECENT_KEY = 'estateLedger.recentlyViewed'
const THEME_KEY = 'estateLedger.theme'

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }) {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({
    type: 'All',
    priceRange: 'All',
    bedrooms: 'All',
    city: 'All',
  })
  const [sortBy, setSortBy] = useState('newest')
  const [favorites, setFavorites] = useState(() => loadJSON(FAVORITES_KEY, []))
  const [recentlyViewed, setRecentlyViewed] = useState(() => loadJSON(RECENT_KEY, []))
  const [isDark, setIsDark] = useState(() => loadJSON(THEME_KEY, false))

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed))
  }, [recentlyViewed])

  useEffect(() => {
    localStorage.setItem(THEME_KEY, JSON.stringify(isDark))
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  const markViewed = (id) => {
    setRecentlyViewed((prev) => [id, ...prev.filter((v) => v !== id)].slice(0, 6))
  }

  const cities = useMemo(() => ['All', ...new Set(properties.map((p) => p.city))], [])
  const types = useMemo(() => ['All', ...new Set(properties.map((p) => p.type))], [])

  const filteredProperties = useMemo(() => {
    let list = [...properties]

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      )
    }

    if (filters.type !== 'All') {
      list = list.filter((p) => p.type === filters.type)
    }

    if (filters.city !== 'All') {
      list = list.filter((p) => p.city === filters.city)
    }

    if (filters.bedrooms !== 'All') {
      const n = parseInt(filters.bedrooms, 10)
      list = list.filter((p) => (n === 4 ? p.bedrooms >= 4 : p.bedrooms === n))
    }

    if (filters.priceRange !== 'All') {
      list = list.filter((p) => {
        if (filters.priceRange === 'under50l') return p.price < 5000000
        if (filters.priceRange === '50lto1cr') return p.price >= 5000000 && p.price <= 10000000
        if (filters.priceRange === 'above1cr') return p.price > 10000000
        return true
      })
    }

    switch (sortBy) {
      case 'priceLowHigh':
        list.sort((a, b) => a.price - b.price)
        break
      case 'priceHighLow':
        list.sort((a, b) => b.price - a.price)
        break
      case 'newest':
      default:
        list.sort((a, b) => new Date(b.listedOn) - new Date(a.listedOn))
    }

    return list
  }, [query, filters, sortBy])

  const value = {
    properties,
    query,
    setQuery,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    filteredProperties,
    cities,
    types,
    favorites,
    toggleFavorite,
    recentlyViewed,
    markViewed,
    isDark,
    setIsDark,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
