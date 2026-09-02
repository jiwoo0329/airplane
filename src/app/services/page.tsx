'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { IconArrowRight, IconPlaneInflight, IconPackage, IconUsers, IconFileCheck } from '@tabler/icons-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    id: '01',
    title: 'Cargo Charter',
    eyebrow: 'On-Demand Logistics',
    desc: 'From urgent time-critical deliveries to large-sized non-standard loads, our cargo charter solutions ensure your operations never experience downtime.',
    img: 'https://images.unsplash.com/photo-1579047285144-8664150b0754?auto=format&fit=crop&q=80',
    features: ['Time-critical deliveries', 'Oversized cargo', 'Dangerous goods certified', 'Global airport access'],
    icon: <IconPackage size={32} />
  },
  {
    id: '02',
    title: 'Charter Cargo Aircraft',
    eyebrow: 'Market Leadership',
    desc: 'We provide swift worldwide transportation leveraging our dedicated fleet access. Speed, safety, and operational flexibility define our market presence.',
    img: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80',
    features: ['Worldwide coverage', 'Priority scheduling', 'Dedicated aircraft', 'Full cargo tracking'],
    icon: <IconPlaneInflight size={32} />
  },
  {
    id: '03',
    title: 'Specialized Transport',
    eyebrow: 'Expertise Since 2000',
    desc: 'Two decades of experience in transporting live animals, aircraft engines, AOG parts, and highly valuable cargo following the strictest international protocols.',
    img: 'https://images.unsplash.com/photo-1629237617597-9e32561937f2?auto=format&fit=crop&q=80',
    features: ['Live animal transport', 'Engine & AOG parts', 'Perishable goods', 'Valuable cargo'],
    icon: <IconUsers size={32} />
  },
  {
    id: '04',
    title: 'Air Permits & Clearances',
    eyebrow: 'Seamless Passage',
    desc: 'Our 24/7 operations center guarantees swift overflying permits, diplomatic clearances, and optimal slot coordination across our global network.',
    img: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80',
    features: ['Overflying permits', 'Diplomatic clearances', 'Landing slots', 'Route optimization'],
    icon: <IconFileCheck size={32} />
  },
]

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // 1. Hero Animation (Preserved)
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
      // 2. Editorial Sections Animations
      const sections = gsap.utils.toArray('.editorial_section')
      sections.forEach((section: any) => {
        const bgImg = section.querySelector('.parallax_bg')
        const content = section.querySelector('.section_content')
        const badge = section.querySelector('.section_badge')
        const title = section.querySelector('.section_title')
        const items = section.querySelectorAll('.feature_item')

        gsap.to(bgImg, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true }
        })

        const innerTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            toggleActions: 'play none none reverse'
          }
        })
        innerTl.fromTo(badge, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8 })
               .fromTo(title, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }, '-=0.5')
               .fromTo(content, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, '-=0.8')
               .fromTo(items, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.5')
      })

    }, containerRef.current || undefined)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} style={{ background: '#050505', overflow: 'hidden' }}>
      
      {/* ── 1. HERO ── */}
      <section className='premium_hero' style={{ minHeight: '600px', height: '60vh', position: 'relative', overflow: 'hidden' }}>
        <div 
          className='premium_hero_bg' 
          style={{ 
            position: 'absolute', inset: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80")', 
            backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.3)' 
          }}>
        </div>
        <div className='premium_hero_overlay' style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, #050505 100%)' }}></div>
        
        <div className='premium_hero_content' style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className='premium_badge' style={{ color: 'var(--vip-green)', letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '1.4rem', marginBottom: '2rem', fontWeight: 600 }}>Aviation Solutions</div>
          <h1 className='premium_title g_text_lux' style={{ fontSize: 'clamp(4rem, 8vw, 9.6rem)', textAlign: 'center', lineHeight: 1 }}>CHARTER SERVICES</h1>
        </div>
      </section>

      {/* ── 2. EDITORIAL SHOWCASE SECTIONS ── */}
      <div className='editorial_container'>
        {services.map((svc, i) => (
          <section key={i} className='editorial_section' style={{ 
            position: 'relative', 
            minHeight: '100vh', 
            padding: '12rem 0',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden'
          }}>
            
            {/* Background Image Layer (Parallax) */}
            <div className='parallax_bg' style={{ 
              position: 'absolute', 
              top: '-10%', left: 0, width: '100%', height: '120%', 
              backgroundImage: `url(${svc.img})`, 
              backgroundSize: 'cover', backgroundPosition: 'center', 
              filter: 'brightness(0.2) grayscale(30%)',
              opacity: 0.6
            }}></div>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #050505 0%, transparent 40%, transparent 60%, #050505 100%)' }}></div>
            <div style={{ position: 'absolute', inset: 0, background: i % 2 === 0 ? 'linear-gradient(to right, #050505 0%, transparent 70%)' : 'linear-gradient(to left, #050505 0%, transparent 70%)' }}></div>

            <div className='container' style={{ 
              maxWidth: '1400px', 
              margin: '0 auto', 
              padding: '0 4rem', 
              position: 'relative', 
              zIndex: 10,
              display: 'flex',
              justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end'
            }}>
              
              <div style={{ maxWidth: '650px' }}>
                <div className='section_badge' style={{ display: 'flex', alignItems: 'center', gap: '1.6rem', color: 'var(--vip-green)', marginBottom: '2.4rem' }}>
                  <span style={{ fontSize: '2.4rem', fontWeight: 700 }}>{svc.id}</span>
                  <div style={{ height: '1px', width: '40px', background: 'var(--vip-green)' }}></div>
                  <span style={{ fontSize: '1.4rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}>{svc.eyebrow}</span>
                </div>

                <h3 className='section_title g_text_lux' style={{ fontSize: 'clamp(4rem, 6vw, 8rem)', lineHeight: 1, marginBottom: '3.2rem', color: '#fff' }}>
                  {svc.title}
                </h3>

                <div className='section_content'>
                  <p style={{ fontSize: '1.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '4.8rem', fontWeight: 300 }}>
                    {svc.desc}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '6rem' }}>
                    {svc.features.map((f, j) => (
                      <div key={j} className='feature_item' style={{ display: 'flex', alignItems: 'center', gap: '1.6rem', fontSize: '1.5rem', color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
                        <div style={{ width: '6px', height: '6px', background: 'var(--vip-green)', borderRadius: '50%' }}></div>
                        {f}
                      </div>
                    ))}
                  </div>

                  <button className='hover_lux_btn' style={{ 
                    background: 'none', 
                    border: '1px solid rgba(255,255,255,0.2)', 
                    color: '#fff', 
                    padding: '2rem 4rem', 
                    borderRadius: '4rem', 
                    fontSize: '1.4rem', 
                    letterSpacing: '0.2em', 
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.6rem',
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#fff';
                    e.currentTarget.style.color = '#000';
                    e.currentTarget.style.borderColor = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'none';
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  }}
                  >
                    Explore Service <IconArrowRight size={20} />
                  </button>
                </div>
              </div>

            </div>

            {/* Decorative Icon Background */}
            <div style={{ 
              position: 'absolute', 
              [i % 2 === 0 ? 'right' : 'left']: '5%', 
              top: '50%', 
              transform: 'translateY(-50%)',
              opacity: 0.03,
              color: '#fff',
              fontSize: '30vw',
              pointerEvents: 'none'
            }}>
              {svc.icon}
            </div>

          </section>
        ))}
      </div>
    </div>
  )
}
