import { useCallback, useEffect, useState } from 'react'
import { errorMessage } from '../services/api.js'

// Tracks data, loading and error for one API call.
export function useRequest(fn, immediate = false) {
  const [state, setState] = useState({ data: null, error: '', loading: false })
  const run = useCallback(async (...args) => {
    setState((s) => ({ ...s, error: '', loading: true }))
    try {
      setState({ data: await fn(...args), error: '', loading: false })
      return true
    } catch (e) {
      setState((s) => ({ ...s, error: errorMessage(e), loading: false }))
      return false
    }
  }, [fn])
  useEffect(() => { if (immediate) run() }, [immediate, run])
  return { ...state, run }
}

export const Panel = ({ title, children }) => (
  <section className="bg-panel border border-line rounded p-4 min-w-0">
    <h2 className="mb-3 font-semibold">{title}</h2>{children}
  </section>
)
export const Button = (props) => (
  <button {...props} className="rounded bg-accent px-4 py-2 text-sm font-medium text-navy disabled:opacity-40" />
)
export const Notice = ({ error }) => error ? <p role="alert" className="text-sm text-amber-300">{error}</p> : null
export const Empty = ({ children }) => <p className="text-sm text-slate-400">{children}</p>
