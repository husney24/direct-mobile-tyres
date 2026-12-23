import { Link } from 'react-router-dom'
import { ArrowLeft, Phone } from 'lucide-react'
import { BUSINESS } from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import TreadRuler from '../components/TreadRuler'

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Direct Mobile Tyres',
    description: 'The requested page could not be found.',
    canonicalPath: '/404',
  })

  return (
    <section className="bg-[#F5F5F5] text-[#080808]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <div
          className="text-3xl text-[#080808] -rotate-2 mb-2"
          style={{ fontFamily: "'Caveat', cursive" }}
        >
          wrong turn?
        </div>
        <h1 className="font-display text-[88px] sm:text-[132px] font-bold leading-[0.88] tracking-[-0.05em] text-[#E10613]">
          404
        </h1>
        <p className="mt-6 text-base sm:text-lg text-[#5A606D] max-w-lg leading-relaxed">
          The page you are looking for does not exist or may have moved. Head
          back to the homepage, browse our services, or call us directly.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#080808] hover:bg-[#E10613] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] text-[#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
          >
            <span>View Services</span>
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>
      <TreadRuler theme="light" patternId="notfound-ruler" />
    </section>
  )
}
