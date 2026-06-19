"use client"
import React from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon"
import { useScroll } from "@/components/ui/use-scroll"
import { createPortal } from "react-dom"
import { useLenis } from "lenis/react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Download, MonitorIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
export function Header() {
  const [open, setOpen] = React.useState(false)
  const scrolled = useScroll(10)
  const router = useRouter()
  const lenis = useLenis()

  const links = [
    {
      label: "Features",
      href: "#features",
    },
    {
      label: "Docs",
      href: "/docs",
    },
    {
      label: "About",
      href: "#about",
    },
  ]

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full backdrop-blur-sm transition-colors duration-500",
        scrolled ? "bg-transparent backdrop-blur-lg" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-14 w-full max-w-5xl cursor-default items-center justify-between px-4">
        <div className="flex items-center gap-2 rounded-md p-2">
          <Image
            src="/icon.ico"
            draggable={false}
            width={40}
            height={40}
            className="transform duration-300 hover:scale-110"
            alt="QuranBuddy"
          />
          <p className="font-sans text-lg font-bold text-foreground">
            QuranBuddy
          </p>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <motion.a
              key={link.label}
              className={buttonVariants({
                variant: "ghost",
                className: "relative cursor-default",
              })}
              href={link.href}
              whileHover="hover"
              onClick={(e) => {
                e.preventDefault()
                if (link.href.startsWith("#")) {
                  lenis?.scrollTo(link.href)
                } else {
                  router.push(link.href)
                }
              }}
            >
              <span className="relative">
                {link.label}
                <motion.span
                  className="absolute bottom-0 left-0 h-px bg-foreground"
                  variants={{ hover: { width: "100%" } }}
                  initial={{ width: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                />
              </span>
            </motion.a>
          ))}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">
                <Download className="size-4" />
                Download now
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Choose installer</DialogTitle>
                <DialogDescription>
                  Select the format you want to download.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-row gap-3">
                <a href="/api/download?format=exe" className="flex-1">
                  <Button
                    variant="outline"
                    className="h-auto w-full justify-start gap-3 px-4 py-3"
                  >
                    <MonitorIcon className="size-5 shrink-0" />
                    <div className="flex min-w-0 flex-col items-start gap-0.5">
                      <span className="text-sm">Setup (.exe)</span>
                      <span className="text-xs font-normal whitespace-nowrap text-muted-foreground">
                        Windows installer
                      </span>
                    </div>
                  </Button>
                </a>
                <a href="/api/download?format=msi" className="flex-1">
                  <Button
                    variant="outline"
                    className="h-auto w-full justify-start gap-3 px-4 py-3"
                  >
                    <span className="relative flex size-5 shrink-0 items-center justify-center overflow-visible">
                      <span className="absolute top-1/2 left-1/2 h-[39px] w-14 -translate-x-1/2 -translate-y-1/2">
                        <Image
                          src="/wininstaller.png"
                          alt="Windows Installer"
                          draggable={false}
                          fill
                          sizes="56px"
                          className="object-contain"
                        />
                      </span>
                    </span>
                    <div className="flex min-w-0 flex-col items-start gap-0.5">
                      <span className="text-sm">Package (.msi)</span>
                      <span className="text-xs font-normal whitespace-nowrap text-muted-foreground">
                        Microsoft Installer
                      </span>
                    </div>
                  </Button>
                </a>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <Button
          size="icon"
          variant="outline"
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <MenuToggleIcon open={open} className="size-5" duration={300} />
        </Button>
      </nav>
      <MobileMenu open={open} className="flex flex-col justify-between gap-2">
        <div className="grid gap-y-2">
          {links.map((link) => (
            <a
              key={link.label}
              className={buttonVariants({
                variant: "ghost",
                className: "justify-start",
              })}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                if (link.href.startsWith("#")) {
                  lenis?.scrollTo(link.href)
                } else {
                  router.push(link.href)
                }
                setOpen(false)
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <Button variant="outline" className="w-full bg-transparent">
            Sign In
          </Button>
          <Button className="w-full">Get Started</Button>
        </div>
      </MobileMenu>
    </header>
  )
}

type MobileMenuProps = React.ComponentProps<"div"> & {
  open: boolean
}

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
  if (!open || typeof window === "undefined") return null

  return createPortal(
    <div
      id="mobile-menu"
      className={cn(
        "bg-background/95 backdrop-blur-lg supports-backdrop-filter:bg-background/5",
        "fixed top-14 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-y md:hidden"
      )}
    >
      <div
        data-slot={open ? "open" : "closed"}
        className={cn(
          "ease-out data-[slot=open]:animate-in data-[slot=open]:zoom-in-97",
          "size-full p-4",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}
