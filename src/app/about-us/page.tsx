'use client'

import Image from 'next/image'

import CtaBand from '@/components/ui/CtaBand'
import GridLines from '@/components/ui/GridLines'
import ImageDivider from '@/components/ui/ImageDivider'
import PageHero from '@/components/ui/PageHero'
import QuoteBand from '@/components/ui/QuoteBand'
import StatBand from '@/components/ui/StatBand'
import { useI18n } from '@/i18n/LocaleProvider'

type Pillar = { index: string; title: string; titleSub: string; desc: string }
type Row = { label: string; value: string }

const COLLAGE = [
  { image: '/disc/images/services_bg01.jpg', captionKey: 'home.services.items.0.title' },
  { image: '/disc/images/bg_ground-handling.jpg', captionKey: 'home.services.items.1.title' },
  { image: '/disc/images/bg_fuel-services.jpg', captionKey: 'home.services.items.3.title' }
]

export default function AboutUs () {
  const { t, tList } = useI18n()

  const pillars = tList<Pillar>('about.pillars.items')
  const rows = tList<Row>('about.company.rows')

  return (
    <div className='sub_page about_page'>
      <PageHero base='about.hero' image='/disc/images/bg_city.jpg' crumbKey='nav.about' />

      {/* 약속 — 텍스트 + 겹치는 이미지 */}
      <section className='section intro_block has_grid'>
        <GridLines columns={4} />

        <div className='container'>
          <div className='overlap'>
            <div className='overlap_text reveal'>
              <p className='eyebrow'>{t('about.intro.eyebrow')}</p>
              <p className='overlap_lead'>{t('about.intro.lead')}</p>
              <p className='overlap_body'>{t('about.intro.body')}</p>
            </div>

            <div className='overlap_visual reveal'>
              <div className='overlap_media media_frame'>
                <Image
                  src='/disc/images/bg_connectsWorld.jpg'
                  alt=''
                  fill
                  sizes='(max-width: 900px) 100vw, 50vw'
                  style={{ objectFit: 'cover' }}
                />
              </div>

              <div className='overlap_card'>
                <span className='overlap_card_value'>{t('about.stats.items.0.value')}</span>
                <span className='overlap_card_label'>{t('about.stats.items.0.label')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatBand base='about.stats' image='/disc/images/services_bg02.jpg' />

      {/* 세 가지 축 — 좌측 고정 제목 + 우측 목록 */}
      <section className='section pillars has_grid'>
        <GridLines columns={3} />

        <div className='container'>
          <div className='aside_layout'>
            <div className='aside_head'>
              <div className='section_head'>
                <p className='eyebrow reveal'>{t('about.pillars.eyebrow')}</p>
                <h2 className='t-h2 reveal'>{t('about.pillars.title')}</h2>
              </div>

              <div className='aside_head_media media_frame reveal'>
                <Image
                  src='/disc/images/bg_window.jpg'
                  alt=''
                  fill
                  sizes='(max-width: 1024px) 100vw, 35vw'
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>

            <ol className='pillar_list'>
              {pillars.map(item => (
                <li
                  className='pillar_item pillar_item--stack reveal_item ghost_index'
                  data-index={item.index}
                  key={item.index}
                >
                  <div className='pillar_titles'>
                    <span className='index-num pillar_index'>{item.index}</span>
                    <h3 className='pillar_title'>{item.title}</h3>
                    <p className='pillar_sub'>{item.titleSub}</p>
                  </div>

                  <p className='pillar_desc'>{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <QuoteBand base='about.quote' />

      {/* 현장 이미지 */}
      <section className='section section--subtle gallery'>
        <div className='container'>
          <div className='section_head section_head--split'>
            <div className='section_head_text'>
              <p className='eyebrow reveal'>{t('about.gallery.eyebrow')}</p>
              <h2 className='t-h2 reveal'>{t('about.gallery.title')}</h2>
            </div>
            <p className='t-body reveal'>{t('about.gallery.lead')}</p>
          </div>

          <div className='collage'>
            {COLLAGE.map(item => (
              <figure className='collage_item reveal_item' key={item.image}>
                <Image
                  src={item.image}
                  alt=''
                  fill
                  sizes='(max-width: 768px) 100vw, 50vw'
                  style={{ objectFit: 'cover' }}
                />
                <figcaption className='collage_caption'>{t(item.captionKey)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ImageDivider
        image='/disc/images/sub_visual_02.png'
        left={t('brand.name')}
        right={t('brand.tagline')}
      />

      {/* 회사 정보 */}
      <section className='section company has_grid'>
        <GridLines columns={4} />

        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('about.company.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('about.company.title')}</h2>
          </div>

          <dl className='company_table reveal'>
            {rows.map(row => (
              <div className='company_row' key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand image='/disc/images/sub_visual_01.png' />
    </div>
  )
}
