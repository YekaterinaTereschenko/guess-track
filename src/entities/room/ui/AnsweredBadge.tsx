export default function AnsweredBadge() {
  return (
    <span className="absolute -right-2 -top-2 flex h-9 w-9 animate-pop items-center justify-center rounded-full bg-success text-white shadow-lg ring-4 ring-brand lg:h-11 lg:w-11">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 lg:h-6 lg:w-6">
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="sr-only">ответил</span>
    </span>
  )
}
