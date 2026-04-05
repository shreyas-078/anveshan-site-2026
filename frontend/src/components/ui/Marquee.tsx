import type { ReactNode } from 'react'

interface MarqueeProps {
  items: (string | ReactNode)[]
  speed?: number
  className?: string
}

export function Marquee({ items, speed = 28, className = '' }: MarqueeProps) {
  const doubled = [...items, ...items]
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className="marquee-track flex items-center"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex-shrink-0"
          >
            {typeof item === 'string' ? (
              <span className="inline-block px-8 font-mono text-sm lg:text-base tracking-[0.25em] text-text-muted uppercase">
                {item}
                <span className="mx-5 text-[#8A2BE2]/50 select-none" aria-hidden="true">
                  —
                </span>
              </span>
            ) : (
              item
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
