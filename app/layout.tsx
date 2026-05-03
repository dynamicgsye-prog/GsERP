import type { Metadata, Viewport } from "next"
import { Cairo } from "next/font/google"
import "./globals.css"

const cairo = Cairo({ 
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["400", "500", "600", "700", "800", "900"]
})

export const metadata: Metadata = {
  title: "المؤسسة | حلول مبتكرة لأعمالك",
  description: "نقدم حلولاً متكاملة ومبتكرة لتطوير أعمالك وتحقيق النمو المستدام. خبرة تمتد لسنوات في خدمة العملاء.",
  keywords: ["مؤسسة", "حلول أعمال", "استشارات", "تطوير", "خدمات مؤسسية"],
  authors: [{ name: "المؤسسة" }],
  openGraph: {
    title: "المؤسسة | حلول مبتكرة لأعمالك",
    description: "نقدم حلولاً متكاملة ومبتكرة لتطوير أعمالك وتحقيق النمو المستدام.",
    type: "website",
    locale: "ar_SA",
  },
}

export const viewport: Viewport = {
  themeColor: "#0d6366",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <body className={`${cairo.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
