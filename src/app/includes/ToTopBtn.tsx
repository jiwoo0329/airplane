'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useLenis } from 'lenis/react'

import { useI18n } from '@/i18n/LocaleProvider'

export default function ToTopBtn () {
  const [visible, setVisible] = useState(false)
  const lenis = useLenis()
  const { t } = useI18n()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 })
      return
    }
    // Lenis 초기화 전이라면 네이티브 스크롤로 대체합니다.
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type='button'
      onClick={scrollToTop}
      className={`to_top_btn ${visible ? 'is-visible' : ''}`.trim()}
      aria-label={t('action.toTop')}
    >
      <ArrowUp aria-hidden />
    </button>
  )
}
