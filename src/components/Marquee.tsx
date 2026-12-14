import type { ReactNode } from 'react'

export function Marquee({
  children,
  direction = 'left',
  className = '',
}: {
  children: ReactNode
  direction?: 'left' | 'right'
  className?: string
}) {
  const anim =
    direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'

  return (
    <div className={`mask-fade-x overflow-hidden ${className}`}>
      <div className={`flex w-max ${anim} hover:[animation-play-state:paused]`}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}