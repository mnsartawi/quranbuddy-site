"use client"

import "lenis/dist/lenis.css"
import { ReactLenis } from "lenis/react"

export function LenisProvider({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        wheelMultiplier: 1,
        autoRaf: true,
      }}
    >
      {children}
    </ReactLenis>
  )
}
