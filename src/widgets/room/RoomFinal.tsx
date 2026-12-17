import { useState } from 'react'
import Button from '../../shared/ui/Button'
import Loader from '../../shared/ui/Loader'
import ResultCard from '../../shared/ui/ResultCard'
import { socket } from '../../shared/api/socket'
import PlayersList from './PlayersList'
import type { Player } from '../../entities/room/model/room.types'
import { getPlaces } from '../../entities/room/lib/getPlaces'
import { useMultiplayerStore } from '../../entities/room/model/useMultiplayerStore'

interface RestartResponse {
    ok: boolean
    error?: string
}

interface Props {
    onLeave: () => void
}

const placeStyles: Record<number, string> = {
    1: 'bg-accent text-ink',
    2: 'bg-ocean text-white',
    3: 'bg-pink text-ink',
}

export default function RoomFinal({ onLeave }: Props) {
    const room = useMultiplayerStore((s) => s.room)
    const round = useMultiplayerStore((s) => s.round)
    const finalScores = useMultiplayerStore((s) => s.finalScores)
    const playerId = useMultiplayerStore((s) => s.playerId)
    const [isRestarting, setIsRestarting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const places = getPlaces(finalScores ?? [])
    const me = places.find((row) => row.id === playerId)

    if (!room || !me) return <Loader />

    const isHost = room.hostId === playerId
    const totalRounds = round?.totalRounds ?? 0

    const handleRestart = () => {
        setError(null)
        setIsRestarting(true)

        socket.emit('room:restart', { code: room.code }, (res: RestartResponse) => {
            if (!res.ok) {
                setError(res.error ?? 'Не удалось начать новую игру')
                setIsRestarting(false)
            }
        })
    }

    const isWinner = me.place === 1

    const renderPlace = (player: Player) => {
        const row = places.find((item) => item.id === player.id)
        if (!row) return null

        return (
            <>
                <span
                    className={`absolute -right-2 -top-2 flex h-9 min-w-9 items-center justify-center rounded-full px-3 text-sm font-extrabold shadow-lg ring-4 ring-brand lg:h-11 lg:min-w-11 lg:text-base ${placeStyles[row.place] ?? 'bg-light-gray text-ink'}`}
                >
                    {row.place}
                    <span className="sr-only">-е место</span>
                </span>
                <p className="text-2xl font-black lg:text-3xl">{row.score}</p>
            </>
        )
    }

    return (
        <section className="mx-auto flex w-full max-w-[1312px] flex-col items-center gap-8 px-4 py-4 text-center lg:px-16">
            <div className="flex flex-col items-center">
                {isWinner && (
                    <span className="animate-pop rounded-full bg-pink px-5 py-2 text-base font-extrabold text-ink lg:px-6 lg:py-2.5 lg:text-xl">
                        Победа!
                    </span>
                )}
                <h1 className="mt-4 text-2xl font-semibold text-muted lg:mt-5 lg:text-[32px]">
                    {isWinner ? 'Вы на первом месте' : `Вы на ${me.place}-м месте`}
                </h1>
                <p className="text-[96px] font-black leading-none tracking-[-4px] text-accent lg:text-[180px] lg:tracking-[-8px]">
                    {me.score}
                </p>
                <span className="text-xl text-muted lg:text-2xl">очков</span>
            </div>

            <div className="grid w-full max-w-[880px] grid-cols-2 gap-3 lg:gap-5">
                <ResultCard title="Место" value={`${me.place} из ${places.length}`} />
                <ResultCard title="Угадано" value={`${me.correct} из ${totalRounds}`} />
            </div>

            <PlayersList
                players={places}
                hostId={room.hostId}
                myId={playerId ?? undefined}
                showEmptySlots={false}
                renderExtra={renderPlace}
            />

            <div className="flex w-full flex-col items-center gap-3 lg:w-auto lg:flex-row lg:gap-4">
                {isHost ? (
                    <Button
                        onClick={handleRestart}
                        disabled={isRestarting}
                        className="h-14 w-full px-6 lg:h-16 lg:w-auto lg:px-10"
                    >
                        Сыграть ещё
                    </Button>
                ) : (
                    <p className="text-base text-muted lg:text-lg">Ждём, пока хост начнёт новую игру</p>
                )}
                <Button
                    variant="outline"
                    onClick={onLeave}
                    className="h-14 w-full px-6 lg:h-16 lg:w-auto lg:px-10"
                >
                    Выйти
                </Button>
            </div>

            {error && <p className="text-base text-danger">{error}</p>}
        </section>
    )
}