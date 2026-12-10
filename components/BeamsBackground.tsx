"use client"

import { useEffect, useState } from "react"
import { Beams } from "@/components/Beams"

const sectionColors: Record<string, string> = {
  home: "#24103f",
  workflow: "#a21414",
  projects: "#0c2340",
  contact: "#c4ced3",
}

export function BeamsBackground() {
  const [color, setColor] = useState(sectionColors.home)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"))
    let frame = 0

    const updateColor = () => {
      frame = 0
      const center = window.innerHeight / 2
      const activeSection = sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= center && bounds.bottom >= center
      })

      if (activeSection) {
        setColor(sectionColors[activeSection.id] ?? sectionColors.home)
      }
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateColor)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    updateColor()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0d0a14]"
      data-beam-color={color}
    >
      <Beams
        color={color}
        beamWidth={170}
        rotation={30}
        speed={0.7}
        brightness={1.2}
        glow={0.5}
        quality={0.65}
        mouseInteraction={false}
        backgroundColor="#0d0a14"
        dpr={undefined}
        className="h-full w-full"
        style={{ position: "absolute", inset: 0 }}
      />
    </div>
  )
}
