import ResultCard from '../../shared/ui/ResultCard'
import Button from '../../shared/ui/Button'
import LinkButton from '../../shared/ui/LinkButton'

interface Props {
  score: number
  correctCount: number
  totalRounds: number
  bestStreak: number
  label: string
  isNewRecord?: boolean
  onPlayAgain: () => void
}

const buttonSize = 'h-14 w-full px-6 lg:h-16 lg:w-auto lg:px-10'

export default function GameResult({
  score,
  correctCount,
  totalRounds,
  bestStreak,
  label,
  isNewRecord = false,
  onPlayAgain,
}: Props) {
  const accuracy = totalRounds > 0 ? Math.round((correctCount / totalRounds) * 100) : 0

  return (
    <section className="mx-auto flex max-w-[1312px] flex-col items-center px-4 py-4 text-center lg:px-16">
      {isNewRecord && (
        <span className="rounded-full bg-pink px-5 py-2 text-base font-extrabold text-ink lg:px-6 lg:py-2.5 lg:text-xl">
          Новый рекорд!
        </span>
      )}

      <h1 className="mt-4 text-2xl font-semibold text-muted lg:mt-5 lg:text-[32px]">
        Игра окончена
      </h1>
      <p className="text-[96px] font-black leading-none tracking-[-4px] text-accent lg:text-[220px] lg:tracking-[-8px]">
        {score}
      </p>
      <span className="mb-8 text-xl text-muted lg:mb-12 lg:text-2xl">очков</span>

      <div className="grid w-full grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        <ResultCard title="Правильных" value={`${correctCount} из ${totalRounds}`} />
        <ResultCard title="Точность" value={`${accuracy}%`} />
        <ResultCard title="Лучшая серия" value={String(bestStreak)} />
        <ResultCard title="Жанр" value={label} />
      </div>

      <div className="mt-8 flex w-full flex-col gap-3 lg:mt-12 lg:w-auto lg:flex-row lg:justify-center lg:gap-4">
        <Button variant="primary" onClick={onPlayAgain} className={buttonSize}>
          Сыграть ещё
        </Button>
        <LinkButton to="/settings" variant="outline" className={buttonSize}>
          Сменить жанр
        </LinkButton>
        <LinkButton to="/rating" variant="outline" className={buttonSize}>
          Таблица рекордов
        </LinkButton>
      </div>
    </section>
  )
}
