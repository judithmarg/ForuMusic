import { songs } from '@/shared/data/musicCatalog'

export function searchSongs(query) {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return songs
  }

  return songs.filter((song) => {
    const haystack = [
      song.title,
      song.artist,
      song.album,
      ...song.dedications.map((dedication) => dedication.name),
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(normalizedQuery)
  })
}
