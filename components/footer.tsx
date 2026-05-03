import Link from "next/link"
import { ArrowUp, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = {
  company: {
    title: "الشركة",
    links: [
      { label: "من نحن", href: "#about" },
      { label: "رؤيتنا", href: "#about" },
      { label: "فريق العمل", href: "#" },
      { label: "وظائف", href: "#" },
    ],
  },
  services: {
    title: "خدماتنا",
    links: [
      { label: "الاستشارات الإدارية", href: "#services" },
      { label: "التحول الرقمي", href: "#services" },
      { label: "تطوير الأعمال", href: "#services" },
      { label: "التدريب", href: "#services" },
    ],
  },
  resources: {
    title: "موارد",
    links: [
      { label: "المدونة", href: "#" },
      { label: "دراسات حالة", href: "#projects" },
      { label: "الأسئلة الشائعة", href: "#" },
      { label: "الملف التعريفي", href: "#" },
    ],
  },
  legal: {
    title: "قانوني",
    links: [
      { label: "سياسة الخصوصية", href: "#" },
      { label: "الشروط والأحكام", href: "#" },
      { label: "سياسة الاسترداد", href: "#" },
    ],
  },
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-foreground text-background relative">
      {/* CTA Section */}
      <div className="container mx-auto px-4">
        <div className="relative -top-16">
          <div className="bg-primary rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
                هل أنت مستعد للبدء؟
              </h3>
              <p className="text-primary-foreground/80">
                تواصل معنا اليوم واحصل على استشارة مجانية
              </p>
            </div>
            <Button size="lg" variant="secondary" className="shrink-0">
              احجز استشارة مجانية
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Logo & Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">م</span>
              </div>
              <span className="text-xl font-bold">المؤسسة</span>
            </Link>
            <p className="text-background/70 mb-6 leading-relaxed">
              نقدم حلولاً متكاملة ومبتكرة لتطوير أعمالك وتحقيق النمو المستدام. 
              خبرة تمتد لأكثر من 15 عاماً في خدمة المؤسسات الرائدة.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-background/70">
                <Phone className="w-4 h-4" />
                <span>920012345</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-background/70">
                <Mail className="w-4 h-4" />
                <span>info@company.sa</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-background/70">
                <MapPin className="w-4 h-4" />
                <span>الرياض، السعودية</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-bold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/70 hover:text-background transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-background/60">
            © {new Date().getFullYear()} المؤسسة. جميع الحقوق محفوظة.
          </div>
          <div className="flex items-center gap-4">
            {/* Social Links */}
            <div className="flex gap-3">
              {["X", "In", "f", "IG"].map((social, index) => (
                <button
                  key={index}
                  className="w-9 h-9 bg-background/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors text-xs font-bold"
                >
                  {social}
                </button>
              ))}
            </div>
            {/* Scroll to Top */}
            <Button
              variant="outline"
              size="icon"
              onClick={scrollToTop}
              className="rounded-full bg-transparent border-background/20 hover:bg-background/10 hover:border-background/30"
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
