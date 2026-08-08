import { NavLink } from 'react-router-dom'

const links = [
  { to: '/events', label: 'Board' },
  { to: '/calendar', label: 'Calendar' },
  { to: '/past-events', label: 'Hall of Fame' },
  { to: '/club-dashboard', label: 'Club Dashboard' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded bg-signal font-display text-sm font-bold text-white">
            CB
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Campus Board
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 font-mono text-xs uppercase tracking-wide transition ${
                  isActive
                    ? 'bg-surface-raised text-signal'
                    : 'text-muted hover:text-ink'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/login"
          className="rounded-md border border-signal/40 px-3 py-2 font-mono text-xs uppercase tracking-wide text-signal transition hover:bg-signal hover:text-white"
        >
          Log in
        </NavLink>
      </div>
    </header>
  )
}
