"use client"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Download, Headphones, MonitorIcon } from "lucide-react"
import { motion } from "framer-motion"
import { SiTauri } from "react-icons/si"
import { SiNextdotjs } from "react-icons/si"
import { redirect } from "next/navigation"
import Image from "next/image"
import { startTransition } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="relative flex flex-col items-center justify-center gap-5 pt-32">
        {/* maybe later.. <a
          className={cn(
            "group mx-auto flex w-fit items-center gap-3 rounded-full border bg-card px-3 py-1 shadow",
            "animate-in transition-all delay-500 duration-500 ease-out fill-mode-backwards slide-in-from-bottom-10 fade-in"
          )}
          href="#link"
        >
          <RocketIcon className="size-3 text-muted-foreground" />
          <span className="text-xs">shipped new features!</span>
          <span className="block h-5 border-l" />

          <ArrowRightIcon className="size-3 duration-150 ease-out group-hover:translate-x-1" />
        </a>
*/}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0 } },
          }}
          className="flex flex-col items-center gap-5"
        >
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn(
              "animate-in text-center text-4xl tracking-tight text-balance delay-100 duration-500 ease-out fill-mode-backwards select-none slide-in-from-bottom-10 fade-in md:text-5xl lg:text-6xl",
              "font-serif font-light text-shadow-[0_0px_50px_theme(--color-foreground/.2)]"
            )}
          >
            QuranBuddy <br />
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto flex max-w-md justify-center text-center text-base text-nowrap text-foreground/80 sm:text-lg md:text-xl"
          >
            your lightweight quran reading/listening application
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-row flex-wrap items-center justify-center gap-3 pt-2"
          >
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-full" size="lg" variant="secondary">
                  <Download data-icon="inline-start" className="mr-2 size-4" />{" "}
                  Download setup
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
                          Microsoft Installer{" "}
                        </span>
                      </div>
                    </Button>
                  </a>
                </div>
              </DialogContent>
            </Dialog>
            <Button
              variant="outline"
              className="rounded-full dark:border-transparent dark:bg-foreground dark:text-background dark:hover:bg-[#d4d4d4]"
              size="lg"
              onClick={() => redirect("/docs")}
            >
              <Image
                src="/docs.webp"
                alt="docs"
                width={16}
                height={16}
                draggable={false}
                className="mr-1"
              />{" "}
              Learn more{" "}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-5xl px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center gap-12 md:flex-row"
      >
        <div className="flex-1 space-y-4">
          <h2 className="font-serif text-3xl font-light tracking-tight select-none md:text-4xl">
            About <span className="text-[#b59043]">QuranBuddy</span>
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            QuranBuddy is a lightweight desktop application built for people who
            want to read/listen to Quran.
          </p>
          <p className="-translate-y-4 leading-relaxed text-muted-foreground">
            Built with
            <SiTauri className="mr-1 inline size-5 translate-x-1 -translate-y-0.5" />{" "}
            Tauri and
            <SiNextdotjs className="mr-1 inline size-5 translate-x-1 -translate-y-0.5" />{" "}
            Next.js, it offers a clean, distraction-free experience with support
            for prayer times and more. No bloat, just the app you need for your
            daily Quran routine.
          </p>
        </div>
        <div className="flex-1">
          <Image
            src="/icon.ico"
            alt="QuranBuddy app"
            width={300}
            height={300}
            className="mx-auto h-auto max-w-full translate-x-5 rounded-2xl select-none"
            draggable={false}
          />
        </div>
      </motion.div>
    </section>
  )
}

export function FeaturesSection() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    startTransition(() => setMounted(true))
  }, [])

  const features = [
    {
      title: "Read the Quran",
      description: "Clear, beautiful Arabic text with translations",
      icon: { src: "/quran.png", width: 70, height: 70 },
    },
    {
      title: "Listen to the Quran",
      description:
        "High-quality recitations from reciters like: Maher Al Muaiqly, Yasser Al Dossari and many more",
      icon: Headphones,
    },
    {
      title: "Prayer Times",
      description: "Accurate prayer times based on your location",
      icon: {
        src:
          mounted && resolvedTheme === "dark"
            ? "/prayerwhite.png"
            : "/prayer.png",
        width: 28,
        height: 28,
      },
    },
  ]

  return (
    <section id="features" className="mx-auto w-full max-w-5xl px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="mb-12 translate-x-20 -translate-y-15 text-left font-sans text-3xl font-bold tracking-tight md:text-4xl">
          Features
        </h2>
        <div className="mx-auto flex max-w-3xl -translate-y-18 flex-col gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group flex items-center gap-5 rounded-2xl border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#b59043]/5"
            >
              <div className="flex size-14 shrink-0 items-center justify-center select-none">
                {"src" in feature.icon ? (
                  <Image
                    src={feature.icon.src}
                    alt={feature.title}
                    width={feature.icon.width}
                    height={feature.icon.height}
                    draggable={false}
                    className="max-h-9 w-auto opacity-80"
                  />
                ) : (
                  <feature.icon
                    className="text-[#b59043] dark:text-white"
                    size={24}
                  />
                )}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="twhitespace-nowrap text-sm leading-relaxed text-nowrap whitespace-nowrap text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="mx-auto w-full max-w-5xl -translate-y-20 px-4 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="mb-4 font-sans text-3xl font-light tracking-tight md:text-4xl">
          Free &amp; Open Source
        </h2>
        <p className="mx-auto mb-8 max-w-lg font-sans text-muted-foreground">
          QuranBuddy is completely free to use. If you find it valuable,
          consider supporting the project to help with development and hosting
          costs.
        </p>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="lg" className="rounded-full">
              Donate
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Coming soon</DialogTitle>
              <DialogDescription>
                In the meantime, you can reach out to me at{" "}
                <a
                  href="mailto:me@sartawi.dev"
                  className="text-[#b59043] hover:underline"
                >
                  me@sartawi.dev
                </a>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </motion.div>
    </section>
  )
}
