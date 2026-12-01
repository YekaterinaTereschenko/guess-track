import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ROUND_TIME, useGameStore, type CardState } from './useGameStore'
import { useCountdown } from './useCountdown'
import { useTracks } from './useTracks'
import { buildQuestions } from './buildQuestions'
import { useRecordsStore } from './useRecordsStore'
import type { Track } from './getTracks'

export function useGame() {
  const [searchParams] = useSearchParams()
  const genre = searchParams.get('genre') ?? 'Rock'
  const artist = searchParams.get('artist')
  const roundsCount = Number(searchParams.get('rounds') ?? 10)
  const label = artist ?? genre

  const savedRef = useRef(false)
  const [isNewRecord, setIsNewRecord] = useState(false)

  const round = useGameStore((s) => s.round)
  const status = useGameStore((s) => s.status)
  const streak = useGameStore((s) => s.streak)
  const score = useGameStore((s) => s.score)
  const lastAnswer = useGameStore((s) => s.lastAnswer)
  const questions = useGameStore((s) => s.questions)
  const correctCount = useGameStore((s) => s.correctCount)
  const bestStreak = useGameStore((s) => s.bestStreak)
  const startGame = useGameStore((s) => s.startGame)
  const submitAnswer = useGameStore((s) => s.submitAnswer)
  const nextRound = useGameStore((s) => s.nextRound)
  const resetGame = useGameStore((s) => s.resetGame)

  const records = useRecordsStore((s) => s.records)
  const addRecord = useRecordsStore((s) => s.addRecord)

  const { secondsLeft, reset, pause, start } = useCountdown(ROUND_TIME, () => submitAnswer(null, 0))

  const { data: tracks, isPending, isError, error } = useTracks({ genre, artist })

  const builtQuestions = useMemo(
    () => (tracks ? buildQuestions(tracks, roundsCount) : []),
    [tracks, roundsCount],
  )

  useEffect(() => {
    if (builtQuestions.length > 0 && status === 'idle') {
      savedRef.current = false
      setIsNewRecord(false)
      startGame(builtQuestions)
      reset()
    }
  }, [builtQuestions, status, startGame, reset])

  useEffect(() => {
    return () => resetGame()
  }, [resetGame])

  useEffect(() => {
    if (status !== 'finished' || savedRef.current) return
    savedRef.current = true

    const bestScore = records[0]?.score ?? 0
    setIsNewRecord(score > bestScore)

    addRecord({
      id: crypto.randomUUID(),
      label,
      rounds: questions.length,
      correctCount,
      bestStreak,
      score,
      date: Date.now(),
    })
  }, [status, records, score, label, questions.length, correctCount, bestStreak, addRecord])

  const current = questions[round]

  function getCardState(track: Track): CardState {
    if (status !== 'answered' || !current) return 'default'
    if (track.trackId === current.correct.trackId) return 'correct'
    if (track.trackId === lastAnswer?.selectedId) return 'wrong'
    return 'dimmed'
  }

  function answer(trackId: number) {
    pause()
    submitAnswer(trackId, secondsLeft)
  }

  function audioStarted() {
    if (status === 'playing') start()
  }

  function next() {
    nextRound()
    reset()
  }

  function playAgain() {
    if (!tracks) return
    savedRef.current = false
    setIsNewRecord(false)
    startGame(buildQuestions(tracks, roundsCount))
    reset()
  }

  return {
    isPending,
    isError,
    error,
    hasQuestions: builtQuestions.length > 0,
    status,
    current,
    round,
    totalRounds: questions.length,
    roundTime: ROUND_TIME,
    streak,
    score,
    lastAnswer,
    secondsLeft,
    correctCount,
    bestStreak,
    label,
    isNewRecord,
    playAgain,
    getCardState,
    answer,
    audioStarted,
    next,
  }
}