interface Props {
  title: string
  value: string
}

export default function ResultCard({ title, value }: Props) {
  return (
    <div className="min-w-0 rounded-2xl bg-white p-4 text-left text-ink lg:rounded-[28px] lg:p-8">
      <div className="text-sm text-ink/60 lg:text-base">{title}</div>
      <div className="truncate text-2xl font-extrabold leading-tight lg:text-[40px]">{value}</div>
    </div>
  )
}
