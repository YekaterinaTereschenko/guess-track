import Button from '../../shared/ui/Button'
import type { Question } from '../../entities/buildQuestions'
import type { LastAnswer } from '../../entities/useGameStore'

interface Props {
    lastAnswer: LastAnswer
    current: Question
    onNext: () => void
}

export default function AnswerFeedback({ lastAnswer, current, onNext }: Props) {
    return (
        <div className="fixed inset-x-4 bottom-14 z-10 flex flex-col gap-3 rounded-2xl bg-ink p-4 shadow-2xl lg:static lg:flex-row lg:items-center lg:justify-between lg:rounded-[28px] lg:bg-white/16 lg:px-8 lg:py-5 lg:shadow-none">
            <p className="text-lg font-bold lg:text-2xl">
                {lastAnswer.isCorrect
                    ? `Верно! +${lastAnswer.points}`
                    : `Мимо! Это была «${current.correct.trackName}» — ${current.correct.artistName}`}
            </p>
            <Button onClick={onNext} className="h-12 w-full cursor-pointer lg:h-16 lg:w-auto lg:px-10">
                Дальше
            </Button>
        </div>
    )
}