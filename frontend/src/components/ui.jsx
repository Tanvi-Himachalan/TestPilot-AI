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
  <section className="min-w-0 rounded-xl border border-line bg-white shadow-sm">
    <h2 className="border-b border-line px-5 py-3 font-semibold">{title}</h2>
    <div className="p-5">{children}</div>
  </section>
)
export const Button = (props) => (
  <button {...props} className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:brightness-110 disabled:opacity-40" />
)
export const Notice = ({ error }) => error ? <p role="alert" className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800">{error}</p> : null
export const Empty = ({ children }) => <p className="rounded-lg border border-dashed border-line bg-navy py-8 text-center text-sm text-slate-500">{children}</p>
