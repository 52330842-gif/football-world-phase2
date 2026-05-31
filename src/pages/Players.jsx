import { useState, useMemo } from 'react'
import PageHeader from '../components/PageHeader'
import PlayerCard from '../components/PlayerCard'
import { players } from '../data/players'

export default function Players() {
  const [search, setSearch] = useState('')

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
            <p className="text-sm text-pitch-200/70">
              Showing <span className="font-semibold text-white">{filtered.length}</span> of {players.length} players
            </p>
            <div className="relative w-full sm:max-w-xs">
              <svg
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="search"
                placeholder="Search players, team, position..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="glass-card rounded-2xl py-16 text-center">
              <p className="text-lg font-semibold text-white">No players found</p>
              <p className="mt-2 text-sm text-pitch-200/70">Try a different search term.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((player, i) => (
                <div key={player.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
                  <PlayerCard player={player} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
