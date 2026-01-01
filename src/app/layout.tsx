import type { Metadata } from "next"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"

export const metadata: Metadata = {
  title: {
    default: "Playlog - Track Your Games",
    template: "%s | Playlog",
  },
  description:
    "Track what you play, share reviews, build lists, and connect with fellow gamers. Your complete gaming diary.",
  keywords: [
    "gaming",
    "video games",
    "game tracker",
    "game diary",
    "reviews",
    "achievements",
    "steam",
    "playstation",
    "xbox",
  ],
  authors: [{ name: "Playlog" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://playlog.app",
    title: "Playlog - Track Your Games",
    description:
      "Track what you play, share reviews, build lists, and connect with fellow gamers. Your complete gaming diary.",
    siteName: "Playlog",
  },
  twitter: {
    card: "summary_large_image",
    title: "Playlog - Track Your Games",
    description:
      "Track what you play, share reviews, build lists, and connect with fellow gamers. Your complete gaming diary.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-zinc-950 text-zinc-100 min-h-screen flex flex-col font-sans">
        <AuthProvider>
          <TooltipProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster />
          </TooltipProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
