'use client'

import Image from 'next/image'

import { useI18n } from '@/i18n/LocaleProvider'

type Stat = { value: string; label: string }

/**
 * 어두운 이미지 위에 지표를 나열하는 밴드.
 * 밝은 섹션이 이어질 때 리듬을 끊어 주는 역할을 합니다.
 */
export default function StatBand ({
  base,
  image
}: {
  /** 사전 경로 접두사. 예) 'about.stats' */
  base: string
  image: string
}) {
  const { t, tList } = useI18n()
  const items = tList<Stat>(`${base}.items`)

  if (items.length === 0) return null

  return (
    <section className='stat_band'>
      <div className='stat_band_bg'>
        <Image src={image} alt='' fill sizes='100vw' style={{ objectFit: 'cover' }} />
        <span className='stat_band_scrim' aria-hidden />
      </div>

      <div className='container'>
        <div className='section_head'>
          <p className='eyebrow reveal'>{t(`${base}.eyebrow`)}</p>
          <h2 className='t-h2 reveal'>{t(`${base}.title`)}</h2>
        </div>

        <dl className='stat_grid'>
          {items.map(item => (
            <div className='stat_cell reveal_item' key={item.value}>
              <dt className='stat_value'>{item.value}</dt>
              <dd className='stat_label'>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
