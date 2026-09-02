'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * 전역 스크롤 리빌.
 * 페이지에서 `.reveal` / `.reveal_item` 클래스만 붙이면 뷰포트 진입 시 `.is-in` 이 추가됩니다.
 * 실제 전환 효과는 components.css 가 담당하므로 JS 가 실패해도 레이아웃은 유지됩니다.
 */
export default function ScrollReveal () {
  const pathname = usePathname()

  useEffect(() => {
    const targets = gsap.utils.toArray<HTMLElement>('.reveal, .reveal_item')
    if (targets.length === 0) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      targets.forEach(el => el.classList.add('is-in'))
      return
    }

    const triggers = ScrollTrigger.batch(targets, {
      start: 'top 88%',
      once: true,
      onEnter: batch =>
        batch.forEach((el, i) => {
          const node = el as HTMLElement
          node.style.transitionDelay = `${Math.min(i, 6) * 80}ms`
          node.classList.add('is-in')
        })
    })

    // 폰트·이미지 로드 후 위치가 밀리는 경우를 보정
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const timer = window.setTimeout(refresh, 300)

    return () => {
      window.removeEventListener('load', refresh)
      window.clearTimeout(timer)
      triggers.forEach(trigger => trigger.kill())
      targets.forEach(el => {
        el.classList.remove('is-in')
        el.style.transitionDelay = ''
      })
    }
  }, [pathname])

  return null
}
