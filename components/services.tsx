"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Lightbulb, Settings, TrendingUp, Shield, Users, Headphones } from "lucide-react"

const services = [
  {
    icon: Lightbulb,
    title: "الاستشارات الإدارية",
    description: "نقدم استشارات متخصصة لتطوير الأداء المؤسسي وتحسين العمليات الداخلية وزيادة الكفاءة التشغيلية.",
    features: ["تحليل الأداء", "تطوير الاستراتيجيات", "إدارة التغيير"],
  },
  {
    icon: Settings,
    title: "التحول الرقمي",
    description: "نساعدك في رحلة التحول الرقمي من خلال تطبيق أحدث التقنيات والحلول الذكية.",
    features: ["أتمتة العمليات", "الحلول السحابية", "تحليل البيانات"],
  },
  {
    icon: TrendingUp,
    title: "تطوير الأعمال",
    description: "استراتيجيات متكاملة لتوسيع نطاق أعمالك ودخول أسواق جديدة وزيادة الإيرادات.",
    features: ["دراسات الجدوى", "خطط التوسع", "الشراكات"],
  },
  {
    icon: Shield,
    title: "إدارة المخاطر",
    description: "نوفر حلولاً شاملة لتقييم وإدارة المخاطر المؤسسية وضمان استمرارية الأعمال.",
    features: ["تقييم المخاطر", "خطط الطوارئ", "الامتثال"],
  },
  {
    icon: Users,
    title: "الموارد البشرية",
    description: "خدمات متكاملة لإدارة رأس المال البشري وتطوير الكفاءات وبناء ثقافة مؤسسية قوية.",
    features: ["التوظيف", "التدريب", "تقييم الأداء"],
  },
  {
    icon: Headphones,
    title: "الدعم الفني",
    description: "دعم فني متواصل على مدار الساعة لضمان استمرارية أعمالك بأعلى مستويات الكفاءة.",
    features: ["دعم 24/7", "صيانة دورية", "تحديثات مستمرة"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-accent-foreground">خدماتنا</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            حلول متكاملة لجميع{" "}
            <span className="text-primary">احتياجاتك</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            نقدم مجموعة شاملة من الخدمات المصممة خصيصاً لتلبية متطلبات مؤسستك وتحقيق أهدافك الاستراتيجية.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <Button variant="ghost" className="p-0 h-auto font-medium group/btn hover:bg-transparent">
                  <span className="text-primary">المزيد</span>
                  <ArrowLeft className="w-4 h-4 mr-2 text-primary transition-transform group-hover/btn:-translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2 group">
            عرض جميع الخدمات
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
