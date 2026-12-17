import { useEffect, useRef, useState } from 'react'
import { type Room } from '../../entities/room/model/room.types'
import Button from '../../shared/ui/Button'
import MultiplayerSettingForm from './MultiplayerSettingForm'
import Toast from '../../shared/ui/Toast'
import PlayersList from './PlayersList'

interface Props {
  room: Room
  myId: string | undefined
  onLeave: () => void
}

export default function RoomLobby({ room, myId, onLeave }: Props) {
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  const showToast = (message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = setTimeout(() => setToast(null), 1800)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(room.code)
      showToast('Код скопирован')
    } catch {
      showToast('Не удалось скопировать')
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-[1312px] flex-col items-center gap-8 px-4 py-4 lg:px-16">
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-lg font-semibold text-muted lg:text-2xl">Код комнаты</p>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Скопировать код ${room.code}`}
          className="cursor-pointer text-6xl font-black tracking-[0.2em] text-accent transition hover:opacity-80 lg:text-[120px]"
        >
          {room.code}
        </button>
        <p className="text-base text-muted lg:text-lg">
          Отправьте его друзьям, чтобы они присоединились
        </p>
      </div>

      <PlayersList players={room.players} hostId={room.hostId} myId={myId} />

      {myId === room.hostId ? (
        <MultiplayerSettingForm code={room.code} />
      ) : (
        <p className="text-base text-muted">Ждём, когда хост начнёт игру</p>
      )}

      <Button variant="outline" onClick={onLeave}>
        Выйти из комнаты
      </Button>

      <Toast message={toast ?? ''} visible={toast !== null} />
    </section>
  )
}
