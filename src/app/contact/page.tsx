'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Globe from './_components/Globe'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Intro
      gsap.fromTo('.premium_hero_bg', 
        { scale: 1.15, filter: 'blur(10px)' }, 
        { scale: 1, filter: 'blur(0px)', duration: 2.5, ease: 'power3.out' }
      )
      gsap.fromTo('.premium_badge', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 1 })
      gsap.fromTo('.premium_title', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.5, ease: 'expo.out', delay: 1.2 })

      // Bento Grid Stagger
      gsap.utils.toArray<HTMLElement>('.bento_item').forEach((el, i) => {
        gsap.fromTo(el, 
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
        )
      })

      // Form Stagger
      gsap.fromTo('.premium_form > *',
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.premium_form', start: 'top 85%' } }
      )
      
      // Map Reveal
      gsap.fromTo('.mapFrame',
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.mapFrame', start: 'top 85%' } }
      )

    }, mainRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className='premium_main' ref={mainRef}>

      {/* ── HERO ── */}
      <section className='premium_hero' style={{ minHeight: '600px', height: '60vh' }}>
        <div 
          className='premium_hero_bg' 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1554629947-334ff61d1fac?auto=format&fit=crop&q=80")' }}>
        </div>
        <div className='premium_hero_overlay'></div>
        
        <div className='premium_hero_content' style={{ zIndex: 10 }}>
          <div className='premium_badge'>24/7 Global Support</div>
          <h1 className='premium_title g_text_lux'>Consult <span className='accent g_text_accent'>Experts</span></h1>
        </div>

        {/* Global 3D Object overlaid in hero */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '1400px', height: '1000px', opacity: 0.25, pointerEvents: 'none', mixBlendMode: 'screen', zIndex: 0 }}>
            <Globe className="globeWrapper" />
        </div>
      </section>

      {/* ── INFO BLOCKS ── */}
      <section className='premium_section'>
        <div className='container' style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 4rem' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 2fr', gap: '6rem' }}>
            
            {/* Contact Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingRight: '4rem' }}>
              <div className='premium_section_header' style={{ textAlign: 'left' }}>
                <span className='premium_section_eyebrow' style={{ color: 'var(--vip-green)' }}>Reach Out</span>
                <h2 className='premium_section_title g_text_lux' style={{ fontSize: '3.6rem', marginTop: '1rem' }}>Global Operations Center</h2>
              </div>

              <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '3.2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.6rem', marginBottom: '1.6rem', color: 'var(--text-main)' }}>
                  <div style={{ color: 'var(--vip-green)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <h4 className='g_text_lux' style={{ fontSize: '1.6rem', fontWeight: 600, letterSpacing: '0.1em' }}>HEADQUARTERS</h4>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.6rem', lineHeight: 1.6, paddingLeft: '4rem' }}>
                  F7 718, Desianflex Building,<br/>
                  424, Yangcheon-ro, Gangseo-gu,<br/>
                  Seoul, Rep. of Korea
                </p>
              </div>

              <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '3.2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.6rem', marginBottom: '1.6rem', color: 'var(--text-main)' }}>
                  <div style={{ color: 'var(--vip-green)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <h4 className='g_text_lux' style={{ fontSize: '1.6rem', fontWeight: 600, letterSpacing: '0.1em' }}>PHONE & FAX</h4>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.6rem', lineHeight: 1.6, paddingLeft: '4rem' }}>
                  <strong style={{ color: 'var(--text-main)' }}>Tel:</strong> +82 2 335 6944<br/>
                  <strong style={{ color: 'var(--text-main)' }}>Fax:</strong> +82 504 066 6944
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.6rem', marginBottom: '1.6rem', color: 'var(--text-main)' }}>
                  <div style={{ color: 'var(--vip-green)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </div>
                  <h4 className='g_text_lux' style={{ fontSize: '1.6rem', fontWeight: 600, letterSpacing: '0.1em' }}>EMAIL</h4>
                </div>
                <p style={{ color: 'var(--vip-green)', fontSize: '1.8rem', lineHeight: 1.6, fontWeight: 600, paddingLeft: '4rem' }}>
                  sel@interlinkair.com
                </p>
              </div>

            </div>
            
            {/* ── MAP INTEGRATED INTO GRID ── */}
            <div style={{ position: 'relative', zIndex: 10, minHeight: '550px' }}>
              <div className='map_container revelation_item' style={{ 
                height: '100%', borderRadius: '3.2rem', overflow: 'hidden', 
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
                position: 'relative'
              }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.6041904155054!2d126.84339195248286!3d37.56438815238867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c9d051dfb5035%3A0x8cc5cac4f842631e!2z642w7Iuc7JWZ7ZSM66CJ7IqkIOyngOyLneyCsOyXheyEvO2EsA!5e0!3m2!1sko!2skr!4v1768971885375!5m2!1sko!2skr"
                  className='mapFrame'
                  style={{ width: '100%', height: '100%', border: 0, filter: 'grayscale(100%) invert(95%) contrast(110%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading='lazy'
                  referrerPolicy='no-referrer-when-downgrade'
                ></iframe>
              </div>
            </div>



          </div>
        </div>
      </section>


    </div>
  )
}
