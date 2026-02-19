import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background px-6 py-28 md:py-40">
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/5" />
      <div className="pointer-events-none absolute -bottom-60 -left-40 h-[400px] w-[400px] rounded-full bg-primary/5" />

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="mb-6 inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
          เอเจนซี่พัฒนาเว็บไซต์มืออาชีพ
        </p>

        <h1 className="font-[var(--font-heading)] text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-6xl lg:text-7xl">
          เราสร้างเว็บไซต์ที่{" "}
          <span className="text-primary">ขับเคลื่อนธุรกิจคุณ</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          SPSoft สร้างสรรค์ประสบการณ์ดิจิทัลที่สวยงาม ทันสมัย และมีประสิทธิภาพสูง
          เพื่อแบรนด์ที่ต้องการโดดเด่นในโลกออนไลน์
        </p>

        <p className="mx-auto mt-4 inline-block rounded-full border border-primary/20 bg-primary/5 px-5 py-2 text-base font-semibold text-primary">
          {'เริ่มต้นเพียง ฿5,000'}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary px-8 text-base text-primary-foreground hover:bg-primary/90"
          >
            <a href="#contact">
              เริ่มโปรเจกต์ของคุณ
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full border-border px-8 text-base text-foreground hover:bg-secondary"
          >
            <a href="#portfolio">ดูผลงานของเรา</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
