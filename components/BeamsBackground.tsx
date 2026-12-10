"use client"

import { useEffect, useState } from "react"
import { Beams } from "@/components/Beams"

const sectionColors: Record<string, string> = {
  home: "#24103f",
  workflow: "#a21414",
  projects: "#0c2340",
  contact: "#c4ced3",
}

function getDocumentTop(element: HTMLElement) {
  let top = 0
  let current: HTMLElement | null = element

  while (current) {
    top += current.offsetTop
    current = current.offsetParent as HTMLElement | null
  }

  return top
}

function getSectionTop(main: HTMLElement, index: number) {
  const wrappers = Array.from(
    main.querySelectorAll<HTMLElement>("[data-scroll-section]")
  )

  return (
    getDocumentTop(main) +
    wrappers
      .slice(0, index)
      .reduce((offset, wrapper) => offset + wrapper.offsetHeight, 0)
  )
}

export function BeamsBackground() {
  const [sectionId, setSectionId] = useState("home")
  const color = sectionColors[sectionId] ?? sectionColors.home

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"))
    let frame = 0

    const updateColor = () => {
      frame = 0
      const center = window.scrollY + window.innerHeight / 2
      const main = sections[0]?.closest<HTMLElement>("main")
      const activeSection = main && sections.find((section) => {
        const wrapper = section.closest<HTMLElement>("[data-scroll-section]")
        const index = Number(wrapper?.dataset.scrollSection ?? 0)
        const top = getSectionTop(main, index)
        return top <= center && top + section.offsetHeight > center
      })
      const currentSection =
        activeSection ??
        (main && center < getSectionTop(main, 0)
          ? sections[0]
          : sections[sections.length - 1])
      setSectionId(currentSection?.id ?? "home")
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
        beamWidth={140}
        rotation={20}
        waveLength={233}
        depth={1}
        sharpness={0.6}
        twist={0}
        fillLight={0.2}
        speed={1}
        brightness={sectionId === "home" ? 3.5 : 2.5}
        glow={0.85}
        grain={0.35}
        variation={0}
        mouseStrength={1}
        quality={0.65}
        mouseInteraction={true}
        intro={true}
        fade={0}
        opacity={1}
        backgroundColor="#0d0a14"
        dpr={undefined}
        className="h-full w-full"
        style={{ position: "absolute", inset: 0 }}
      />
    </div>
  )
}
