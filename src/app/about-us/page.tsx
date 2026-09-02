'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const stats = [] // Removed for layout updates

const marqueeImages = [
  'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1579047285144-8664150b0754?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1616053331458-154a4c7e6c98?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1483304528321-06a64e8e11f3?auto=format&fit=crop&q=80'
]


const values = [
  { num: '01', title: 'Uncompromising Safety', desc: 'Every operation meets the highest international aviation safety standards, ensuring every flight is managed with absolute precision and care.' },
  { num: '02', title: 'Trusted Expertise', desc: 'With over two decades of experience, our team of specialists provides unmatched knowledge in air charter, ground handling, and flight support.' },
  { num: '03', title: 'Global Reach', desc: 'Headquartered in Seoul with a robust global network, we deliver seamless aviation services across 15+ countries worldwide.' },
  { num: '04', title: 'Client Excellence', desc: 'Every client receives VIP-level attention — from private jets to cargo freighters — with a single point of contact and 24/7 support.' },
]

const history = [
  { year: '2000', text: 'INTERLINK AVIA founded — entering the premium aviation market.' },
  { year: '2005', text: 'Expanded into global GSA services for international commercial operators.' },
  { year: '2012', text: 'Established 24/7 operations center in Seoul, enhancing real-time support.' },
  { year: '2018', text: 'Extended handling network to 15+ countries across Asia, Europe, and Middle East.' },
  { year: '2024', text: 'Celebrating 24 years of trusted aviation excellence and global expansion.' },
]

export default function AboutUs() {
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      
      tl.fromTo('.premium_hero_bg',
        { scale: 1.15, filter: 'blur(10px)' },
        { scale: 1, filter: 'blur(0px)', duration: 2.5, ease: 'power3.out' }
      )
      .fromTo('.premium_badge',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, '-=1.5'
      )
      .fromTo('.premium_title',
        { opacity: 0, y: 50, rotateX: 20 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.5, ease: 'expo.out' }, '-=1.2'
      )

      gsap.to('.premium_hero_bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: { trigger: '.premium_hero', start: 'top top', end: 'bottom top', scrub: true }
      })

      // Removed Stats Expand

      // Vision Strip
      gsap.fromTo('.vision_trigger .premium_section_title', 
        { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2, scrollTrigger: { trigger: '.vision_trigger', start: 'top 80%' } }
      )

      // Value Cards Stagger
      gsap.utils.toArray<HTMLElement>('.bento_item').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' }
        })
      })

      // Timeline
      gsap.utils.toArray<HTMLElement>('.p_timeline_item').forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, x: i % 2 === 0 ? -50 : 50 }, {
          opacity: 1, x: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' }
        })
      })

    }, mainRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className='premium_main' ref={mainRef}>
      
      {/* ── HERO ── */}
      <section className='premium_hero' style={{ minHeight: '600px', height: '60vh' }}>
        <div 
          className='premium_hero_bg' 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80")' }}>
        </div>
        <div className='premium_hero_overlay'></div>
        
        <div className='premium_hero_content'>
          <div className='premium_badge'>About Interlink Avia</div>
          <h1 className='premium_title g_text_lux'>Your <span className='accent g_text_accent'>Trusted</span> Partner</h1>
        </div>
      </section>

      {/* ── VISION ── */}
      <section className='premium_section vision_trigger' style={{ textAlign: 'center', position: 'relative', color: 'var(--text-main)', paddingBottom: '6rem' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1559080415-99d799d5d8cd?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center', filter: 'brightness(0.3) grayscale(20%)' }}></div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, var(--dark-bg) 0%, transparent 20%, transparent 80%, var(--dark-bg) 100%)' }}></div>
        <div className='container' style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <span className='premium_section_eyebrow' style={{ color: 'var(--vip-green)' }}>The Standard of Excellence</span>
          <h2 className='premium_section_title g_text_lux' style={{ marginBottom: '4rem', fontSize: '4.8rem' }}>
            Providing the highest standards of aviation <span className='g_text_accent'>service & support.</span>
          </h2>
          <p className='premium_subtitle' style={{ fontSize: '1.8rem', color: 'rgba(255,255,255,0.7)' }}>
            INTERLINK AVIA operates as an air charter sales, full-service ground handling, and comprehensive flight support company. With our headquarters and 24/7 operations center positioned in Seoul, we maintain a robust network of aviation professionals ready to serve our discerning clients on a global scale.
          </p>
        </div>
      </section>

      {/* ── IMAGE MARQUEE SLIDER ── */}
      <section style={{ overflow: 'hidden', paddingTop: '4rem', paddingBottom: '16rem', background: 'var(--dark-bg)' }}>
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes marqueeSlide {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee_track {
            display: flex;
            width: max-content;
            animation: marqueeSlide 35s linear infinite;
          }
          .marquee_track:hover {
            animation-play-state: paused;
          }
        `}} />
        <div className='marquee_track'>
          {[...marqueeImages, ...marqueeImages].map((img, i) => (
            <div key={i} style={{ width: '400px', height: '280px', flexShrink: 0, marginRight: '3rem', borderRadius: '1.2rem', overflow: 'hidden' }}>
              <img src={img} alt='Charter Aviation' style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.8)', transition: 'filter 0.3s ease' }} onMouseOver={e => e.currentTarget.style.filter = 'brightness(1)'} onMouseOut={e => e.currentTarget.style.filter = 'brightness(0.8)'} />
            </div>
          ))}
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className='premium_section'>
        <div className='premium_section_header'>
          <span className='premium_section_eyebrow'>Our Core Pillars</span>
          <h2 className='premium_section_title g_text_lux'>What Defines Us</h2>
        </div>
        
        <div className='bento_grid'>
          {values.map((v, i) => (
            <div className='bento_item span-6' key={i}>
              <div className='bento_icon'>
                <span style={{fontWeight: 700, fontSize: '2rem'}}>{v.num}</span>
              </div>
              <h3 className='bento_title g_text_lux'>{v.title}</h3>
              <p className='bento_desc'>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className='premium_section' style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1540961314450-427fcd881bf6?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center', filter: 'brightness(0.2)' }}></div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--dark-bg) 0%, transparent 20%, transparent 80%, var(--dark-bg) 100%)' }}></div>
        
        <div className='container' style={{ position: 'relative', zIndex: 10 }}>
          <div className='premium_section_header'>
            <span className='premium_section_eyebrow'>Milestones</span>
            <h2 className='premium_section_title g_text_lux'>Our Journey</h2>
          </div>

          <div className='p_timeline'>
            {history.map((item, i) => (
              <div className='p_timeline_item' key={i}>
                <div className='p_timeline_dot' style={{ background: 'var(--vip-green)', boxShadow: '0 0 10px rgba(130, 174, 64, 0.5)' }}></div>
                <div className='p_time_content' style={{ background: 'var(--vip-glass)', border: '1px solid var(--vip-glass-border)', padding: '2.4rem', borderRadius: '1.2rem', backdropFilter: 'blur(10px)' }}>
                  <div className='p_time_year g_text_lux' style={{ color: 'var(--text-main)' }}>{item.year}</div>
                  <p className='bento_desc' style={{ margin: 0 }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

