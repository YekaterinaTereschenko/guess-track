import { useEffect, useState } from 'react'

export function useTimeLeft(endsAt: number | null): number {
  const [secondsLeft, setSecondsLeft] = useState(0)

  useEffect(() => {
    if (endsAt === null) return

    const tick = () => {
      setSecondsLeft(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)))
    }

    const firstTick = setTimeout(tick, 0)
    const intervalId = setInterval(tick, 250)

    return () => {
      clearTimeout(firstTick)
      clearInterval(intervalId)
    }
  }, [endsAt])

  return secondsLeft
}
