'use client'

import CtaBand from '@/components/ui/CtaBand'
import GridLines from '@/components/ui/GridLines'
import PageHero from '@/components/ui/PageHero'
import { useI18n } from '@/i18n/LocaleProvider'

type Pillar = { index: string; title: string; titleSub: string; desc: string }
type Row = { label: string; value: string }

export default function AboutUs () {
  const { t, tList } = useI18n()

  const pillars = tList<Pillar>('about.pillars.items')
  const rows = tList<Row>('about.company.rows')

  return (
    <div className='sub_page about_page'>
      <PageHero base='about.hero' image='/disc/images/bg_city.jpg' crumbKey='nav.about' />

      {/* 회사가 내거는 약속 */}
      <section className='section intro_block'>
        <div className='container'>
          <p className='eyebrow reveal'>{t('about.intro.eyebrow')}</p>

          <div className='intro_grid'>
            <p className='intro_lead reveal'>{t('about.intro.lead')}</p>
            <p className='intro_body reveal'>{t('about.intro.body')}</p>
          </div>
        </div>
      </section>

      {/* 세 가지 축 */}
      <section className='section section--subtle pillars has_grid'>
        <GridLines columns={3} />

        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('about.pillars.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('about.pillars.title')}</h2>
          </div>

          <ol className='pillar_list'>
            {pillars.map(item => (
              <li
                className='pillar_item reveal_item ghost_index'
                data-index={item.index}
                key={item.index}
              >
                <span className='index-num pillar_index'>{item.index}</span>

                <div className='pillar_titles'>
                  <h3 className='pillar_title'>{item.title}</h3>
                  <p className='pillar_sub'>{item.titleSub}</p>
                </div>

                <p className='pillar_desc'>{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 회사 정보 */}
      <section className='section company'>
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

      <CtaBand image='/disc/images/bg_window.jpg' />
    </div>
  )
}
