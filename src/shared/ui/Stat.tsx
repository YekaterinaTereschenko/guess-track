interface Props {
  value: string
  label: string
}

export default function Stat({ value, label }: Props) {
  return (
    <div>
      <div className="text-3xl font-extrabold text-accent lg:text-[44px]">{value}</div>
      <div className="text-base text-muted">{label}</div>
    </div>
  )
}
