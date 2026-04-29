import { MessageCircle } from 'lucide-react'

import { formatDuration } from '@/shared/lib/time'

export function DedicationTimeline({ song, currentTime, dedications, onSeek }) {
  return (
    <section className="rounded-[28px] border border-white/70 bg-white/58 p-5 shadow-[0_20px_60px_rgba(42,55,80,0.1)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--cover-ink)]">Dedication map</p>
          <h2 className="mt-1 text-2xl font-extrabold text-[var(--ink)]">Names across the song</h2>
        </div>
        <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-white/80 text-[var(--cover-ink)]">
          <MessageCircle className="size-5" />
        </span>
      </div>

      <div className="relative mt-6 h-16 rounded-2xl border border-white/70 bg-white/70">
        <div
          className="absolute bottom-0 top-0 w-1 rounded-full bg-[var(--cover-ink)]"
          style={{ left: `${Math.min(100, (currentTime / song.duration) * 100)}%` }}
        />
        {dedications.map((dedication) => (
          <button
            key={dedication.id}
            type="button"
            onClick={() => onSeek(dedication.startTime)}
            className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--cover-ink)] shadow-md transition hover:scale-125"
            style={{ left: `${(dedication.startTime / song.duration) * 100}%` }}
            aria-label={`Go to ${dedication.name} dedication`}
          />
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {dedications.map((dedication) => (
          <button
            key={dedication.id}
            type="button"
            onClick={() => onSeek(dedication.startTime)}
            className="rounded-2xl border border-white/75 bg-white/64 p-4 text-left transition hover:bg-white"
          >
            <span className="block truncate text-lg font-extrabold text-[var(--ink)]">{dedication.name}</span>
            <span className="mt-1 block text-sm font-semibold text-[var(--muted)]">
              {formatDuration(dedication.startTime)} - {formatDuration(dedication.endTime)}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
