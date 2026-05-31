import { useState, useMemo, useCallback } from 'react'
import PageHeader from '../components/PageHeader'
import PlayerCard from '../components/PlayerCard'
import SearchBar from '../components/SearchBar'
import LazyCard from '../components/LazyCard'
import { players } from '../data/players'

export default function Players() {
  const [search, setSearch] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = useCallback((value) => setSearch(value), [])
  const handleSearchingChange = useCallback((pending) => setIsSearching(pending), [])

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim()
    if (!query) return players
    return players.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.team.toLowerCase().includes(query) ||
        p.position.toLowerCase().includes(query)
    )
  }, [search])

  return (
    <>
      <PageHeader
        badge="Players"
        title="Top Players"
        subtitle="Meet the superstars who define modern football."
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl animate-fade-up">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-pitch-200/70 transition-opacity duration-300">
              Showing{' '}
              <span className="font-semibold text-white">{filtered.length}</span> of{' '}
              {players.length} players
            </p>
            <SearchBar
              onSearch={handleSearch}
              onSearchingChange={handleSearchingChange}
              placeholder="Search players, team, position..."
            />
          </div>

          {filtered.length === 0 ? (
            <div className="glass-card rounded-2xl py-16 text-center animate-fade-in">
              <p className="text-lg font-semibold text-white">No players found</p>
              <p className="mt-2 text-sm text-pitch-200/70">Try a different search term.</p>
            </div>
          ) : (
            <div
              className={`search-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 ${
                isSearching ? 'search-grid-pending' : 'search-grid-ready'
              }`}
            >
              {filtered.map((player, i) => (
                <LazyCard key={player.id} className="h-full" style={{ animationDelay: `${i * 0.05}s` }}>
                  <PlayerCard player={player} />
                </LazyCard>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
