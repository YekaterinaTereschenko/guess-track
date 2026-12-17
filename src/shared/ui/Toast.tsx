interface Props {
  message: string
  visible: boolean
}

export default function Toast({ message, visible }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4 transition duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <p className="rounded-full bg-ink px-6 py-3 text-base font-bold text-white shadow-2xl">
        {message}
      </p>
    </div>
  )
}
