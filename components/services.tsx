import { Globe, Paintbrush, ShoppingCart, Rocket } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "พัฒนาเว็บไซต์",
    description:
      "สร้างเว็บไซต์ที่ออกแบบเฉพาะสำหรับคุณ ด้วยเทคโนโลยีทันสมัย รองรับการขยายธุรกิจได้อย่างไร้ขีดจำกัด",
  },
  {
    icon: Paintbrush,
    title: "ออกแบบ UI/UX",
    description:
      "ออกแบบที่เน้นผู้ใช้เป็นศูนย์กลาง สวยงามน่าประทับใจ และเปลี่ยนผู้เยี่ยมชมให้กลายเป็นลูกค้าประจำ",
  },
  {
    icon: ShoppingCart,
    title: "ระบบอีคอมเมิร์ซ",
    description:
      "โซลูชันร้านค้าออนไลน์ครบวงจร พร้อมระบบชำระเงินที่ปลอดภัย และกระบวนการซื้อที่ลื่นไหล",
  },
  {
    icon: Rocket,
    title: "SEO และเพิ่มประสิทธิภาพ",
    description:
      "ปรับแต่งเว็บไซต์ด้วยข้อมูลเชิงลึก เพิ่มอันดับการค้นหา และโหลดเร็วเหนือใคร",
  },
]

export function Services() {
  return (
    <section id="services" className="bg-secondary/50 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            บริการของเรา
          </p>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            บริการที่ออกแบบมาเพื่อเป้าหมายของคุณ
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            ตั้งแต่แนวคิดจนถึงการเปิดตัว เราดูแลทุกขั้นตอนของโลกดิจิทัล
            เพื่อให้คุณมุ่งเน้นกับธุรกิจของคุณได้อย่างเต็มที่
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border/60 bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-[var(--font-heading)] text-lg font-semibold text-card-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
