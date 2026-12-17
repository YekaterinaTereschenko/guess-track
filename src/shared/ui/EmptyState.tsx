import type { ReactNode } from 'react'

interface Props {
  title: string
  message?: string
  action?: ReactNode
}

export default function EmptyState({ title, message, action }: Props) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-[28px] bg-white/16 px-6 py-16 text-center">
      <h2 className="text-2xl font-extrabold lg:text-[32px]">{title}</h2>
      {message && <p className="text-lg text-muted">{message}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
