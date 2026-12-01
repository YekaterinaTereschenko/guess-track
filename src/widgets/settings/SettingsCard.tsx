import type { SubmitEvent } from 'react'
import Button from '../../shared/ui/Button'
import RadioChip from '../../shared/ui/RadioChip'
import { useNavigate } from 'react-router'
import { GENRE_ARTISTS } from '../../entities/getTracks'

const genres = Object.keys(GENRE_ARTISTS)
const roundOptions = ['5', '10', '15']

export default function SettingsCard() {
  const navigate = useNavigate()

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)

    const genre = String(data.get('genre'))
    const artist = String(data.get('artist')).trim()
    const rounds = String(data.get('rounds'))

    const params = new URLSearchParams({ genre, rounds })
    if (artist) params.set('artist', artist)

    navigate(`/game?${params}`)
  }

  return (
    <div className="w-full rounded-2xl bg-white p-5 text-ink lg:max-w-[593px] lg:rounded-[28px] lg:p-11">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 lg:gap-8">
        <fieldset>
          <legend className="mb-3 text-sm font-bold text-ink/60 lg:text-[15px]">ЖАНР</legend>
          <div className="flex flex-wrap gap-2 lg:gap-3">
            {genres.map((genre, index) => (
              <RadioChip
                key={genre}
                name="genre"
                value={genre}
                label={genre}
                defaultChecked={index === 0}
              />
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-3">
          <label htmlFor="artist" className="text-sm font-bold text-ink/60 lg:text-[15px]">
            ИЛИ ИСПОЛНИТЕЛЬ
          </label>
          <input
            id="artist"
            name="artist"
            type="text"
            placeholder="Например, Queen"
            className="h-12 rounded-2xl border-2 border-muted px-4 text-base lg:h-15 lg:px-5 lg:text-lg"
          />
        </div>

        <fieldset>
          <legend className="mb-3 text-sm font-bold text-ink/60 lg:text-[15px]">РАУНДОВ</legend>
          <div className="flex gap-2 lg:gap-3">
            {roundOptions.map((count) => (
              <RadioChip
                key={count}
                name="rounds"
                value={count}
                label={count}
                defaultChecked={count === '10'}
                className="flex-1 [&>span]:h-12 lg:[&>span]:h-15"
              />
            ))}
          </div>
        </fieldset>

        <Button variant="solid" type="submit" className="h-14 w-full lg:h-16">
          Начать игру
        </Button>
      </form>
    </div>
  )
}