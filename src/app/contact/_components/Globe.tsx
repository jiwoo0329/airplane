'use client'

import createGlobe from 'cobe'
import { useEffect, useRef } from 'react'

// https://github.com/shuding/cobe

/**
 * 서울을 표시한 회전 지구본.
 * 드래그로 직접 돌릴 수 있고, 손을 떼면 다시 천천히 자전합니다.
 * 모션 축소 설정에서는 자동 회전을 멈추고 드래그만 남깁니다.
 */
export default function Globe ({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const phi = useRef(0)
  /** 드래그 시작 지점 (드래그 중이 아니면 null) */
  const dragStart = useRef<number | null>(null)
  const dragOffset = useRef(0)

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
        if (dragStart.current === null && !prefersReduced) phi.current += 0.0032
        state.phi = phi.current + dragOffset.current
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

  const startDrag = (clientX: number) => {
    dragStart.current = clientX - dragOffset.current
    if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing'
  }

  const endDrag = () => {
    dragStart.current = null
    if (canvasRef.current) canvasRef.current.style.cursor = 'grab'
  }

  const moveDrag = (clientX: number) => {
    if (dragStart.current === null) return
    dragOffset.current = (clientX - dragStart.current) / 180
  }

  return (
    <div className={className}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '100%',
          aspectRatio: 1,
          cursor: 'grab',
          opacity: 0,
          transition: 'opacity 1s ease'
        }}
        onPointerDown={e => startDrag(e.clientX)}
        onPointerUp={endDrag}
        onPointerOut={endDrag}
        onPointerMove={e => moveDrag(e.clientX)}
        onTouchStart={e => startDrag(e.touches[0].clientX)}
        onTouchEnd={endDrag}
        onTouchMove={e => moveDrag(e.touches[0].clientX)}
      />
    </div>
  )
}
