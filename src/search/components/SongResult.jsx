import { MessageCircle } from 'lucide-react'

import { formatDuration } from '@/shared/lib/time'

export function SongResult({ song, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`grid w-full grid-cols-[58px_1fr] gap-3 rounded-2xl border p-2 text-left transition ${
        selected
          ? 'border-[var(--cover-ink)] bg-white shadow-[0_18px_40px_rgba(56,59,84,0.13)]'
          : 'border-white/70 bg-white/48 hover:border-[var(--line)] hover:bg-white/78'
      }`}
    >
      <span
        className="block aspect-square rounded-xl border border-white/80"
        style={{
          background: `linear-gradient(135deg, ${song.palette.from}, ${song.palette.via} 52%, ${song.palette.to})`,
        }}
      />
      <span className="min-w-0 py-1">
        <span className="block truncate text-base font-bold text-[var(--ink)]">{song.title}</span>
        <span className="block truncate text-sm font-medium text-[var(--muted)]">{song.artist}</span>
        <span className="mt-2 flex items-center justify-between gap-2 text-xs font-semibold text-[var(--muted)]">
          <span>{formatDuration(song.duration)}</span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="size-3.5" aria-hidden="true" />
            {song.dedications.length}
          </span>
        </span>
      </span>
    </button>
  )
}
