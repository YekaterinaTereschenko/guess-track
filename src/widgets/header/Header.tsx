import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import LinkButton from '../../shared/ui/LinkButton'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const close = () => setIsOpen(false)

  return (
    <header className="relative flex items-center justify-between gap-4 px-4 py-4 lg:px-16 lg:py-8">
      <Link to="/" className="shrink-0" onClick={close}>
        <img src="/header-logo.png" alt="GuessTrack" className="w-28 lg:w-36" />
      </Link>

      <nav className="hidden lg:block">
        <ul className="flex items-center gap-4">
          <li>
            <LinkButton to="/settings" variant="primary">
              Играть
            </LinkButton>
          </li>
          <li>
            <LinkButton to="/multiplayer" variant="primary">
              Мультиплеер
            </LinkButton>
          </li>
          <li>
            <LinkButton to="/rating" variant="solid">
              Рекорды
            </LinkButton>
          </li>
        </ul>
      </nav>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/16 lg:hidden"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
          {isOpen ? (
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>

      {isOpen && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-4 top-full z-20 rounded-2xl bg-ink p-4 shadow-2xl lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            <li>
              <LinkButton to="/settings" variant="primary" onClick={close} className="h-12 w-full">
                Играть
              </LinkButton>
            </li>
            <li>
              <LinkButton
                to="/multiplayer"
                variant="primary"
                onClick={close}
                className="h-12 w-full"
              >
                Мультиплеер
              </LinkButton>
            </li>
            <li>
              <LinkButton to="/rating" variant="solid" onClick={close} className="h-12 w-full">
                Рекорды
              </LinkButton>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
