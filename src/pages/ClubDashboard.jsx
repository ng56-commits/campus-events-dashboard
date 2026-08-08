import { useState } from 'react'
import { events as mockEvents, clubs, categories } from '../data/mockData'
import CategoryTag from '../components/CategoryTag'

// This page assumes a logged-in club (hardcoded to Coding Club for the demo).
// Wire this up to real auth + Supabase once the schema is in.
const currentClub = clubs.find((c) => c.id === 'code-club')

export default function ClubDashboard() {
  const [localEvents, setLocalEvents] = useState(
    mockEvents.filter((e) => e.clubId === currentClub.id)
  )
  const [form, setForm] = useState({
    title: '',
    category: currentClub.category,
    date: '',
    deadline: '',
    venue: '',
    teamSize: '',
    prize: '',
    description: '',
  })

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title || !form.date) return
    const newEvent = {
      id: `local-${Date.now()}`,
      clubId: currentClub.id,
      status: 'upcoming',
      registrations: 0,
      ...form,
    }
    setLocalEvents((prev) => [newEvent, ...prev])
    setForm({
      title: '',
      category: currentClub.category,
      date: '',
      deadline: '',
      venue: '',
      teamSize: '',
      prize: '',
      description: '',
    })
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <CategoryTag category={currentClub.category} />
        <span className="font-mono text-xs uppercase tracking-wide text-muted">
          Managing as {currentClub.name}
        </span>
      </div>
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Club dashboard</h1>
      <p className="mt-2 text-ink/60">
        Post a new event, or manage what's already on the board. (Demo only — nothing is saved
        yet; this wires up to the real database once the schema is ready.)
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        {/* Post form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-black/5 bg-surface p-6"
        >
          <h2 className="font-display text-lg font-semibold text-ink">Post an event</h2>

          <Field label="Title">
            <input
              value={form.title}
              onChange={handleChange('title')}
              placeholder="e.g. Treasure Hunt: Byte Chase"
              className="input"
              required
            />
          </Field>

          <Field label="Category">
            <select value={form.category} onChange={handleChange('category')} className="input">
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Event date">
              <input
                type="date"
                value={form.date}
                onChange={handleChange('date')}
                className="input"
                required
              />
            </Field>
            <Field label="Registration deadline">
              <input
                type="date"
                value={form.deadline}
                onChange={handleChange('deadline')}
                className="input"
              />
            </Field>
          </div>

          <Field label="Venue">
            <input
              value={form.venue}
              onChange={handleChange('venue')}
              placeholder="e.g. CS Seminar Hall"
              className="input"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Team size">
              <input
                value={form.teamSize}
                onChange={handleChange('teamSize')}
                placeholder="e.g. 2-3 members"
                className="input"
              />
            </Field>
            <Field label="Prize (optional)">
              <input
                value={form.prize}
                onChange={handleChange('prize')}
                placeholder="e.g. ₹5,000"
                className="input"
              />
            </Field>
          </div>

          <Field label="Description">
            <textarea
              value={form.description}
              onChange={handleChange('description')}
              rows={3}
              placeholder="What's this event about?"
              className="input"
            />
          </Field>

          <button
            type="submit"
            className="w-full rounded-md bg-signal py-3 font-mono text-xs uppercase tracking-wide text-white transition hover:brightness-95"
          >
            Pin to the board
          </button>
        </form>

        {/* Managed list */}
        <div>
          <h2 className="font-display text-lg font-semibold text-ink">Your events</h2>
          <div className="mt-4 space-y-3">
            {localEvents.map((e) => (
              <div
                key={e.id}
                className="flex items-center justify-between rounded-lg border border-black/5 bg-surface px-4 py-3"
              >
                <div>
                  <p className="text-sm text-ink">{e.title}</p>
                  <p className="font-mono text-[11px] text-muted">
                    {e.date} · {e.status}
                  </p>
                </div>
                <div className="flex gap-2 font-mono text-[11px] uppercase text-muted">
                  <button className="hover:text-signal">Edit</button>
                  {e.status === 'upcoming' && (
                    <button className="hover:text-signal">Post results</button>
                  )}
                </div>
              </div>
            ))}
            {localEvents.length === 0 && (
              <p className="text-sm text-muted">No events posted yet.</p>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: #FFFFFF;
          border: 1px solid rgba(43,36,32,0.16);
          border-radius: 0.375rem;
          padding: 0.5rem 0.75rem;
          color: #2B2420;
          font-size: 0.875rem;
        }
        .input::placeholder { color: #8C8072; }
      `}</style>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
        {label}
      </span>
      {children}
    </label>
  )
}
