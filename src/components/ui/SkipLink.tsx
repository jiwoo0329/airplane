'use client'

import { useI18n } from '@/i18n/LocaleProvider'

/** 키보드 사용자가 반복되는 내비게이션을 건너뛰고 본문으로 이동할 수 있게 합니다. */
export default function SkipLink () {
  const { t } = useI18n()

  return (
    <a href='#main' className='skip-link'>
      {t('a11y.skipToContent')}
    </a>
  )
}
