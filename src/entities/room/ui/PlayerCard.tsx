import type { ReactNode } from 'react'
import type { Player } from '../model/room.types'

interface Props {
  player: Player
  avatar: string
  isHost: boolean
  isMe: boolean
  children?: ReactNode
}

export default function PlayerCard({ player, avatar, isHost, isMe, children }: Props) {
  return (
    <div className="relative flex h-full flex-col items-center gap-3 rounded-2xl bg-white p-4 text-ink lg:rounded-[28px] lg:p-6">
      <img src={avatar} alt="" className="h-20 w-20 lg:h-24 lg:w-24" />
      <p className="flex max-w-full items-center gap-1 text-lg font-extrabold">
        {isHost && <span aria-label="Хост">👑</span>}
        <span className="truncate">{player.nickname}</span>
      </p>
      {isMe && <span className="text-sm text-ink/60">это вы</span>}
      {children}
    </div>
  )
}
