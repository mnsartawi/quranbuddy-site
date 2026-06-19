"use client"
import { LogoCloud } from "@/components/ui/logo-cloud-3"
import { SiRust, SiTypescript } from "react-icons/si"

const logos = [
  {
    src: "/tauri.png",
    alt: "Tauri",
    width: 40,
    height: 40,
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
    alt: "Next.js",
    width: 40,
    height: 40,
  },
  {
    src: "https://raw.githubusercontent.com/reactjs/react.dev/main/public/images/brand/wordmark_light.svg",
    alt: "React",
    width: 120,
    height: 36,
    preserveColor: true,
  },
  {
    alt: "Rust",
    render: () => (
      <span className="inline-flex items-center gap-1.5">
        <SiRust className="h-10 w-auto" />
        <span className="text-lg font-semibold">Rust</span>
      </span>
    ),
  },
  {
    alt: "TypeScript",
    render: () => (
      <span className="inline-flex items-center gap-1.5">
        <SiTypescript className="h-8 w-auto text-[#3178C6] dark:brightness-125" />
        <span className="text-lg font-semibold">TypeScript</span>
      </span>
    ),
  },
  {
    src: "https://raw.githubusercontent.com/tailwindlabs/tailwindcss.com/main/src/app/(docs)/brand/img/tailwindcss-logotype.svg",
    alt: "Tailwind CSS",
    width: 200,
    height: 200,
    preserveColor: true,
  },
  {
    src: "/quran.com.png",
    alt: "Quran.com",
    width: 140,
    height: 140,
    darkModeSrc: "/quran.comwhite.png",
    preserveColor: true,
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
    alt: "Node.js",
    width: 100,
    height: 60,
    preserveColor: true,
  },
  {
    src: "https://raw.githubusercontent.com/npm/logos/master/npm%20logo/classic/npm-2009.svg",
    alt: "npm",
    width: 80,
    height: 30,
    preserveColor: true,
  },
]

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto w-full max-w-5xl space-y-8 px-4 pt-6 pb-6 select-none">
        <LogoCloud logos={logos} />
        <p className="text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} QuranBuddy. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
