export default function PageHeader({ badge, title, subtitle }) {
  return (
    <section className="hero-gradient border-b border-white/10 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl animate-fade-up">
        {badge && (
          <span className="mb-4 inline-block rounded-full border border-pitch-400/30 bg-pitch-600/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-pitch-300">
            {badge}
          </span>
        )}
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">{title}</h1>
        {subtitle && <p className="section-subtitle max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  )
}
