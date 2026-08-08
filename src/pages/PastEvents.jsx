import { Link } from 'react-router-dom'
import { events, getClubById } from '../data/mockData'
import CategoryTag from '../components/CategoryTag'

export default function PastEvents() {
  const past = events.filter((e) => e.status === 'past')

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink">Hall of Fame</h1>
      <p className="mt-2 text-ink/60">
        Every past event, and everyone who won — kept here for good.
      </p>

      <div className="mt-8 space-y-4">
        {past.map((event) => {
          const club = getClubById(event.clubId)
          return (
            <div
              key={event.id}
              className="rounded-xl border border-black/5 bg-surface p-6 md:flex md:items-start md:justify-between md:gap-6"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <CategoryTag category={event.category} />
                  <span className="font-mono text-xs text-muted">
                    {new Date(event.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <Link to={`/events/${event.id}`} className="mt-2 block">
                  <h2 className="font-display text-xl font-semibold text-ink hover:text-signal">
                    {event.title}
                  </h2>
                </Link>
                <p className="text-sm text-muted">{club?.name}</p>
              </div>

              {event.winners && (
                <div className="mt-4 shrink-0 md:mt-0 md:w-56">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                    Winners
                  </p>
                  <ul className="mt-2 space-y-1">
                    {event.winners.map((w) => (
                      <li key={w.position} className="flex justify-between text-sm">
                        <span className="text-signal">{w.position}</span>
                        <span className="text-ink/80">{w.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
