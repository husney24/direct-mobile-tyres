import { Phone } from 'lucide-react'
import { BUSINESS } from '../data/siteData'
import { WhatsAppLogo } from './BrandIcons'

export default function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#080808] border-t border-white/15 grid grid-cols-2">
      <a
        href={BUSINESS.phoneHref}
        className="flex items-center justify-center gap-2 py-4 bg-[#E10613] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em]"
      >
        <Phone className="w-4 h-4" />
        <span>Call Now</span>
      </a>
      <a
        href={BUSINESS.whatsappPrefill}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 py-4 bg-[#080808] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em]"
      >
        <WhatsAppLogo className="w-4 h-4" colored />
        <span>WhatsApp Us</span>
      </a>
    </div>
  )
}
