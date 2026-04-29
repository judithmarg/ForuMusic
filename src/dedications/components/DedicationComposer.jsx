import { Send } from 'lucide-react'
import { useState } from 'react'

import { formatDuration } from '@/shared/lib/time'

export function DedicationComposer({ currentTime, duration, onCreate }) {
  const [name, setName] = useState('')
  const [rangeLength, setRangeLength] = useState(18)

  const endTime = Math.min(duration, currentTime + rangeLength)
  const disabled = !name.trim()

  function handleSubmit(event) {
    event.preventDefault()

    if (disabled) {
      return
    }

    onCreate({
      name,
      startTime: Math.round(currentTime),
      endTime: Math.round(endTime),
    })
    setName('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-white/70 bg-white/62 p-5 shadow-[0_20px_60px_rgba(42,55,80,0.1)] backdrop-blur-xl"
    >
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--cover-ink)]">Dedication</p>
      <h2 className="mt-1 text-2xl font-extrabold text-[var(--ink)]">Add a name to this fragment</h2>

      <label className="mt-5 block">
        <span className="text-sm font-bold text-[var(--muted)]">Name</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-2 h-13 w-full rounded-2xl border border-[var(--line)] bg-white/80 px-4 text-base font-semibold text-[var(--ink)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--cover-ink)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--cover-from)_35%,transparent)]"
          placeholder="Someone remembered here"
          maxLength={42}
        />
      </label>

      <label className="mt-5 block">
        <span className="flex items-center justify-between gap-3 text-sm font-bold text-[var(--muted)]">
          <span>Fragment length</span>
          <span>{rangeLength}s</span>
        </span>
        <input
          aria-label="Fragment length"
          type="range"
          min="5"
          max="45"
          value={rangeLength}
          onChange={(event) => setRangeLength(Number(event.target.value))}
          className="music-range mt-3"
          style={{ '--range-progress': `${((rangeLength - 5) / 40) * 100}%` }}
        />
      </label>

      <div className="mt-5 rounded-2xl border border-white/75 bg-white/58 p-4">
        <p className="text-sm font-bold text-[var(--muted)]">Selected interval</p>
        <p className="mt-1 text-xl font-extrabold text-[var(--ink)]">
          {formatDuration(currentTime)} - {formatDuration(endTime)}
        </p>
      </div>

      <button
        type="submit"
        disabled={disabled}
        className="mt-5 inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--cover-ink)] px-5 text-base font-extrabold text-white shadow-[0_16px_36px_color-mix(in_srgb,var(--cover-ink)_25%,transparent)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <Send className="size-5" />
        Publish name
      </button>
    </form>
  )
}
