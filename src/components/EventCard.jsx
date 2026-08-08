import { Link } from 'react-router-dom'
import CategoryTag from './CategoryTag'
import { getClubById } from '../data/mockData'

function DateStub({ dateStr }) {
  const d = new Date(dateStr)
  const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase()
  const day = d.getDate()
  const year = d.getFullYear()
  return (
    <div className="stub-perforation relative flex w-24 shrink-0 flex-col items-center justify-center gap-0.5 bg-surface-raised px-3 py-4">
      <span className="font-mono text-[11px] tracking-widest text-muted">{month}</span>
      <span className="font-display text-3xl font-semibold leading-none text-ink">{day}</span>
      <span className="font-mono text-[10px] text-muted">{year}</span>
    </div>
  )
}

export default function EventCard({ event }) {
  const club = getClubById(event.clubId)

  return (
    <Link
      to={`/events/${event.id}`}
      className="stub-card group flex overflow-hidden rounded-xl border border-black/5 bg-surface transition hover:-translate-y-0.5 hover:border-black/10 hover:shadow-lg hover:shadow-black/10"
    >
      <div className="flex-1 p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <CategoryTag category={event.category} />
          {event.status === 'past' && (
            <span className="font-mono text-[11px] uppercase tracking-wide text-muted">
              Archived
            </span>
          )}
        </div>
        <h3 className="font-display text-lg font-semibold text-ink group-hover:text-signal transition-colors">
          {event.title}
        </h3>
        <p className="mt-1 text-sm text-muted">{club?.name}</p>
        <p className="mt-3 line-clamp-2 text-sm text-ink/70">{event.description}</p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
          <span>{event.venue}</span>
          {event.prize && <span className="text-signal/90">{event.prize}</span>}
          <span>{event.registrations} registered</span>
        </div>
      </div>
      <DateStub dateStr={event.date} />
    </Link>
  )
}
