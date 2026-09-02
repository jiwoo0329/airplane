'use client'

import { useI18n } from '@/i18n/LocaleProvider'

/** 딥 그린 면 위의 인용 블록. 섹션 사이의 호흡을 만듭니다. */
export default function QuoteBand ({ base }: { base: string }) {
  const { t } = useI18n()

  return (
    <section className='quote_band'>
      <span className='ring_motif ring_motif--light quote_rings' aria-hidden />

      <div className='container'>
        <blockquote className='quote_inner reveal'>
          <span className='quote_mark' aria-hidden>
            <svg viewBox='0 0 24 24' fill='currentColor'>
              <path d='M15 19a2 2 0 0 1-2-2v-6c0-3.13 1.65-5.193 4.757-5.97a1 1 0 1 1 .486 1.94C16.016 7.527 15 8.797 15 11v1h3a2 2 0 0 1 1.995 1.85L20 14v3a2 2 0 0 1-2 2h-3ZM6 19a2 2 0 0 1-2-2v-6c0-3.13 1.65-5.193 4.757-5.97a1 1 0 1 1 .486 1.94C7.016 7.527 6 8.797 6 11v1h3a2 2 0 0 1 1.995 1.85L11 14v3a2 2 0 0 1-2 2H6Z' />
            </svg>
          </span>

          <p className='quote_text'>{t(`${base}.text`)}</p>
          <footer className='quote_source'>{t(`${base}.source`)}</footer>
        </blockquote>
      </div>
    </section>
  )
}
