'use client'

import { Fragment, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import { useI18n } from '@/i18n/LocaleProvider'

gsap.registerPlugin(ScrollTrigger, useGSAP)

type ServiceItem = {
  index: string
  title: string
  titleKo: string
  desc: string
  href: string
  image: string
}

type StrengthItem = {
  index: string
  title: string
  titleKo: string
  desc: string
}

type Fact = { value: string; label: string }

export default function Home () {
  const root = useRef<HTMLDivElement>(null)
  const [activeService, setActiveService] = useState(0)

  const { t, tList, locale } = useI18n()

  const services = tList<ServiceItem>('home.services.items')
  const strengths = tList<StrengthItem>('home.strength.items')
  const facts = tList<Fact>('home.facts')

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      /* ---------------- Hero 인트로 ----------------
         "숨김" 초기 상태는 CSS 가 아니라 여기(페인트 직전)에서 넣습니다.
         JS 가 실행되지 않거나 실패해도 히어로 문구는 그대로 보입니다. */
      if (!reduced) {
        gsap.set('.hero_media', { scale: 1.14, filter: 'blur(8px)' })
        gsap.set('.hero_eyebrow', { opacity: 0, y: 16 })
        gsap.set('.hero_title .line > span', { yPercent: 118 })
        gsap.set(['.hero_lead', '.hero_actions > *'], { opacity: 0, y: 18 })
        gsap.set('.hero_foot', { opacity: 0 })
        gsap.set('.statement_lead .word', { opacity: 0.18 })

        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

        intro
          .to('.hero_media', {
            scale: 1,
            filter: 'blur(0px)',
            duration: 1.6,
            ease: 'expo.out'
          })
          .to('.hero_eyebrow', { opacity: 1, y: 0, duration: 0.7 }, '-=1.15')
          .to(
            '.hero_title .line > span',
            { yPercent: 0, duration: 1, stagger: 0.1, ease: 'expo.out' },
            '-=0.45'
          )
          .to('.hero_lead', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
          .to(
            '.hero_actions > *',
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.09 },
            '-=0.5'
          )
          .to('.hero_foot', { opacity: 1, duration: 0.7 }, '-=0.35')

        /* 히어로 패럴랙스 — 스크롤에 따라 영상이 천천히 밀립니다. */
        gsap.to('.hero_media', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        })

        /* ---------------- 스테이트먼트 — 단어 단위 점등 ---------------- */
        gsap.to('.statement_lead .word', {
          opacity: 1,
          ease: 'none',
          stagger: 0.4,
          scrollTrigger: {
            trigger: '.statement_lead',
            start: 'top 78%',
            end: 'bottom 55%',
            scrub: 0.6
          }
        })
      }

      /* ---------------- 서비스 — 스티키 비주얼 인덱스 ---------------- */
      const items = gsap.utils.toArray<HTMLElement>('.services_item')

      items.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 62%',
          end: 'bottom 62%',
          onEnter: () => setActiveService(i),
          onEnterBack: () => setActiveService(i)
        })
      })
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true }
  )

  return (
    <div className='home' ref={root}>
      {/* ============================ HERO ============================ */}
      <section className='hero' data-hero-overlay>
        <div className='hero_media'>
          <video
            className='hero_video'
            autoPlay
            muted
            loop
            playsInline
            preload='metadata'
            poster='/disc/images/bg_window.jpg'
            aria-hidden
          >
            <source src='/disc/images/main_video_02.mp4' type='video/mp4' />
          </video>
          <span className='hero_scrim' aria-hidden />
        </div>

        <div className='hero_inner container container--wide'>
          <p className='eyebrow hero_eyebrow'>{t('home.hero.eyebrow')}</p>

          <h1 className='hero_title t-display'>
            <span className='line'>
              <span>{t('home.hero.titleTop')}</span>
            </span>
            <span className='line'>
              <span>{t('home.hero.titleBottom')}</span>
            </span>
          </h1>

          <p className='hero_lead'>{t('home.hero.lead')}</p>

          <div className='hero_actions'>
            <Link href='/contact' className='btn btn--primary'>
              <span className='btn_label'>{t('home.hero.primary')}</span>
              <ArrowRight aria-hidden />
            </Link>
            <Link href='/about-us' className='btn btn--outline hero_btn_ghost'>
              <span className='btn_label'>{t('home.hero.secondary')}</span>
            </Link>
          </div>
        </div>

        <div className='hero_foot container container--wide'>
          <span className='hero_scroll'>
            <span className='hero_scroll_track' aria-hidden />
            {t('home.hero.scroll')}
          </span>
          <span className='hero_brandline'>{t('brand.tagline')}</span>
        </div>
      </section>

      {/* ========================= STATEMENT ========================== */}
      <section className='section statement' id='statement'>
        <div className='container'>
          <p className='eyebrow reveal'>{t('home.statement.eyebrow')}</p>

          <div className='statement_grid'>
            {/* 단어별 점등을 위해 어절 단위로 감쌉니다.
                공백은 span 밖의 텍스트 노드로 두어야 inline-block 사이에서 살아남습니다. */}
            <p className='statement_lead'>
              {t('home.statement.lead')
                .split(' ')
                .map((word, i) => (
                  <Fragment key={`${word}-${i}`}>
                    <span className='word'>{word}</span>{' '}
                  </Fragment>
                ))}
            </p>

            <p className='statement_body t-lead reveal'>{t('home.statement.body')}</p>
          </div>
        </div>

        <div className='container'>
          <dl className='facts'>
            {facts.map(fact => (
              <div className='fact reveal_item' key={fact.value}>
                <dt className='fact_value'>{fact.value}</dt>
                <dd className='fact_label'>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ========================== SERVICES ========================== */}
      <section className='section services inverse' id='services'>
        <div className='container container--wide'>
          <div className='section_head section_head--split'>
            <div className='section_head_text'>
              <p className='eyebrow reveal'>{t('home.services.eyebrow')}</p>
              <h2 className='t-h2 reveal'>{t('home.services.title')}</h2>
            </div>
            <p className='t-body services_lead reveal'>{t('home.services.lead')}</p>
          </div>

          <div className='services_layout'>
            <div className='services_visual' aria-hidden>
              {services.map((service, i) => (
                <div
                  className={`services_visual_item ${activeService === i ? 'is-active' : ''}`.trim()}
                  key={service.index}
                >
                  <Image
                    src={service.image}
                    alt=''
                    fill
                    sizes='(max-width: 1024px) 100vw, 45vw'
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              ))}
              <span className='services_visual_index'>
                {services[activeService]?.index}
                <em>/ {String(services.length).padStart(2, '0')}</em>
              </span>
            </div>

            <ol className='services_list'>
              {services.map((service, i) => (
                <li
                  className={`services_item ${activeService === i ? 'is-active' : ''}`.trim()}
                  key={service.index}
                >
                  <Link href={service.href} className='services_item_link'>
                    <span className='index-num services_item_index'>{service.index}</span>

                    <span className='services_item_body'>
                      <span className='services_item_titles'>
                        <span className='services_item_title t-h3'>{service.title}</span>
                        <span className='services_item_sub'>{service.titleKo}</span>
                      </span>

                      <span className='services_item_media'>
                        <Image
                          src={service.image}
                          alt=''
                          fill
                          sizes='100vw'
                          style={{ objectFit: 'cover' }}
                        />
                      </span>

                      <span className='services_item_desc'>{service.desc}</span>

                      <span className='services_item_more'>
                        {t('action.learnMore')}
                        <ArrowUpRight aria-hidden />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ========================== STRENGTH ========================== */}
      <section className='section strength' id='strength'>
        <div className='container'>
          <div className='section_head'>
            <p className='eyebrow reveal'>{t('home.strength.eyebrow')}</p>
            <h2 className='t-h2 reveal'>{t('home.strength.title')}</h2>
          </div>

          <ul className='strength_list'>
            {strengths.map(item => (
              <li className='strength_item reveal_item' key={item.index}>
                <span className='strength_index'>{item.index}</span>
                <h3 className='strength_title'>{item.title}</h3>
                <p className='strength_sub'>{item.titleKo}</p>
                <p className='strength_desc t-sm'>{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================= CTA ============================ */}
      <section className='home_cta' id='home-cta'>
        <div className='home_cta_bg'>
          <Image
            src='/disc/images/bg_connectsWorld.jpg'
            alt=''
            fill
            sizes='100vw'
            style={{ objectFit: 'cover' }}
          />
          <span className='home_cta_scrim' aria-hidden />
        </div>

        <div className='container home_cta_inner'>
          <p className='eyebrow reveal'>{t('home.cta.eyebrow')}</p>
          <h2 className='t-h1 reveal'>{t('home.cta.title')}</h2>
          <p className='t-lead reveal'>{t('home.cta.lead')}</p>

          <div className='home_cta_actions reveal'>
            <Link href='/contact' className='btn btn--primary'>
              <span className='btn_label'>{t('home.cta.action')}</span>
              <ArrowRight aria-hidden />
            </Link>
            <a href='mailto:sel@interlinkair.com' className='btn btn--outline'>
              <Mail aria-hidden />
              <span className='btn_label'>{t('home.cta.email')}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
