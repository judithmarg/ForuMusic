import { Pause, Play, Rewind, SkipBack, SkipForward } from 'lucide-react'

import { IconButton } from '@/shared/ui/IconButton'
import { formatDuration } from '@/shared/lib/time'

export function MusicPlayer({ song, playback, dedicationCount }) {
  const progressPercent = Math.round(playback.progress * 100)

  return (
    <section className="relative isolate grid min-h-[430px] overflow-hidden rounded-[34px] border border-white/70 bg-white/55 shadow-[0_26px_90px_rgba(42,55,80,0.16)] backdrop-blur-xl">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--cover-from)_58%,white),color-mix(in_srgb,var(--cover-via)_68%,white)_48%,color-mix(in_srgb,var(--cover-to)_55%,white))]" />

      <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[minmax(260px,0.8fr)_minmax(0,1fr)] lg:items-center">
        <div className="relative mx-auto aspect-square w-full max-w-[430px] rounded-[32px] border border-white/70 p-3 shadow-[0_30px_75px_rgba(42,55,80,0.18)]">
          <div
            className="h-full rounded-[25px]"
            style={{
              background: `radial-gradient(circle at 26% 18%, rgba(255,255,255,.82), transparent 26%), linear-gradient(135deg, ${song.palette.from}, ${song.palette.via} 52%, ${song.palette.to})`,
            }}
          />
          <div className="absolute inset-x-7 bottom-7 rounded-2xl bg-white/68 p-4 backdrop-blur-md">
            <p className="truncate text-sm font-bold uppercase tracking-[0.18em] text-[var(--muted)]">{song.album}</p>
            <p className="mt-1 truncate text-2xl font-extrabold text-[var(--ink)]">{song.title}</p>
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--cover-ink)]">Now playing</p>
          <h2 className="mt-3 text-4xl font-extrabold leading-tight text-[var(--ink)] sm:text-6xl">{song.title}</h2>
          <p className="mt-3 text-xl font-semibold text-[var(--muted)]">{song.artist}</p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--soft-ink)]">{song.mood}</p>

          <div className="mt-8">
            <input
              aria-label="Playback position"
              type="range"
              min="0"
              max={playback.duration}
              value={playback.currentTime}
              onChange={(event) => playback.seek(event.target.value)}
              className="music-range"
              style={{ '--range-progress': `${progressPercent}%` }}
            />
            <div className="mt-2 flex justify-between text-sm font-semibold text-[var(--muted)]">
              <span>{formatDuration(playback.currentTime)}</span>
              <span>{formatDuration(playback.duration)}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <IconButton label="Back 15 seconds" onClick={() => playback.skipBy(-15)}>
              <Rewind className="size-5" />
            </IconButton>
            <IconButton label="Previous song" onClick={() => playback.seek(0)}>
              <SkipBack className="size-5" />
            </IconButton>
            <button
              type="button"
              onClick={playback.toggle}
              className="inline-flex size-16 items-center justify-center rounded-full bg-[var(--cover-ink)] text-white shadow-[0_16px_36px_color-mix(in_srgb,var(--cover-ink)_28%,transparent)] transition hover:scale-[1.03] focus:outline-none focus:ring-4 focus:ring-white/80"
              aria-label={playback.playing ? 'Pause song' : 'Play song'}
            >
              {playback.playing ? <Pause className="size-7" /> : <Play className="ml-1 size-7" />}
            </button>
            <IconButton label="Next song" onClick={() => playback.skipBy(15)}>
              <SkipForward className="size-5" />
            </IconButton>
            <span className="rounded-full border border-white/70 bg-white/58 px-4 py-3 text-sm font-bold text-[var(--soft-ink)]">
              {dedicationCount} names on this song
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
