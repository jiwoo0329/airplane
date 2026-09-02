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
    tagline: '운항에 필요한 모든 절차를\n한 창구에서 책임집니다.',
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
  },

  marquee: {
    items: [
      '전세 운항',
      '지상조업',
      '영공 통과 허가',
      '착륙 허가',
      '외교적 클리어런스',
      '공항 슬롯',
      '급유',
      '24시간 운영'
    ]
  },

  home: {
    hero: {
      eyebrow: 'Global Aviation Partner',
      titleTop: '세계 어디든,',
      titleBottom: '안전하게 연결합니다',
      lead: '전세 운항부터 지상조업, 운항 허가, 급유까지 —\n인터링크 아비아가 하나의 창구에서 처리합니다.',
      primary: '서비스 문의',
      secondary: '회사 소개',
      scroll: 'Scroll'
    },

    statement: {
      eyebrow: 'Who we are',
      lead: '항공 지원을 넘어, 세계를 잇는 다리가 됩니다.',
      body:
        '인터링크 아비아는 한국 전역에서 전세 운항 판매와 지상조업, 운항 지원을 수행합니다. 서울 본사와 24시간 운영 센터를 중심으로, 부정기·프라이빗·전세 운항의 모든 절차를 하나의 창구에서 조율합니다.'
    },

    facts: [
      { value: 'Seoul', label: '본사 및 24시간 운영 센터' },
      { value: '2000', label: '화물 운송 사업 시작' },
      { value: 'Korea', label: '전국 공항 지상조업 대응' },
      { value: 'GSA', label: '러시아 항공사 여객·화물 총판' }
    ],

    services: {
      eyebrow: 'Services',
      title: '운항의 처음부터 끝까지',
      lead: '항공기와 화물, 승무원이 필요로 하는 절차를 나누지 않고 한 팀이 맡습니다.',
      items: [
        {
          index: '01',
          title: 'Charter Services',
          titleKo: '전세 운항',
          desc:
            '긴급 화물, 대형·비규격 화물처럼 정기편으로 해결하기 어려운 운송을 전세기로 처리합니다. 정기편 시간표에 없는 공항까지 운송할 수 있습니다.',
          href: '/services',
          image: '/disc/images/services_bg01.jpg'
        },
        {
          index: '02',
          title: 'Ground Handling',
          titleKo: '지상조업',
          desc:
            '계획 수립부터 이륙과 착륙, 그 이후까지 여정의 모든 요소를 단일 창구로 조율합니다. 매 편성에 동일한 기준의 서비스를 적용합니다.',
          href: '/handling',
          image: '/disc/images/bg_ground-handling.jpg'
        },
        {
          index: '03',
          title: 'Permits',
          titleKo: '운항 허가',
          desc:
            '영공 통과 및 착륙 허가, 외교적 클리어런스, 공항 슬롯을 국가별 요건에 맞춰 처리합니다. 담당 기관과의 소통 경로를 확보해 두고 있습니다.',
          href: '/handling',
          image: '/disc/images/bg_window.jpg'
        },
        {
          index: '04',
          title: 'Fuel Services',
          titleKo: '급유',
          desc:
            '프라이빗 제트부터 여객기, 화물기까지 기종을 가리지 않고 급유를 지원합니다. 국내 공급사와의 관계를 바탕으로 조건을 협의합니다.',
          href: '/handling',
          image: '/disc/images/bg_fuel-services.jpg'
        }
      ]
    },

    strength: {
      eyebrow: 'Why Interlink Avia',
      title: '기준을 낮추지 않는 이유',
      items: [
        {
          index: '01',
          title: 'Technology',
          titleKo: '운항 지원 역량',
          desc:
            '서울 본사와 24시간 운영 센터를 중심으로 한국 전역의 지상 지원 인력을 연결합니다. 부정기·프라이빗·전세 운항 전반을 다룹니다.'
        },
        {
          index: '02',
          title: 'GSA Service',
          titleKo: '총판 서비스',
          desc:
            'Yakutia Air, Ministry for Emergency Situations of Russia, Atlant-Soyuz Air 등 러시아 항공사의 한국 내 여객·화물 총판(GSA) 업무를 수행합니다.'
        },
        {
          index: '03',
          title: 'Customer Service',
          titleKo: '응대 기준',
          desc:
            '모든 항공편과 승무원에게 동일한 기준의 서비스를 적용합니다. 공항 운영·안전·품질 기준에 맞춰 교육받은 인력이 대응합니다.'
        }
      ]
    },

    cta: {
      eyebrow: 'Contact',
      title: '운항 계획이 있으신가요?',
      lead: '노선과 일정, 화물 정보를 알려주시면 가능한 방법을 정리해 회신드립니다.',
      action: '문의하기',
      email: '이메일로 문의'
    }
  },

  about: {
    hero: {
      eyebrow: 'About Us',
      title: '신뢰할 수 있는 항공 파트너',
      lead: '전세 운항 판매와 지상조업, 운항 지원까지 — 한국 전역에서 하나의 팀이 맡습니다.'
    },

    intro: {
      eyebrow: 'Our Promise',
      lead: '검증된 기술과 최상급 서비스로 전 세계 고객의 과제를 해결합니다.',
      body:
        '인터링크 아비아는 서울에 본사와 24시간 운영 센터를 두고 있습니다. 부정기 · 프라이빗 · 전세 운항 전반을 다루며, 항공 지상 지원 인력 네트워크를 통해 고객이 필요로 하는 서비스를 폭넓게 제공합니다.'
    },

    pillars: {
      eyebrow: 'What we do',
      title: '우리가 지키는 세 가지',
      items: [
        {
          index: '01',
          title: 'Technology',
          titleSub: '운항 지원 역량',
          desc:
            '인터링크 아비아는 한국 전역에서 전세 운항 판매와 지상조업, 운항 지원을 수행합니다. 서울 본사와 24시간 운영 센터를 중심으로 항공 지상 지원 전문 인력 네트워크를 갖추고 있으며, 부정기 · 프라이빗 · 전세 운항 전반을 다룹니다.'
        },
        {
          index: '02',
          title: 'GSA Service',
          titleSub: '총판 서비스',
          desc:
            'Yakutia Air, Ministry for Emergency Situations of Russia, Atlant-Soyuz Air 등 러시아 항공사의 한국 내 여객 · 화물 총판(GSA) 업무를 수행합니다. 서비스와 가격 조건을 함께 고려해 온 고객들이 인터링크 아비아를 선택해 왔습니다.'
        },
        {
          index: '03',
          title: 'Customer Service',
          titleSub: '응대 기준',
          desc:
            '모든 항공편과 항공기, 승무원에게 동일한 기준의 서비스를 적용합니다. 지역 사정을 잘 아는 만큼 절차를 빠르고 정확하게 처리하며, 협력 업체 및 시설과의 관계를 바탕으로 조건을 협의합니다. 모든 인력은 공항 운영 · 안전 · 품질 기준에 맞춰 교육받았습니다.'
        }
      ]
    },

    stats: {
      eyebrow: 'At a glance',
      title: '확인 가능한 사실',
      items: [
        { value: 'Seoul', label: '본사 및 24시간 운영 센터' },
        { value: '2000', label: '화물 운송 사업 시작' },
        { value: 'Korea', label: '전국 공항 지상조업 대응' },
        { value: 'GSA', label: '러시아 항공사 여객 · 화물 총판' }
      ]
    },

    quote: {
      text: '모든 항공편과 항공기, 승무원은 같은 기준의 서비스를 받습니다.',
      source: 'INTERLINK AVIA'
    },

    gallery: {
      eyebrow: 'On the ground',
      title: '현장에서',
      lead: '공항 운영 · 안전 · 품질 기준에 맞춰 교육받은 인력이 매 편성을 담당합니다.'
    },

    company: {
      eyebrow: 'Company',
      title: '회사 정보',
      rows: [
        { label: '회사명', value: 'INTERLINK AVIA Co., Ltd.' },
        { label: '대표', value: '홍영기' },
        { label: '사업자등록번호', value: '107-87-77437' },
        { label: '주소', value: '서울특별시 강서구 양천로 424 데시앙플렉스 718호' },
        { label: '이메일', value: 'sel@interlinkair.com' },
        { label: '팩스', value: '02-335-6944' }
      ]
    }
  },

  servicesPage: {
    hero: {
      eyebrow: 'Charter Services',
      title: '정기편이 닿지 않는 곳까지',
      lead: '긴급 화물과 비규격 화물을 위한 전세 운항 솔루션.'
    },

    intro: {
      eyebrow: 'Why charter',
      lead: '일정이 급하거나, 화물이 규격을 벗어날 때.',
      body:
        '생산을 멈출 수 없어 화물을 서둘러 보내야 할 때가 있습니다. 크기가 크거나 규격에서 벗어난 화물을 접근이 어려운 목적지까지 옮겨야 할 때도 있습니다. 이처럼 빠른 판단이 필요한 상황에서 전세 화물기가 답이 됩니다.'
    },

    blocks: {
      eyebrow: 'Services',
      title: '전세 운항으로 할 수 있는 일',
      items: [
        {
          index: '01',
          title: '전세 화물 운송',
          titleSub: 'Charter Cargo Aircraft Service',
          desc:
            '전세편으로 전 세계에 신속하게 운송합니다. 긴급성, 안전성, 시간 절약, 그리고 정기편 시간표에 없는 공항까지 화물을 보낼 수 있다는 점이 전세 화물 운송의 강점입니다. 꼼꼼함과 전문적인 접근, 책임감 있는 운영으로 화물 전세 시장에서 자리를 지켜 왔습니다.',
          image: '/disc/images/services_bg02.jpg'
        },
        {
          index: '02',
          title: '다양한 화물 취급 경험',
          titleSub: 'Diverse Cargo Transport Experience',
          desc:
            '2000년 화물 운송 시장에 진입한 이래 동물, 항공기 엔진, 자동차, 조립 라인용 부품, 부패성 화물, 고가 화물의 운송 경험을 쌓았습니다. 국제 안전 기준상 이러한 특성을 가진 화물은 화물기로 운송해야 합니다. 고객의 운영이 멈추지 않도록 시간을 아껴 드립니다.',
          image: '/disc/images/services_bg01.jpg'
        }
      ]
    },

    advantages: {
      eyebrow: 'Advantages',
      title: '전세 화물 운송의 강점',
      lead: '정기편으로 해결되지 않는 조건을 전세편이 대신합니다.',
      items: [
        { index: '01', title: '긴급성', desc: '일정에 쫓기는 화물을 정기편 스케줄과 무관하게 띄웁니다.' },
        { index: '02', title: '안전성', desc: '국제 안전 기준이 요구하는 방식으로 특수 화물을 운송합니다.' },
        { index: '03', title: '시간 절약', desc: '경유와 환적 없이 목적지까지 직접 연결합니다.' },
        { index: '04', title: '노선 유연성', desc: '정기편 시간표에 없는 공항까지 운송할 수 있습니다.' }
      ]
    },

    quote: {
      text: '빠른 판단이 필요한 상황에서, 전세 화물기가 답이 됩니다.',
      source: 'INTERLINK AVIA'
    },

    cargo: {
      eyebrow: 'Cargo we handle',
      title: '취급 화물',
      lead: '국제 안전 기준에 따라 화물기로 운송해야 하는 품목들입니다.',
      items: ['동물', '항공기 엔진', '자동차', '조립 라인용 부품', '부패성 화물', '고가 화물']
    }
  },

  handlingPage: {
    hero: {
      eyebrow: 'Aircraft Handling',
      title: '이륙 전부터 착륙 이후까지',
      lead: '운항 허가, 지상조업, 급유 — 여정의 모든 요소를 단일 창구로 조율합니다.'
    },

    highlights: {
      eyebrow: 'How we work',
      title: '지상조업을 맡기실 때',
      items: [
        { index: '01', title: '단일 창구', desc: '허가 · 조업 · 급유를 한 담당자가 이어서 처리합니다.' },
        { index: '02', title: '24시간 운영', desc: '서울 운영 센터가 시간대와 무관하게 대응합니다.' },
        { index: '03', title: '전국 대응', desc: '한국 내 공항 어디에서든 같은 기준으로 조업합니다.' }
      ]
    },

    quote: {
      text: '계획 수립부터 이륙과 착륙, 그 이후까지 이어서 맡습니다.',
      source: 'INTERLINK AVIA'
    },

    sections: {
      eyebrow: 'Services',
      title: '지상에서 필요한 모든 것',
      items: [
        {
          index: '01',
          title: 'Permits',
          titleSub: '운항 허가',
          desc:
            '운항을 준비할 때는 영공을 통과하거나 착륙할 각 국가의 요건을 먼저 파악해야 합니다. 운항 형태에 따라 국가별로 요구하는 행정 절차가 다릅니다. 허가를 빠르게 받으려면 국가 간 관계와 국제 협약을 이해해야 하고, 허가를 발급하는 담당자에게 닿는 소통 경로와 신뢰 관계가 필요합니다. 인터링크 아비아는 고객의 요청을 신속하고 정확하게 처리할 수 있는 자원을 갖추고 있습니다.',
          image: '/disc/images/bg_window.jpg',
          items: ['영공 통과 허가', '외교적 클리어런스', '착륙 허가', '공항 슬롯']
        },
        {
          index: '02',
          title: 'Ground Handling',
          titleSub: '지상조업',
          desc:
            '계획 수립부터 이륙과 착륙, 그 이후까지 여정의 세부 사항을 인터링크 아비아가 맡습니다. 모든 요소를 하나의 창구에서 조율해 매번 같은 기준의 경험을 제공합니다.',
          image: '/disc/images/bg_ground-handling.jpg',
          items: []
        },
        {
          index: '03',
          title: 'Fuel Services',
          titleSub: '급유',
          desc:
            '프라이빗 제트부터 여객기, 화물기까지 기종을 가리지 않고 급유합니다. 국내 공급사를 잘 알고 있어 고객에게 가능한 조건을 협의할 수 있습니다. 국내 어느 공항에서든 급유 차량 순서를 기다리지 않고 서비스를 받을 수 있습니다.',
          image: '/disc/images/bg_fuel-services.jpg',
          items: ['우선 급유 서비스', '급유량에 따른 볼륨 할인', '계약 단가 적용']
        }
      ]
    }
  },

  contactPage: {
    hero: {
      eyebrow: 'Contact Us',
      title: '문의를 남겨 주십시오',
      lead: '모든 문의와 요청에 신속하게 회신드립니다.'
    },

    info: {
      eyebrow: 'Get in touch',
      title: '연락처',
      items: [
        {
          label: 'Headquarters',
          title: '본사',
          lines: ['서울특별시 강서구 양천로 424', '데시앙플렉스 718호']
        },
        {
          label: 'Tel / Fax',
          title: '전화 · 팩스',
          lines: ['Tel. +82 2 335 6944', 'Fax. +82 504 066 6944']
        },
        {
          label: 'Email',
          title: '이메일',
          lines: ['sel@interlinkair.com']
        },
        {
          label: 'Operations',
          title: '운영',
          lines: ['서울 본사 · 24시간 운영 센터']
        }
      ]
    },

    promise: {
      eyebrow: 'Response',
      title: '문의는 운영 센터로 바로 전달됩니다',
      lead: '노선과 일정, 화물 정보를 함께 보내주시면 검토 결과를 정리해 회신드립니다.',
      items: [
        { index: '01', title: '접수', desc: '이메일 또는 전화로 요청을 받습니다.' },
        { index: '02', title: '검토', desc: '노선 · 기종 · 허가 요건을 함께 확인합니다.' },
        { index: '03', title: '회신', desc: '가능한 방법과 조건을 정리해 전달합니다.' }
      ]
    },

    map: {
      eyebrow: 'Location',
      title: '오시는 길',
      lead: '서울 강서구 양천로 424 데시앙플렉스 718호'
    }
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
    tagline: 'Every step of your flight,\nhandled through one point of contact.',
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
  },

  marquee: {
    items: [
      'Charter Services',
      'Ground Handling',
      'Overflying Permits',
      'Landing Permits',
      'Diplomatic Clearances',
      'Airport Slots',
      'Fuel Services',
      '24/7 Operations'
    ]
  },

  home: {
    hero: {
      eyebrow: 'Global Aviation Partner',
      titleTop: 'Connecting you',
      titleBottom: 'anywhere in the world',
      lead: 'Charter operations, ground handling, permits and fuel —\nhandled by Interlink Avia through a single point of contact.',
      primary: 'Talk to us',
      secondary: 'About us',
      scroll: 'Scroll'
    },

    statement: {
      eyebrow: 'Who we are',
      lead: 'We go beyond aviation support, becoming the bridge that connects the world.',
      body:
        'Interlink Avia is an air charter sales, full-service ground handling and flight support company operating across Korea. From our headquarters and 24/7 operations centre in Seoul, we coordinate ad hoc, private and charter flights through one team.'
    },

    facts: [
      { value: 'Seoul', label: 'Headquarters & 24/7 operations centre' },
      { value: '2000', label: 'Serving the cargo transportation market since' },
      { value: 'Korea', label: 'Ground handling coverage nationwide' },
      { value: 'GSA', label: 'Passenger & cargo sales for Russian carriers' }
    ],

    services: {
      eyebrow: 'Services',
      title: 'Every stage of the flight',
      lead: 'One team handles what the aircraft, the cargo and the crew need — without handing you between desks.',
      items: [
        {
          index: '01',
          title: 'Charter Services',
          titleKo: 'Air & Cargo Charter',
          desc:
            'Urgent shipments, oversized and non-standard loads that scheduled services cannot solve. We can deliver to airports outside regular flight timetables.',
          href: '/services',
          image: '/disc/images/services_bg01.jpg'
        },
        {
          index: '02',
          title: 'Ground Handling',
          titleKo: 'Full-service Handling',
          desc:
            'From planning to take-off, landing and beyond, every element of the trip is coordinated through a single point of contact and a consistent standard.',
          href: '/handling',
          image: '/disc/images/bg_ground-handling.jpg'
        },
        {
          index: '03',
          title: 'Permits',
          titleKo: 'Clearances & Slots',
          desc:
            'Overflying and landing permits, diplomatic clearances and airport slots, prepared against the requirements of each country and its issuing authority.',
          href: '/handling',
          image: '/disc/images/bg_window.jpg'
        },
        {
          index: '04',
          title: 'Fuel Services',
          titleKo: 'Refuelling',
          desc:
            'Refuelling for any aircraft size, from private jets to airliners and freighters, supported by our relationships with local suppliers.',
          href: '/handling',
          image: '/disc/images/bg_fuel-services.jpg'
        }
      ]
    },

    strength: {
      eyebrow: 'Why Interlink Avia',
      title: 'The standard we keep',
      items: [
        {
          index: '01',
          title: 'Technology',
          titleKo: 'Flight support capability',
          desc:
            'A network of aviation ground support professionals across Korea, run from our Seoul headquarters and 24/7 operations centre, covering ad hoc, private and charter flights.'
        },
        {
          index: '02',
          title: 'GSA Service',
          titleKo: 'General sales agency',
          desc:
            'We provide GSA services in Korea for passenger and cargo sales on behalf of Russian carriers including Yakutia Air, the Ministry for Emergency Situations of Russia and Atlant-Soyuz Air.'
        },
        {
          index: '03',
          title: 'Customer Service',
          titleKo: 'How we respond',
          desc:
            'Every flight, aircraft and crew receives the same attention to detail, delivered by staff trained to airport operational, safety and quality standards.'
        }
      ]
    },

    cta: {
      eyebrow: 'Contact',
      title: 'Planning a flight?',
      lead: 'Send us the route, the schedule and the cargo details, and we will come back with the options available.',
      action: 'Contact us',
      email: 'Email us'
    }
  },

  about: {
    hero: {
      eyebrow: 'About Us',
      title: 'Your trusted partner in aviation',
      lead: 'Charter sales, ground handling and flight support — handled by one team across Korea.'
    },

    intro: {
      eyebrow: 'Our Promise',
      lead: 'Providing cutting-edge technology and top-tier services to address global customer challenges.',
      body:
        'Interlink Avia is headquartered in Seoul with a 24/7 operations centre. We specialise in ad hoc, private and charter flights, and draw on a network of aviation ground support professionals to offer a wide range of services.'
    },

    pillars: {
      eyebrow: 'What we do',
      title: 'Three things we hold to',
      items: [
        {
          index: '01',
          title: 'Technology',
          titleSub: 'Flight support capability',
          desc:
            'Interlink Avia is an air charter sales, full-service ground handling and flight support company operating across Korea. With headquarters and a 24/7 operations centre in Seoul, we have a network of aviation ground support professionals and specialise in ad hoc, private and charter flights.'
        },
        {
          index: '02',
          title: 'GSA Service',
          titleSub: 'General sales agency',
          desc:
            'We provide GSA services in Korea for passenger and cargo sales on behalf of Russian carriers including Yakutia Air, the Ministry for Emergency Situations of Russia and Atlant-Soyuz Air. Clients stay with us for the combination of service and pricing we offer.'
        },
        {
          index: '03',
          title: 'Customer Service',
          titleSub: 'How we respond',
          desc:
            'Every flight, aircraft and crew receives the same attention to detail. We know the region and get things done quickly and accurately, and our relationships with vendors and facilities let us negotiate the terms we coordinate. Our staff are trained to airport operational, safety and quality standards.'
        }
      ]
    },

    stats: {
      eyebrow: 'At a glance',
      title: 'What can be verified',
      items: [
        { value: 'Seoul', label: 'Headquarters & 24/7 operations centre' },
        { value: '2000', label: 'Serving the cargo market since' },
        { value: 'Korea', label: 'Ground handling coverage nationwide' },
        { value: 'GSA', label: 'Passenger & cargo sales for Russian carriers' }
      ]
    },

    quote: {
      text: 'Every flight, aircraft and crew receives the same standard of service.',
      source: 'INTERLINK AVIA'
    },

    gallery: {
      eyebrow: 'On the ground',
      title: 'In the field',
      lead: 'Staff trained to airport operational, safety and quality standards handle every movement.'
    },

    company: {
      eyebrow: 'Company',
      title: 'Company details',
      rows: [
        { label: 'Company', value: 'INTERLINK AVIA Co., Ltd.' },
        { label: 'CEO', value: 'Hong Young-ki' },
        { label: 'Business Reg. No.', value: '107-87-77437' },
        {
          label: 'Address',
          value: '718, Desian Flex Building, 424, Yangcheon-ro, Gangseo-gu, Seoul, Rep. of Korea'
        },
        { label: 'Email', value: 'sel@interlinkair.com' },
        { label: 'Fax', value: '+82 2 335 6944' }
      ]
    }
  },

  servicesPage: {
    hero: {
      eyebrow: 'Charter Services',
      title: 'Beyond the reach of scheduled flights',
      lead: 'Charter solutions for urgent shipments and non-standard loads.'
    },

    intro: {
      eyebrow: 'Why charter',
      lead: 'When the schedule is tight, or the cargo will not fit the standard.',
      body:
        'You may need to deliver cargo urgently to avoid suspension of production. You may have large-size or non-standard loads that need to reach a hard-to-reach destination. In these and many other situations that call for a fast solution, a cargo charter is the answer.'
    },

    blocks: {
      eyebrow: 'Services',
      title: 'What a charter makes possible',
      items: [
        {
          index: '01',
          title: 'Charter cargo transport',
          titleSub: 'Charter Cargo Aircraft Service',
          desc:
            'We provide swift worldwide transportation by charter flights. Urgency, safety, time saving and the ability to deliver cargo to airports outside scheduled timetables are the main advantages of the cargo charter. Diligence, a professional approach and responsible operation have kept us in this market.',
          image: '/disc/images/services_bg02.jpg'
        },
        {
          index: '02',
          title: 'Diverse cargo experience',
          titleSub: 'Diverse Cargo Transport Experience',
          desc:
            'Since entering the cargo transportation market in 2000, we have carried animals, aircraft engines, motor vehicles, spare parts for continuous assembly line production, and perishable and valuable cargoes. International safety requirements mean loads with such features must travel by cargo aircraft. We keep your own operations running and save your time.',
          image: '/disc/images/services_bg01.jpg'
        }
      ]
    },

    advantages: {
      eyebrow: 'Advantages',
      title: 'What a cargo charter gives you',
      lead: 'A charter covers the conditions a scheduled service cannot.',
      items: [
        { index: '01', title: 'Urgency', desc: 'Cargo under time pressure flies independently of scheduled timetables.' },
        { index: '02', title: 'Safety', desc: 'Special loads travel the way international safety requirements demand.' },
        { index: '03', title: 'Time saving', desc: 'Direct to destination, without transit stops or transhipment.' },
        { index: '04', title: 'Route flexibility', desc: 'Delivery to airports that scheduled timetables do not serve.' }
      ]
    },

    quote: {
      text: 'When the situation calls for a fast decision, a cargo charter is the answer.',
      source: 'INTERLINK AVIA'
    },

    cargo: {
      eyebrow: 'Cargo we handle',
      title: 'Cargo types',
      lead: 'Loads that international safety requirements place on a cargo aircraft.',
      items: [
        'Animals',
        'Aircraft engines',
        'Motor vehicles',
        'Assembly line spare parts',
        'Perishable cargo',
        'Valuable cargo'
      ]
    }
  },

  handlingPage: {
    hero: {
      eyebrow: 'Aircraft Handling',
      title: 'From before take-off to after landing',
      lead: 'Permits, ground handling and fuel — every element coordinated through one point of contact.'
    },

    highlights: {
      eyebrow: 'How we work',
      title: 'When you hand us the ground',
      items: [
        { index: '01', title: 'One point of contact', desc: 'Permits, handling and fuel stay with the same coordinator.' },
        { index: '02', title: '24/7 operations', desc: 'Our Seoul operations centre responds regardless of time zone.' },
        { index: '03', title: 'Nationwide', desc: 'The same standard at any airport in Korea.' }
      ]
    },

    quote: {
      text: 'From planning to take-off, landing and beyond — handled without a handover.',
      source: 'INTERLINK AVIA'
    },

    sections: {
      eyebrow: 'Services',
      title: 'Everything needed on the ground',
      items: [
        {
          index: '01',
          title: 'Permits',
          titleSub: 'Clearances and slots',
          desc:
            'When preparing to operate a flight it is essential to understand the requirements of each country you need to overfly or land in, and the bureaucratic demands that follow from the type of flight. Obtaining quick clearances depends on understanding political status and international treaties, and on trusted communication channels reaching the person who issues them. At Interlink Avia we have the resources to fulfil your request quickly and efficiently.',
          image: '/disc/images/bg_window.jpg',
          items: ['Overflying permits', 'Diplomatic clearances', 'Landing permits', 'Airport slots']
        },
        {
          index: '02',
          title: 'Ground Handling',
          titleSub: 'Full-service handling',
          desc:
            'Interlink Avia can take care of all the details of your trip from planning to take-off, landing and beyond. Our services provide a consistent experience and a single point of contact for coordination of every element of the trip.',
          image: '/disc/images/bg_ground-handling.jpg',
          items: []
        },
        {
          index: '03',
          title: 'Fuel Services',
          titleSub: 'Refuelling',
          desc:
            'We can fuel any size of aircraft, from private jets to airliners and cargo freighters. We know the local suppliers and negotiate the fuel terms available to our customers. Whichever airport you visit in Korea, you receive the service without waiting your turn at the fuel truck.',
          image: '/disc/images/bg_fuel-services.jpg',
          items: ['Priority fuel service', 'Volume discounts based on quantity', 'Contract rates']
        }
      ]
    }
  },

  contactPage: {
    hero: {
      eyebrow: 'Contact Us',
      title: 'Send us your request',
      lead: 'We respond promptly to all inquiries and requests.'
    },

    info: {
      eyebrow: 'Get in touch',
      title: 'Contact details',
      items: [
        {
          label: 'Headquarters',
          title: 'Head office',
          lines: [
            '718, Desian Flex Building, 424, Yangcheon-ro',
            'Gangseo-gu, Seoul, Rep. of Korea'
          ]
        },
        {
          label: 'Tel / Fax',
          title: 'Phone and fax',
          lines: ['Tel. +82 2 335 6944', 'Fax. +82 504 066 6944']
        },
        {
          label: 'Email',
          title: 'Email',
          lines: ['sel@interlinkair.com']
        },
        {
          label: 'Operations',
          title: 'Operations',
          lines: ['Seoul headquarters and 24/7 operations centre']
        }
      ]
    },

    promise: {
      eyebrow: 'Response',
      title: 'Your request reaches the operations centre directly',
      lead: 'Send the route, the schedule and the cargo details, and we will come back with what we find.',
      items: [
        { index: '01', title: 'Received', desc: 'We take the request by email or phone.' },
        { index: '02', title: 'Reviewed', desc: 'We check the route, the aircraft type and the permit requirements.' },
        { index: '03', title: 'Answered', desc: 'We come back with the options and the terms available.' }
      ]
    },

    map: {
      eyebrow: 'Location',
      title: 'How to find us',
      lead: '718, Desian Flex Building, 424, Yangcheon-ro, Gangseo-gu, Seoul'
    }
  }
} as const

export const dictionary = { ko, en } as const

export type Dictionary = typeof ko
