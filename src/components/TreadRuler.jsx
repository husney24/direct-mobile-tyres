export default function TreadRuler({
  theme = 'light',
  patternId = 'tyre-ruler',
}) {
  const isDark = theme === 'dark'
  const bg = isDark ? 'bg-[#080808] border-white/15' : 'bg-[#FFFFFF] border-[#E5E5E5]'
  const strokeMain = isDark ? '#FFFFFF' : '#080808'

  return (
    <div
      className={`w-full h-5 border-t flex items-start overflow-hidden ${bg}`}
      aria-hidden="true"
    >
      <svg className="w-full h-5" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="48"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="14"
              stroke={strokeMain}
              strokeWidth="1.5"
              strokeOpacity={isDark ? '0.55' : '1'}
            />
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="7"
              stroke={strokeMain}
              strokeWidth="1"
              strokeOpacity={isDark ? '0.35' : '0.65'}
            />
            <line
              x1="24"
              y1="0"
              x2="24"
              y2="12"
              stroke="#E10613"
              strokeWidth="1.4"
            />
            <line
              x1="36"
              y1="0"
              x2="36"
              y2="7"
              stroke={strokeMain}
              strokeWidth="1"
              strokeOpacity={isDark ? '0.35' : '0.65'}
            />
          </pattern>
        </defs>
        <rect width="100%" height="20" fill={`url(#${patternId})`} />
      </svg>
    </div>
  )
}
