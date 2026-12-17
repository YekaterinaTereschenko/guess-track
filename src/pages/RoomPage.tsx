import { useState, type SubmitEvent } from 'react'
import { useNavigate, useParams } from 'react-router'
import RoomLobby from '../widgets/room/RoomLobby'
import JoinByLinkForm from '../widgets/room/JoinByLinkForm'
import { useMultiplayerEvents } from '../features/multiplayer/model/useMultiplayerEvents'
import { useMultiplayerStore } from '../entities/room/model/useMultiplayerStore'
import { socket } from '../shared/api/socket'
import RoomRound from '../widgets/room/RoomRound'
import RoomFinal from '../widgets/room/RoomFinal'

interface RoomResponse {
    ok: boolean
    error?: string
}

export default function RoomPage() {
    useMultiplayerEvents()
    const { code = '' } = useParams()
    const navigate = useNavigate()
    const room = useMultiplayerStore((s) => s.room)
    const playerId = useMultiplayerStore((s) => s.playerId)
    const reset = useMultiplayerStore((s) => s.reset)
    const [error, setError] = useState<string | null>(null)

    const handleJoin = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)

        const nickname = String(new FormData(e.currentTarget).get('nickname')).trim()

        socket.emit('room:join', { code, nickname }, (res: RoomResponse) => {
            if (!res.ok) setError(res.error ?? 'Что-то пошло не так')
        })
    }

    const handleLeave = () => {
        socket.emit('room:leave', () => {
            reset()
            navigate('/multiplayer')
        })
    }

    if (!room || room.code !== code.toUpperCase()) {
        return <JoinByLinkForm code={code} error={error} onSubmit={handleJoin} />
    }

    if (room.status === 'lobby') {
        return <RoomLobby room={room} myId={playerId ?? undefined} onLeave={handleLeave} />
    }

    if (room.status === 'finished') {
        return <RoomFinal onLeave={handleLeave} />
    }

    return <RoomRound /> 
}