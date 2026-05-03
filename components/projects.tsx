"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { useState } from "react"

const categories = ["الكل", "التحول الرقمي", "الاستشارات", "التطوير", "التدريب"]

const projects = [
  {
    title: "مشروع التحول الرقمي - شركة الاتصالات",
    category: "التحول الرقمي",
    description: "تطوير منصة رقمية متكاملة لإدارة خدمات العملاء وتحسين تجربة المستخدم.",
    stats: { duration: "8 أشهر", impact: "+45% كفاءة" },
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "إعادة هيكلة - مجموعة الصناعات",
    category: "الاستشارات",
    description: "إعادة هيكلة شاملة للعمليات التشغيلية وتطوير الهيكل التنظيمي.",
    stats: { duration: "12 شهر", impact: "-30% تكاليف" },
    color: "from-chart-3/20 to-chart-3/5",
  },
  {
    title: "برنامج القيادة - البنك الوطني",
    category: "التدريب",
    description: "برنامج تدريبي متقدم لتطوير مهارات القيادة لـ 150 مدير تنفيذي.",
    stats: { duration: "6 أشهر", impact: "150 متدرب" },
    color: "from-chart-4/20 to-chart-4/5",
  },
  {
    title: "نظام ERP - شركة التجزئة",
    category: "التطوير",
    description: "تطوير وتنفيذ نظام متكامل لإدارة موارد المؤسسة.",
    stats: { duration: "10 أشهر", impact: "+60% دقة" },
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "استراتيجية النمو - المجموعة الطبية",
    category: "الاستشارات",
    description: "وضع استراتيجية توسع خمسية وخطة دخول أسواق جديدة.",
    stats: { duration: "4 أشهر", impact: "5 أسواق" },
    color: "from-chart-3/20 to-chart-3/5",
  },
  {
    title: "الأتمتة الذكية - شركة اللوجستيات",
    category: "التحول الرقمي",
    description: "أتمتة عمليات سلسلة التوريد باستخدام الذكاء الاصطناعي.",
    stats: { duration: "9 أشهر", impact: "+80% سرعة" },
    color: "from-primary/20 to-primary/5",
  },
]

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("الكل")

  const filteredProjects = activeCategory === "الكل"
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="projects" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-accent-foreground">مشاريعنا</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            قصص نجاح{" "}
            <span className="text-primary">ملهمة</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            نفتخر بشراكاتنا الناجحة مع أبرز المؤسسات في المنطقة ونتائج ملموسة قابلة للقياس.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className={activeCategory === category ? "bg-primary hover:bg-primary/90" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
            >
              {/* Image Area */}
              <div className={`aspect-[16/10] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-card/80 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ExternalLink className="w-8 h-8 text-primary" />
                  </div>
                </div>
                {/* Category Badge */}
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2 line-clamp-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <div>
                    <div className="text-xs text-muted-foreground">المدة</div>
                    <div className="font-semibold text-sm">{project.stats.duration}</div>
                  </div>
                  <div className="w-px h-8 bg-border" />
                  <div>
                    <div className="text-xs text-muted-foreground">الأثر</div>
                    <div className="font-semibold text-sm text-primary">{project.stats.impact}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button size="lg" variant="outline" className="gap-2 group">
            عرض جميع المشاريع
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
