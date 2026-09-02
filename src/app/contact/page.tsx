'use client'

import { Building2, Mail, MapPin, Phone } from 'lucide-react'

import GridLines from '@/components/ui/GridLines'
import PageHero from '@/components/ui/PageHero'
import { useI18n } from '@/i18n/LocaleProvider'

import Globe from './_components/Globe'

type InfoItem = {
  label: string
  title: string
  lines: readonly string[]
}

const ICONS = [MapPin, Phone, Mail, Building2]

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.6041904155054!2d126.84339195248286!3d37.56438815238867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c9d051dfb5035%3A0x8cc5cac4f842631e!2z642w7Iuc7JWZ7ZSM66CJ7IqkIOyngOyLneyCsOyXheyEvO2EsA!5e0!3m2!1sko!2skr!4v1768971885375!5m2!1sko!2skr'

/** 링크로 만들 수 있는 값은 링크로 내보냅니다. */
function renderLine (line: string) {
  if (line.includes('@')) {
    return <a href={`mailto:${line}`}>{line}</a>
  }
  if (line.startsWith('Tel.')) {
    const number = line.replace('Tel.', '').trim()
    return (
      <>
        Tel. <a href={`tel:${number.replace(/\s/g, '')}`}>{number}</a>
      </>
    )
  }
  return line
}

export default function Contact () {
  const { t, tList } = useI18n()

  const items = tList<InfoItem>('contactPage.info.items')

  return (
    <div className='sub_page contact_page'>
      <PageHero
        base='contactPage.hero'
        image='/disc/images/bg_connectsWorld.jpg'
        crumbKey='nav.contact'
      />

      {/* 연락처 + 지구본 */}
      <section className='section contact_info'>
        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('contactPage.info.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('contactPage.info.title')}</h2>
          </div>

          <div className='contact_layout'>
            <ul className='contact_grid'>
              {items.map((item, i) => {
                const Icon = ICONS[i] ?? MapPin

                return (
                  <li className='contact_card accent_top reveal_item' key={item.label}>
                    <span className='contact_icon' aria-hidden>
                      <Icon />
                    </span>
                    <span className='contact_label'>{item.label}</span>
                    <h3 className='contact_title'>{item.title}</h3>
                    <div className='contact_lines'>
                      {item.lines.map(line => (
                        <p key={line}>{renderLine(line)}</p>
                      ))}
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className='contact_visual reveal' aria-hidden>
              <Globe className='contact_globe' />
            </div>
          </div>
        </div>
      </section>

      {/* 오시는 길 */}
      <section className='section section--subtle contact_map has_grid'>
        <GridLines columns={4} />

        <div className='container'>
          <div className='section_head section_head--split'>
            <div className='section_head_text'>
              <p className='eyebrow reveal'>{t('contactPage.map.eyebrow')}</p>
              <h2 className='t-h2 reveal'>{t('contactPage.map.title')}</h2>
            </div>
            <p className='t-body reveal'>{t('contactPage.map.lead')}</p>
          </div>

          <div className='map_frame reveal'>
            <iframe
              src={MAP_SRC}
              title={t('contactPage.map.title')}
              allowFullScreen
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
            />
          </div>
        </div>
      </section>
    </div>
  )
}
