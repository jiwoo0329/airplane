import type { Metadata, Viewport } from 'next'

/* ---------------------------------------------------------------------------
   Global styles — 로드 순서가 곧 우선순위입니다.
   reset/normalize → 폰트 → 토큰 → 베이스 → 컴포넌트 → 레이아웃 → 페이지
   --------------------------------------------------------------------------- */
import '../../public/disc/css/reset.css'
import '../../public/disc/css/normalize.css'
import '../../public/disc/css/notosanskorean.css'
import '../../public/disc/css/wanted-sans.css'
import '../../public/disc/css/tokens.css'
import '../../public/disc/css/base.css'
import '../../public/disc/css/components.css'
import '../../public/disc/css/layout.css'
import '../../public/disc/css/pages.css'
import '../../public/disc/css/subpages.css'
import '../../public/disc/css/blocks.css'
import '../../public/disc/css/decor.css'

import Header from './includes/header'
import Footer from './includes/footer'
import ToTopBtn from './includes/ToTopBtn'
import ScrollReveal from '@/components/ScrollReveal'
import SmoothScroll from '@/components/SmoothScroll'
import { ThemeProvider } from '@/components/ThemeProvider'
import SkipLink from '@/components/ui/SkipLink'
import { LocaleProvider } from '@/i18n/LocaleProvider'
import { THEME_INIT_SCRIPT } from '@/lib/theme'

export const metadata: Metadata = {
  metadataBase: new URL('https://interlinkair.com'),
  title: {
    default: 'INTERLINK AVIA | 신뢰로 잇는 글로벌 항공 파트너',
    template: '%s | INTERLINK AVIA'
  },
  description:
    '전세 운항부터 지상조업까지, 인터링크 아비아는 고객의 일정을 안전하고 정확하게 연결합니다.',
  openGraph: {
    title: 'INTERLINK AVIA',
    description: 'Your Trusted Global Aviation Partner',
    type: 'website',
    siteName: 'INTERLINK AVIA'
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf7' },
    { media: '(prefers-color-scheme: dark)', color: '#0e120b' }
  ]
}

export default function RootLayout ({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // 테마 속성은 아래 인라인 스크립트가 첫 페인트 전에 주입하므로 hydration 경고를 억제합니다.
    <html lang='ko' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <ThemeProvider>
          <LocaleProvider>
            <SmoothScroll>
              <SkipLink />
              <Header />
              <main id='main'>{children}</main>
              <Footer />
              <ToTopBtn />
              <ScrollReveal />
            </SmoothScroll>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
