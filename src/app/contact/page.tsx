'use client'

import { ArrowRight, ArrowUpRight, Building2, Mail, MapPin, Phone } from 'lucide-react'

import CtaBand from '@/components/ui/CtaBand'
import GridLines from '@/components/ui/GridLines'
import PageHero from '@/components/ui/PageHero'
import { useI18n } from '@/i18n/LocaleProvider'

import Globe from './_components/Globe'

type InfoItem = {
  label: string
  title: string
  lines: readonly string[]
}

type Step = { index: string; title: string; desc: string }

const ICONS = [MapPin, Phone, Mail, Building2]
const EMAIL = 'sel@interlinkair.com'

/** 지도 앱으로 바로 여는 검색 링크 */
const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('서울특별시 강서구 양천로 424 데시앙플렉스')

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.6041904155054!2d126.84339195248286!3d37.56438815238867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c9d051dfb5035%3A0x8cc5cac4f842631e!2z642w7Iuc7JWZ7ZSM66CJ7IqkIOyngOyLneyCsOyXheyEvO2EsA!5e0!3m2!1sko!2skr!4v1768971885375!5m2!1sko!2skr'

/** 링크로 만들 수 있는 값은 링크로 내보냅니다. */
function renderLine (line: string) {
  if (line.includes('@')) return <a href={`mailto:${line}`}>{line}</a>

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

function InfoItemBlock ({ item, Icon }: { item: InfoItem; Icon: typeof MapPin }) {
  return (
    <li className='globe_info_item reveal_item'>
      <span className='globe_info_head'>
        <span className='globe_info_icon' aria-hidden>
          <Icon />
        </span>
        <span className='globe_info_label'>{item.label}</span>
      </span>

      <h3 className='globe_info_title'>{item.title}</h3>

      <div className='globe_info_lines'>
        {item.lines.map(line => (
          <p key={line}>{renderLine(line)}</p>
        ))}
      </div>
    </li>
  )
}

export default function Contact () {
  const { t, tList } = useI18n()

  const items = tList<InfoItem>('contactPage.info.items')
  const steps = tList<Step>('contactPage.promise.items')

  const left = items.slice(0, 2)
  const right = items.slice(2, 4)

  return (
    <div className='sub_page contact_page'>
      <PageHero
        base='contactPage.hero'
        image='/disc/images/bg_connectsWorld.jpg'
        crumbKey='nav.contact'
      />

      {/* 지구본을 가운데 두고 연락처를 둘러 배치 */}
      <section className='globe_stage'>
        <span className='ring_motif ring_motif--light globe_stage_rings' aria-hidden />

        <div className='container container--wide'>
          <div className='section_head section_head--center'>
            <p className='eyebrow reveal'>{t('contactPage.info.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('contactPage.info.title')}</h2>
            <p className='t-lead globe_stage_lead reveal'>{t('contactPage.info.lead')}</p>
          </div>

          <div className='globe_stage_grid'>
            <ul className='globe_info globe_info--left'>
              {left.map((item, i) => (
                <InfoItemBlock item={item} Icon={ICONS[i]} key={item.label} />
              ))}
            </ul>

            <div className='globe_stage_visual'>
              <span className='globe_glow' aria-hidden />
              <Globe className='contact_globe' />
            </div>

            <ul className='globe_info globe_info--right'>
              {right.map((item, i) => (
                <InfoItemBlock item={item} Icon={ICONS[i + 2]} key={item.label} />
              ))}
            </ul>
          </div>

          <div className='globe_stage_actions reveal'>
            <a href={`mailto:${EMAIL}`} className='btn btn--primary'>
              <Mail aria-hidden />
              <span className='btn_label'>{EMAIL}</span>
            </a>
            <a href='tel:+8223356944' className='btn btn--outline globe_stage_btn'>
              <Phone aria-hidden />
              <span className='btn_label'>+82 2 335 6944</span>
            </a>
          </div>
        </div>
      </section>

      {/* 문의 처리 흐름 */}
      <section className='section promise has_grid'>
        <GridLines columns={3} />

        <div className='container'>
          <div className='section_head section_head--split'>
            <div className='section_head_text'>
              <p className='eyebrow reveal'>{t('contactPage.promise.eyebrow')}</p>
              <h2 className='t-h2 reveal'>{t('contactPage.promise.title')}</h2>
            </div>
            <p className='t-body reveal'>{t('contactPage.promise.lead')}</p>
          </div>

          <ol className='num_cards num_cards--3 num_cards--steps'>
            {steps.map((step, i) => (
              <li className='num_card accent_top reveal_item' key={step.index}>
                <span className='num_card_index'>
                  <span className='step_num'>
                    <em>{step.index.slice(0, -1)}</em>
                    {step.index.slice(-1)}
                  </span>
                  <span className='step_rule' aria-hidden />
                  {i < steps.length - 1 && (
                    <span className='step_arrow' aria-hidden>
                      <ArrowRight />
                    </span>
                  )}
                </span>

                <h3 className='num_card_title'>{step.title}</h3>
                <p className='num_card_desc'>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 오시는 길 */}
      <section className='section section--subtle contact_map'>
        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('contactPage.map.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('contactPage.map.title')}</h2>
          </div>

          <div className='map_layout reveal'>
            <div className='map_frame'>
              <iframe
                src={MAP_SRC}
                title={t('contactPage.map.title')}
                allowFullScreen
                loading='lazy'
                referrerPolicy='no-referrer-when-downgrade'
              />
            </div>

            <aside className='map_aside'>
              <dl className='map_rows'>
                <div className='map_row'>
                  <dt>{t('contactPage.map.addressLabel')}</dt>
                  <dd className='map_address'>{t('contactPage.map.addressValue')}</dd>
                </div>
                <div className='map_row'>
                  <dt>{t('footer.email')}</dt>
                  <dd>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </dd>
                </div>
                <div className='map_row'>
                  <dt>{t('contactPage.info.items.1.title')}</dt>
                  <dd>
                    <a href='tel:+8223356944'>+82 2 335 6944</a>
                  </dd>
                </div>
              </dl>

              <a
                href={MAP_LINK}
                target='_blank'
                rel='noreferrer'
                className='btn btn--outline btn--block'
              >
                <span className='btn_label'>{t('contactPage.map.open')}</span>
                <ArrowUpRight aria-hidden />
              </a>
            </aside>
          </div>
        </div>
      </section>

      <CtaBand image='/disc/images/bg_city.jpg' />
    </div>
  )
}
