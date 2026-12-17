import { useEffect, useState } from 'react'
import { socket } from './socket'

export function useSocketConnected() {
    const [isConnected, setIsConnected] = useState(socket.connected)

    useEffect(() => {
        const handleConnect = () => setIsConnected(true)
        const handleDisconnect = () => setIsConnected(false)

        socket.on('connect', handleConnect)
        socket.on('disconnect', handleDisconnect)

        return () => {
            socket.off('connect', handleConnect)
            socket.off('disconnect', handleDisconnect)
        }
    }, [])

    return isConnected
}