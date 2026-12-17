import type { Outcome } from '../../entities/game/model/game.types'
import Button from '../../shared/ui/Button'

interface Props {
    outcome: Outcome
    points: number
    correctTrack: {
        trackName: string
        artistName: string
    }
    onNext?: () => void
}

function getMessage(outcome: Outcome, points: number, track: Props['correctTrack']) {
    const answer = `«${track.trackName}» — ${track.artistName}`

    if (outcome === 'correct') return `Верно! +${points}`
    if (outcome === 'missed') return `Время вышло! Это была ${answer}`
    return `Мимо! Это была ${answer}`
}

export default function AnswerFeedback({ outcome, points, correctTrack, onNext }: Props) {
    return (
        <div className="fixed inset-x-4 bottom-14 z-10 flex flex-col gap-3 rounded-2xl bg-ink p-4 shadow-2xl lg:static lg:flex-row lg:items-center lg:justify-between lg:rounded-[28px] lg:bg-white/16 lg:px-8 lg:py-5 lg:shadow-none">
            <p className="text-lg font-bold lg:text-2xl">{getMessage(outcome, points, correctTrack)}</p>

            {onNext ? (
                <Button onClick={onNext} className="h-12 w-full cursor-pointer lg:h-16 lg:w-auto lg:px-10">
                    Дальше
                </Button>
            ) : (
                <p className="text-base text-muted">Следующий раунд через несколько секунд…</p>
            )}
        </div>
    )
}