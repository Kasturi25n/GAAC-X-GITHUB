import { Component, type ReactNode } from 'react'

type Props = { fallback: ReactNode; children: ReactNode }

/** Keeps one broken widget (e.g. a WebGL canvas) from taking down the whole page. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error('[ErrorBoundary]', error)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
