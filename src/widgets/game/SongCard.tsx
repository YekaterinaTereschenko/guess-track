import type { CardState } from '../../entities/game/model/game.types'

interface Props {
  number: number
  color: 'bg-accent' | 'bg-pink' | 'bg-ocean' | 'bg-white'
  artist: string
  title: string
  state?: CardState
  onClick?: () => void
}

export default function SongCard({
  number,
  color,
  artist,
  title,
  state = 'default',
  onClick,
}: Props) {
  const background = state === 'correct' ? 'bg-success' : state === 'wrong' ? 'bg-danger' : color

  const extra = {
    default: 'cursor-pointer hover:opacity-90',
    selected: 'ring-4 ring-ink ring-offset-4 ring-offset-brand',
    correct: 'scale-[1.02]',
    wrong: '',
    dimmed: 'opacity-40',
  }[state]

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state !== 'default'}
      className={`flex min-h-[120px] w-full flex-col justify-between gap-3 rounded-2xl p-4 text-left text-ink transition lg:min-h-[240px] lg:rounded-[28px] lg:p-7 ${background} ${extra}`}
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-base font-extrabold text-white lg:h-11 lg:w-11 lg:text-xl"
      >
        {number}
      </span>
      <span className="min-w-0">
        <strong className="block line-clamp-2 break-words text-lg leading-tight lg:text-[28px]">
          {title}
        </strong>
        <span className="block truncate text-sm lg:text-lg">{artist}</span>
      </span>
    </button>
  )
}
