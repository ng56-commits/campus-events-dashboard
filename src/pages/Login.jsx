export default function Login() {
  return (
    <div className="mx-auto max-w-sm py-10">
      <span className="flex h-10 w-10 items-center justify-center rounded bg-signal font-display text-base font-bold text-white">
        CB
      </span>
      <h1 className="mt-6 font-display text-2xl font-semibold text-ink">Log in</h1>
      <p className="mt-2 text-sm text-muted">
        Use your institute email — this keeps the board exclusive to campus.
      </p>

      <form className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
            Institute email
          </span>
          <input
            type="email"
            placeholder="yourname@institute.ac.in"
            className="w-full rounded-md border border-black/10 bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted"
          />
        </label>
        <label className="block">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-muted">
            Password
          </span>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-md border border-black/10 bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted"
          />
        </label>
        <button className="w-full rounded-md bg-signal py-3 font-mono text-xs uppercase tracking-wide text-white transition hover:brightness-95">
          Log in
        </button>
      </form>

      <p className="mt-6 text-center font-mono text-xs text-muted">
        Are you a club coordinator?{' '}
        <span className="text-signal">Request club access</span>
      </p>
    </div>
  )
}
