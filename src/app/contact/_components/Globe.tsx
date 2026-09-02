'use client'

import createGlobe from 'cobe'
import { useEffect, useRef } from 'react'

// https://github.com/shuding/cobe

/**
 * 서울을 표시한 회전 지구본.
 * 사용자가 조작하는 요소가 아니므로 일정한 속도로만 자전하며,
 * 포인터 이벤트를 받지 않습니다. 모션 축소 설정에서는 회전을 멈춥니다.
 */
export default function Globe ({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const phi = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let width = 0
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onResize = () => {
      width = canvas.offsetWidth
    }

    window.addEventListener('resize', onResize)
    onResize()

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.22,
      dark: 1,
      diffuse: 1.35,
      mapSamples: 24000,
      mapBrightness: 9,
      baseColor: [0.13, 0.3, 0.08],
      markerColor: [0.72, 1, 0.45],
      glowColor: [0.2, 0.38, 0.08],
      markers: [
        // 서울 — 본사 및 24시간 운영 센터
        { location: [37.5665, 126.978], size: 0.09 }
      ],
      onRender: state => {
        if (!prefersReduced) phi.current += 0.0032
        state.phi = phi.current
        state.width = width * 2
        state.height = width * 2
      }
    })

    // 첫 프레임이 그려진 뒤 부드럽게 나타나도록
    const reveal = window.setTimeout(() => {
      canvas.style.opacity = '1'
    }, 120)

    return () => {
      window.clearTimeout(reveal)
      globe.destroy()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div className={className}>
      <canvas
        ref={canvasRef}
        aria-hidden
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '100%',
          aspectRatio: 1,
          pointerEvents: 'none',
          opacity: 0,
          transition: 'opacity 1s ease'
        }}
      />
    </div>
  )
}
