'use client'

import Image from 'next/image'
import { Check } from 'lucide-react'

import CtaBand from '@/components/ui/CtaBand'
import GridLines from '@/components/ui/GridLines'
import ImageDivider from '@/components/ui/ImageDivider'
import Marquee from '@/components/ui/Marquee'
import PageHero from '@/components/ui/PageHero'
import QuoteBand from '@/components/ui/QuoteBand'
import { useI18n } from '@/i18n/LocaleProvider'

type Block = {
  index: string
  title: string
  titleSub: string
  desc: string
  image: string
}

type Advantage = { index: string; title: string; desc: string }

export default function Services () {
  const { t, tList } = useI18n()

  const blocks = tList<Block>('servicesPage.blocks.items')
  const advantages = tList<Advantage>('servicesPage.advantages.items')
  const cargo = tList<string>('servicesPage.cargo.items')

  return (
    <div className='sub_page services_page'>
      <PageHero
        base='servicesPage.hero'
        image='/disc/images/services_bg01.jpg'
        crumbKey='nav.services'
      />

      {/* 전세기가 답이 되는 상황 */}
      <section className='section intro_block has_grid'>
        <GridLines columns={4} />

        <div className='container'>
          <div className='overlap'>
            <div className='overlap_text reveal'>
              <p className='eyebrow'>{t('servicesPage.intro.eyebrow')}</p>
              <p className='overlap_lead'>{t('servicesPage.intro.lead')}</p>
              <p className='overlap_body'>{t('servicesPage.intro.body')}</p>
            </div>

            <div className='overlap_visual reveal'>
              <div className='overlap_media media_frame'>
                <Image
                  src='/disc/images/services_bg02.jpg'
                  alt=''
                  fill
                  sizes='(max-width: 900px) 100vw, 50vw'
                  style={{ objectFit: 'cover' }}
                />
              </div>

              <div className='overlap_card'>
                <span className='overlap_card_value'>{t('about.stats.items.1.value')}</span>
                <span className='overlap_card_label'>{t('about.stats.items.1.label')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 전세 운항의 강점 */}
      <section className='section section--subtle advantages'>
        <div className='container'>
          <div className='section_head section_head--split'>
            <div className='section_head_text'>
              <p className='eyebrow reveal'>{t('servicesPage.advantages.eyebrow')}</p>
              <h2 className='t-h2 reveal'>{t('servicesPage.advantages.title')}</h2>
            </div>
            <p className='t-body reveal'>{t('servicesPage.advantages.lead')}</p>
          </div>

          <ul className='num_cards'>
            {advantages.map(item => (
              <li className='num_card accent_top reveal_item' key={item.index}>
                <span className='num_card_index'>{item.index}</span>
                <h3 className='num_card_title'>{item.title}</h3>
                <p className='num_card_desc'>{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ImageDivider
        image='/disc/images/bg_connectsWorld.jpg'
        left={t('servicesPage.hero.eyebrow')}
        right={t('brand.name')}
      />

      {/* 이미지 + 텍스트 교차 블록 */}
      <section className='section feature_blocks'>
        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('servicesPage.blocks.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('servicesPage.blocks.title')}</h2>
          </div>

          <div className='feature_list'>
            {blocks.map(block => (
              <article className='feature_row reveal_item' key={block.index}>
                <div className='feature_media media_frame'>
                  <span className='feature_tag'>{block.titleSub}</span>
                  <Image
                    src={block.image}
                    alt=''
                    fill
                    sizes='(max-width: 900px) 100vw, 50vw'
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                <div className='feature_text ghost_index' data-index={block.index}>
                  <span className='index-num'>{block.index}</span>
                  <h3 className='feature_title'>{block.title}</h3>
                  <p className='feature_sub'>{block.titleSub}</p>
                  <p className='feature_desc'>{block.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuoteBand base='servicesPage.quote' />

      {/* 취급 화물 — 다크 반전 */}
      <section className='section cargo inverse'>
        <div className='container'>
          <div className='section_head section_head--split'>
            <div className='section_head_text'>
              <p className='eyebrow reveal'>{t('servicesPage.cargo.eyebrow')}</p>
              <h2 className='t-h2 reveal'>{t('servicesPage.cargo.title')}</h2>
            </div>
            <p className='t-body reveal'>{t('servicesPage.cargo.lead')}</p>
          </div>

          <ul className='check_grid'>
            {cargo.map(item => (
              <li className='check_item reveal_item' key={item}>
                <Check aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Marquee />

      <CtaBand image='/disc/images/bg_window.jpg' />
    </div>
  )
}
