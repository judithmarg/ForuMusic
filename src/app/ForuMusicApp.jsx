import { useMemo, useState } from 'react'

import { DedicationComposer } from '@/dedications/components/DedicationComposer'
import { DedicationTimeline } from '@/dedications/components/DedicationTimeline'
import { useDedications } from '@/dedications/hooks/useDedications'
import { MusicPlayer } from '@/player/components/MusicPlayer'
import { usePlayback } from '@/player/hooks/usePlayback'
import { SearchPanel } from '@/search/components/SearchPanel'
import { useMusicSearch } from '@/search/hooks/useMusicSearch'
import { getSongById } from '@/shared/data/musicCatalog'

const initialSong = getSongById('after-rain')

export function ForuMusicApp() {
  const [selectedSongId, setSelectedSongId] = useState(initialSong.id)
  const selectedSong = getSongById(selectedSongId) ?? initialSong
  const search = useMusicSearch()
  const playback = usePlayback(selectedSong)
  const dedications = useDedications(selectedSong.id)

  const paletteStyle = useMemo(
    () => ({
      '--cover-from': selectedSong.palette.from,
      '--cover-via': selectedSong.palette.via,
      '--cover-to': selectedSong.palette.to,
      '--cover-ink': selectedSong.palette.ink,
    }),
    [selectedSong],
  )

  function handleSelectSong(songId) {
    setSelectedSongId(songId)
    playback.reset()
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--page)] text-[var(--ink)]" style={paletteStyle}>
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,color-mix(in_srgb,var(--cover-from)_44%,transparent),transparent_34%),radial-gradient(circle_at_82%_4%,color-mix(in_srgb,var(--cover-to)_34%,transparent),transparent_30%),linear-gradient(145deg,#fffaf8_0%,#eef8f4_47%,#f8f1ff_100%)]" />

      <section className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-5 px-4 py-4 sm:px-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:px-8">
        <SearchPanel
          query={search.query}
          onQueryChange={search.setQuery}
          results={search.results}
          selectedSongId={selectedSong.id}
          onSelectSong={handleSelectSong}
        />

        <div className="grid min-h-0 gap-5 lg:grid-rows-[minmax(430px,1fr)_auto]">
          <MusicPlayer song={selectedSong} playback={playback} dedicationCount={dedications.items.length} />

          <section className="grid gap-5 xl:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.58fr)]">
            <DedicationTimeline
              song={selectedSong}
              currentTime={playback.currentTime}
              dedications={dedications.items}
              onSeek={playback.seek}
            />
            <DedicationComposer
              song={selectedSong}
              currentTime={playback.currentTime}
              duration={playback.duration}
              onCreate={dedications.addDedication}
            />
          </section>
        </div>
      </section>
    </main>
  )
}
