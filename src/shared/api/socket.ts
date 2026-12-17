import { io } from 'socket.io-client'

function readSessionId(): string | undefined {
    try {
        return sessionStorage.getItem('sessionId') ?? undefined
    } catch {
        return undefined
    }
}

export const socket = io(import.meta.env.VITE_SERVER_URL, {
    autoConnect: false,
    auth: { sessionId: readSessionId() },
})

socket.on('session', ({ sessionId }: { sessionId: string }) => {
    try {
        sessionStorage.setItem('sessionId', sessionId)
    } catch {
        return
    }
    socket.auth = { sessionId }
})