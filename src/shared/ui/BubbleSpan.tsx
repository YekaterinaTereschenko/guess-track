interface Props {
  color: 'bg-ink' | 'bg-pink'
  title: string
}

export default function BubbleSpan({ color, title }: Props) {
  return (
    <div
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold lg:px-6 lg:py-3 lg:text-base ${color}`}
    >
      {title}
    </div>
  )
}
