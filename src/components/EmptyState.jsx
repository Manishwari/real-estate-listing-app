import React from 'react'

export default function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <div className="col-span-full flex flex-col items-center text-center py-20 px-6">
      <div className="w-14 h-14 rounded-full border border-ledger-line dark:border-ledger-lineDark flex items-center justify-center mb-5">
        <svg className="w-6 h-6 text-ledger-navy/40 dark:text-ledger-bg/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
        </svg>
      </div>
      <h3 className="font-display text-xl mb-2">{title}</h3>
      <p className="text-sm text-ledger-navy/60 dark:text-ledger-bg/60 max-w-sm">{message}</p>
      {actionLabel && (
        <button
          onClick={onAction}
          className="mt-6 text-sm font-medium text-ledger-gold hover:underline"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
