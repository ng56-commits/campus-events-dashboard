import { useParams, Link } from 'react-router-dom'
import { getEventById, getClubById } from '../data/mockData'
import CategoryTag from '../components/CategoryTag'

export default function EventDetail() {
  const { id } = useParams()
  const event = getEventById(id)

  if (!event) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-xl text-ink">Event not found</p>
        <Link to="/events" className="mt-4 inline-block text-signal hover:underline">
          Back to the board
        </Link>
      </div>
    )
  }

  const club = getClubById(event.clubId)
  const isPast = event.status === 'past'

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/events" className="font-mono text-xs uppercase text-muted hover:text-ink">
        ← Back to board
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <CategoryTag category={event.category} />
        {isPast && (
          <span className="font-mono text-xs uppercase tracking-wide text-muted">Archived</span>
        )}
      </div>

      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">{event.title}</h1>
      <Link to={`/clubs/${club?.id}`} className="mt-1 inline-block text-sm text-signal hover:underline">
        Hosted by {club?.name}
      </Link>

      <p className="mt-6 text-ink/80">{event.description}</p>

      <dl className="mt-8 grid grid-cols-2 gap-6 rounded-xl border border-black/5 bg-surface p-6 font-mono text-sm">
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">Date</dt>
          <dd className="mt-1 text-ink">
            {new Date(event.date).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">Venue</dt>
          <dd className="mt-1 text-ink">{event.venue}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">Team size</dt>
          <dd className="mt-1 text-ink">{event.teamSize}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-muted">
            {isPast ? 'Prize' : 'Registration deadline'}
          </dt>
          <dd className="mt-1 text-ink">
            {isPast ? event.prize || '—' : new Date(event.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </dd>
        </div>
      </dl>

      {isPast && event.winners && (
        <div className="mt-8">
          <h2 className="font-display text-lg font-semibold text-ink">Winners</h2>
          <ul className="mt-3 space-y-2">
            {event.winners.map((w) => (
              <li
                key={w.position}
                className="flex items-center justify-between rounded-lg border border-black/5 bg-surface px-4 py-3"
              >
                <span className="font-mono text-xs uppercase tracking-wide text-signal">
                  {w.position}
                </span>
                <span className="text-ink">{w.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!isPast && (
        <button className="mt-8 w-full rounded-md bg-signal py-3 font-mono text-xs uppercase tracking-wide text-white transition hover:brightness-95">
          Register — {event.registrations} already in
        </button>
      )}
    </div>
  )
}
