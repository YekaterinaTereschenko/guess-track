import RadioChip from '../../../shared/ui/RadioChip'
import { GENRE_ARTISTS } from '../api/getTracks'

const genres = Object.keys(GENRE_ARTISTS)

export default function GenreField() {
  return (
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
  )
}
