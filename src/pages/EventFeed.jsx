import { useState } from 'react'
import { events, categories } from '../data/mockData'
import EventCard from '../components/EventCard'

export default function EventFeed() {
  const [activeCategory, setActiveCategory] = useState('all')

  const upcoming = events.filter((e) => e.status === 'upcoming')
  const filtered =
    activeCategory === 'all' ? upcoming : upcoming.filter((e) => e.category === activeCategory)

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink">The board</h1>
      <p className="mt-2 text-ink/60">Everything upcoming, across every club.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory('all')}
          className={`rounded-full border px-3 py-1.5 font-mono text-xs uppercase tracking-wide transition ${
            activeCategory === 'all'
              ? 'border-signal bg-signal text-white'
              : 'border-black/15 text-muted hover:text-ink'
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs uppercase tracking-wide transition ${
              activeCategory === c.id
                ? 'border-signal bg-signal text-white'
                : 'border-black/15 text-muted hover:text-ink'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-xl border border-dashed border-black/10 p-12 text-center">
          <p className="font-display text-lg text-ink">Nothing pinned here yet</p>
          <p className="mt-2 text-sm text-muted">
            No upcoming events in this category. Check back soon, or browse another category.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  )
}
