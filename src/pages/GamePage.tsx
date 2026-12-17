import GameHeader from '../widgets/game/GameHeader'
import GameMain from '../widgets/game/GameMain'
import ErrorState from '../shared/ui/ErrorState'
import Loader from '../shared/ui/Loader'
import AnswerFeedback from '../widgets/game/AnswerFeedback'
import GameResult from '../widgets/game/GameResult'
import { useGame } from '../features/single-game/model/useGame'

export default function GamePage() {
  const {
    isPending,
    isError,
    error,
    hasQuestions,
    status,
    current,
    round,
    totalRounds,
    roundTime,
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
  } = useGame()

  const outcome =
    lastAnswer?.selectedId === null ? 'missed' : lastAnswer?.isCorrect ? 'correct' : 'wrong'

  if (isPending) return <Loader />

  if (isError) return <ErrorState message={error?.message} />

  if (!hasQuestions) {
    return (
      <ErrorState message="Не нашли песни этого исполнителя :( Попробуйте выбрать что-то другое" />
    )
  }
  if (status === 'idle' || !current) return <Loader />

  if (status === 'finished') {
    return (
      <GameResult
        score={score}
        correctCount={correctCount}
        totalRounds={totalRounds}
        bestStreak={bestStreak}
        label={label}
        onPlayAgain={playAgain}
        isNewRecord={isNewRecord}
      />
    )
  }

  return (
    <section className="mx-auto flex max-w-[1312px] flex-col gap-4 px-4 pt-2 pb-32 lg:gap-6 lg:px-16 lg:py-4">
      <GameHeader round={round} totalRounds={totalRounds} streak={streak} score={score} />

      <GameMain
        roundKey={current.correct.trackId}
        previewUrl={current.correct.previewUrl}
        options={current.options}
        secondsLeft={secondsLeft}
        total={roundTime}
        getCardState={getCardState}
        onAnswer={answer}
        audioStarted={audioStarted}
      />

      {status === 'answered' && lastAnswer && (
        <AnswerFeedback
          outcome={outcome}
          points={lastAnswer.points}
          correctTrack={current.correct}
          onNext={next}
        />
      )}
    </section>
  )
}
