import { Card, CardContent } from "@/components/ui/card"
import { Bell, CheckCircle, Gift } from "lucide-react"

const scenarios = [
  {
    icon: Bell,
    step: "1단계",
    title: "학교 하교 감지 → 부모 알림",
    description: '"지금 민준이가 학교를 나왔어요."',
    bgColor: "bg-primary",
  },
  {
    icon: CheckCircle,
    step: "2단계",
    title: "숙제 사진 인증 → 실시간 확인",
    description: '"숙제 인증 완료. 민준이가 수학문제집을 끝냈어요."',
    bgColor: "bg-secondary",
  },
  {
    icon: Gift,
    step: "3단계",
    title: "스티커 지급 → 보상 상점에서 교환",
    description: '"축하합니다. 스티커 5개가 모였습니다."',
    bgColor: "bg-accent",
  },
]

export function ScenarioSection() {
  return (
    <section className="bg-muted/50 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-balance">하루가 이렇게 바뀝니다</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {scenarios.map((scenario, idx) => (
            <Card key={idx} className="relative overflow-hidden border-2 transition-all hover:shadow-xl">
              <div className={`h-2 ${scenario.bgColor}`} />
              <CardContent className="p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${scenario.bgColor} text-white`}
                  >
                    <scenario.icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    {scenario.step}
                  </span>
                </div>
                <h3 className="mb-3 text-lg font-bold text-balance">{scenario.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{scenario.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-12 text-center text-lg text-muted-foreground italic text-pretty max-w-2xl mx-auto">
          "아이의 하루를 보는 것이 아닌, 함께 느끼는 경험으로."
        </p>
      </div>
    </section>
  )
}
