import { clubs, events } from '../data/mockData'
import CategoryTag from '../components/CategoryTag'

export default function AdminDashboard() {
  const upcoming = events.filter((e) => e.status === 'upcoming')
  const totalRegistrations = events.reduce((sum, e) => sum + (e.registrations || 0), 0)

  const clubStats = clubs
    .map((club) => {
      const clubEvents = events.filter((e) => e.clubId === club.id)
      const regs = clubEvents.reduce((sum, e) => sum + (e.registrations || 0), 0)
      return { ...club, eventCount: clubEvents.length, regs }
    })
    .sort((a, b) => b.regs - a.regs)

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink">Admin overview</h1>
      <p className="mt-2 text-ink/60">Institute-wide activity, at a glance.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Active clubs', value: clubs.length },
          { label: 'Live events', value: upcoming.length },
          { label: 'Total registrations', value: totalRegistrations },
          { label: 'Events archived', value: events.filter((e) => e.status === 'past').length },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-black/5 bg-surface p-5">
            <div className="font-display text-2xl font-semibold text-signal">{s.value}</div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-display text-xl font-semibold text-ink">Club activity</h2>
      <div className="mt-4 overflow-hidden rounded-xl border border-black/5">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-raised font-mono text-[11px] uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Club</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Events</th>
              <th className="px-4 py-3">Registrations</th>
            </tr>
          </thead>
          <tbody>
            {clubStats.map((c) => (
              <tr key={c.id} className="border-t border-black/5 bg-surface">
                <td className="px-4 py-3 text-ink">{c.name}</td>
                <td className="px-4 py-3">
                  <CategoryTag category={c.category} />
                </td>
                <td className="px-4 py-3 font-mono text-ink/70">{c.eventCount}</td>
                <td className="px-4 py-3 font-mono text-ink/70">{c.regs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
