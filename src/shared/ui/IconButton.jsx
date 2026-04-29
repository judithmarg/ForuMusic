export function IconButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex size-12 items-center justify-center rounded-2xl border border-white/70 bg-white/58 text-[var(--ink)] shadow-sm transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-white/80"
    >
      {children}
    </button>
  )
}
