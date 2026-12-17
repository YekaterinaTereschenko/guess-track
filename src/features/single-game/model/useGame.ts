import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ROUND_TIME, useGameStore } from '../../../entities/game/model/useGameStore'
import { useCountdown } from '../../../shared/lib/useCountdown'
import { useTracks } from '../../../entities/track/api/useTracks'
import { buildQuestions } from '../../../entities/track/lib/buildQuestions'
import { useRecordsStore } from '../../../entities/records/model/useRecordsStore'
import type { CardState } from '../../../entities/game/model/game.types'

export function useGame() {
  const [searchParams] = useSearchParams()
  const genre = searchParams.get('genre') ?? 'Rock'
  const artist = searchParams.get('artist')
  const roundsCount = Number(searchParams.get('rounds') ?? 10)
  const label = artist ?? genre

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
      startGame(builtQuestions)
      reset()
    }
  }, [builtQuestions, status, startGame, reset])

  useEffect(() => {
    return () => resetGame()
  }, [resetGame])

  const current = questions[round]

  function getCardState(trackId: number): CardState {
    if (status !== 'answered' || !current) return 'default'
    if (trackId === current.correct.trackId) return 'correct'
    if (trackId === lastAnswer?.selectedId) return 'wrong'
    return 'dimmed'
  }

  function answer(trackId: number) {
    pause()
    submitAnswer(trackId, secondsLeft)
  }

  function audioStarted() {
    if (status === 'playing') start()
  }

  function saveRecord() {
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
  }

  function next() {
    const isLastRound = round + 1 >= questions.length
    if (isLastRound) saveRecord()

    nextRound()
    reset()
  }

  function playAgain() {
    if (!tracks) return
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
