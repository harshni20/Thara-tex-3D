import type { Metadata, Viewport } from "next"
import { Outfit } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  title: "THARA TEX | Redefine Your Style",
  description:
    "THARA TEX is a modern clothing and fashion brand specialising in stylish T-shirts and business professional outfits. Experience the transformation of everyday fashion.",
  keywords: [
    "THARA TEX",
    "fashion",
    "luxury T-shirts",
    "business professional outfits",
    "menswear",
    "smart casual",
    "modern tailoring",
  ],
  openGraph: {
    title: "THARA TEX | Redefine Your Style",
    description:
      "Where everyday fashion meets professional elegance. Designed to make every impression count.",
    type: "website",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={outfit.variable}>
      <body className="min-h-screen bg-[#f7f4ef] font-sans text-[#141210] antialiased transition-colors duration-300 selection:bg-[#d4b483]/30 dark:bg-[#080808] dark:text-[#f5f2ed] dark:selection:text-white">
        <ThemeProvider defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
