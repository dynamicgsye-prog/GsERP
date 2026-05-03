"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronRight, ChevronLeft, Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "م. أحمد الراشد",
    role: "الرئيس التنفيذي",
    company: "شركة التقنية المتقدمة",
    content: "تعاوننا مع المؤسسة كان نقطة تحول حقيقية في مسيرتنا. الفريق يتميز بالاحترافية والخبرة العميقة، وساعدونا في تحقيق نتائج فاقت توقعاتنا بكثير.",
    rating: 5,
  },
  {
    name: "د. سارة الأحمد",
    role: "مدير العمليات",
    company: "المجموعة الطبية الوطنية",
    content: "الاستشارات التي حصلنا عليها كانت دقيقة وعملية. ساعدتنا في تطوير عملياتنا وتحقيق وفورات كبيرة في التكاليف التشغيلية.",
    rating: 5,
  },
  {
    name: "أ. خالد المنصور",
    role: "نائب الرئيس للتطوير",
    company: "بنك الاستثمار العربي",
    content: "برنامج التدريب القيادي كان استثنائياً. أحدث تغييراً جذرياً في ثقافة العمل لدينا وطور مهارات فريقنا بشكل ملموس.",
    rating: 5,
  },
  {
    name: "م. نورة الفهد",
    role: "مدير تقنية المعلومات",
    company: "شركة الاتصالات السعودية",
    content: "مشروع التحول الرقمي الذي نفذناه معهم كان ناجحاً بامتياز. الالتزام بالجدول الزمني والجودة العالية هما ما يميز هذا الفريق.",
    rating: 5,
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,hsl(var(--primary)/0.08),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-accent-foreground">آراء العملاء</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            ماذا يقول{" "}
            <span className="text-primary">عملاؤنا</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            نفتخر بثقة عملائنا ونسعى دائماً لتجاوز توقعاتهم.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Card */}
            <div className="bg-card rounded-3xl p-8 md:p-12 border border-border shadow-lg relative overflow-hidden">
              {/* Quote Icon */}
              <div className="absolute top-8 left-8 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Quote className="w-8 h-8 text-primary" />
              </div>

              {/* Content */}
              <div className="pt-8 md:pt-4">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-chart-4 text-chart-4" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 text-balance">
                  &ldquo;{testimonials[currentIndex].content}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-primary">
                      {testimonials[currentIndex].name.charAt(testimonials[currentIndex].name.indexOf(" ") + 1)}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-lg">{testimonials[currentIndex].name}</div>
                    <div className="text-muted-foreground">
                      {testimonials[currentIndex].role} • {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      index === currentIndex
                        ? "bg-primary w-8"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Logos */}
        <div className="mt-20">
          <p className="text-center text-sm text-muted-foreground mb-8">عملاؤنا يثقون بنا</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {["شركة التقنية", "المجموعة الطبية", "بنك الاستثمار", "الاتصالات", "الصناعات"].map((company, index) => (
              <div
                key={index}
                className="text-xl font-bold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
