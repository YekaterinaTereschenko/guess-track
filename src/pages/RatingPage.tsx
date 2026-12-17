import { useRecordsStore } from '../entities/records/model/useRecordsStore'
import EmptyState from '../shared/ui/EmptyState'
import LinkButton from '../shared/ui/LinkButton'
import Leaderboard from '../widgets/rating/Leaderboard'

export default function RatingPage() {
  const records = useRecordsStore((state) => state.records)

  return (
    <section className="mx-auto flex max-w-[1312px] flex-col gap-6 px-4 py-4 lg:px-16">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold leading-none tracking-[-2px] lg:text-[72px]">
          Рекорды
        </h1>
        {records.length > 0 && (
          <LinkButton to="/settings" className="h-14 px-8 lg:h-16 lg:px-10">
            Играть
          </LinkButton>
        )}
      </div>

      {records.length > 0 ? (
        <Leaderboard records={records} />
      ) : (
        <EmptyState
          title="Пока пусто"
          message="Сыграйте первую игру, и ваш результат появится здесь"
          action={
            <LinkButton to="/settings" className="h-14 px-8 lg:h-16 lg:px-10">
              Играть
            </LinkButton>
          }
        />
      )}
    </section>
  )
}
