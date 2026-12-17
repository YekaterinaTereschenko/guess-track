import { useState, type SubmitEvent } from 'react'
import { socket } from '../../shared/api/socket'
import Button from '../../shared/ui/Button'
import GenreField from '../../entities/track/ui/GenreField'
import RoundsField from '../../entities/game/ui/RoundsField'

interface StartResponse {
  ok: boolean
  error?: string
}

interface Props {
  code: string
}

export default function MultiplayerSettingForm({ code }: Props) {
  const [isStarting, setIsStarting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setIsStarting(true)

    const data = new FormData(e.currentTarget)
    const genre = String(data.get('genre'))
    const rounds = Number(data.get('rounds'))

    socket.emit('game:start', { code, genre, rounds }, (res: StartResponse) => {
      if (!res.ok) {
        setError(res.error ?? 'Не удалось начать игру')
        setIsStarting(false)
      }
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-[880px] flex-col gap-5 rounded-2xl bg-white p-5 text-ink lg:rounded-[28px] lg:p-8"
    >
      <GenreField />
      <RoundsField />

      <Button type="submit" variant="solid" disabled={isStarting} className="h-14 w-full lg:h-16">
        {isStarting ? 'Загружаем треки…' : 'Начать игру'}
      </Button>

      {error && (
        <p role="alert" className="font-bold text-danger">
          {error}
        </p>
      )}
    </form>
  )
}
