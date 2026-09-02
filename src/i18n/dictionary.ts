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
  }
} as const

export const dictionary = { ko, en } as const

export type Dictionary = typeof ko
