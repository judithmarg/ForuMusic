import { getSongById } from '@/shared/data/musicCatalog'

export function getDedicationsForSong(songId) {
  return getSongById(songId)?.dedications ?? []
}

export function createDedication({ songId, name, startTime, endTime }) {
  return {
    id: crypto.randomUUID(),
    songId,
    name: name.trim(),
    startTime,
    endTime,
    createdAt: new Date().toISOString(),
  }
}
