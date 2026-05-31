import FootballBadge from './FootballBadge'
import { useEffect } from 'react'

const badgeIcons = {
  About: '📖',
  Teams: '🏆',
  Players: '⭐',
  Schedule: '📅',
  Contact: '✉️',
  Home: '⚽',
}

export default function PageHeader({ badge, title, subtitle }) {
  const icon = badgeIcons[badge] || '⚽'

  useEffect(() => {
    if (title) document.title = `${title} | Football World ⚽`
  }, [title])

  return (
    <section className="page-hero-banner border-b border-white/10">
      <div className="page-hero-lights" aria-hidden="true" />
      <div className="page-hero-pitch" aria-hidden="true" />
      <div className="page-hero-lines" aria-hidden="true">
        <span className="page-hero-center-circle" />
      </div>

      <div className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl animate-fade-up">
          {badge && (
            <FootballBadge icon={icon}>
              {badge === 'Schedule' ? 'Match Schedule' : badge}
            </FootballBadge>
          )}
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white drop-shadow-lg md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="section-subtitle mt-4 max-w-2xl text-lg">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="page-hero-bottom-glow" aria-hidden="true" />
    </section>
  )
}
