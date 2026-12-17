import SongCard from './SongCard'
import TimerCard from './TimerCard'
import type { CardState } from '../../entities/game/model/game.types'

const colors = ['bg-accent', 'bg-pink', 'bg-ocean', 'bg-white'] as const

export interface AnswerOption {
  trackId: number
  trackName: string
  artistName: string
}

interface Props {
  roundKey: number | string
  previewUrl?: string
  options: AnswerOption[]
  secondsLeft: number
  total: number
  getCardState: (trackId: number) => CardState
  onAnswer: (trackId: number) => void
  audioStarted?: () => void
}

export default function GameMain({
  roundKey,
  previewUrl,
  options,
  secondsLeft,
  total,
  getCardState,
  onAnswer,
  audioStarted,
}: Props) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
      <TimerCard
        roundKey={roundKey}
        previewUrl={previewUrl}
        secondsLeft={secondsLeft}
        total={total}
        audioStarted={audioStarted}
      />

      <div className="grid min-w-0 flex-1 auto-rows-fr grid-cols-2 gap-3 lg:gap-5">
        {options.map((track, index) => (
          <SongCard
            key={track.trackId}
            number={index + 1}
            color={colors[index]}
            artist={track.artistName}
            title={track.trackName}
            state={getCardState(track.trackId)}
            onClick={() => onAnswer(track.trackId)}
          />
        ))}
      </div>
    </div>
  )
}
