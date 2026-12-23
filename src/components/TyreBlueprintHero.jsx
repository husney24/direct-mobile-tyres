export default function TyreBlueprintHero() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Handwritten Top Annotation */}
      <div
        className="hidden sm:block absolute top-1 left-2 z-20 text-[#080808] text-xl sm:text-2xl leading-tight -rotate-3 pointer-events-none"
        style={{ fontFamily: "'Caveat', cursive" }}
      >
        fitted at your door,
        <br />
        day or night
      </div>

      {/* Handwritten Bottom Annotation */}
      <div
        className="hidden sm:block absolute bottom-4 right-4 z-20 text-[#E10613] text-xl sm:text-2xl leading-tight -rotate-2 pointer-events-none text-right"
        style={{ fontFamily: "'Caveat', cursive" }}
      >
        24/7 — cars, vans
        <br />
        &amp; TPMS
      </div>

      {/* Photorealistic Studio Tyre + Overlaid Technical Blueprint Arcs */}
      <div className="relative aspect-square w-full flex items-center justify-center">
        <img
          src="/images/performance-tyre-alloy.jpg"
          alt="High-performance car tyre and alloy wheel with red brake caliper"
          fetchPriority="high"
          className="w-[96%] h-[96%] object-contain mix-blend-multiply -scale-x-100"
        />

        {/* Crisp Technical Blueprint Arcs & 'X' Anchor Markers (KADE Style) */}
        <svg
          viewBox="0 0 520 520"
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M 110 85 Q 200 18 330 62"
            fill="none"
            stroke="#080808"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <path
            d="M 92 435 Q 35 280 88 120"
            fill="none"
            stroke="#080808"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <path
            d="M 390 120 Q 475 260 405 435"
            fill="none"
            stroke="#E10613"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />

          {[
            { x: 185, y: 42, color: '#080808' },
            { x: 88, y: 120, color: '#080808' },
            { x: 92, y: 435, color: '#080808' },
            { x: 405, y: 435, color: '#E10613' },
          ].map((pt, idx) => (
            <g key={idx} stroke={pt.color} strokeWidth="1.5">
              <line x1={pt.x - 5} y1={pt.y - 5} x2={pt.x + 5} y2={pt.y + 5} />
              <line x1={pt.x + 5} y1={pt.y - 5} x2={pt.x - 5} y2={pt.y + 5} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}
