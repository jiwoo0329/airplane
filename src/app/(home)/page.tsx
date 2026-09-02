'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const heroImages = [
  'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1483304528321-06a64e8e11f3?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80',
]

const services = [
  { id: '01', title: 'Charter Services', desc: 'On-demand VIP & cargo charter solutions worldwide.', class: 'span-8 has-bg', img: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80' },
  { id: '02', title: 'Aircraft Handling', desc: 'Full-service ground handling with absolute precision.', class: 'span-4' },
  { id: '03', title: 'Air Permits', desc: 'Fast-track overflying & landing permits for any route.', class: 'span-6' },
  { id: '04', title: 'Fuel Supply', desc: 'Competitive fueling operations at major global airports.', class: 'span-6' },
]

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  // Slider Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      
      // Hero Intro
      tl.fromTo('.premium_hero_bg',
        { scale: 1.15, filter: 'blur(10px)' },
        { scale: 1, filter: 'blur(0px)', duration: 2.5, ease: 'power3.out' }
      )
      .fromTo('.premium_badge',
        { opacity: 0, y: 30, letterSpacing: '0em' },
        { opacity: 1, y: 0, letterSpacing: '0.3em', duration: 1.2, ease: 'power3.out' },
        '-=1.5'
      )
      .fromTo('.premium_title',
        { opacity: 0, y: 50, rotateX: 20 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.5, ease: 'expo.out' },
        '-=1.2'
      )
      .fromTo('.premium_subtitle',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
        '-=1.0'
      )
      .fromTo('.premium_btn_group',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
        '-=1.0'
      )

      // Parallax Background
      gsap.to('.premium_hero_bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.premium_hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })

      // Services Title
      gsap.fromTo('.section_trigger_1 .premium_section_header',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.section_trigger_1', start: 'top 80%' } }
      )

      // Bento Grid items
      gsap.utils.toArray<HTMLElement>('.bento_item').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 80, rotationX: 10, scale: 0.95 },
          {
            opacity: 1, y: 0, rotationX: 0, scale: 1,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%' }
          }
        )
      })

    }, mainRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className='premium_main' ref={mainRef}>

      {/* ── HERO ── */}
      <section className='premium_hero'>
        <div className='premium_hero_bg' style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
          {heroImages.map((img, idx) => (
            <div 
              key={idx}
              style={{ 
                position: 'absolute', 
                inset: 0,
                backgroundImage: `url("${img}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: currentSlide === idx ? 1 : 0,
                transition: 'opacity 1.5s ease-in-out'
              }}>
            </div>
          ))}
        </div>
        <div className='premium_hero_overlay'></div>
        
        <div className='premium_hero_content' style={{ zIndex: 10 }}>
          <div className='premium_badge'>Global Aviation</div>
          <h1 className='premium_title g_text_lux'>Redefining the <span className='accent g_text_accent'>Standard</span></h1>
          <p className='premium_subtitle'>
            INTERLINK AVIA operates 24/7 across the globe, delivering uncompromising safety, precision, and complete peace of mind for your most critical flights.
          </p>
          <div className='premium_btn_group'>
            <Link href='/services' className='p_btn solid'>Discover Services</Link>
            <Link href='/contact' className='p_btn outline'>Consult Experts</Link>
          </div>
          
          {/* Slider Indicators */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '6rem', justifyContent: 'center' }}>
            {heroImages.map((_, idx) => (
              <div 
                key={idx} 
                onClick={() => setCurrentSlide(idx)}
                style={{ 
                  cursor: 'pointer',
                  width: currentSlide === idx ? '32px' : '8px', 
                  height: '8px', 
                  background: currentSlide === idx ? 'var(--vip-green)' : 'rgba(255,255,255,0.3)', 
                  borderRadius: '4px',
                  transition: 'all 0.4s ease'
                }} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CORE SERVICES (BENTO GRID) ── */}
      <section className='premium_section darker section_trigger_1'>
        <div className='premium_section_header'>
          <span className='premium_section_eyebrow'>Our Expertise</span>
          <h2 className='premium_section_title g_text_lux'>Integrated Aviation Solutions</h2>
        </div>
        
        <div className='bento_grid'>
          {services.map((svc, i) => (
            <div className={`bento_item ${svc.class}`} key={i}>
              {svc.img ? (
                <>
                  <div className='bg-img' style={{ backgroundImage: `url(${svc.img})` }}></div>
                  <div className='content'>
                    <div className='bento_icon'>
                      <span style={{fontWeight: 700, fontSize: '2rem'}}>{svc.id}</span>
                    </div>
                    <h3 className='bento_title g_text_lux'>{svc.title}</h3>
                    <p className='bento_desc'>{svc.desc}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className='bento_icon'>
                    <span style={{fontWeight: 700, fontSize: '2rem'}}>{svc.id}</span>
                  </div>
                  <h3 className='bento_title'>{svc.title}</h3>
                  <p className='bento_desc'>{svc.desc}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── BOTTOM CALL TO ACTION ── */}
      <section className='premium_section' style={{ textAlign: 'center', position: 'relative', zIndex: 10, overflow: 'hidden', padding: '16rem 0' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.3)' }}></div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--dark-bg) 0%, transparent 20%, transparent 80%, var(--dark-bg) 100%)' }}></div>
        <div className='container' style={{ position: 'relative', zIndex: 10, maxWidth: '800px', margin: '0 auto' }}>
          <span className='premium_section_eyebrow' style={{ color: 'var(--vip-green)' }}>Ready for Takeoff?</span>
          <h2 className='premium_section_title g_text_lux' style={{ marginBottom: '3.2rem', fontSize: '5.6rem' }}>
            Elevate Your Operations
          </h2>
          <p className='premium_subtitle' style={{ fontSize: '2.4rem', color: 'rgba(255,255,255,0.7)' }}>
            Experience seamless global flight support with absolute reliability.
          </p>
          <div style={{ marginTop: '4.8rem' }}>
            <Link href='/contact' className='p_btn solid' style={{ padding: '2rem 6rem', fontSize: '1.8rem' }}>
              Request a Mission Quote
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}

