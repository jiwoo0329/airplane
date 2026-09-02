'use client'

import Image from 'next/image'
import Link from 'next/link'

import { useI18n } from '@/i18n/LocaleProvider'

type Props = {
  /** 사전 경로의 접두사. 예) 'about.hero' */
  base: string
  /** 배경 이미지 (public 경로) */
  image: string
  /** 브레드크럼에 표시할 현재 페이지 이름의 사전 키 */
  crumbKey: string
}

/** 서브 페이지 공통 상단 비주얼. 헤더가 이 위에 투명하게 얹힙니다. */
export default function PageHero ({ base, image, crumbKey }: Props) {
  const { t } = useI18n()

  return (
    <section className='page_hero' data-hero-overlay>
      <div className='page_hero_bg'>
        <Image
          src={image}
          alt=''
          fill
          priority
          sizes='100vw'
          style={{ objectFit: 'cover' }}
        />
      </div>

      <div className='container container--wide page_hero_inner'>
        <nav className='crumb' aria-label={t('a11y.breadcrumb')}>
          <Link href='/'>{t('nav.home')}</Link>
          <span aria-hidden>/</span>
          <span aria-current='page'>{t(crumbKey)}</span>
        </nav>

        <p className='eyebrow'>{t(`${base}.eyebrow`)}</p>
        <h1 className='t-h1'>{t(`${base}.title`)}</h1>
        <p className='page_hero_lead'>{t(`${base}.lead`)}</p>
      </div>
    </section>
  )
}
