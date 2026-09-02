'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLenis } from 'lenis/react'
import gsap from 'gsap'

import LangSwitch from '@/components/ui/LangSwitch'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { useI18n } from '@/i18n/LocaleProvider'
import { NAV_ITEMS, hasOverlayHero } from '@/lib/navigation'

export default function Header () {
  const pathname = usePathname()
  const lenis = useLenis()
  const { t } = useI18n()

  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  /** 어두운 히어로 위에 헤더를 투명하게 얹는 페이지인지 (렌더 시점에 확정) */
  const overlay = hasOverlayHero(pathname)

  const menuLinksRef = useRef<(HTMLLIElement | null)[]>([])
  const menuFootRef = useRef<HTMLDivElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  /* 라우트 변경 시 메뉴를 닫고 최상단으로 이동 */
  useEffect(() => {
    setMenuOpen(false)
    setScrolled(false)
    setHidden(false)
    window.scrollTo(0, 0)
  }, [pathname])

  /* 본문 상단 여백 제어 — 투명 헤더가 아닌 페이지만 헤더 높이만큼 밀어냅니다. */
  useEffect(() => {
    document.body.dataset.headerMode = overlay ? 'overlay' : 'solid'
  }, [overlay])

  /* 스크롤 상태 — 배경 전환 + 아래로 스크롤 시 헤더 숨김 */
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    /**
     * 불투명 배경으로 바꾸는 지점.
     * 어두운 히어로가 아직 화면을 채우고 있는데 헤더만 흰색으로 바뀌면
     * 영상 위에 흰 띠가 얹힌 것처럼 보이므로, 히어로를 거의 다 지난 뒤에 전환합니다.
     */
    let solidFrom = 40

    const measure = () => {
      const hero = document.querySelector<HTMLElement>('[data-hero-overlay]')
      solidFrom = overlay && hero ? Math.max(40, hero.offsetHeight - 160) : 40
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true

      window.requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > solidFrom)
        // 메뉴가 열려 있을 때는 헤더를 항상 노출합니다.
        setHidden(!menuOpen && y > solidFrom + 120 && y > lastY)
        lastY = y
        ticking = false
      })
    }

    const onResize = () => {
      measure()
      onScroll()
    }

    measure()
    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen, overlay, pathname])

  /* 메뉴 열림 처리 — 스크롤 잠금 + 링크 순차 등장 + ESC 닫기 */
  useEffect(() => {
    const body = document.body

    if (menuOpen) {
      body.classList.add('is-locked')
      lenis?.stop()

      const items = menuLinksRef.current.filter(Boolean)
      const ctx = gsap.context(() => {
        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
            delay: 0.18
          }
        )
        gsap.fromTo(
          menuFootRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', delay: 0.45 }
        )
      })

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMenuOpen(false)
          menuBtnRef.current?.focus()
        }
      }

      window.addEventListener('keydown', onKeyDown)

      return () => {
        window.removeEventListener('keydown', onKeyDown)
        ctx.revert()
      }
    }

    body.classList.remove('is-locked')
    lenis?.start()
  }, [menuOpen, lenis])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const headerState = menuOpen
    ? 'is-solid'
    : scrolled
      ? 'is-scrolled'
      : overlay
        ? 'is-top'
        : 'is-solid'

  return (
    <>
      <header
        id='site_header'
        className={`site_header ${headerState} ${hidden ? 'is-hidden' : ''}`.trim()}
      >
        <div className='header_inner container container--wide'>
          <Link href='/' className='brand' aria-label={t('action.goHome')}>
            <span className='brand_logo'>
              {/* 배경 밝기에 따라 두 로고를 교차 노출합니다. */}
              <img src='/disc/images/logo.png' alt='' className='logo_dark' aria-hidden />
              <img src='/disc/images/logo_white.png' alt='' className='logo_light' aria-hidden />
            </span>
            <span className='sr-only'>INTERLINK AVIA</span>
          </Link>

          <nav className='gnb desktop_only' aria-label={t('nav.menu')}>
            <ul>
              {NAV_ITEMS.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`gnb_link ${isActive(item.href) ? 'is-active' : ''}`.trim()}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className='header_actions'>
            <div className='header_utils'>
              <LangSwitch className='desktop_only' />
              <ThemeToggle />
            </div>

            <Link href='/contact' className='btn btn--primary btn--sm header_cta desktop_only'>
              <span className='btn_label'>{t('action.contact')}</span>
            </Link>

            <button
              ref={menuBtnRef}
              type='button'
              className={`menu_btn ${menuOpen ? 'is-open' : ''}`.trim()}
              aria-expanded={menuOpen}
              aria-controls='mobile_menu'
              aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              onClick={() => setMenuOpen(prev => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id='mobile_menu'
        className={`mobile_menu ${menuOpen ? 'is-open' : ''}`.trim()}
        aria-hidden={!menuOpen}
      >
        <nav className='mobile_menu_nav' aria-label={t('nav.menu')}>
          <ul>
            {NAV_ITEMS.map((item, i) => (
              <li
                key={item.href}
                ref={el => {
                  menuLinksRef.current[i] = el
                }}
              >
                <Link
                  href={item.href}
                  className={`mobile_menu_link ${isActive(item.href) ? 'is-active' : ''}`.trim()}
                  onClick={closeMenu}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  <span className='index-num'>{item.index}</span>
                  <span>{t(item.key)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className='mobile_menu_foot' ref={menuFootRef}>
          <div className='mobile_menu_utils'>
            <LangSwitch />
          </div>

          <div className='mobile_menu_contact'>
            <a href='mailto:sel@interlinkair.com'>sel@interlinkair.com</a>
            <span>{t('footer.fax')}. 02-335-6944</span>
          </div>

          <Link href='/contact' className='btn btn--primary btn--block' onClick={closeMenu}>
            <span className='btn_label'>{t('action.contactUs')}</span>
          </Link>
        </div>
      </div>
    </>
  )
}
