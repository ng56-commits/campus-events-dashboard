import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { events } from '../data/mockData'
import CategoryTag from '../components/CategoryTag'

const catDot = {
  astronomy: 'bg-cat-astronomy',
  literature: 'bg-cat-literature',
  coding: 'bg-cat-coding',
  cultural: 'bg-cat-cultural',
  music: 'bg-cat-music',
  sports: 'bg-cat-sports',
}

function buildMonthGrid(year, month) {
  const first = new Date(year, month, 1)
  const startDay = first.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < startDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  return cells
}

export default function CalendarView() {
  const [cursor, setCursor] = useState(new Date(2026, 7, 1)) // Aug 2026, matches mock data
  const year = cursor.getFullYear()
  const month = cursor.getMonth()

  const eventsByDay = useMemo(() => {
    const map = {}
    events
      .filter((e) => e.status === 'upcoming')
      .forEach((e) => {
        const d = new Date(e.date)
        if (d.getFullYear() === year && d.getMonth() === month) {
          const day = d.getDate()
          map[day] = map[day] || []
          map[day].push(e)
        }
      })
    return map
  }, [year, month])

  const cells = buildMonthGrid(year, month)
  const monthLabel = cursor.toLocaleString('en-US', { month: 'long', year: 'numeric' })

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-ink">Calendar</h1>
        <div className="flex items-center gap-3 font-mono text-xs uppercase text-muted">
          <button
            onClick={() => setCursor(new Date(year, month - 1, 1))}
            className="rounded border border-black/10 px-2 py-1 hover:text-ink"
          >
            ←
          </button>
          <span className="text-ink">{monthLabel}</span>
          <button
            onClick={() => setCursor(new Date(year, month + 1, 1))}
            className="rounded border border-black/10 px-2 py-1 hover:text-ink"
          >
            →
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm text-muted">
        Days with more than one event are flagged — useful for spotting scheduling clashes before
        they happen.
      </p>

      <div className="mt-6 grid grid-cols-7 gap-px overflow-hidden rounded-xl border border-black/5 bg-black/5 font-mono text-xs">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div key={d} className="bg-surface-raised px-2 py-2 text-center uppercase text-muted">
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          const dayEvents = day ? eventsByDay[day] || [] : []
          const clash = dayEvents.length > 1
          return (
            <div
              key={i}
              className={`min-h-[90px] bg-surface p-2 ${clash ? 'ring-1 ring-inset ring-signal/50' : ''}`}
            >
              {day && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-ink/70">{day}</span>
                    {clash && (
                      <span className="rounded-full bg-signal/20 px-1.5 text-[10px] text-signal">
                        clash
                      </span>
                    )}
                  </div>
                  <div className="mt-1 space-y-1">
                    {dayEvents.map((e) => (
                      <Link
                        key={e.id}
                        to={`/events/${e.id}`}
                        className="flex items-center gap-1 truncate rounded bg-surface-raised px-1.5 py-0.5 text-[10px] text-ink/80 hover:text-signal"
                      >
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${catDot[e.category]}`} />
                        <span className="truncate">{e.title}</span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {Object.entries(catDot).map(([cat]) => (
          <CategoryTag key={cat} category={cat} />
        ))}
      </div>
    </div>
  )
}
