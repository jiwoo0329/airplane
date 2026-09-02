'use client'

import Image from 'next/image'
import { Check } from 'lucide-react'

import CtaBand from '@/components/ui/CtaBand'
import GridLines from '@/components/ui/GridLines'
import ImageDivider from '@/components/ui/ImageDivider'
import Marquee from '@/components/ui/Marquee'
import PageHero from '@/components/ui/PageHero'
import QuoteBand from '@/components/ui/QuoteBand'
import StatBand from '@/components/ui/StatBand'
import { useI18n } from '@/i18n/LocaleProvider'

type HandlingSection = {
  index: string
  title: string
  titleSub: string
  desc: string
  image: string
  items: readonly string[]
}

type Highlight = { index: string; title: string; desc: string }

export default function Handling () {
  const { t, tList } = useI18n()

  const sections = tList<HandlingSection>('handlingPage.sections.items')
  const highlights = tList<Highlight>('handlingPage.highlights.items')

  return (
    <div className='sub_page handling_page'>
      <PageHero
        base='handlingPage.hero'
        image='/disc/images/bg_ground-handling.jpg'
        crumbKey='nav.handling'
      />

      {/* 맡기실 때 — 카드 3장 */}
      <section className='section highlights has_grid'>
        <GridLines columns={3} />

        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('handlingPage.highlights.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('handlingPage.highlights.title')}</h2>
          </div>

          <ul className='num_cards num_cards--3'>
            {highlights.map(item => (
              <li className='num_card accent_top reveal_item' key={item.index}>
                <span className='num_card_index'>{item.index}</span>
                <h3 className='num_card_title'>{item.title}</h3>
                <p className='num_card_desc'>{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StatBand base='about.stats' image='/disc/images/bg_window.jpg' />

      {/* 지상에서 필요한 모든 것 */}
      <section className='section section--subtle feature_blocks'>
        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('handlingPage.sections.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('handlingPage.sections.title')}</h2>
          </div>

          <div className='feature_list'>
            {sections.map(section => (
              <article className='feature_row reveal_item' key={section.index}>
                <div className='feature_media media_frame'>
                  <span className='feature_tag'>{section.titleSub}</span>
                  <Image
                    src={section.image}
                    alt=''
                    fill
                    sizes='(max-width: 900px) 100vw, 50vw'
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                <div className='feature_text ghost_index' data-index={section.index}>
                  <span className='index-num'>{section.index}</span>
                  <h3 className='feature_title'>{section.title}</h3>
                  <p className='feature_sub'>{section.titleSub}</p>
                  <p className='feature_desc'>{section.desc}</p>

                  {section.items.length > 0 && (
                    <ul className='check_list'>
                      {section.items.map(item => (
                        <li className='check_item' key={item}>
                          <Check aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuoteBand base='handlingPage.quote' />

      <ImageDivider
        image='/disc/images/bg_fuel-services.jpg'
        left={t('handlingPage.hero.eyebrow')}
        right={t('brand.name')}
      />

      <Marquee />

      <CtaBand image='/disc/images/services_bg02.jpg' />
    </div>
  )
}
