import { useState, type SubmitEvent } from 'react'
import { socket } from '../shared/api/socket'
import JoinForm from '../widgets/room/JoinForm'
import { useMultiplayerEvents } from '../features/multiplayer/model/useMultiplayerEvents'
import { useSocketConnected } from '../shared/api/useSocketConnected'
import { useMultiplayerStore } from '../entities/room/model/useMultiplayerStore'
import { Navigate, useNavigate } from 'react-router'

interface RoomResponse {
    ok: boolean
    code?: string
    error?: string
}

export default function MultiplayerPage() {
    useMultiplayerEvents()
    const navigate = useNavigate()
    const isConnected = useSocketConnected()
    const room = useMultiplayerStore((s) => s.room)
    const [error, setError] = useState<string | null>(null)

    const handleResponse = (res: RoomResponse) => {
        if (res.ok && res.code) {
            navigate(`/room/${res.code}`)
        } else {
            setError(res.error ?? 'Что-то пошло не так')
        }
    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)

        const data = new FormData(e.currentTarget, e.nativeEvent.submitter)
        const action = data.get('action')
        const nickname = String(data.get('nickname')).trim()
        const code = String(data.get('code')).trim()

        if (action === 'create') {
            socket.emit('room:create', { nickname }, handleResponse)
            return
        }

        if (!code) {
            setError('Введите код комнаты')
            return
        }

        socket.emit('room:join', { nickname, code }, handleResponse)
    }

    if (room) return <Navigate to={`/room/${room.code}`} replace />

    return (
        <section className="mx-auto flex w-full max-w-[1312px] flex-col items-center gap-8 px-4 py-4 lg:flex-row lg:justify-between lg:gap-16 lg:px-16">
            <div className="flex w-full flex-col lg:max-w-[567px]">
                <h1 className="text-5xl font-extrabold leading-[0.98] tracking-[-1.5px] lg:text-[88px] lg:tracking-[-3px]">
                    Играйте <span className="text-accent">вместе</span>
                </h1>
                <p className="mt-5 text-lg leading-normal text-muted lg:mt-7 lg:text-[22px]">
                    Создайте комнату и отправьте код друзьям. До четырёх игроков, одни и те же песни для всех.
                </p>
                {!isConnected && (
                    <p className="mt-4 font-bold text-pink">Нет связи с сервером. Пробуем подключиться…</p>
                )}
            </div>

            <JoinForm onSubmit={handleSubmit} error={error} />
        </section>
    )
}