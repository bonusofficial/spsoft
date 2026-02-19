import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "SPSoft เปลี่ยนโฉมหน้าออนไลน์ของเราโดยสิ้นเชิง เว็บไซต์ใหม่ช่วยเพิ่มลูกค้าเป้าหมายถึง 40% ในไตรมาสแรก",
    name: "Sarah Chen",
    role: "CEO, Luxe Interiors",
  },
  {
    quote:
      "ความใส่ใจในรายละเอียดของพวกเขาไม่มีใครเทียบได้ ทุกการทำงานเป็นไปอย่างมีส่วนร่วม และผลลัพธ์เกินความคาดหมาย",
    name: "James Ortega",
    role: "Founder, FitPulse",
  },
  {
    quote:
      "การทำงานกับ SPSoft ราบรื่นเหนือความคาดหมาย ส่งงานก่อนกำหนด คุณภาพไร้ที่ติในทุกด้าน",
    name: "Amara Obi",
    role: "Marketing Director, GreenHarvest",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            คำรับรองจากลูกค้า
          </p>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            ลูกค้าของเราพูดถึงเรา
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-border/60 bg-card p-8 shadow-sm"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>

              <blockquote className="mt-5 text-sm leading-relaxed text-card-foreground">
                {`"${t.quote}"`}
              </blockquote>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-[var(--font-heading)] text-sm font-bold text-primary">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-card-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
