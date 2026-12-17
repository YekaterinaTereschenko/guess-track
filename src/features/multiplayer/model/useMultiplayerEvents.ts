import { useEffect } from 'react'
import { useMultiplayerStore } from '../../../entities/room/model/useMultiplayerStore'
import type { GameFinished, PublicRound, Room, RoundResult } from '../../../entities/room/model/room.types'
import { socket } from '../../../shared/api/socket'

export function useMultiplayerEvents() {
    useEffect(() => {
        const store = useMultiplayerStore.getState()

        const handleSession = (data: { playerId: string }) => store.setPlayerId(data.playerId)
        const handleRoomUpdated = (room: Room) => store.setRoom(room)
        const handleRoundStart = (round: PublicRound) => store.startRound(round)
        const handleRoundAnswered = (data: { playerIds: string[] }) => store.setAnswered(data.playerIds)
        const handleRoundResult = (result: RoundResult) => store.setResult(result)
        const handleGameFinished = (data: GameFinished) => store.finishGame(data.scores)

        socket.on('session', handleSession)
        socket.on('room:updated', handleRoomUpdated)
        socket.on('round:start', handleRoundStart)
        socket.on('round:answered', handleRoundAnswered)
        socket.on('round:result', handleRoundResult)
        socket.on('game:finished', handleGameFinished)

        if (!socket.connected) socket.connect()

        return () => {
            socket.off('session', handleSession)
            socket.off('room:updated', handleRoomUpdated)
            socket.off('round:start', handleRoundStart)
            socket.off('round:answered', handleRoundAnswered)
            socket.off('round:result', handleRoundResult)
            socket.off('game:finished', handleGameFinished)
        }
    }, [])
}