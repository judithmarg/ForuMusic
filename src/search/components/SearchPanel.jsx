import { Search } from 'lucide-react'

import { SongResult } from '@/search/components/SongResult'

export function SearchPanel({ query, onQueryChange, results, selectedSongId, onSelectSong }) {
  return (
    <aside className="flex min-h-[420px] flex-col rounded-[28px] border border-white/65 bg-white/60 p-4 shadow-[0_24px_80px_rgba(42,55,80,0.12)] backdrop-blur-xl lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)]">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">ForuMusic</p>
          <h1 className="mt-1 text-3xl font-extrabold text-[var(--ink)]">Soft notes, named moments.</h1>
        </div>
      </div>

      <label className="group flex h-13 items-center gap-3 rounded-2xl border border-[var(--line)] bg-white/78 px-4 shadow-sm transition focus-within:border-[var(--cover-ink)] focus-within:ring-4 focus-within:ring-[color-mix(in_srgb,var(--cover-from)_35%,transparent)]">
        <Search className="size-5 text-[var(--muted)]" aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-base font-medium text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
          placeholder="Search music, artist, or name"
          type="search"
        />
      </label>

      <div className="mt-5 flex items-center justify-between text-sm text-[var(--muted)]">
        <span>{results.length} songs</span>
        <span>Anonymous dedications</span>
      </div>

      <div className="mt-3 flex-1 space-y-3 overflow-y-auto pr-1">
        {results.map((song) => (
          <SongResult
            key={song.id}
            song={song}
            selected={song.id === selectedSongId}
            onSelect={() => onSelectSong(song.id)}
          />
        ))}
      </div>
    </aside>
  )
}
