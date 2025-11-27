"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/90 px-6 py-24 sm:py-32 lg:px-8">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-secondary/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-2 text-sm font-medium text-primary-foreground backdrop-blur-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
          조기 체험 웨이팅 오픈
        </div>

        <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground sm:text-6xl text-balance">
          아이의 하루, 자동으로
          <br />
          안심되는 루틴 케어
        </h1>

        <p className="mb-10 text-lg leading-relaxed text-primary-foreground/90 sm:text-xl text-pretty max-w-2xl mx-auto">
          부모의 마음을 실시간으로 연결하는
          <br />
          스마트 루틴 앱, 패밀리루트
        </p>

        <Button
          onClick={scrollToWaitlist}
          size="lg"
          className="group h-14 gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base font-semibold px-8 shadow-lg hover:shadow-xl transition-all"
        >
          조기 체험 웨이팅 등록하기
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>

        {/* Hero Image Placeholder */}
        <div className="mt-16">
          <img
            src="/family-white-dad-mom-child-smartphone-connection.jpg"
            alt="패밀리루트 앱 - 엄마, 아빠와 아이 모두 연결"
            className="mx-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
