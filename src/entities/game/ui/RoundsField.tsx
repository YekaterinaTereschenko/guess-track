import RadioChip from '../../../shared/ui/RadioChip'

const roundOptions = ['5', '10', '15']

export default function RoundsField() {
  return (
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
  )
}
