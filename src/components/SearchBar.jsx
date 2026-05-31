import { useState, useEffect } from 'react'
import useDebounce from '../hooks/useDebounce'

export default function SearchBar({ onSearch, onSearchingChange, placeholder, delay = 300 }) {
  const [input, setInput] = useState('')
  const debouncedInput = useDebounce(input, delay)
  const isSearching = input !== debouncedInput

  useEffect(() => {
    onSearch(debouncedInput)
  }, [debouncedInput, onSearch])

  useEffect(() => {
    onSearchingChange?.(isSearching)
  }, [isSearching, onSearchingChange])

  return (
    <div className="relative w-full sm:max-w-sm">
      <svg
        className={`pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 transition-colors duration-300 ${
          isSearching ? 'text-pitch-400' : 'text-white/40'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>

      <input
        type="search"
        placeholder={placeholder}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className={`search-field transition-all duration-300 ${isSearching ? 'border-pitch-400/40' : ''}`}
        aria-busy={isSearching}
      />

      {isSearching && (
        <span className="pointer-events-none absolute right-3.5 top-1/2 z-10 -translate-y-1/2">
          <span className="block h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-pitch-400" />
        </span>
      )}
    </div>
  )
}
