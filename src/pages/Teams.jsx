import { useState, useMemo, useCallback } from 'react'
import PageHeader from '../components/PageHeader'
import TeamCard from '../components/TeamCard'
import SearchBar from '../components/SearchBar'
import LazyCard from '../components/LazyCard'
import { teams } from '../data/teams'

export default function Teams() {
  const [search, setSearch] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = useCallback((value) => setSearch(value), [])
  const handleSearchingChange = useCallback((pending) => setIsSearching(pending), [])

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim()
    if (!query) return teams
    return teams.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.country.toLowerCase().includes(query) ||
        t.league.toLowerCase().includes(query)
    )
  }, [search])

  return (
    <>
      <PageHeader
        badge="Teams"
        title="Top Football Teams"
        subtitle="Explore the world's most legendary clubs across Europe's top leagues."
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl animate-fade-up">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-pitch-200/70 transition-opacity duration-300">
              Showing{' '}
              <span className="font-semibold text-white">{filtered.length}</span> of{' '}
              {teams.length} teams
            </p>
            <SearchBar
              onSearch={handleSearch}
              onSearchingChange={handleSearchingChange}
              placeholder="Search teams, country, league..."
            />
          </div>

          {filtered.length === 0 ? (
            <div className="glass-card rounded-2xl py-16 text-center animate-fade-in">
              <p className="text-lg font-semibold text-white">No teams found</p>
              <p className="mt-2 text-sm text-pitch-200/70">Try a different search term.</p>
            </div>
          ) : (
            <div
              className={`search-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${
                isSearching ? 'search-grid-pending' : 'search-grid-ready'
              }`}
            >
              {filtered.map((team, i) => (
                <LazyCard key={team.id} className="h-full" style={{ animationDelay: `${i * 0.04}s` }}>
                  <TeamCard team={team} />
                </LazyCard>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
