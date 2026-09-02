'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'

import { useI18n } from '@/i18n/LocaleProvider'

const EMAIL = 'sel@interlinkair.com'

/** 페이지 하단 공통 문의 유도 밴드. */
export default function CtaBand ({
  image = '/disc/images/bg_connectsWorld.jpg'
}: {
  image?: string
}) {
  const { t } = useI18n()

  return (
    <section className='cta_band' id='cta'>
      <div className='cta_band_bg'>
        <Image src={image} alt='' fill sizes='100vw' style={{ objectFit: 'cover' }} />
        <span className='cta_band_scrim' aria-hidden />
      </div>

      <span className='ring_motif ring_motif--light cta_band_rings' aria-hidden />

      <div className='container cta_band_inner'>
        <p className='eyebrow reveal'>{t('home.cta.eyebrow')}</p>
        <h2 className='t-h1 reveal'>{t('home.cta.title')}</h2>
        <p className='t-lead reveal'>{t('home.cta.lead')}</p>

        <div className='cta_band_actions reveal'>
          <Link href='/contact' className='btn btn--primary'>
            <span className='btn_label'>{t('home.cta.action')}</span>
            <ArrowRight aria-hidden />
          </Link>
          <a href={`mailto:${EMAIL}`} className='btn btn--outline'>
            <Mail aria-hidden />
            <span className='btn_label'>{t('home.cta.email')}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
