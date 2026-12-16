import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  /** Shown in place of the failed subtree. Defaults to nothing for non-critical sections. */
  fallback?: ReactNode
  name?: string
}

/**
 * Keeps one broken section from taking down the whole page. Each section is
 * wrapped individually, and the app root has a full-page fallback.
 */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[Evening Eats] ${this.props.name ?? 'Section'} failed to render`, error, info.componentStack)
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null
    return this.props.children
  }
}

export function PageFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-forest px-6 text-center text-cream">
      <p className="font-serif text-4xl italic">Evening Eats</p>
      <p className="mt-4 max-w-sm text-cream/70">Something went wrong while loading the page. Please refresh to try again.</p>
      <button type="button" onClick={() => window.location.reload()} className="btn btn-primary mt-8">
        <span>Refresh</span>
      </button>
    </div>
  )
}
