import { useParams, Link } from 'react-router-dom'
import { getClubById, getEventsByClub } from '../data/mockData'
import EventCard from '../components/EventCard'
import CategoryTag from '../components/CategoryTag'

export default function ClubProfile() {
  const { id } = useParams()
  const club = getClubById(id)

  if (!club) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-xl text-ink">Club not found</p>
      </div>
    )
  }

  const clubEvents = getEventsByClub(club.id)
  const upcoming = clubEvents.filter((e) => e.status === 'upcoming')
  const past = clubEvents.filter((e) => e.status === 'past')

  return (
    <div>
      <CategoryTag category={club.category} />
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">{club.name}</h1>
      <p className="mt-1 text-signal">{club.tagline}</p>
      <p className="mt-4 max-w-2xl text-ink/70">{club.description}</p>
      <p className="mt-4 font-mono text-xs uppercase tracking-wide text-muted">
        {club.members} members · {past.length} events archived
      </p>

      {upcoming.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-ink">Upcoming</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {upcoming.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-ink">Past events</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {past.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}

      {upcoming.length === 0 && past.length === 0 && (
        <p className="mt-10 text-muted">No events posted yet.</p>
      )}

      <Link to="/events" className="mt-10 inline-block font-mono text-xs uppercase text-signal hover:underline">
        ← Back to the board
      </Link>
    </div>
  )
}
