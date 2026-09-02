'use client'

import { LOCALES, LOCALE_LABEL, type Locale } from '@/i18n/dictionary'
import { useI18n } from '@/i18n/LocaleProvider'

/**
 * KO / EN 세그먼트 전환 버튼.
 * 선택 상태는 aria-pressed 로 보조기기에 전달합니다.
 */
export default function LangSwitch ({ className = '' }: { className?: string }) {
  const { locale, setLocale, t } = useI18n()

  return (
    <div
      className={`lang_switch ${className}`.trim()}
      role='group'
      aria-label={t('a11y.changeLanguage')}
    >
      {LOCALES.map((code: Locale) => (
        <button
          key={code}
          type='button'
          className={`lang_switch_btn ${locale === code ? 'is-active' : ''}`.trim()}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
        >
          {LOCALE_LABEL[code]}
        </button>
      ))}
    </div>
  )
}
