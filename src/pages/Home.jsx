import { Link } from 'react-router-dom'
import { teams } from '../data/teams'
import { players } from '../data/players'
import { matches } from '../data/matches'

const stats = [
  { label: 'Top Teams', value: teams.length, suffix: '+' },
  { label: 'Star Players', value: players.length, suffix: '' },
  { label: 'Upcoming Matches', value: matches.length, suffix: '' },
  { label: 'Leagues Covered', value: 5, suffix: '' },
]

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=1600&q=80)',
          }}
        />
        <div className="hero-gradient relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-7xl animate-fade-up">
            <span className="mb-6 inline-block rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-400">
              Welcome to Football World
            </span>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
              Discover the{' '}
              <span className="text-gradient">Beautiful Game</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pitch-100/80 md:text-xl">
              Explore elite football teams, legendary players, and upcoming match schedules — all in one modern, responsive web app.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/teams" className="btn-primary">
                Browse Teams
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/matches" className="btn-outline">
                View Matches
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-6 text-center animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <p className="text-3xl font-extrabold text-gold-400 md:text-4xl">
                {stat.value}{stat.suffix}
              </p>
              <p className="mt-2 text-sm font-medium text-pitch-200/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="section-title">Featured Teams</h2>
              <p className="section-subtitle">Europe&apos;s most iconic clubs</p>
            </div>
            <Link to="/teams" className="text-sm font-semibold text-pitch-300 hover:text-gold-400 transition-colors">
              View all teams →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {teams.slice(0, 5).map((team) => (
              <div key={team.id} className="glass-card group rounded-2xl p-5 text-center transition-all hover:-translate-y-1 hover:border-pitch-400/30">
                <img
                  src={team.image}
                  alt={team.name}
                  className="mx-auto h-20 w-20 object-contain transition-transform group-hover:scale-110"
                />
                <p className="mt-3 text-sm font-bold text-white">{team.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h2 className="section-title">Upcoming Matches</h2>
            <p className="section-subtitle">Don&apos;t miss the next big fixtures</p>
          </div>
          <div className="glass-card overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="border-b border-white/10 bg-pitch-700/40">
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-pitch-200">Team 1</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-pitch-200">VS</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-pitch-200">Team 2</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-pitch-200">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.slice(0, 3).map((match) => (
                    <tr key={match.id} className="border-b border-white/5 transition-colors hover:bg-white/5">
                      <td className="px-6 py-4 font-semibold text-white">{match.team1}</td>
                      <td className="px-6 py-4 text-center text-xs font-bold text-gold-400">VS</td>
                      <td className="px-6 py-4 font-semibold text-white">{match.team2}</td>
                      <td className="px-6 py-4 text-pitch-200">{match.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-white/10 px-6 py-4 text-center">
              <Link to="/matches" className="text-sm font-semibold text-pitch-300 hover:text-gold-400 transition-colors">
                See full schedule →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
