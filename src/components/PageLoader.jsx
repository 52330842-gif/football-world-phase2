export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 animate-fade-in">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-pitch-400 border-r-gold-400" />
        <span className="absolute inset-0 flex items-center justify-center text-xl">⚽</span>
      </div>
      <p className="text-sm font-medium text-pitch-200/70">Loading page...</p>
    </div>
  )
}
