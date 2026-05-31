import PageHeader from '../components/PageHeader'
import { matches } from '../data/matches'

export default function Matches() {
  return (
    <>
      <PageHeader
        badge="Schedule"
        title="Upcoming Matches"
        subtitle="Stay up to date with the biggest fixtures across Europe."
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl animate-fade-up">
          <div className="hidden md:block">
            <div className="glass-card overflow-hidden rounded-2xl">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 bg-pitch-700/40">
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-pitch-200">Team 1</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-pitch-200">VS</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-pitch-200">Team 2</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-pitch-200">Date</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-pitch-200">Time</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-pitch-200">Venue</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.map((match) => (
                    <tr key={match.id} className="border-b border-white/5 transition-colors hover:bg-white/5">
                      <td className="px-6 py-5 font-semibold text-white">{match.team1}</td>
                      <td className="px-6 py-5 text-center">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold-400/10 text-xs font-bold text-gold-400">
                          VS
                        </span>
                      </td>
                      <td className="px-6 py-5 font-semibold text-white">{match.team2}</td>
                      <td className="px-6 py-5 text-pitch-200">{match.date}</td>
                      <td className="px-6 py-5 text-pitch-200">{match.time}</td>
                      <td className="px-6 py-5 text-sm text-pitch-300/70">{match.venue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-4 md:hidden">
            {matches.map((match) => (
              <article key={match.id} className="glass-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex-1 text-right font-bold text-white">{match.team1}</p>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-400/10 text-xs font-bold text-gold-400">
                    VS
                  </span>
                  <p className="flex-1 font-bold text-white">{match.team2}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-4 text-sm text-pitch-200/80">
                  <span>📅 {match.date}</span>
                  <span>🕐 {match.time}</span>
                  <span>🏟️ {match.venue}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
