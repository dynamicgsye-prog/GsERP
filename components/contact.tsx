"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react"
import { useState } from "react"

const contactInfo = [
  {
    icon: MapPin,
    title: "العنوان",
    details: ["الرياض، المملكة العربية السعودية", "حي العليا، شارع الملك فهد"],
  },
  {
    icon: Phone,
    title: "الهاتف",
    details: ["920012345", "+966 11 234 5678"],
  },
  {
    icon: Mail,
    title: "البريد الإلكتروني",
    details: ["info@company.sa", "support@company.sa"],
  },
  {
    icon: Clock,
    title: "ساعات العمل",
    details: ["الأحد - الخميس", "9:00 ص - 6:00 م"],
  },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  return (
    <section id="contact" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-accent-foreground">تواصل معنا</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            نحن هنا{" "}
            <span className="text-primary">لمساعدتك</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            تواصل معنا اليوم ودعنا نساعدك في تحقيق أهدافك. فريقنا جاهز للإجابة على جميع استفساراتك.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold mb-6">معلومات التواصل</h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">{item.title}</div>
                      {item.details.map((detail, i) => (
                        <div key={i} className="text-muted-foreground text-sm">
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-border">
                <div className="font-semibold mb-4">تابعنا على</div>
                <div className="flex gap-3">
                  {["X", "In", "f", "IG"].map((social, index) => (
                    <button
                      key={index}
                      className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-sm font-bold"
                    >
                      {social}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-lg">استشارة مجانية</div>
                  <div className="text-sm opacity-90">احجز موعدك الآن</div>
                </div>
              </div>
              <Button variant="secondary" className="w-full">
                احجز استشارة
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold mb-6">أرسل رسالتك</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">الاسم الكامل *</label>
                    <Input
                      placeholder="أدخل اسمك"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">البريد الإلكتروني *</label>
                    <Input
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">رقم الجوال</label>
                    <Input
                      type="tel"
                      placeholder="+966 5x xxx xxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">الموضوع *</label>
                    <Input
                      placeholder="موضوع الرسالة"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">الرسالة *</label>
                  <Textarea
                    placeholder="اكتب رسالتك هنا..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 gap-2">
                  <Send className="w-4 h-4" />
                  إرسال الرسالة
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
