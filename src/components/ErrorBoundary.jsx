import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Portfolio render error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[var(--page)] text-[var(--ink)]">
          <p className="text-sm font-medium text-[var(--ink-3)] mb-2">sirawich.com</p>
          <h1 className="text-2xl sm:text-3xl font-light tracking-[-0.02em]">
            Something went wrong
          </h1>
          <p className="mt-3 max-w-md text-[15px] text-[var(--ink-2)]">
            An unexpected error occurred while rendering this page. You can reload or return to the
            homepage.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] rounded-[8px] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-white hover:opacity-85 transition-opacity cursor-pointer"
            >
              Reload page
            </button>
            <a
              href="/"
              className="min-h-[44px] inline-flex items-center px-3 text-sm font-medium underline underline-offset-4 text-[var(--ink)] hover:opacity-70"
            >
              Back to home
            </a>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
