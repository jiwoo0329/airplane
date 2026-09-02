'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { IconSettings, IconShieldCheck, IconClockHour4, IconArrowRight, IconGasStation, IconWorld, IconMapPin } from '@tabler/icons-react'

gsap.registerPlugin(ScrollTrigger)

const servicesData = [
  { icon: <IconWorld stroke={1.2} size={40} />, title: 'Flight Permits', desc: 'Overflight and landing clearances secured globally with minimal lead time through diplomatic channels.' },
  { icon: <IconGasStation stroke={1.2} size={40} />, title: 'Aviation Fuel', desc: 'Premium Jet-A1 fuel arrangements at competitive rates, ensuring no disruption to your flight schedule.' },
  { icon: <IconMapPin stroke={1.2} size={40} />, title: 'Airport Slots', desc: 'Strategic slot management to guarantee your preferred arrival and departure times at congested hubs.' }
]

export default function Handling() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Animation - Cinematic Fade In
      const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.8 } })
      
      tl.fromTo('.hero_bg_img', 
          { scale: 1.15, filter: 'brightness(0)' }, 
          { scale: 1, filter: 'brightness(0.4)', duration: 2.5 }
        )
        .fromTo('.hero_eyebrow', 
          { opacity: 0, y: 30, letterSpacing: '0em' }, 
          { opacity: 1, y: 0, letterSpacing: '0.4em', duration: 1.2 }, '-=1.8'
        )
        .fromTo('.hero_title span', 
          { opacity: 0, y: 100, rotateX: 30 }, 
          { opacity: 1, y: 0, rotateX: 0, stagger: 0.1, duration: 1.5, ease: 'expo.out' }, '-=1.5'
        )

      // Hero Parallax on Scroll
      gsap.to('.hero_bg_img', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero_section',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })

      // 2. Fade Up Elements (Shared Class)
      const fadeUpElements = gsap.utils.toArray('.fade_up')
      fadeUpElements.forEach((el: any) => {
        gsap.fromTo(el, 
          { opacity: 0, y: 40 },
          { 
            opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' }
          }
        )
      })

      // 3. Stagger Cards
      gsap.fromTo('.service_card',
        { opacity: 0, y: 50 },
        { 
          opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.services_grid', start: 'top 75%' }
        }
      )

      // 4. Parallax Image Reveals
      const revealImages = gsap.utils.toArray('.parallax_img_container')
      revealImages.forEach((container: any) => {
        const img = container.querySelector('img')
        gsap.fromTo(img,
          { scale: 1.2, yPercent: -15 },
          { 
            scale: 1, yPercent: 15, ease: 'none',
            scrollTrigger: { trigger: container, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        )
      })

    }, containerRef.current || undefined)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} style={{ background: '#030303', color: '#fff', minHeight: '100vh', overflow: 'hidden' }}>
      
      {/* ── HERO SECTION ── */}
      <section className="hero_section" style={{ position: 'relative', height: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <div className="hero_bg_img" style={{
            position: 'absolute', inset: -50,
            backgroundImage: 'url("https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=2560")',
            backgroundSize: 'cover', backgroundPosition: 'center',
          }}></div>
        </div>
        
        {/* Soft Vignette Overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, transparent 0%, #030303 100%)', opacity: 0.8 }}></div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40vh', background: 'linear-gradient(to top, #030303, transparent)' }}></div>

        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 2rem', paddingTop: '10rem' }}>
          <div className="hero_eyebrow" style={{ color: 'var(--vip-green, rgba(130,174,64,1))', fontSize: '1.2rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '3rem' }}>
            Uncompromising Excellence
          </div>
          <h1 className="hero_title" style={{ fontSize: 'clamp(4rem, 10vw, 12rem)', lineHeight: 0.9, fontWeight: 300, letterSpacing: '-0.02em', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ display: 'block' }}>AIRCRAFT</span>
            <span style={{ display: 'block', color: 'var(--vip-green, rgba(130,174,64,1))' }}>HANDLING</span>
          </h1>
        </div>
      </section>

      {/* ── INTRO: THE STANDARD ── */}
      <section style={{ padding: '15rem 5vw', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '8rem', alignItems: 'flex-start' }}>
          <div className="fade_up">
            <h2 style={{ fontSize: '1.4rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 400 }}>01 — The Standard</h2>
          </div>
          <div>
            <h3 className="fade_up" style={{ fontSize: 'clamp(2.4rem, 4vw, 4.8rem)', lineHeight: 1.3, fontWeight: 300, color: '#ececec', marginBottom: '4rem' }}>
              We transform complex logistics into a seamless, invisible ballet of precision. Your aircraft is our paramount responsibility.
            </h3>
            <p className="fade_up" style={{ fontSize: '1.8rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.8, maxWidth: '800px', fontWeight: 300 }}>
              Interlink Avia provides end-to-end ground support services tailored exclusively for VIP and charter operations. From ramp handling to catering coordination, every step is executed with absolute discretion, safety, and uncompromising quality.
            </p>
          </div>
        </div>
      </section>

      {/* ── PARALLAX IMAGE BREAK ── */}
      <section style={{ padding: '0 5vw', margin: '8rem 0' }}>
        <div className="parallax_img_container" style={{ width: '100%', height: '70vh', overflow: 'hidden', borderRadius: '24px', position: 'relative' }}>
          <img 
            src="https://images.unsplash.com/photo-1556094246-0b8d52dc16eb?auto=format&fit=crop&q=80&w=2560" 
            alt="Aircraft Ground Support" 
            style={{ width: '100%', height: '130%', objectFit: 'cover', position: 'absolute', top: '-15%' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(51,75,16,0.3) 0%, transparent 100%)' }}></div>
        </div>
      </section>

      {/* ── GROUND SERVICES DETAILS ── */}
      <section style={{ padding: '15rem 5vw', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '6rem' }}>
          
          <div className="fade_up" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '4rem' }}>
            <div style={{ color: 'var(--vip-green, rgba(130,174,64,1))', marginBottom: '2.4rem' }}><IconSettings size={48} stroke={1} /></div>
            <h4 style={{ fontSize: '2.4rem', fontWeight: 400, marginBottom: '2rem' }}>Ramp Operations</h4>
            <p style={{ fontSize: '1.6rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, fontWeight: 300 }}>
              Precision aircraft marshalling, towing, and secure parking. Our highly trained agents ensure the physical integrity of your asset the moment it touches the tarmac.
            </p>
          </div>

          <div className="fade_up" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '4rem', transitionDelay: '0.1s' }}>
            <div style={{ color: 'var(--vip-green, rgba(130,174,64,1))', marginBottom: '2.4rem' }}><IconShieldCheck size={48} stroke={1} /></div>
            <h4 style={{ fontSize: '2.4rem', fontWeight: 400, marginBottom: '2rem' }}>Security & Customs</h4>
            <p style={{ fontSize: '1.6rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, fontWeight: 300 }}>
              Expedited private immigration channels and luggage screening. We handle all diplomatic and VIP protocol to ensure privacy and swift transit.
            </p>
          </div>

          <div className="fade_up" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '4rem', transitionDelay: '0.2s' }}>
            <div style={{ color: 'var(--vip-green, rgba(130,174,64,1))', marginBottom: '2.4rem' }}><IconClockHour4 size={48} stroke={1} /></div>
            <h4 style={{ fontSize: '2.4rem', fontWeight: 400, marginBottom: '2rem' }}>24/7 Coordination</h4>
            <p style={{ fontSize: '1.6rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, fontWeight: 300 }}>
              Dedicated dispatchers monitoring your flight in real-time. We anticipate needs and proactively manage air traffic and weather contingencies.
            </p>
          </div>

        </div>
      </section>

      {/* ── BENTO GRID: GLOBAL RESOURCES ── */}
      <section style={{ background: '#080a07', padding: '15rem 5vw', position: 'relative', borderTop: '1px solid rgba(130,174,64,0.1)', borderBottom: '1px solid rgba(130,174,64,0.1)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          
          <div className="fade_up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8rem', flexWrap: 'wrap', gap: '4rem' }}>
            <div>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--vip-green, rgba(130,174,64,1))', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600, marginBottom: '2rem' }}>02 — Network</h2>
              <h3 style={{ fontSize: 'clamp(3.6rem, 5vw, 6.4rem)', fontWeight: 300, lineHeight: 1.1 }}>Global Support<br/>Infrastructure.</h3>
            </div>
            <p style={{ fontSize: '1.6rem', color: 'rgba(255,255,255,0.5)', maxWidth: '400px', fontWeight: 300, lineHeight: 1.6 }}>
              A robust network of global partnerships allows us to bypass bureaucracy and provide priority services at any airport.
            </p>
          </div>

          <div className="services_grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            {servicesData.map((service, i) => (
              <div key={i} className="service_card" style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 100%)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '24px',
                padding: '5rem 4rem',
                transition: 'all 0.4s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(145deg, rgba(130,174,64,0.1) 0%, rgba(51,75,16,0.02) 100%)';
                e.currentTarget.style.borderColor = 'rgba(130,174,64,0.3)';
                e.currentTarget.style.transform = 'translateY(-10px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 100%)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              >
                <div style={{ color: '#fff', marginBottom: '10rem', opacity: 0.8 }}>{service.icon}</div>
                <h4 style={{ fontSize: '2.4rem', fontWeight: 400, marginBottom: '1.6rem' }}>{service.title}</h4>
                <p style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, fontWeight: 300 }}>{service.desc}</p>
                
                {/* Decorative glow */}
                <div style={{ position: 'absolute', top: 0, right: 0, width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(130,174,64,0.15) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALL TO ACTION ── */}
      <section style={{ padding: '20rem 5vw', textAlign: 'center' }}>
        <div className="fade_up" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--vip-green, rgba(130,174,64,1))', margin: '0 auto 4rem' }}></div>
          <h2 style={{ fontSize: 'clamp(3rem, 4vw, 5rem)', fontWeight: 300, marginBottom: '4rem', lineHeight: 1.2 }}>
            Trust your operations to the <br/><span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--vip-green, rgba(130,174,64,1))' }}>industry standard.</span>
          </h2>
          
          <button style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff',
            padding: '2rem 5rem',
            borderRadius: '100px',
            fontSize: '1.3rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.4s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1.5rem',
            fontWeight: 500
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#fff';
            e.currentTarget.style.color = '#000';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.transform = 'scale(1)';
          }}
          >
            Request Handling Services <IconArrowRight size={18} />
          </button>
        </div>
      </section>

    </div>
  )
}
