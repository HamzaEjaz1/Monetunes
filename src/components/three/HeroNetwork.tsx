const rails = [
  { d: 'M550.0,276.5 L459.1,226.8', duration: 2.248, delay: 0, arrive: 55 },
  { d: 'M550.0,318.0 L466.0,318.0', duration: 2.784, delay: 0.913, arrive: 42 },
  { d: 'M550.0,359.5 L459.1,409.2', duration: 1.958, delay: 1.61, arrive: 60 },
  { d: 'M702.0,276.5 L792.9,226.8', duration: 2.581, delay: 0.392, arrive: 45 },
  { d: 'M702.0,318.0 L786.0,318.0', duration: 2.146, delay: 2.088, arrive: 58 },
  { d: 'M702.0,359.5 L792.9,409.2', duration: 3.074, delay: 1.232, arrive: 40 },
] as const

const societies = [
  { x: 410, y: 200, src: '/prs.png', size: 38, rail: 0 },
  { x: 410, y: 318, src: '/gema.png', size: 37, rail: 1 },
  { x: 410, y: 436, src: '/sacem.png', size: 50, rail: 2 },
  { x: 842, y: 200, src: '/ascap.png', size: 56, rail: 3 },
  { x: 842, y: 318, src: '/jasrac.png', size: 56, rail: 4 },
] as const

const trail = Array.from({ length: 16 }, (_, index) => ({
  width: Number((2.6 - index * 0.08).toFixed(2)),
  dash: Math.round(30 + (index * 310) / 15),
}))

export function HeroNetwork() {
  return (
    <svg
      viewBox="360 150 532 336"
      preserveAspectRatio="xMaxYMid meet"
      className="block h-auto w-full"
      fill="none"
      role="img"
      aria-label="Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC, and 200+ collection societies worldwide"
    >
      <defs>
        <linearGradient id="societyRail" gradientUnits="userSpaceOnUse" x1="459" y1="0" x2="787" y2="0">
          <stop offset="0" stopColor="#F9F9F9" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#F9F9F9" stopOpacity="0.34" />
          <stop offset="1" stopColor="#F9F9F9" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      <g stroke="url(#societyRail)" strokeWidth="1.5" strokeLinecap="round">
        {rails.map((rail) => (
          <path key={rail.d} d={rail.d} />
        ))}
      </g>

      <g stroke="#D81A37" strokeLinecap="butt">
        {rails.map((rail) =>
          trail.map((layer) => (
            <path
              key={`${rail.arrive}-${layer.dash}`}
              className="society-flow"
              d={rail.d}
              pathLength={1000}
              strokeOpacity="0.15"
              strokeWidth={layer.width}
              strokeDasharray={`${layer.dash} 2000`}
              style={{
                animation: `${rail.duration}s ease ${rail.delay}s infinite society-flow-${rail.arrive}`,
              }}
            />
          )),
        )}
      </g>

      {rails.map((rail) => (
        <rect
          key={`land-${rail.arrive}`}
          className="society-land"
          x="560"
          y="252"
          width="132"
          height="132"
          rx="12"
          fill="none"
          stroke="#D81A37"
          strokeWidth="1.5"
          style={{
            animation: `${rail.duration}s linear ${rail.delay}s infinite society-land-${rail.arrive}`,
          }}
        />
      ))}

      {societies.map((society) => {
        const rail = rails[society.rail]
        const half = society.size / 2
        return (
          <g key={society.src} transform={`translate(${society.x} ${society.y})`}>
            <circle
              className="society-depart"
              r="48"
              fill="#F9F9F9"
              fillOpacity="0.04"
              stroke="rgba(249,249,249,0.18)"
              strokeWidth="1"
              style={{
                animation: `${rail.duration}s linear ${rail.delay}s infinite society-depart`,
              }}
            />
            <image
              href={society.src}
              x={-half}
              y={-half}
              width={society.size}
              height={society.size}
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        )
      })}

      <g transform="translate(842 436)">
        <circle
          className="society-depart"
          r="48"
          fill="#F9F9F9"
          fillOpacity="0.04"
          stroke="rgba(249,249,249,0.18)"
          strokeWidth="1"
          style={{ animation: '3.074s linear 1.232s infinite society-depart' }}
        />
        <text
          x="0"
          y="0"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#D81A37"
          fontSize="23"
          fontWeight="700"
          letterSpacing="-0.5"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          200+
        </text>
      </g>

      <g transform="translate(626 318)">
        <rect x="-66" y="-66" width="132" height="132" rx="12" fill="#D81A37" />
        <image
          href="/favicon-512.png"
          x="-33"
          y="-33"
          width="66"
          height="66"
          preserveAspectRatio="xMidYMid meet"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
      </g>
    </svg>
  )
}
