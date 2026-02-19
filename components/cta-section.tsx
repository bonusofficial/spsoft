import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section id="contact" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl rounded-3xl bg-primary px-8 py-16 text-center md:px-16 md:py-20">
        <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-tight text-primary-foreground text-balance md:text-4xl">
          พร้อมที่จะทำให้ความฝันของคุณเป็นจริงแล้วหรือยัง?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
          {"มาคุยกันเกี่ยวกับโปรเจกต์ถัดไปของคุณ เราอยากฟังไอเดียของคุณ และแสดงให้เห็นว่าเราทำอะไรได้บ้าง"}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary-foreground px-8 text-base text-primary hover:bg-primary-foreground/90"
          >
            <a href="mailto:hello@spsoft.dev">
              เริ่มคุยกับเรา
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
