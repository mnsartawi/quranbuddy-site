"use client"
import { InfiniteSlider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useEffect, useState, startTransition } from "react"

type Logo = {
  alt: string
  src?: string
  width?: number
  height?: number
  preserveColor?: boolean
  darkModeSrc?: string
  darkModeSize?: { width: number; height: number }
  render?: (theme: { mounted: boolean; resolvedTheme: string | undefined }) => React.ReactNode
}

type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: Logo[]
}

export function LogoCloud({ className, logos, ...props }: LogoCloudProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    startTransition(() => setMounted(true))
  }, [])

  return (
    <div
      {...props}
      className={cn(
        "overflow-hidden mask-[linear-gradient(to_right,transparent,black,transparent)] py-4",
        className
      )}
    >
      <InfiniteSlider gap={42} reverse>
        {logos.map((logo) => (
          <div
            key={`logo-${logo.alt}`}
            className="flex items-center justify-center"
          >
            {logo.render ? (
              logo.render({ mounted, resolvedTheme })
            ) : (
              <Image
                alt={logo.alt}
                className={cn(
                  "pointer-events-none select-none",
                  logo.preserveColor && "dark:brightness-125",
                  !logo.preserveColor && "h-4 w-auto md:h-5",
                  !logo.preserveColor && "dark:brightness-0 dark:invert"
                )}
                height={
                  mounted && logo.darkModeSize && resolvedTheme === "dark"
                    ? logo.darkModeSize.height
                    : logo.height
                }
                loading="lazy"
                src={
                  mounted && logo.darkModeSrc && resolvedTheme === "dark"
                    ? logo.darkModeSrc
                    : logo.src!
                }
                width={
                  mounted && logo.darkModeSize && resolvedTheme === "dark"
                    ? logo.darkModeSize.width
                    : logo.width
                }
              />
            )}
          </div>
        ))}
      </InfiniteSlider>
    </div>
  )
}
