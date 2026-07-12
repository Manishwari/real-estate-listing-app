import React from 'react'

export default function SkeletonCard() {
  return (
    <div className="card-surface rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-ledger-line dark:bg-ledger-lineDark" />
      <div className="p-5 space-y-3">
        <div className="h-4 w-3/4 bg-ledger-line dark:bg-ledger-lineDark rounded" />
        <div className="h-3 w-1/2 bg-ledger-line dark:bg-ledger-lineDark rounded" />
        <div className="h-4 w-1/3 bg-ledger-line dark:bg-ledger-lineDark rounded" />
        <div className="h-9 w-full bg-ledger-line dark:bg-ledger-lineDark rounded-full mt-2" />
      </div>
    </div>
  )
}
