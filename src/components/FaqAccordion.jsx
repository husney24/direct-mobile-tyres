import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="border-t border-[#080808] divide-y divide-[#E5E5E5] border-b border-b-[#E5E5E5]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div key={item.q} className="bg-[#FFFFFF]">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 px-1 sm:px-2 flex items-center justify-between gap-6 text-left cursor-pointer group"
            >
              <span
                className={`font-display text-base sm:text-lg font-bold transition-colors ${
                  isOpen
                    ? 'text-[#E10613]'
                    : 'text-[#080808] group-hover:text-[#E10613]'
                }`}
              >
                {item.q}
              </span>
              <span className="shrink-0 w-7 h-7 border border-[#080808] flex items-center justify-center text-[#080808] group-hover:bg-[#080808] group-hover:text-[#FFFFFF] transition-colors">
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="pb-6 px-1 sm:px-2 pr-10 text-sm sm:text-base leading-relaxed text-[#5A606D] max-w-3xl">
                {item.a}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
