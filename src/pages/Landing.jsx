import { Link } from 'react-router-dom'
import { events, clubs } from '../data/mockData'
import EventCard from '../components/EventCard'
import CategoryTag from '../components/CategoryTag'

const pinRotations = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1', 'rotate-1']

export default function Landing() {
  const upcoming = events.filter((e) => e.status === 'upcoming').slice(0, 6)

  return (
    <div>
      {/* Hero */}
      <section className="grid gap-10 py-8 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <span className="inline-block rounded-full border border-signal/40 px-3 py-1 font-mono text-xs uppercase tracking-widest text-signal">
            15+ clubs · one board
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            Every club.
            <br />
            Every event.
            <br />
            <span className="text-signal">One board.</span>
          </h1>
          <p className="mt-5 max-w-md text-ink/70">
            Stop digging through five WhatsApp groups and a flooded inbox. See what every club on
            campus is running, register in a click, and look back at who won — permanently.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/events"
              className="rounded-md bg-signal px-5 py-3 font-mono text-xs uppercase tracking-wide text-white transition hover:brightness-95"
            >
              See what's on
            </Link>
            <Link
              to="/club-dashboard"
              className="rounded-md border border-black/15 px-5 py-3 font-mono text-xs uppercase tracking-wide text-ink transition hover:border-black/30"
            >
              I run a club
            </Link>
          </div>
        </div>

        {/* Pinned corkboard preview */}
        <div className="relative hidden md:block">
          <div className="grid grid-cols-2 gap-4">
            {upcoming.slice(0, 4).map((event, i) => (
              <div
                key={event.id}
                className={`${pinRotations[i]} rounded-lg border border-black/5 bg-surface p-4 shadow-lg shadow-black/10 transition hover:rotate-0`}
              >
                <CategoryTag category={event.category} />
                <p className="mt-2 font-display text-sm font-semibold text-ink">
                  {event.title}
                </p>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  {new Date(event.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats stamp row */}
      <section className="mt-16 grid grid-cols-2 gap-4 border-y border-black/5 py-8 font-mono md:grid-cols-4">
        {[
          { label: 'Active clubs', value: clubs.length + '+' },
          { label: 'Live events', value: upcoming.length },
          { label: 'Students on campus', value: '~2,000' },
          { label: 'Events archived', value: events.filter((e) => e.status === 'past').length },
        ].map((s) => (
          <div key={s.label}>
            <div className="font-display text-2xl font-semibold text-signal">{s.value}</div>
            <div className="mt-1 text-xs uppercase tracking-wide text-muted">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Upcoming preview */}
      <section className="mt-16">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-ink">Up next on the board</h2>
          <Link to="/events" className="font-mono text-xs uppercase text-signal hover:underline">
            View all →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  )
}
