import { createFileRoute } from '@tanstack/react-router'

import { ForuMusicApp } from '@/app/ForuMusicApp'

export const Route = createFileRoute('/')({
  component: ForuMusicApp,
})
