export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-pitch-950/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-bold text-white">Football World ⚽</p>
          <p className="mt-1 text-sm text-pitch-200/70">
            CSCI390 · Web Programming · Phase 2
          </p>
        </div>
        <div className="text-sm text-pitch-200/70">
          <p>Simon Boulos · ID: 52330842</p>
          <p className="mt-1">Dr. Ihab Hassoun · Solo Project</p>
        </div>
        <p className="text-xs text-pitch-300/50">© 2026 Football World. All rights reserved.</p>
      </div>
    </footer>
  )
}
