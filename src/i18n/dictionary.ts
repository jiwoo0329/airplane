/**
 * INTERLINK AVIA — 다국어 사전 (KO / EN)
 *
 * - 모든 사용자 노출 문구는 이 파일에 모읍니다.
 * - 키는 `영역.항목` 형태의 중첩 객체이며 t('nav.about') 처럼 점 경로로 조회합니다.
 * - 회사명 / 항공 전문 용어는 한국어 문장 안에서도 원어를 유지합니다.
 * - 근거 없는 수치·과장 표현은 넣지 않습니다.
 */

export const LOCALES = ['ko', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'ko'

export const LOCALE_LABEL: Record<Locale, string> = {
  ko: 'KO',
  en: 'EN'
}

const ko = {
  brand: {
    name: 'INTERLINK AVIA',
    tagline: '신뢰로 잇는 글로벌 항공 파트너',
    description:
      '전세 운항부터 지상조업까지, 인터링크 아비아는 고객의 일정을 안전하고 정확하게 연결합니다.'
  },

  nav: {
    home: '홈',
    about: '회사 소개',
    services: '전세 서비스',
    handling: '지상조업',
    contact: '오시는 길',
    menu: '메뉴',
    openMenu: '메뉴 열기',
    closeMenu: '메뉴 닫기'
  },

  action: {
    contact: '문의하기',
    contactUs: 'CONTACT US',
    learnMore: '자세히 보기',
    viewAll: '전체 보기',
    viewServices: '서비스 보기',
    getQuote: '견적 문의',
    brochure: '회사 소개서',
    toTop: '맨 위로 이동',
    goHome: '홈으로 이동'
  },

  a11y: {
    skipToContent: '본문으로 건너뛰기',
    changeLanguage: '언어 변경',
    toLight: '라이트 모드로 전환',
    toDark: '다크 모드로 전환',
    breadcrumb: '현재 위치'
  },

  footer: {
    tagline: '세계 어디든, 신뢰할 수 있는\n항공 파트너와 함께 이동하십시오.',
    address: '주소',
    addressValue:
      '서울특별시 강서구 양천로 424 데시앙플렉스 718호',
    info: '사업자 정보',
    infoValue:
      '대표: 홍영기 | 개인정보보호책임자: 홍영기 | 사업자등록번호: 107-87-77437',
    email: '이메일',
    fax: '팩스',
    copyright: 'Copyright © Interlink Avia. All Rights Reserved.',
    privacy: '개인정보처리방침',
    terms: '이용약관'
  },

  common: {
    preparing: '준비 중인 페이지입니다.\n빠른 시일 내에 업데이트하겠습니다.',
    notice: '알림',
    confirm: '확인',
    cancel: '취소'
  }
} as const

const en = {
  brand: {
    name: 'INTERLINK AVIA',
    tagline: 'Your Trusted Global Aviation Partner',
    description:
      'From charter operations to ground handling, Interlink Avia connects your schedule safely and precisely.'
  },

  nav: {
    home: 'Home',
    about: 'About Us',
    services: 'Charter Services',
    handling: 'Aircraft Handling',
    contact: 'Contact Us',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu'
  },

  action: {
    contact: 'Contact',
    contactUs: 'CONTACT US',
    learnMore: 'Learn More',
    viewAll: 'View All',
    viewServices: 'View Services',
    getQuote: 'Request a Quote',
    brochure: 'Company Brochure',
    toTop: 'Back to top',
    goHome: 'Go to home'
  },

  a11y: {
    skipToContent: 'Skip to main content',
    changeLanguage: 'Change language',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    breadcrumb: 'Breadcrumb'
  },

  footer: {
    tagline: 'Connecting you anywhere in the world,\nwith a partner you can rely on.',
    address: 'Address',
    addressValue:
      '718, Desian Flex Building, 424, Yangcheon-ro, Gangseo-gu, Seoul, Rep. of Korea',
    info: 'Company',
    infoValue:
      'CEO: Hong Young-ki | Privacy Officer: Hong Young-ki | Business Reg. No. 107-87-77437',
    email: 'Email',
    fax: 'Fax',
    copyright: 'Copyright © Interlink Avia. All Rights Reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use'
  },

  common: {
    preparing: 'This page is being prepared.\nIt will be updated shortly.',
    notice: 'Notice',
    confirm: 'OK',
    cancel: 'Cancel'
  }
} as const

export const dictionary = { ko, en } as const

export type Dictionary = typeof ko
