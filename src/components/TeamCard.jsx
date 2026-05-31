export default function TeamCard({ team }) {
  return (
    <article className="group glass-card overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:border-pitch-400/30 hover:shadow-2xl hover:shadow-pitch-900/40">
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-b from-white/5 to-transparent p-6">
        <div className="absolute inset-0 bg-pitch-500/0 transition-colors duration-300 group-hover:bg-pitch-500/5" />
        <img
          src={team.image}
          alt={`${team.name} logo`}
          className="relative z-10 h-28 w-28 object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="border-t border-white/10 p-5 text-center">
        <h3 className="text-lg font-bold text-white">{team.name}</h3>
        <p className="mt-1 text-sm text-pitch-300">{team.country}</p>
        <span className="mt-3 inline-block rounded-full bg-pitch-600/30 px-3 py-1 text-xs font-medium text-pitch-200">
          {team.league}
        </span>
      </div>
    </article>
  )
}
