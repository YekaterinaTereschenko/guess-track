import { useCallback, useEffect, useRef, useState } from 'react'

export function useCountdown(seconds: number, onFinish?: () => void) {
    const [secondsLeft, setSecondsLeft] = useState(seconds)
    const [runId, setRunId] = useState(0)
    const [isRunning, setRunning] = useState(false)
    const onFinishRef = useRef(onFinish)
    const isFinished = secondsLeft === 0

    useEffect(() => {
        onFinishRef.current = onFinish
    })

    useEffect(() => {
        if (isFinished || !isRunning) return

        const id = setInterval(() => {
            setSecondsLeft((prev) => prev - 1)
        }, 1000)

        return () => clearInterval(id)
    }, [runId, isFinished, isRunning])

    useEffect(() => {
        if (isFinished) onFinishRef.current?.()
    }, [isFinished])

    const pause = useCallback(() => {
        setRunning(false)
    }, [])

    const start = useCallback(() => {
        setRunning(true)
    }, [])

    const reset = useCallback(() => {
        setRunning(false)
        setSecondsLeft(seconds)
        setRunId((id) => id + 1)
    }, [seconds])

    return { secondsLeft, isFinished, reset, pause, start }
}