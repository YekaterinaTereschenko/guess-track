import { Link } from 'react-router'
import LinkButton from '../shared/ui/LinkButton'

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4 px-4 py-4 lg:px-16 lg:py-8">
      <Link to="/" className="shrink-0">
        <img src="/header-logo.png" alt="GuessTrack" className="w-28 lg:w-36" />
      </Link>

      <nav>
        <ul className="flex items-center gap-2 lg:gap-4">
          <li>
            <LinkButton to="/settings" variant="primary">Играть</LinkButton>
          </li>
          <li>
            <LinkButton to="/rating" variant="solid">Рекорды</LinkButton>
          </li>
        </ul>
      </nav>
    </header>
  )
}