"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Target, Eye, Award, Users } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "رسالتنا",
    description: "تقديم حلول مبتكرة ومستدامة تساهم في نمو وتطور المؤسسات وتحقيق أهدافها الاستراتيجية.",
  },
  {
    icon: Eye,
    title: "رؤيتنا",
    description: "أن نكون الشريك الاستراتيجي الأول للمؤسسات في المنطقة في تقديم الحلول المتكاملة.",
  },
  {
    icon: Award,
    title: "قيمنا",
    description: "الجودة والتميز والنزاهة والابتكار هي القيم الأساسية التي نلتزم بها في جميع أعمالنا.",
  },
  {
    icon: Users,
    title: "فريقنا",
    description: "نخبة من الخبراء والمتخصصين يعملون معاً لتحقيق أفضل النتائج لعملائنا.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
                <span className="text-sm font-medium text-accent-foreground">من نحن</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance">
                شريكك الموثوق نحو{" "}
                <span className="text-primary">النجاح والتميز</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                تأسست المؤسسة عام 2009 برؤية واضحة لتقديم حلول مبتكرة تلبي احتياجات 
                السوق المتغيرة. على مدار أكثر من 15 عاماً، نجحنا في بناء شراكات 
                استراتيجية مع أكثر من 200 مؤسسة رائدة.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                نؤمن بأن النجاح الحقيقي يكمن في تقديم قيمة مضافة لعملائنا من خلال 
                فهم احتياجاتهم وتقديم حلول مخصصة تحقق أهدافهم.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2 group">
                اكتشف المزيد
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </Button>
              <Button size="lg" variant="outline">
                تحميل الملف التعريفي
              </Button>
            </div>

            {/* Achievements */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-lg">جائزة التميز</div>
                  <div className="text-sm text-muted-foreground">2023</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-lg">شهادة ISO</div>
                  <div className="text-sm text-muted-foreground">9001:2015</div>
                </div>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
