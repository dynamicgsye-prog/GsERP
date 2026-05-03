"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary-foreground)/0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(var(--primary-foreground)/0.05),transparent_50%)]" />
      
      {/* Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--primary-foreground)/0.05)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary-foreground)/0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/20 px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">ابدأ رحلة نجاحك الآن</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 text-balance">
            هل أنت مستعد للارتقاء بأعمالك إلى المستوى التالي؟
          </h2>

          {/* Description */}
          <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            انضم إلى أكثر من 200 مؤسسة نجحت في تحقيق أهدافها معنا. 
            احصل على استشارة مجانية اليوم واكتشف كيف يمكننا مساعدتك.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              variant="secondary"
              className="gap-2 group text-base px-8"
            >
              احجز استشارة مجانية
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8"
            >
              تواصل معنا
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12 pt-12 border-t border-primary-foreground/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">98%</div>
              <div className="text-sm text-primary-foreground/70">رضا العملاء</div>
            </div>
            <div className="w-px h-12 bg-primary-foreground/20 hidden md:block" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">15+</div>
              <div className="text-sm text-primary-foreground/70">سنة خبرة</div>
            </div>
            <div className="w-px h-12 bg-primary-foreground/20 hidden md:block" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">500+</div>
              <div className="text-sm text-primary-foreground/70">مشروع منجز</div>
            </div>
            <div className="w-px h-12 bg-primary-foreground/20 hidden md:block" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">24/7</div>
              <div className="text-sm text-primary-foreground/70">دعم متواصل</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
