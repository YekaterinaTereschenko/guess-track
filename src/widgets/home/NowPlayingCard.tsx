const BARS = [
  { height: 32, color: 'bg-brand' },
  { height: 54, color: 'bg-pink' },
  { height: 75, color: 'bg-ocean' },
  { height: 43, color: 'bg-brand' },
  { height: 93, color: 'bg-pink' },
  { height: 64, color: 'bg-ocean' },
  { height: 36, color: 'bg-brand' },
  { height: 86, color: 'bg-pink' },
  { height: 50, color: 'bg-ocean' },
  { height: 71, color: 'bg-brand' },
  { height: 39, color: 'bg-pink' },
  { height: 61, color: 'bg-ocean' },
]

export default function NowPlayingCard() {
  return (
    <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-[340px] lg:mx-0 lg:aspect-auto lg:h-[540px] lg:max-w-[520px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 rotate-[4deg] rounded-[32px] bg-pink lg:rounded-[48px]"
      />

      <div className="flex h-full flex-col justify-between rounded-[32px] bg-white p-6 text-ink lg:rounded-[48px] lg:p-10">
        <p className="text-base font-bold text-ink/60 lg:text-xl">Что играет?</p>

        <div aria-hidden="true" className="flex h-1/2 items-center justify-between gap-1">
          {BARS.map((bar, index) => (
            <span
              key={index}
              className={`w-[6%] max-w-[22px] origin-center animate-wave rounded-full motion-reduce:animate-none ${bar.color}`}
              style={{
                height: `${bar.height}%`,
                animationDelay: `${-index * 0.12}s`,
                animationDuration: `${0.9 + (index % 4) * 0.15}s`,
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-end">
          <div
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-accent lg:h-[84px] lg:w-[84px]"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7 lg:h-9 lg:w-9">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
