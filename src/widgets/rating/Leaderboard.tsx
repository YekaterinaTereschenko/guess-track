import LeaderboardRow, { ROW_GRID } from './LeaderboardRow'
import type { GameRecord } from '../../entities/records/model/useRecordsStore'

interface Props {
  records: GameRecord[]
}

export default function Leaderboard({ records }: Props) {
  return (
    <div className="rounded-2xl bg-white px-3 pt-4 pb-4 text-ink lg:rounded-[28px] lg:px-6 lg:pt-6 lg:pb-7">
      <div
        className={`${ROW_GRID} px-3 pb-2 text-xs font-bold text-ink/60 lg:px-6 lg:pb-3 lg:text-sm`}
      >
        <span>МЕСТО</span>
        <span>ЖАНР</span>
        <span>РАУНДОВ</span>
        <span className="hidden lg:block">ДАТА</span>
        <span className="text-right">ОЧКИ</span>
      </div>

      <ol className="flex flex-col gap-2">
        {records.map((record, index) => (
          <LeaderboardRow
            key={record.id}
            position={index + 1}
            label={record.label}
            rounds={record.rounds}
            date={record.date}
            score={record.score}
          />
        ))}
      </ol>
    </div>
  )
}
