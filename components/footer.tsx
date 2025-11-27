import { Instagram, Mail, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">FamilyRoute</h3>
            <p className="text-sm text-muted-foreground">아이의 하루를 연결하는 스마트 루틴 케어.</p>
          </div>

          <div className="flex gap-4">
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Instagram"
              disabled
            >
              <Instagram className="h-5 w-5" />
            </button>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="KakaoTalk"
              disabled
            >
              <MessageCircle className="h-5 w-5" />
            </button>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Email"
              disabled
            >
              <Mail className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 FamilyRoute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
