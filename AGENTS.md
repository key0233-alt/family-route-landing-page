# FamilyRoute Landing Page - 프로젝트 분석 문서

## 프로젝트 개요

FamilyRoute는 "아이의 하루를 연결하는 스마트 루틴 케어" 서비스를 소개하는 랜딩 페이지입니다. Next.js 16 기반의 현대적인 웹 애플리케이션으로 구축되었습니다.

## 기술 스택

### 핵심 프레임워크
- **Next.js 16.0.3** - React 프레임워크 (App Router 사용)
- **React 19.2.0** - UI 라이브러리
- **TypeScript 5** - 타입 안정성

### 스타일링
- **Tailwind CSS 4.1.9** - 유틸리티 기반 CSS 프레임워크
- **shadcn/ui** - 컴포넌트 라이브러리 (Radix UI 기반)
- **next-themes** - 다크 모드 테마 관리
- **lucide-react** - 아이콘 라이브러리

### 기타 주요 의존성
- **@vercel/analytics** - 분석 도구
- **react-hook-form** - 폼 관리
- **zod** - 스키마 검증
- **sonner** - 토스트 알림

## 프로젝트 구조

```
family-route-landing-page/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # 루트 레이아웃 (애플리케이션 시작점)
│   ├── page.tsx                 # 메인 페이지
│   └── globals.css              # 전역 스타일
├── components/                   # React 컴포넌트
│   ├── ui/                      # shadcn/ui 컴포넌트들 (60+ 개)
│   ├── hero-section.tsx          # 히어로 섹션
│   ├── features-section.tsx      # 기능 소개 섹션
│   ├── scenario-section.tsx      # 시나리오 섹션
│   ├── pricing-section.tsx       # 가격 정보 섹션
│   ├── waitlist-section.tsx      # 웨이팅 리스트 등록 섹션
│   ├── footer.tsx               # 푸터
│   └── theme-provider.tsx        # 테마 프로바이더
├── hooks/                        # 커스텀 React 훅
│   ├── use-toast.ts             # 토스트 알림 훅
│   └── use-mobile.ts            # 모바일 감지 훅
├── lib/                          # 유틸리티 함수
│   └── utils.ts                 # 클래스명 병합 유틸리티
├── public/                       # 정적 파일
│   ├── icon-*.png               # 파비콘
│   └── *.jpg                    # 이미지 리소스
├── styles/                       # 추가 스타일 파일
│   └── globals.css
├── package.json                  # 프로젝트 의존성
├── tsconfig.json                 # TypeScript 설정
├── next.config.mjs               # Next.js 설정
├── components.json               # shadcn/ui 설정
└── postcss.config.mjs            # PostCSS 설정
```

## 애플리케이션 시작점

### 1. 루트 레이아웃 (`app/layout.tsx`)

애플리케이션의 최상위 레이아웃으로, 모든 페이지에 공통으로 적용됩니다.

**주요 기능:**
- Geist 폰트 로드 및 적용
- HTML 문서 구조 설정 (lang="ko")
- Vercel Analytics 통합
- 전역 CSS 파일 임포트
- 서버 컴포넌트 (기본값)

```32:45:app/layout.tsx
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className={`${geist.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

**메타데이터 설정:**
- SEO 최적화된 title과 description
- 다크/라이트 모드 대응 파비콘 설정
- Apple 아이콘 설정

### 2. 메인 페이지 (`app/page.tsx`)

랜딩 페이지의 메인 진입점으로, 모든 섹션 컴포넌트를 조합합니다.

**특징:**
- 서버 컴포넌트 (기본값)
- 정적 렌더링 (SSG)
- 모든 섹션을 단일 페이지에 구성

**섹션 구성:**
1. `HeroSection` - 메인 히어로 영역 (클라이언트 컴포넌트)
2. `FeaturesSection` - 핵심 기능 소개 (서버 컴포넌트)
3. `ScenarioSection` - 사용 시나리오 (서버 컴포넌트)
4. `PricingSection` - 가격 정보 (서버 컴포넌트)
5. `WaitlistSection` - 웨이팅 리스트 등록 (클라이언트 컴포넌트)
6. `Footer` - 푸터 (서버 컴포넌트)

```8:19:app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <ScenarioSection />
      <PricingSection />
      <WaitlistSection />
      <Footer />
    </main>
  )
}
```

### 3. 서버 컴포넌트 vs 클라이언트 컴포넌트

**서버 컴포넌트 (기본값):**
- `app/page.tsx` - 메인 페이지
- `components/features-section.tsx` - 정적 데이터 렌더링
- `components/scenario-section.tsx` - 정적 데이터 렌더링
- `components/pricing-section.tsx` - 정적 데이터 렌더링
- `components/footer.tsx` - 정적 콘텐츠

**클라이언트 컴포넌트 ("use client" 지시어 사용):**
- `components/hero-section.tsx` - 스크롤 이벤트 핸들링
- `components/waitlist-section.tsx` - 폼 상태 관리 및 사용자 인터랙션
- `components/theme-provider.tsx` - 테마 상태 관리

## 상태 관리

이 프로젝트는 **단순한 상태 관리 전략**을 채택하고 있으며, 복잡한 상태 관리 라이브러리(Redux, Zustand 등)를 사용하지 않습니다.

### 상태 관리 전략 요약

| 상태 유형 | 관리 방법 | 사용 위치 |
|---------|---------|---------|
| 로컬 컴포넌트 상태 | `useState` | `WaitlistSection` |
| 전역 UI 상태 | 커스텀 훅 (메모리 기반) | `useToast` |
| 테마 상태 | `next-themes` | `ThemeProvider` (미사용) |
| 반응형 상태 | 커스텀 훅 | `useIsMobile` |

### 1. 로컬 컴포넌트 상태 (useState)

대부분의 컴포넌트는 React의 기본 `useState` 훅을 사용합니다.

**예시: `components/waitlist-section.tsx`**
```12:15:components/waitlist-section.tsx
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
```

**사용 패턴:**
- 폼 입력값 관리
- 제출 상태 관리
- 성공/에러 상태 관리
- 간단한 UI 상태 토글

### 2. 테마 상태 관리 (next-themes)

다크/라이트 모드 전환을 위해 `next-themes` 라이브러리를 사용합니다.

**구현 위치:**
- `components/theme-provider.tsx` - ThemeProvider 래퍼 컴포넌트
- `app/layout.tsx`에서 ThemeProvider로 감싸서 사용 (현재는 미사용 상태)

### 3. 커스텀 훅 기반 상태 관리

#### useToast 훅 (`hooks/use-toast.ts`)

토스트 알림을 위한 전역 상태 관리 시스템입니다.

**아키텍처:**
- Reducer 패턴 사용 (단순한 상태 머신)
- 전역 메모리 상태 관리 (`memoryState`)
- 리스너 패턴으로 상태 동기화
- 자동 제거 타이머 기능 (1,000,000ms)

**상태 액션:**
- `ADD_TOAST` - 토스트 추가
- `UPDATE_TOAST` - 토스트 업데이트
- `DISMISS_TOAST` - 토스트 닫기
- `REMOVE_TOAST` - 토스트 제거

**사용 방법:**
```typescript
const { toast } = useToast()
toast({ title: "알림", description: "메시지" })
```

**제한사항:**
- 최대 토스트 개수: 1개 (`TOAST_LIMIT = 1`)

#### useIsMobile 훅 (`hooks/use-mobile.ts`)

반응형 디자인을 위한 모바일 감지 훅입니다.

**특징:**
- 미디어 쿼리 기반 감지
- 768px 브레이크포인트 사용 (`MOBILE_BREAKPOINT = 768`)
- 윈도우 리사이즈 이벤트 리스닝
- 초기 렌더링 시 undefined 반환 가능 (하이드레이션 이슈 방지)

```5:19:hooks/use-mobile.ts
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener('change', onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return !!isMobile
}
```

## 컴포넌트 아키텍처

### 섹션 컴포넌트

모든 섹션 컴포넌트는 독립적으로 작동하며, 단일 책임 원칙을 따릅니다.

#### 1. HeroSection (`components/hero-section.tsx`)
- **타입:** 클라이언트 컴포넌트 ("use client")
- **기능:** 메인 히어로 영역, 스크롤 네비게이션
- **상태:** 없음 (이벤트 핸들러만 사용)
- **특징:** 그라데이션 배경, 애니메이션 효과

#### 2. FeaturesSection (`components/features-section.tsx`)
- **타입:** 서버 컴포넌트 (기본값)
- **기능:** 핵심 기능 소개 (3개 카드)
- **데이터:** 정적 배열 데이터 (`features`)
- **특징:** 아이콘, 색상 테마 적용

#### 3. ScenarioSection (`components/scenario-section.tsx`)
- **타입:** 서버 컴포넌트 (기본값)
- **기능:** 사용 시나리오 시각화 (3단계)
- **데이터:** 정적 배열 데이터 (`scenarios`)
- **특징:** 단계별 시나리오 카드

#### 4. PricingSection (`components/pricing-section.tsx`)
- **타입:** 서버 컴포넌트 (기본값)
- **기능:** 가격 정보 표시 (3개 플랜)
- **데이터:** 정적 배열 데이터 (`plans`)
- **특징:** 하이라이트 플랜 표시, 비활성화된 버튼

#### 5. WaitlistSection (`components/waitlist-section.tsx`)
- **타입:** 클라이언트 컴포넌트 ("use client")
- **기능:** 웨이팅 리스트 등록 폼
- **상태:** `name`, `email`, `isSubmitting`, `isSuccess`
- **특징:** 폼 제출, 성공 메시지 표시, 시뮬레이션 API 호출

#### 6. Footer (`components/footer.tsx`)
- **타입:** 서버 컴포넌트 (기본값)
- **기능:** 푸터 정보 및 소셜 링크
- **특징:** 비활성화된 소셜 버튼, 저작권 정보

### UI 컴포넌트 (shadcn/ui)

`components/ui/` 디렉토리에 60개 이상의 재사용 가능한 UI 컴포넌트가 있습니다.

**주요 컴포넌트:**
- Button, Input, Card, Dialog, Toast 등
- Radix UI 프리미티브 기반
- Tailwind CSS로 스타일링
- 접근성 고려 설계

## 스타일링 시스템

### Tailwind CSS 설정

- **CSS Variables 기반 테마 시스템**
- **OKLCH 색상 공간** 사용
- **다크 모드 지원** (CSS 변수로 구현)

### 주요 색상 팔레트

```css
--primary: oklch(0.48 0.18 260)      /* Cobalt Blue #2D59FF */
--secondary: oklch(0.85 0.08 165)    /* Mint Green #8CE9C1 */
--accent: oklch(0.92 0.08 95)        /* Warm Yellow #FFE680 */
--destructive: oklch(0.62 0.18 20)   /* Coral #FF7661 */
```

### 유틸리티 함수

`lib/utils.ts`의 `cn()` 함수는 클래스명 병합을 위해 사용됩니다.

```typescript
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## 빌드 및 실행

### 패키지 매니저
- **pnpm** 사용 (workspace 규칙에 명시)

### 주요 스크립트
```json
{
  "dev": "next dev",        // 개발 서버 실행
  "build": "next build",    // 프로덕션 빌드
  "start": "next start",    // 프로덕션 서버 실행
  "lint": "eslint ."        // 린팅
}
```

### Next.js 설정 (`next.config.mjs`)

- TypeScript 빌드 에러 무시 (개발 중)
- 이미지 최적화 비활성화

## 개발 규칙 및 컨벤션

### 파일 구조 규칙
1. Next.js 페이지는 단일 파일로 작성 (불필요한 분리 최소화)
2. 노션 API 관련 로직은 `lib/notion.ts`, `actions/notion.ts`에만 포함 (현재 미구현)
3. API 호출은 Next.js 서버 액션 사용

### 스타일링 규칙
1. Tailwind CSS만 사용 (별도 CSS 파일 최소화)
2. 컴포넌트 분리 없이 클래스명으로 처리

### 상태 관리 규칙
1. 변수 선언 및 상태 관리 최소화
2. 복잡한 상태 관리(useReducer 등) 자제
3. 간단한 타입 또는 단순 인터페이스만 사용

## API 및 데이터 흐름

### 현재 상태
- **API 라우트:** 없음 (`app/api/` 디렉토리 없음)
- **서버 액션:** 없음 (`actions/` 디렉토리 없음)
- **외부 API 통합:** 없음

### 데이터 흐름

```
사용자 입력 (WaitlistSection)
    ↓
클라이언트 상태 업데이트 (useState)
    ↓
폼 제출 (handleSubmit)
    ↓
시뮬레이션 API 호출 (setTimeout)
    ↓
상태 업데이트 (성공/실패)
```

**현재 구현:**
- `WaitlistSection`에서 폼 제출 시 `setTimeout`으로 시뮬레이션
- 실제 API 호출은 미구현 상태
- 노션 API 통합 예정 (workspace 규칙에 명시)

## 향후 개선 사항

### 현재 미구현 기능

1. **노션 API 통합** - 웨이팅 리스트 데이터 저장
   - `lib/notion.ts` - 노션 API 설정 (생성 필요)
   - `actions/notion.ts` - 서버 액션 (생성 필요)
   - `WaitlistSection`의 `handleSubmit` 함수 수정 필요

2. **테마 프로바이더 적용** - 다크 모드 기능 활성화
   - `app/layout.tsx`에 `ThemeProvider` 추가 필요
   - 현재 `ThemeProvider` 컴포넌트는 존재하지만 사용되지 않음

3. **폼 검증** - react-hook-form + zod 통합
   - 현재는 기본 HTML `required` 속성만 사용
   - `@hookform/resolvers`와 `zod`가 이미 설치되어 있으나 미사용

4. **환경 변수 설정**
   - `.env.local` 파일 생성 필요 (노션 API 키 등)

## 주요 특징

1. **서버 컴포넌트 우선** - 기본적으로 서버 컴포넌트 사용
2. **클라이언트 컴포넌트 최소화** - 필요한 경우에만 "use client" 지시어 사용
3. **타입 안정성** - TypeScript strict 모드 활성화
4. **접근성 고려** - Radix UI 기반 컴포넌트로 접근성 보장
5. **성능 최적화** - Next.js의 자동 최적화 기능 활용

## 의존성 관리

- **pnpm-lock.yaml** - 정확한 의존성 버전 고정
- **Node.js 버전** - package.json에 명시되지 않음 (Next.js 16 권장 버전 사용)

## 환경 변수

현재 프로젝트에는 `.env` 파일이 없으며, 향후 노션 API 통합 시 필요할 것으로 예상됩니다.

---

**문서 생성일:** 2024년
**프로젝트 버전:** 0.1.0

