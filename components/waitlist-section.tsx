"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Loader2 } from "lucide-react";

export function WaitlistSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call - Replace with actual Notion API integration
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setName("");
    setEmail("");
    setPhone("");

    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section
      id="waitlist"
      className="bg-gradient-to-br from-primary/5 to-secondary/5 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-balance">
            패밀리루트와 함께 시작하세요
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            가장 먼저 새로운 기능을 경험하고 싶으신가요?
            <br />
            웨이팅 리스트에 등록하시면 출시 소식을 가장 먼저 알려드립니다.
          </p>
        </div>

        <Card className="border-2 shadow-xl">
          <CardContent className="p-8">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20 animate-bounce">
                  <CheckCircle className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="mb-2 text-2xl font-bold text-balance">
                  등록이 완료되었습니다!
                </h3>
                <p className="text-muted-foreground text-pretty">
                  웨이팅 리스트 등록이 완료되었습니다.
                  <br />
                  출시되면 가장 먼저 알려드리겠습니다.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    이름
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="홍길동"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    이메일
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="hello@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                  >
                    전화번호
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="010-1234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      등록 중...
                    </>
                  ) : (
                    "등록하기"
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          이메일은 출시 알림 용도로만 사용되며, 절대 공유되지 않습니다.
        </p>
      </div>
    </section>
  );
}
