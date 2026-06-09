import { useEffect, useRef } from "react"
import type { StackItem } from "../data/techStack"

type LogoMarqueeProps = {
  items: StackItem[]
  direction?: "left" | "right"
}

function StackTile({ item }: { item: StackItem }) {
  const Icon = item.icon

  return (
    <div className="flex min-w-[5.5rem] shrink-0 flex-col items-center gap-2.5 rounded-xl border border-border/60 bg-background px-4 py-3 transition-colors hover:border-primary/50">
      <Icon size={32} />
      <span className="text-center text-xs font-medium text-muted-foreground">
        {item.name}
      </span>
    </div>
  )
}

export function LogoMarquee({ items, direction = "left" }: LogoMarqueeProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const trackClass =
    direction === "right"
      ? "animate-marquee-slow-reverse"
      : "animate-marquee-slow"

  const repeatedItems = [...items, ...items, ...items]

  useEffect(() => {
    const element = scrollRef.current
    if (!element) return

    const getLoopWidth = () => element.scrollWidth / 3

    const centerScroll = () => {
      element.scrollLeft = getLoopWidth()
    }

    const handleScroll = () => {
      const loopWidth = getLoopWidth()
      if (!loopWidth) return

      if (element.scrollLeft < loopWidth * 0.5) {
        element.scrollLeft += loopWidth
      } else if (element.scrollLeft > loopWidth * 1.5) {
        element.scrollLeft -= loopWidth
      }
    }

    centerScroll()
    element.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", centerScroll)

    return () => {
      element.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", centerScroll)
    }
  }, [items])

  return (
    <div
      ref={scrollRef}
      className="marquee-scroll relative overflow-x-auto overflow-y-hidden overscroll-x-contain"
      tabIndex={0}
      aria-label="Scrollable technology logos"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-card/95 to-transparent sm:w-16"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-card/95 to-transparent sm:w-16"
        aria-hidden
      />

      <div className={`marquee-track flex w-max gap-4 ${trackClass}`}>
        {repeatedItems.map((item, index) => (
          <StackTile key={`${item.name}-${index}`} item={item} />
        ))}
      </div>
    </div>
  )
}
