import { useMemo, useState } from 'react'

import { searchSongs } from '@/search/services/searchSongs'

export function useMusicSearch() {
  const [query, setQuery] = useState('')

  const results = useMemo(() => searchSongs(query), [query])

  return {
    query,
    setQuery,
    results,
  }
}
