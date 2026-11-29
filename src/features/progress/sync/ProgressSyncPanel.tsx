import { useEffect, useId, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui'
import { lessons } from '@/data/learning'
import { isSupabaseConfigured } from '@/services/supabase/client'
import { progressStore } from '../progressStore'
import { useProgress } from '../useProgress'
import { initProgressSync, sendSignInLink, signOut, useSyncState, type SyncState } from './syncService'

/** Learner's progress summary plus optional cross-device sync. Works without any backend. */
export function ProgressSyncPanel() {
  const progress = useProgress()
  const sync = useSyncState()
  useEffect(() => initProgressSync(), [])

  const signedIn = isSupabaseConfigured && !!sync.email
  const attempts = progress.quizAttempts.length
  const empty = progress.completedLessons.length === 0 && progress.quizAttempts.length === 0

  const reset = () => {
    const where = signedIn ? 'on this device (synced copies stay in your account)' : 'on this device'
    if (window.confirm(`Clear your saved progress ${where}?`)) progressStore.reset()
  }

  return (
    <section aria-labelledby="progress-heading" className="rounded-card border border-line bg-card p-6 sm:p-8">
      <h2 id="progress-heading" className="text-2xl font-semibold">Your progress</h2>

      <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
        <div className="bg-card p-4">
          <dt className="text-sm text-muted">Lessons completed</dt>
          <dd className="mt-1 font-display text-3xl font-semibold">
            {progress.completedLessons.length}
            {lessons.length > 0 && <span className="text-lg font-medium text-muted"> / {lessons.length}</span>}
          </dd>
        </div>
        <div className="bg-card p-4">
          <dt className="text-sm text-muted">Quiz attempts</dt>
          <dd className="mt-1 font-display text-3xl font-semibold">{attempts}</dd>
        </div>
      </dl>

      {isSupabaseConfigured ? (
        signedIn ? <SignedIn sync={sync} /> : <SignInForm />
      ) : (
        <p className="mt-5 leading-relaxed text-muted">
          Your progress is stored only in this browser, on this device. Nothing is sent to a server and no account is needed.
          Clearing your browser data will clear it too.
        </p>
      )}

      <div className="mt-6 border-t border-line pt-5">
        <Button variant="ghost" onClick={reset} disabled={empty} className="-ml-4">
          Reset progress on this device
        </Button>
      </div>
    </section>
  )
}

function SignInForm() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [phase, setPhase] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setPhase('sending')
    setError(null)
    const err = await sendSignInLink(email.trim())
    setError(err)
    setPhase(err ? 'idle' : 'sent')
  }

  return (
    <div className="mt-5">
      <p className="leading-relaxed text-muted">
        Progress is saved on this device. If you want it on your other devices too, sign in with an email link. It is
        optional and there is no password.
      </p>
      {phase === 'sent' ? (
        <p role="status" className="mt-4 rounded-md bg-sage px-4 py-3">
          Sign-in link sent to <strong className="font-medium">{email.trim()}</strong>. Open it on this device to start syncing.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor={id} className="text-sm font-medium">Email</label>
            <input
              id={id}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-describedby={error ? `${id}-error` : undefined}
              className="mt-1 h-10 w-full rounded-md border border-ink/20 bg-card px-3 text-ink focus-visible:border-accent"
            />
          </div>
          <Button type="submit" disabled={phase === 'sending'}>
            {phase === 'sending' ? 'Sending…' : 'Send sign-in link'}
          </Button>
        </form>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-unstable">
          Could not send the sign-in link: {error}
        </p>
      )}
    </div>
  )
}

function statusText(sync: SyncState) {
  if (sync.status === 'syncing') return 'Syncing…'
  if (sync.status === 'unavailable') return 'Sync unavailable — progress saved on this device'
  if (sync.lastSyncedAt) return `Last synced at ${new Date(sync.lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
  return 'Waiting to sync'
}

function SignedIn({ sync }: { sync: SyncState }) {
  return (
    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p>
          Signed in as <strong className="font-medium">{sync.email}</strong>
        </p>
        <p role="status" className={sync.status === 'unavailable' ? 'mt-1 text-sm text-unstable' : 'mt-1 text-sm text-muted'}>
          {statusText(sync)}
        </p>
      </div>
      <Button variant="secondary" onClick={() => void signOut()}>Sign out</Button>
    </div>
  )
}
