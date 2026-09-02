/**
 * 전역 내비게이션 정의.
 * 문구는 사전 키만 두고, 실제 텍스트는 로케일에 따라 결정합니다.
 */
export const NAV_ITEMS = [
  { href: '/about-us', key: 'nav.about', index: '01' },
  { href: '/services', key: 'nav.services', index: '02' },
  { href: '/handling', key: 'nav.handling', index: '03' },
  { href: '/contact', key: 'nav.contact', index: '04' }
] as const

/**
 * 어두운 풀블리드 히어로를 가진 라우트.
 * 여기에 포함된 페이지는 헤더가 히어로 위에 투명하게 얹히고,
 * 그 외 페이지는 불투명 헤더 + 본문 상단 여백으로 처리합니다.
 *
 * 렌더 시점에 결정되므로 첫 페인트에서 헤더 색이 튀지 않습니다.
 * 새 페이지에 히어로를 붙이면 이 배열에도 함께 추가해야 합니다.
 */
export const OVERLAY_HERO_ROUTES: readonly string[] = [
  '/',
  '/about-us',
  '/services',
  '/handling',
  '/contact'
]

export function hasOverlayHero (pathname: string) {
  return OVERLAY_HERO_ROUTES.includes(pathname)
}
