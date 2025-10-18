import type React from "react"
import type { Metadata } from "next"
import { Nunito, Roboto } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { AudioPlayerProvider } from "@/components/audio-player-provider"
import { ThemeProvider } from "@/components/theme-provider"

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
})

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
  weight: ["400", "500", "700", "900"],
})

export const metadata: Metadata = {
  title: "ANSRd! Labs — Research, Insights & Decision Science",
  description:
    "Premium research platform exploring Transport, Trust, Food, Dignity, and Education through podcasts, research papers, and articles.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${nunito.variable} ${roboto.variable} antialiased`} suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AudioPlayerProvider>
            <Navigation />
            <main className="min-h-screen">{children}</main>
          </AudioPlayerProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
