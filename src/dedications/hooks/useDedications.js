import { useMemo, useState } from 'react'

import { createDedication, getDedicationsForSong } from '@/dedications/services/dedicationService'

export function useDedications(songId) {
  const [localDedications, setLocalDedications] = useState([])

  const items = useMemo(() => {
    const persisted = getDedicationsForSong(songId)
    return [...persisted, ...localDedications.filter((item) => item.songId === songId)].sort(
      (a, b) => a.startTime - b.startTime,
    )
  }, [localDedications, songId])

  function addDedication(input) {
    setLocalDedications((current) => [createDedication({ ...input, songId }), ...current])
  }

  return {
    items,
    addDedication,
  }
}
