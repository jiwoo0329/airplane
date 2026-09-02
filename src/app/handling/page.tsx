'use client'

import Image from 'next/image'
import { Check } from 'lucide-react'

import CtaBand from '@/components/ui/CtaBand'
import Marquee from '@/components/ui/Marquee'
import PageHero from '@/components/ui/PageHero'
import { useI18n } from '@/i18n/LocaleProvider'

type HandlingSection = {
  index: string
  title: string
  titleSub: string
  desc: string
  image: string
  items: readonly string[]
}

export default function Handling () {
  const { t, tList } = useI18n()

  const sections = tList<HandlingSection>('handlingPage.sections.items')

  return (
    <div className='sub_page handling_page'>
      <PageHero
        base='handlingPage.hero'
        image='/disc/images/bg_ground-handling.jpg'
        crumbKey='nav.handling'
      />

      <section className='section feature_blocks'>
        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('handlingPage.sections.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('handlingPage.sections.title')}</h2>
          </div>

          <div className='feature_list'>
            {sections.map(section => (
              <article className='feature_row reveal_item' key={section.index}>
                <div className='feature_media media_frame'>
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

      <Marquee />

      <CtaBand image='/disc/images/bg_fuel-services.jpg' />
    </div>
  )
}
