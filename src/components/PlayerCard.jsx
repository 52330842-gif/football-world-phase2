export default function PlayerCard({ player }) {
  return (
    <article className="group glass-card overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:border-pitch-400/30 hover:shadow-2xl hover:shadow-pitch-900/40">
      <div className="relative flex h-52 items-end justify-center overflow-hidden bg-gradient-to-b from-pitch-700/20 to-transparent">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,139,74,0.15),transparent_70%)]" />
        <img
          src={player.image}
          alt={player.name}
          className="relative z-10 h-44 w-auto object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="border-t border-white/10 p-5">
        <h3 className="text-lg font-bold text-white">{player.name}</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="rounded-full bg-pitch-600/30 px-3 py-0.5 text-xs font-medium text-pitch-200">
            {player.position}
          </span>
          <span className="rounded-full bg-white/5 px-3 py-0.5 text-xs font-medium text-white/70">
            {player.team}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-pitch-200/80">{player.description}</p>
      </div>
    </article>
  )
}
