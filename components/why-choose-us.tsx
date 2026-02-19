import { CheckCircle, Clock, HeartHandshake } from "lucide-react"

const reasons = [
  {
    icon: CheckCircle,
    title: "คุณภาพเป็นอันดับหนึ่ง",
    description:
      "ทุกบรรทัดโค้ดผ่านการตรวจสอบ ทุกพิกเซลได้รับการพิจารณา เราไม่ลัดขั้นตอน เพราะแบรนด์ของคุณสมควรได้รับสิ่งที่ดีที่สุด",
  },
  {
    icon: Clock,
    title: "ส่งงานตรงเวลา",
    description:
      "เราเคารพกำหนดเวลาของคุณเหมือนของเราเอง โปร่งใสในทุกขั้นตอน สื่อสารสม่ำเสมอ เพื่อให้โปรเจกต์เดินหน้าได้อย่างราบรื่น",
  },
  {
    icon: HeartHandshake,
    title: "พันธมิตรระยะยาว",
    description:
      "เราไม่ได้มาเพื่อโปรเจกต์เดียว เราสร้างความสัมพันธ์ที่ยั่งยืน และสนับสนุนการเติบโตทางดิจิทัลของคุณอย่างต่อเนื่อง",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            ทำไมต้อง SPSoft
          </p>
          <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            ได้รับความไว้วางใจจากแบรนด์ชั้นนำ
          </h2>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <reason.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-[var(--font-heading)] text-lg font-semibold text-foreground">
                {reason.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
