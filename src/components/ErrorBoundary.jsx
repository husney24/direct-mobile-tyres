import { Component } from 'react'
import { BUSINESS } from '../data/siteData'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080808] text-[#FFFFFF] flex items-center justify-center px-6">
          <div className="max-w-md w-full border border-white/15 p-8 bg-[#111111]">
            <div className="w-10 h-[2px] bg-[#E10613] mb-6" />
            <h1 className="font-display text-2xl font-bold">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm text-[#8A8A8A] leading-relaxed">
              We encountered an unexpected error loading this page. You can
              reload or call us directly for immediate assistance.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/"
                className="px-5 py-3 bg-[#FFFFFF] text-[#080808] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Return Home
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="px-5 py-3 bg-[#E10613] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
