import { useEffect, useRef, useState } from 'react'

interface Props {
  previewUrl?: string
  audioStarted?: () => void
}

export default function PlayButton({ previewUrl, audioStarted }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !previewUrl) return

    audio.play().catch((err) => console.warn('Автозапуск не сработал:', err))

    return () => audio.pause()
  }, [previewUrl])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      audio.play().catch((err) => console.warn('Не удалось запустить звук:', err))
    } else {
      audio.pause()
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={previewUrl}
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onPlaying={() => audioStarted?.()}
        onError={() => audioStarted?.()}
      />
      <button
        type="button"
        onClick={togglePlay}
        disabled={!previewUrl}
        aria-label={isPlaying ? 'Пауза' : 'Воспроизвести отрывок'}
        className="flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent text-ink transition hover:opacity-90 disabled:opacity-40 lg:h-24 lg:w-24"
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 lg:h-[42px] lg:w-[42px]">
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 lg:h-[42px] lg:w-[42px]">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        )}
      </button>
    </>
  )
}
