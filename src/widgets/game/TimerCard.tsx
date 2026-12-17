import PlayButton from '../../shared/ui/PlayButton'

interface Props {
  roundKey: number | string
  previewUrl?: string
  secondsLeft: number
  total: number
  audioStarted?: () => void
}

const RADIUS = 96
const CIRCLE = 2 * Math.PI * RADIUS

export default function TimerCard({
  roundKey,
  previewUrl,
  secondsLeft,
  total,
  audioStarted,
}: Props) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-4 text-ink lg:w-[420px] lg:shrink-0 lg:flex-col lg:justify-between lg:gap-8 lg:rounded-[28px] lg:p-10">
      <h1 className="flex-1 text-xl font-extrabold leading-tight lg:flex-none lg:text-center lg:text-[32px]">
        Что это за песня?
      </h1>

      <div className="relative h-20 w-20 shrink-0 lg:h-[220px] lg:w-[220px]">
        <svg viewBox="0 0 220 220" className="h-full w-full" aria-hidden="true">
          <circle
            cx="110"
            cy="110"
            r="96"
            fill="none"
            strokeWidth="16"
            className="stroke-muted/40"
          />
          <circle
            cx="110"
            cy="110"
            r="96"
            fill="none"
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={`${(CIRCLE * secondsLeft) / total} ${CIRCLE}`}
            transform="rotate(-90 110 110)"
            className="stroke-brand"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold lg:text-[64px]">
          {secondsLeft}
        </span>
      </div>

      <PlayButton key={roundKey} previewUrl={previewUrl} audioStarted={audioStarted} />

      <p className="hidden text-base text-ink/60 lg:block">Отрывок 30 секунд</p>
    </div>
  )
}
