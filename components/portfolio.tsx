import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "Luxe Interiors",
    category: "อีคอมเมิร์ซ",
    description: "ตลาดเฟอร์นิเจอร์พรีเมียม พร้อมหน้าสินค้าที่น่าประทับใจ และระบบชำระเงินที่ลื่นไหล",
    color: "bg-[oklch(0.95_0.01_30)]",
  },
  {
    title: "FitPulse",
    category: "แพลตฟอร์ม SaaS",
    description: "แดชบอร์ดติดตามการออกกำลังกาย พร้อมระบบวิเคราะห์แบบเรียลไทม์ และจัดการสมาชิก",
    color: "bg-[oklch(0.95_0.005_0)]",
  },
  {
    title: "GreenHarvest",
    category: "เว็บไซต์องค์กร",
    description: "เว็บไซต์แบรนด์ที่เน้นความยั่งยืน พร้อมการเล่าเรื่องที่น่าสนใจ และสร้างลูกค้าเป้าหมาย",
    color: "bg-[oklch(0.95_0.01_60)]",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="bg-secondary/50 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            ผลงานของเรา
          </p>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            ผลงานที่พูดแทนเราได้
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            ผลงานล่าสุดที่เราภูมิใจนำเสนอ แต่ละโปรเจกต์คือความท้าทายที่ไม่เหมือนใคร
            ที่เราตอบโจทย์ด้วยโซลูชันสร้างสรรค์
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className={`flex h-52 items-center justify-center ${project.color}`}>
                <span className="font-[var(--font-heading)] text-2xl font-bold text-foreground/20">
                  {project.title}
                </span>
              </div>

              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {project.category}
                </span>
                <h3 className="mt-2 flex items-center font-[var(--font-heading)] text-lg font-semibold text-card-foreground">
                  {project.title}
                  <ArrowUpRight className="ml-1 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
