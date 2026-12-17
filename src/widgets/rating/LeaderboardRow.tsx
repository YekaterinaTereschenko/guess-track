interface Props {
  position: number
  label: string
  rounds: number
  date: number
  score: number
}

export const ROW_GRID =
  'grid grid-cols-[40px_minmax(0,1fr)_64px_80px] items-center gap-2 lg:grid-cols-[80px_1fr_1fr_1fr_140px] lg:gap-0'

function getRowColor(position: number) {
  if (position === 1) return 'bg-accent'
  return position % 2 === 0 ? 'bg-light-gray' : 'bg-white'
}

export default function LeaderboardRow({ position, label, rounds, date, score }: Props) {
  const formattedDate = new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
  })

  return (
    <li
      className={`${ROW_GRID} h-12 rounded-xl px-3 text-base lg:h-16 lg:rounded-2xl lg:px-6 lg:text-xl ${getRowColor(position)}`}
    >
      <strong>{position}</strong>
      <span className="truncate">{label}</span>
      <span>{rounds}</span>
      <span className="hidden lg:block">{formattedDate}</span>
      <strong className="text-right text-lg lg:text-2xl">{score.toLocaleString('ru-RU')}</strong>
    </li>
  )
}
