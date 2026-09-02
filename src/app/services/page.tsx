'use client'

import Image from 'next/image'
import { Check } from 'lucide-react'

import CtaBand from '@/components/ui/CtaBand'
import GridLines from '@/components/ui/GridLines'
import Marquee from '@/components/ui/Marquee'
import PageHero from '@/components/ui/PageHero'
import { useI18n } from '@/i18n/LocaleProvider'

type Block = {
  index: string
  title: string
  titleSub: string
  desc: string
  image: string
}

export default function Services () {
  const { t, tList } = useI18n()

  const blocks = tList<Block>('servicesPage.blocks.items')
  const cargo = tList<string>('servicesPage.cargo.items')

  return (
    <div className='sub_page services_page'>
      <PageHero
        base='servicesPage.hero'
        image='/disc/images/services_bg01.jpg'
        crumbKey='nav.services'
      />

      {/* 전세기가 답이 되는 상황 */}
      <section className='section intro_block'>
        <div className='container'>
          <p className='eyebrow reveal'>{t('servicesPage.intro.eyebrow')}</p>

          <div className='intro_grid'>
            <p className='intro_lead reveal'>{t('servicesPage.intro.lead')}</p>
            <p className='intro_body reveal'>{t('servicesPage.intro.body')}</p>
          </div>
        </div>
      </section>

      {/* 이미지 + 텍스트 교차 블록 */}
      <section className='section section--subtle feature_blocks'>
        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('servicesPage.blocks.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('servicesPage.blocks.title')}</h2>
          </div>

          <div className='feature_list'>
            {blocks.map(block => (
              <article className='feature_row reveal_item' key={block.index}>
                <div className='feature_media media_frame'>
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

      {/* 취급 화물 */}
      <Marquee />

      <section className='section cargo has_grid'>
        <GridLines columns={3} />

        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('servicesPage.cargo.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('servicesPage.cargo.title')}</h2>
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

      <CtaBand image='/disc/images/services_bg02.jpg' />
    </div>
  )
}
