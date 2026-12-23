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

      {/* Architectural Tyre & Alloy Wheel + Technical Callout Lines */}
      <svg
        viewBox="0 0 520 520"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Precision tyre and alloy wheel technical illustration"
      >
        {/* Outer Tyre Sidewall */}
        <circle cx="260" cy="260" r="218" fill="#080808" />
        <circle
          cx="260"
          cy="260"
          r="218"
          fill="none"
          stroke="#111111"
          strokeWidth="4"
        />

        {/* Subtle Tread Shoulder Blocks */}
        <g stroke="#181818" strokeWidth="6" strokeLinecap="butt">
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10 * Math.PI) / 180
            const x1 = 260 + Math.cos(angle) * 196
            const y1 = 260 + Math.sin(angle) * 196
            const x2 = 260 + Math.cos(angle) * 216
            const y2 = 260 + Math.sin(angle) * 216
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
          })}
        </g>

        {/* Sidewall Rib Rings */}
        <circle
          cx="260"
          cy="260"
          r="186"
          fill="none"
          stroke="#1D1D1D"
          strokeWidth="2"
        />
        <circle
          cx="260"
          cy="260"
          r="164"
          fill="none"
          stroke="#262626"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />

        {/* Rim Lip */}
        <circle cx="260" cy="260" r="142" fill="#111111" />
        <circle
          cx="260"
          cy="260"
          r="142"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <circle
          cx="260"
          cy="260"
          r="134"
          fill="none"
          stroke="#8A8A8A"
          strokeWidth="1"
        />

        {/* Brake Rotor */}
        <circle cx="260" cy="260" r="108" fill="#0B0B0B" />
        <circle
          cx="260"
          cy="260"
          r="94"
          fill="none"
          stroke="#222222"
          strokeWidth="1.5"
          strokeDasharray="2 6"
        />

        {/* Red Performance Caliper */}
        <path
          d="M 335 205 A 95 95 0 0 1 345 300 L 315 292 A 68 68 0 0 0 308 218 Z"
          fill="#E10613"
        />

        {/* 5 Twin-Spoke Motorsport Alloy Wheel */}
        <g>
          {Array.from({ length: 5 }).map((_, i) => {
            const deg = i * 72 - 90
            return (
              <g key={i} transform={`rotate(${deg} 260 260)`}>
                <path
                  d="M 246 232 L 236 126 L 248 124 L 256 232 Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M 264 232 L 272 124 L 284 126 L 274 232 Z"
                  fill="#E5E5E5"
                />
              </g>
            )
          })}
        </g>

        {/* Center Hub & Lug Bolts */}
        <circle cx="260" cy="260" r="36" fill="#080808" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="260" cy="260" r="15" fill="#E10613" />
        <circle cx="260" cy="260" r="6" fill="#080808" />
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = ((i * 72 - 54) * Math.PI) / 180
          const cx = 260 + Math.cos(angle) * 24
          const cy = 260 + Math.sin(angle) * 24
          return <circle key={i} cx={cx} cy={cy} r="3.5" fill="#FFFFFF" />
        })}

        {/* Technical Blueprint Arcs & 'X' Anchor Markers (KADE Style) */}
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

        {/* Anchor X Markers */}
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
  )
}
