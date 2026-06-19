import { Geist_Mono, Inter } from "next/font/google"
import { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LenisProvider } from "@/components/ui/lenis-provider"
import { ToggleTheme } from "@/components/ui/toggle-theme"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "QuranBuddy",
  description: "your app for reading/listening to Quran locally.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <ThemeProvider>
          <div className="relative flex min-h-screen w-full">
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none fixed inset-0 -z-10 size-full",
                "bg-[radial-gradient(color-mix(in_oklab,--theme(--color-foreground/.1)30%,transparent)_2px,transparent_2px)]",
                "bg-size-[12px_12px]"
              )}
            />
            <div className="fixed top-4 right-4 z-60">
              <ToggleTheme />
            </div>
            <LenisProvider>
              <div className="flex w-full flex-col">{children}</div>
            </LenisProvider>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
