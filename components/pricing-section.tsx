import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "무료",
    price: "₩0",
    description: "기본 기능으로 시작하기",
    features: ["기본 위치 알림", "숙제 업로드", "1명의 아이 관리", "기본 스티커 보상"],
    highlight: false,
  },
  {
    name: "프리미엄",
    price: "₩5,900",
    period: "/월",
    description: "완전한 루틴 관리",
    features: ["실시간 경로 추적", "무제한 숙제 인증", "2명의 아이 관리", "프리미엄 스티커 & 테마", "상세 활동 리포트"],
    highlight: true,
  },
  {
    name: "패밀리 플러스",
    price: "₩8,900",
    period: "/월",
    description: "대가족을 위한 최적의 선택",
    features: ["모든 프리미엄 기능", "3명 이상 아이 관리", "맞춤 미션 템플릿", "가족 공유 캘린더", "우선 고객 지원"],
    highlight: false,
  },
]

export function PricingSection() {
  return (
    <section className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">요금제 안내</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            가족에게 맞는 플랜을 선택하세요
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty max-w-2xl mx-auto">
            출시 전 데모 UI입니다. 실제 구매는 출시 후 가능합니다.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative flex flex-col ${
                plan.highlight ? "border-primary shadow-xl scale-105 lg:scale-105" : "border-2"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
                    인기
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <CardDescription className="text-sm mt-2">{plan.description}</CardDescription>
                <div className="mt-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={plan.highlight ? "default" : "outline"} className="w-full" disabled>
                  자세히 보기
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
