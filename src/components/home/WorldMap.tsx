import { motion } from 'framer-motion'

const hubs = [
  { cx: 22, cy: 42, delay: 0 },
  { cx: 48, cy: 38, delay: 0.2 },
  { cx: 72, cy: 45, delay: 0.4 },
  { cx: 55, cy: 58, delay: 0.15 },
  { cx: 35, cy: 65, delay: 0.35 },
  { cx: 80, cy: 62, delay: 0.5 },
]

export function WorldMap() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-mt-line bg-[#0e0e0e] p-4 sm:p-8"
    >
      <svg
        viewBox="0 0 100 70"
        className="h-auto w-full"
        role="img"
        aria-label="World map showing royalty collection points"
      >
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(216,26,55,0.35)" />
            <stop offset="100%" stopColor="rgba(216,26,55,0)" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="35" rx="46" ry="28" fill="url(#mapGlow)" />
        <path
          d="M12 32c8-6 18-8 28-5 10 3 18-1 26-4 8-3 16 2 24 6 6 3 8 10 4 16-4 6-14 8-24 9s-22-2-32-6c-8-3-12-10-6-16z"
          fill="rgba(249,249,249,0.04)"
          stroke="rgba(249,249,249,0.08)"
        />
        <path
          d="M20 45c6 4 14 6 22 5 10-1 18 3 26 7 6 3 10 8 6 12-4 4-12 5-20 4-10-1-20-5-28-10-4-3-4-10 2-14z"
          fill="rgba(249,249,249,0.03)"
          stroke="rgba(249,249,249,0.06)"
        />
        {hubs.map((hub) => (
          <g key={`${hub.cx}-${hub.cy}`}>
            <motion.circle
              cx={hub.cx}
              cy={hub.cy}
              r="1.8"
              fill="#D81A37"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: hub.delay, type: 'spring', stiffness: 200 }}
            />
            <motion.circle
              cx={hub.cx}
              cy={hub.cy}
              r="4"
              fill="none"
              stroke="rgba(216,26,55,0.5)"
              animate={{ r: [3, 6], opacity: [0.6, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: hub.delay,
              }}
            />
          </g>
        ))}
        <path
          d="M22 42 Q48 20 72 45"
          fill="none"
          stroke="rgba(216,26,55,0.25)"
          strokeWidth="0.3"
          strokeDasharray="1 1"
        />
        <path
          d="M48 38 Q55 48 35 65"
          fill="none"
          stroke="rgba(216,26,55,0.2)"
          strokeWidth="0.3"
          strokeDasharray="1 1"
        />
      </svg>
    </motion.div>
  )
}