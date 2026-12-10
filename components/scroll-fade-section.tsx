"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { motion, useMotionValue } from "framer-motion"

function getDocumentTop(element: HTMLElement) {
  let top = 0
  let current: HTMLElement | null = element

  while (current) {
    top += current.offsetTop
    current = current.offsetParent as HTMLElement | null
  }

  return top
}

function getSectionTop(element: HTMLElement, index: number) {
  const main = element.parentElement
  if (!main) return 0

  const sections = Array.from(
    main.querySelectorAll<HTMLElement>("[data-scroll-section]")
  )

  return (
    getDocumentTop(main) +
    sections
      .slice(0, index)
      .reduce((offset, section) => offset + section.offsetHeight, 0)
  )
}

function smoothProgress(value: number) {
  const progress = Math.max(0, Math.min(1, value))
  return progress * progress * (3 - 2 * progress)
}

export function ScrollFadeSection({
  children,
  index,
}: {
  children: ReactNode
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const opacity = useMotionValue(index === 0 ? 1 : 0)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    let frame = 0

    const updateOpacity = () => {
      frame = 0
      const viewportHeight = window.innerHeight
      const scrollY = window.scrollY
      const top = getSectionTop(element, index)
      const nextTop = top + element.offsetHeight
      const entering =
        index === 0
          ? 1
          : smoothProgress((scrollY + viewportHeight - top) / viewportHeight)
      const isLast = !element.nextElementSibling
      const leaving = isLast
        ? 0
        : smoothProgress((scrollY + viewportHeight - nextTop) / viewportHeight)

      opacity.set(entering * (1 - leaving))
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateOpacity)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    updateOpacity()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [index, opacity])

  return (
    <motion.div
      ref={ref}
      className="sticky top-0"
      data-scroll-section={index}
      style={{ opacity, zIndex: index + 10 }}
    >
      {children}
    </motion.div>
  )
}
