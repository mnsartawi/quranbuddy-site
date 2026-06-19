"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Monitor } from "lucide-react"

const sections = [
  { id: "overview", label: "Overview" },
  { id: "installation", label: "Installation" },
  { id: "shortcuts", label: "Keyboard Shortcuts" },
  { id: "features", label: "Features" },
  { id: "configuration", label: "Configuration" },
  { id: "architecture", label: "Architecture" },
  { id: "commands", label: "Tauri Commands" },
  { id: "faq", label: "FAQ" },
  { id: "support", label: "Support" },
]

export default function DocsPage() {
  const [activeId, setActiveId] = useState("overview")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px" }
    )

    for (const { id } of sections) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/icon.ico"
              alt="QuranBuddy"
              width={32}
              height={32}
              className="select-none"
              draggable={false}
            />
            <span className="text-lg font-bold">QuranBuddy</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <Link
              href="/"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Home
            </Link>
            <span className="text-muted-foreground/30">/</span>
            <span className="font-medium text-[#b59043]">Docs</span>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <div className="flex gap-8 py-8 lg:py-12">
          <aside className="hidden w-56 shrink-0 lg:block">
            <nav className="sticky top-24 space-y-1">
              {sections.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document
                      .getElementById(id)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className={cn(
                    "block rounded-md px-3 py-1.5 text-sm transition-colors",
                    activeId === id
                      ? "bg-[#b59043]/10 font-medium text-[#b59043]"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {label}
                </a>
              ))}
            </nav>
          </aside>

          <main className="min-w-0 flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-12"
            >
              <h1 className="font-serif text-4xl font-light tracking-tight md:text-5xl">
                Documentation
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">
                Technical reference for QuranBuddy v0.1.0
              </p>
            </motion.div>

            <section id="overview" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                Overview
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                <p>
                  QuranBuddy is a cross-platform desktop Quran reader built with{" "}
                  <strong className="text-foreground">Tauri v2</strong> (Rust
                  backend) and{" "}
                  <strong className="text-foreground">Next.js 16</strong> (React
                  19 frontend). It uses a static site export served inside a
                  Tauri webview with full native integration via IPC commands
                  and events.
                </p>
                <p>
                  The application provides Quran reading with tajweed color
                  coding, audio recitations from 17+ reciters, verse-by-verse
                  and word-by-word audio playback, prayer times with azan
                  notifications, and a distraction-free reading experience.
                </p>
                <ul className="list-inside list-disc space-y-1">
                  <li>
                    <strong className="text-foreground">Version:</strong> 0.1.0
                  </li>
                  <li>
                    <strong className="text-foreground">Identifier:</strong>{" "}
                    com.quran.buddy
                  </li>
                  <li>
                    <strong className="text-foreground">License:</strong> Open
                    Source
                  </li>
                  <li>
                    <strong className="text-foreground">Window:</strong>{" "}
                    1280x800, frameless (custom title bar)
                  </li>
                </ul>
              </div>
            </section>

            <section id="installation" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                Installation
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                <p>
                  Download the latest installer for Windows. Choose between the
                  standard setup wizard (.exe) or the package manager format
                  (.msi).
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a href="/api/download?format=exe" className="flex-1">
                    <div className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 transition-colors hover:bg-muted/50">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-[#b59043]/10">
                        <span className="text-sm font-bold text-[#b59043]">
                          <Monitor className="size-5" />
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Setup (.exe)</p>
                        <p className="text-xs text-muted-foreground">
                          Standard NSIS installer
                        </p>
                      </div>
                    </div>
                  </a>
                  <a href="/api/download?format=msi" className="flex-1">
                    <div className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 transition-colors hover:bg-muted/50">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-muted/50">
                        <span className="text-sm font-bold text-muted-foreground">
                          <Image
                            src="/wininstaller.png"
                            alt="Windows Installer"
                            width={120}
                            height={120}
                            className="size-15 max-w-none object-contain"
                          />
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Package (.msi)</p>
                        <p className="text-xs text-muted-foreground">
                          Microsoft Software Installer
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
                <div className="rounded-2xl border bg-card p-4">
                  <h3 className="mb-2 text-sm font-semibold text-foreground">
                    Requirements
                  </h3>
                  <ul className="space-y-1.5 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#b59043]" />
                      <span>Windows 10+ (64-bit)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#b59043]" />
                      <span>~22 MB free disk space</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#b59043]" />
                      <span>
                        WebView2 Runtime (pre-installed on Windows 11)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#b59043]" />
                      <span>
                        Internet connection for recitation streaming (optional)
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="shortcuts" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                Keyboard Shortcuts
              </h2>
              <div className="overflow-hidden rounded-2xl border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium text-foreground">
                        Shortcut
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">
                        Action
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">
                        Scope
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-muted-foreground">
                    <tr>
                      <td className="px-4 py-3">
                        <kbd className="rounded-md border bg-muted px-2 py-0.5 font-mono text-xs">
                          D
                        </kbd>
                      </td>
                      <td className="px-4 py-3">Toggle dark/light theme</td>
                      <td className="px-4 py-3">Global</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">
                        <kbd className="rounded-md border bg-muted px-2 py-0.5 font-mono text-xs">
                          Escape
                        </kbd>
                      </td>
                      <td className="px-4 py-3">
                        Clear search / close dropdown
                      </td>
                      <td className="px-4 py-3">Surah reader</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">
                        <kbd className="rounded-md border bg-muted px-2 py-0.5 font-mono text-xs">
                          Ctrl
                        </kbd>{" "}
                        +{" "}
                        <kbd className="rounded-md border bg-muted px-2 py-0.5 font-mono text-xs">
                          K
                        </kbd>
                      </td>
                      <td className="px-4 py-3">Open command palette</td>
                      <td className="px-4 py-3">Global</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="features" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                Features
              </h2>
              <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    Quran Reader
                  </h3>
                  <p>
                    Full Quran text with Uthmani script, verse-by-verse
                    navigation, tajweed color coding (17 color rules),
                    translations, and word-by-word clickable text for audio
                    playback.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    Audio Recitations
                  </h3>
                  <p>
                    17+ reciters including Maher Al Muaiqly, Yasser Al Dossari,
                    Hazza Al-Balushi, and more. Supports verse-by-verse
                    streaming, offline download with progress tracking,
                    word-by-word audio, and play queue with shuffle/repeat.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    Prayer Times
                  </h3>
                  <p>
                    Accurate prayer times via Aladhan API (14 calculation
                    methods). Azan notifications, pre-prayer reminders,
                    countdown timer, 3 azan styles (Makkah, Madinah, Egypt), and
                    test notification support.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    Customization
                  </h3>
                  <p>
                    Dark/light/system theme, tajweed toggle, translations
                    toggle, configurable reciter, azan style and volume, prayer
                    calculation method, startup on login (Windows), and
                    auto-hiding title bar.
                  </p>
                </div>
              </div>
            </section>

            <section id="configuration" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                Configuration
              </h2>
              <p className="mb-4 text-sm text-muted-foreground">
                Settings are persisted as JSON at{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                  %APPDATA%/quranbuddy/config.json
                </code>{" "}
                on Windows.
              </p>
              <div className="overflow-hidden rounded-2xl border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium text-foreground">
                        Field
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">
                        Type
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">
                        Default
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-foreground">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y font-mono text-xs text-muted-foreground">
                    <tr>
                      <td className="px-4 py-3">city</td>
                      <td className="px-4 py-3">string</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">
                          &quot;Dubai&quot;
                        </code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        City for prayer times
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">country</td>
                      <td className="px-4 py-3">string</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">&quot;UAE&quot;</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Country for prayer times
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">method</td>
                      <td className="px-4 py-3">u32</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">2</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Prayer calculation method (ISNA)
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">theme</td>
                      <td className="px-4 py-3">string</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">
                          &quot;dark&quot;
                        </code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        dark / light / system
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">last_surah</td>
                      <td className="px-4 py-3">u32</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">1</code>
                      </td>
                      <td className="px-4 py-3 font-sans">Last viewed surah</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">reciter_id</td>
                      <td className="px-4 py-3">u32</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">7</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Default reciter ID
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">tajweed_enabled</td>
                      <td className="px-4 py-3">bool</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">false</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Tajweed color coding
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">translations_enabled</td>
                      <td className="px-4 py-3">bool</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">true</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Verse translations
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">
                        prayer_notifications_enabled
                      </td>
                      <td className="px-4 py-3">bool</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">false</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Prayer time alerts
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">selected_azan</td>
                      <td className="px-4 py-3">string</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">
                          &quot;Makkah&quot;
                        </code>
                      </td>
                      <td className="px-4 py-3 font-sans">Azan style</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">azan_volume</td>
                      <td className="px-4 py-3">f32</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">0.5</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Azan volume (0.0-1.0)
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">reminders_enabled</td>
                      <td className="px-4 py-3">bool</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">false</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Pre-prayer reminders
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">reminder_minutes</td>
                      <td className="px-4 py-3">u32</td>
                      <td className="px-4 py-3">
                        <code className="text-foreground">10</code>
                      </td>
                      <td className="px-4 py-3 font-sans">
                        Minutes before prayer
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="architecture" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                Architecture
              </h2>
              <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                <div className="rounded-2xl border bg-card p-5">
                  <h3 className="mb-3 font-semibold text-foreground">
                    Rust Backend
                  </h3>
                  <p className="mb-3">
                    The backend is organized into four modules:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        lib.rs
                      </code>
                      <span>
                        App setup, 40+ Tauri commands, audio playback via rodio,
                        system tray, and prayer scheduler background task
                        (30-second polling loop).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        api.rs
                      </code>
                      <span>
                        Quran.com API integration (chapters, verses, audio URLs,
                        search), azan MP3 downloads, and Aladhan prayer times.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        config.rs
                      </code>
                      <span>
                        JSON-based settings persistence with serde — stored at{" "}
                        <code className="rounded bg-muted px-1 font-mono text-xs">
                          %APPDATA%/quranbuddy/config.json
                        </code>
                        .
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        main.rs
                      </code>
                      <span>
                        Entry point with Windows console hiding on release
                        builds.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border bg-card p-5">
                  <h3 className="mb-3 font-semibold text-foreground">
                    Frontend (Next.js)
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        /
                      </code>
                      <span>
                        Splash page with command palette (cmdk) for quick
                        navigation.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        /home
                      </code>
                      <span>
                        Chapter grid with download management for each surah.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        /surah/[id]
                      </code>
                      <span>
                        Full reader with tajweed HTML, word-by-word audio, verse
                        search, and audio player.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        /settings
                      </code>
                      <span>
                        All app settings with persistence via Tauri IPC.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <code className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        /ptimes
                      </code>
                      <span>
                        Prayer times dashboard with live countdown, azan
                        preview, and notification test.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border bg-card p-5">
                  <h3 className="mb-3 font-semibold text-foreground">
                    Audio System
                  </h3>
                  <p className="mb-3">
                    A dedicated background thread (rodio) manages azan playback.
                    The frontend uses HTMLAudioElement for verse recitations:
                  </p>
                  <ul className="space-y-1.5">
                    <li>
                      <strong className="text-foreground">Streaming:</strong>{" "}
                      Direct MP3 URLs from mp3quran.net servers.
                    </li>
                    <li>
                      <strong className="text-foreground">Offline:</strong>{" "}
                      Downloaded to{" "}
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        $APPDATA/audio/{"{chapter_id:03d}"}_{"{reciter_id}"}.mp3
                      </code>
                      , served via Tauri&apos;s{" "}
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        asset://
                      </code>{" "}
                      protocol.
                    </li>
                    <li>
                      <strong className="text-foreground">Word-by-word:</strong>{" "}
                      Quran.com API or constructed URLs at{" "}
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        https://verses.quran.com/wbw/{"{chapter:03d}"}_
                        {"{verse:03d}"}_{"{word:03d}"}.mp3
                      </code>
                      .
                    </li>
                    <li>
                      <strong className="text-foreground">Audio output:</strong>{" "}
                      Supports{" "}
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                        setSinkId()
                      </code>{" "}
                      for device selection when supported.
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border bg-card p-5">
                  <h3 className="mb-3 font-semibold text-foreground">
                    Prayer Scheduler
                  </h3>
                  <p className="mb-3">
                    The Rust backend runs an async task that checks every 30
                    seconds for matching prayer times. On match, it sends an OS
                    notification via tauri-plugin-notification and plays the
                    selected azan. Pre-prayer reminders fire at the configured
                    interval. Notifications are deduplicated per prayer per day.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Azan styles: Makkah (Ali Ibn Ahmad Mala), Madinah, Egypt
                    (Abdulbasit Abdusamad).
                  </p>
                </div>
              </div>
            </section>

            <section id="commands" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                Tauri Commands
              </h2>
              <p className="mb-4 text-sm text-muted-foreground">
                All IPC commands registered in the Rust backend, callable from
                the frontend via{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                  @tauri-apps/api
                </code>
                .
              </p>
              <div className="rounded-2xl border bg-card p-5">
                <h3 className="mb-3 font-semibold text-foreground">Config</h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_settings
                    </code>{" "}
                    — Returns current Config object
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      save_settings(settings)
                    </code>{" "}
                    — Persists partial config changes
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      reset_settings
                    </code>{" "}
                    — Restores defaults
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_config_path
                    </code>{" "}
                    — Returns config file path
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      open_config_folder
                    </code>{" "}
                    — Opens directory in file manager
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_startup_setting
                    </code>{" "}
                    /{" "}
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      set_startup_setting
                    </code>{" "}
                    — Windows auto-start via registry (winreg)
                  </li>
                </ul>
              </div>
              <div className="mt-3 rounded-2xl border bg-card p-5">
                <h3 className="mb-3 font-semibold text-foreground">
                  Quran API
                </h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_chapters
                    </code>{" "}
                    — All 114 surahs from Quran.com API
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_recitations
                    </code>{" "}
                    — API reciters + 10 custom reciters (IDs 7001-7010)
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_chapter_audio(chapter_id, reciter_id)
                    </code>{" "}
                    — Audio URL for surah
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_verses_by_chapter(chapter_id)
                    </code>{" "}
                    — All verses (paginated)
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_verses_tajweed(chapter_id)
                    </code>{" "}
                    — Tajweed-coded Uthmani text
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_verse_words(chapter_id, verse_number)
                    </code>{" "}
                    — Word-level audio URLs
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      search_verses(query, page)
                    </code>{" "}
                    — Global Quran search
                  </li>
                </ul>
              </div>
              <div className="mt-3 rounded-2xl border bg-card p-5">
                <h3 className="mb-3 font-semibold text-foreground">
                  Audio Download
                </h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      download_chapter_audio(chapter_id, reciter_id)
                    </code>{" "}
                    — Downloads MP3 with progress events
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_chapter_audio_path(chapter_id, reciter_id)
                    </code>{" "}
                    — Local file path
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      delete_chapter_audio(chapter_id, reciter_id)
                    </code>{" "}
                    — Deletes cached audio
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_bulk_chapter_audio_status(reciter_id)
                    </code>{" "}
                    — Lists all downloaded chapters
                  </li>
                </ul>
              </div>
              <div className="mt-3 rounded-2xl border bg-card p-5">
                <h3 className="mb-3 font-semibold text-foreground">
                  Prayer / Azan
                </h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_prayer_times
                    </code>{" "}
                    — Fetches from Aladhan API
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      preview_azan(azan_name)
                    </code>{" "}
                    — Streams and plays azan preview
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      get_azan_list
                    </code>{" "}
                    — Available azan styles
                  </li>
                  <li>
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      trigger_test_notification
                    </code>{" "}
                    — Test OS notification + azan
                  </li>
                </ul>
              </div>
            </section>

            <section id="faq" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                FAQ
              </h2>
              <Accordion type="multiple" className="space-y-3">
                {[
                  {
                    q: "How do I change the theme?",
                    a: "Press the D key anytime to toggle between dark and light mode, or set it in Settings. The setting persists across sessions.",
                  },
                  {
                    q: "How do I download recitations for offline use?",
                    a: "Go to the Home page, click the download icon on any surah card. Progress is shown in real-time. Downloaded audio is cached at $APPDATA/audio/.",
                  },
                  {
                    q: "What reciters are available?",
                    a: "17+ reciters including Maher Al Muaiqly, Yasser Al Dossari, Hazza Al-Balushi, Salah Bukhatir, Nasser Al-Qatami, Khalid Al-Jileel, Abdullah Al-Juhany, Ali Jaber, Badr Al-Turki, and Younes Souilass (Warsh recitation).",
                  },
                  {
                    q: "How do prayer notifications work?",
                    a: "Enable prayer notifications in Settings. The app checks every 30 seconds for prayer times. You'll receive an OS notification and optional azan playback. Pre-prayer reminders can be configured up to 30 minutes before.",
                  },
                  {
                    q: "How do I change the azan style?",
                    a: "Go to Settings and select from 3 azan styles: Makkah, Madinah, or Egypt. You can preview each before selecting.",
                  },
                  {
                    q: "Is my data stored online?",
                    a: "No. All settings, downloaded audio, and preferences are stored locally. The app only connects to Quran.com API for verses, mp3quran.net for audio streaming, and Aladhan API for prayer times.",
                  },
                  {
                    q: "How do I start QuranBuddy on login?",
                    a: "Enable 'Start on login' in Settings (Windows only). This writes a registry entry to HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run.",
                  },
                  {
                    q: "How do I use word-by-word audio?",
                    a: "Open any surah in the reader. Click on any Arabic word to hear its pronunciation. Word audio highlights in gold on hover.",
                  },
                  {
                    q: "What tajweed rules are supported?",
                    a: "17 rules with distinct colors: ghunnah (orange), idgham (green), iqlab (cyan), ikhafa (purple), qalaqah (red), madda (blue shades), and more. Toggle in Settings.",
                  },
                  {
                    q: "Can I use QuranBuddy on macOS or Linux?",
                    a: "Currently Windows-only. The Tauri backend is cross-platform, and Linux/macOS builds are planned.",
                  },
                  {
                    q: "How do I reset all settings?",
                    a: "Go to Settings and click 'Reset to defaults'. This restores all config values and clears the cached prayer times.",
                  },
                  {
                    q: "How do I report a bug or request a feature?",
                    a: "Open an issue on GitHub at https://github.com/mnsartawi/quranbuddy, or email me@sartawi.dev.",
                  },
                ].map(({ q, a }) => (
                  <AccordionItem key={q} value={q}>
                    <AccordionTrigger>{q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            <section id="support" className="mb-16 scroll-mt-20">
              <h2 className="mb-4 font-serif text-2xl font-light tracking-tight">
                Support
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  QuranBuddy is free and open source. If you encounter issues or
                  have suggestions, reach out:
                </p>
                <ul className="space-y-2">
                  <li>
                    <strong className="text-foreground">GitHub:</strong>{" "}
                    <a
                      href="https://github.com/mnsartawi/quranbuddy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#b59043] hover:underline"
                    >
                      github.com/mnsartawi/quranbuddy
                    </a>
                  </li>
                  <li>
                    <strong className="text-foreground">Email:</strong>{" "}
                    <a
                      href="mailto:me@sartawi.dev"
                      className="text-[#b59043] hover:underline"
                    >
                      me@sartawi.dev
                    </a>
                  </li>
                </ul>
                <div className="mt-6 rounded-2xl border bg-card p-5 text-center">
                  <p className="mb-3 font-medium text-foreground">
                    Enjoying QuranBuddy?
                  </p>
                  <p className="mb-4 text-sm">
                    Consider supporting the project to help with development and
                    hosting costs.
                  </p>
                  <a
                    href="mailto:me@sartawi.dev"
                    className="inline-flex items-center gap-2 rounded-full border border-[#b59043]/30 bg-[#b59043]/10 px-5 py-2 text-sm font-medium text-[#b59043] transition-colors hover:bg-[#b59043]/20"
                  >
                    Get in touch
                  </a>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center text-sm text-muted-foreground md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} QuranBuddy. All rights reserved.
          </p>
          <Link href="/" className="transition-colors hover:text-foreground">
            Back to home
          </Link>
        </div>
      </footer>
    </div>
  )
}
