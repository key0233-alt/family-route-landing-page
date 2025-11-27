import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Camera, Trophy } from "lucide-react"

const features = [
  {
    icon: MapPin,
    title: "지금 아이는 어디에 있을까?",
    description: "하교·등원 상황을 자동 감지하고 푸시로 알려줍니다.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Camera,
    title: "숙제 완료! 부모님에게 척~",
    description: "아이의 숙제 사진을 올리면 즉시 공유됩니다.",
    color: "text-secondary",
    bgColor: "bg-secondary/20",
  },
  {
    icon: Trophy,
    title: "칭찬은 루틴을 만든다",
    description: "스티커와 보상으로 자기주도학습 습관을 완성합니다.",
    color: "text-accent",
    bgColor: "bg-accent/30",
  },
]

export function FeaturesSection() {
  return (
    <section className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">핵심 기능</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            경험이 성장하며 확장됩니다
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <Card key={idx} className="group border-2 transition-all hover:shadow-lg hover:border-primary/20">
              <CardContent className="p-8">
                <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl ${feature.bgColor}`}>
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-balance">{feature.title}</h3>
                <p className="leading-relaxed text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-12 text-center text-lg font-medium text-primary">모든 과정을 앱이 자동으로 연결합니다.</p>
      </div>
    </section>
  )
}
