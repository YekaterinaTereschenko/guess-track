import type { Outcome } from '../../game/model/game.types'

interface Props {
  outcome: Outcome
  points: number
}

const styles: Record<Outcome, string> = {
  correct: 'bg-success text-white',
  wrong: 'bg-pink text-ink',
  missed: 'bg-muted text-ink',
}

export default function PointsBadge({ outcome, points }: Props) {
  const label = outcome === 'missed' ? '—' : `+${points}`

  return (
    <span
      className={`absolute -right-2 -top-2 flex h-9 min-w-9 animate-pop items-center justify-center rounded-full px-3 text-sm font-extrabold shadow-lg ring-4 ring-brand lg:h-11 lg:min-w-11 lg:text-base ${styles[outcome]}`}
    >
      {label}
      <span className="sr-only">
        {outcome === 'correct' ? 'угадал' : outcome === 'wrong' ? 'ошибся' : 'не успел'}
      </span>
    </span>
  )
}
