import { useEffect, useMemo, useRef, useState } from 'react'

export function usePlayback(song) {
  const audioRef = useRef(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const duration = song.duration

  useEffect(() => {
    setCurrentTime(0)
    setPlaying(false)
  }, [song.id])

  useEffect(() => {
    if (!playing) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setCurrentTime((time) => {
        if (time >= duration) {
          setPlaying(false)
          return duration
        }

        return Math.min(duration, time + 1)
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [duration, playing])

  return useMemo(
    () => ({
      audioRef,
      currentTime,
      duration,
      playing,
      progress: duration ? currentTime / duration : 0,
      toggle: () => setPlaying((value) => !value),
      pause: () => setPlaying(false),
      reset: () => {
        setCurrentTime(0)
        setPlaying(false)
      },
      seek: (time) => setCurrentTime(Math.max(0, Math.min(duration, Number(time)))),
      skipBy: (seconds) => setCurrentTime((time) => Math.max(0, Math.min(duration, time + seconds))),
    }),
    [currentTime, duration, playing],
  )
}
