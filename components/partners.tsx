"use client"

import { useEffect, useRef } from "react"

const partners = [
  "شركة التقنية المتقدمة",
  "المجموعة الطبية الوطنية",
  "بنك الاستثمار العربي",
  "شركة الاتصالات السعودية",
  "مجموعة الصناعات المتحدة",
  "شركة البترول الوطنية",
  "مجموعة التجزئة الكبرى",
  "شركة الطيران العربي",
]

export function Partners() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollPosition = 0
    const scrollSpeed = 0.5

    const scroll = () => {
      scrollPosition += scrollSpeed
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0
      }
      scrollContainer.scrollLeft = scrollPosition
      requestAnimationFrame(scroll)
    }

    const animationId = requestAnimationFrame(scroll)
    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <section className="py-16 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-center text-sm text-muted-foreground font-medium">
          موثوق به من قبل أكثر من 200 مؤسسة رائدة
        </p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-16 overflow-hidden whitespace-nowrap"
        style={{ scrollBehavior: "auto" }}
      >
        {/* Duplicate for infinite scroll effect */}
        {[...partners, ...partners].map((partner, index) => (
          <div
            key={index}
            className="flex-shrink-0 px-8 py-4 bg-card rounded-xl border border-border"
          >
            <span className="text-lg font-bold text-muted-foreground/60 hover:text-muted-foreground transition-colors">
              {partner}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
