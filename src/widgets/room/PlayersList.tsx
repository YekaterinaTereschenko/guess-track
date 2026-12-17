import type { ReactNode } from 'react'
import { AVATARS } from '../../entities/room/ui/avatars'
import { MAX_PLAYERS, type Player } from '../../entities/room/model/room.types'
import EmptySlot from '../../entities/room/ui/EmptySlot'
import PlayerCard from '../../entities/room/ui/PlayerCard'

interface Props {
    players: Player[]
    hostId: string
    myId: string | undefined
    showEmptySlots?: boolean
    renderExtra?: (player: Player) => ReactNode
}

export default function PlayersList({ players, hostId, myId, showEmptySlots = true, renderExtra }: Props) {
    const emptySlots = MAX_PLAYERS - players.length

    return (
        <ul className="grid w-full max-w-[880px] grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {players.map((player) => (
                <li key={player.id}>
                    <PlayerCard
                        player={player}
                        avatar={AVATARS[player.avatar]}
                        isHost={player.id === hostId}
                        isMe={player.id === myId}
                    >
                        {renderExtra?.(player)}
                    </PlayerCard>
                </li>
            ))}

            {showEmptySlots &&
                Array.from({ length: emptySlots }, (_, index) => (
                    <li key={`empty-${index}`}>
                        <EmptySlot />
                    </li>
                ))
            }

        </ul>
    )
}
