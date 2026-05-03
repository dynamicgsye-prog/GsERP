"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "ما هي الخدمات التي تقدمونها؟",
    answer: "نقدم مجموعة شاملة من الخدمات تشمل الاستشارات الإدارية، التحول الرقمي، تطوير الأعمال، إدارة المخاطر، الموارد البشرية، والدعم الفني. جميع خدماتنا مصممة لتلبية احتياجات مؤسستك الفريدة.",
  },
  {
    question: "كيف يمكنني البدء في العمل معكم؟",
    answer: "يمكنك التواصل معنا عبر نموذج الاتصال أو الاتصال المباشر. سنقوم بجدولة استشارة مجانية لفهم احتياجاتك وتقديم الحلول المناسبة. بعد ذلك، نضع خطة عمل مخصصة ونبدأ التنفيذ.",
  },
  {
    question: "ما هي مدة تنفيذ المشاريع عادةً؟",
    answer: "تختلف مدة التنفيذ حسب حجم ونوع المشروع. المشاريع الصغيرة قد تستغرق من 2-4 أشهر، بينما المشاريع الكبيرة قد تمتد من 6-12 شهر. نحرص دائماً على الالتزام بالجداول الزمنية المتفق عليها.",
  },
  {
    question: "هل تقدمون خدمات الدعم بعد انتهاء المشروع؟",
    answer: "نعم، نوفر دعماً فنياً مستمراً على مدار الساعة. كما نقدم خدمات الصيانة الدورية والتحديثات المستمرة لضمان استمرارية نجاح المشروع وتحقيق أفضل النتائج.",
  },
  {
    question: "ما هي الصناعات التي تخدمونها؟",
    answer: "نخدم مختلف القطاعات بما في ذلك البنوك والمالية، الرعاية الصحية، التجزئة، الصناعة، التقنية، والقطاع الحكومي. خبرتنا المتنوعة تمكننا من فهم التحديات الفريدة لكل صناعة.",
  },
  {
    question: "كيف تضمنون جودة الخدمات المقدمة؟",
    answer: "نلتزم بمعايير الجودة العالمية (ISO 9001:2015) ونطبق منهجيات إدارة المشاريع المعتمدة. كما نقوم بمراجعات دورية ونستمع لملاحظات العملاء لضمان تحقيق أعلى مستويات الرضا.",
  },
]

export function FAQ() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,hsl(var(--primary)/0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Header */}
          <div className="space-y-6 lg:sticky lg:top-32">
            <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
              <span className="text-sm font-medium text-accent-foreground">الأسئلة الشائعة</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
              إجابات على{" "}
              <span className="text-primary">أسئلتك</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              نجيب على الأسئلة الأكثر شيوعاً حول خدماتنا وآلية العمل معنا. 
              إذا لم تجد إجابة سؤالك، تواصل معنا مباشرة.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="font-bold">لديك سؤال آخر؟</div>
                <div className="text-sm text-muted-foreground">تواصل معنا على 920012345</div>
              </div>
            </div>
          </div>

          {/* Accordion */}
          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/50 data-[state=open]:shadow-lg transition-all"
                >
                  <AccordionTrigger className="text-right hover:no-underline py-5 text-base font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
