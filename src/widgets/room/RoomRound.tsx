import type { CardState, Outcome } from '../../entities/game/model/game.types'
import type { Player } from '../../entities/room/model/room.types'
import { useMultiplayerStore } from '../../entities/room/model/useMultiplayerStore'
import { socket } from '../../shared/api/socket'
import { useTimeLeft } from '../../shared/lib/useTimeLeft'
import AnsweredBadge from '../../entities/room/ui/AnsweredBadge'
import Loader from '../../shared/ui/Loader'
import PointsBadge from '../../entities/room/ui/PointsBadge'
import AnswerFeedback from '../game/AnswerFeedback'
import GameHeader from '../game/GameHeader'
import GameMain from '../game/GameMain'
import PlayersList from './PlayersList'
import { ROUND_TIME } from '../../entities/game/model/useGameStore'

export default function RoomRound() {
  const room = useMultiplayerStore((s) => s.room)
  const round = useMultiplayerStore((s) => s.round)
  const result = useMultiplayerStore((s) => s.result)
  const scores = useMultiplayerStore((s) => s.scores)
  const playerId = useMultiplayerStore((s) => s.playerId)
  const answeredIds = useMultiplayerStore((s) => s.answeredIds)
  const myAnswer = useMultiplayerStore((s) => s.myAnswer)
  const setMyAnswer = useMultiplayerStore((s) => s.setMyAnswer)

  const isTicking = room?.status === 'playing' && !result && myAnswer === null
  const secondsLeft = useTimeLeft(isTicking && round ? round.roundEndsAt : null)

  if (!room || !round) return <Loader />

  const me = scores.find((row) => row.id === playerId)

  const handleAnswer = (trackId: number) => {
    if (myAnswer !== null || room.status !== 'playing') return

    setMyAnswer(trackId)
    socket.emit('answer:submit', { code: room.code, trackId })
  }

  const getCardState = (trackId: number): CardState => {
    if (result) {
      if (trackId === result.correct.trackId) return 'correct'
      if (trackId === myAnswer) return 'wrong'
      return 'dimmed'
    }

    if (myAnswer !== null) {
      return trackId === myAnswer ? 'selected' : 'dimmed'
    }

    return 'default'
  }

  const getOutcome = (answer: number | null | undefined): Outcome => {
    if (answer === null || answer === undefined) return 'missed'
    return answer === result?.correct.trackId ? 'correct' : 'wrong'
  }

  const renderPlayerExtra = (player: Player) => {
    if (result) {
      return (
        <PointsBadge
          outcome={getOutcome(result.answers[player.id])}
          points={result.roundPoints[player.id] ?? 0}
        />
      )
    }

    if (answeredIds.includes(player.id)) {
      return <AnsweredBadge />
    }

    return null
  }

  return (
    <section className="mx-auto flex max-w-[1312px] flex-col gap-4 px-4 pt-2 pb-32 lg:gap-6 lg:px-16 lg:py-4">
      <PlayersList
        players={room.players}
        hostId={room.hostId}
        myId={playerId ?? undefined}
        showEmptySlots={false}
        renderExtra={renderPlayerExtra}
      />

      <GameHeader
        round={round.round}
        totalRounds={round.totalRounds}
        score={me?.score ?? 0}
        streak={me?.streak ?? 0}
      />

      <GameMain
        roundKey={round.round}
        previewUrl={round.previewUrl}
        options={round.options}
        secondsLeft={secondsLeft}
        total={ROUND_TIME}
        getCardState={getCardState}
        onAnswer={handleAnswer}
      />

      {result && (
        <AnswerFeedback
          outcome={getOutcome(myAnswer)}
          points={playerId ? (result.roundPoints[playerId] ?? 0) : 0}
          correctTrack={result.correct}
        />
      )}
    </section>
  )
}
