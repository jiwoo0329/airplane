'use client'

import { Moon, Sun } from 'lucide-react'

import { useTheme } from '@/components/ThemeProvider'
import { useI18n } from '@/i18n/LocaleProvider'

/**
 * 라이트 / 다크 전환 버튼.
 * 마운트 전에는 아이콘을 확정할 수 없으므로 자리만 유지합니다.
 */
export default function ThemeToggle ({ className = '' }: { className?: string }) {
  const { theme, toggleTheme, mounted } = useTheme()
  const { t } = useI18n()

  const isDark = theme === 'dark'
  const label = isDark ? t('a11y.toLight') : t('a11y.toDark')

  return (
    <button
      type='button'
      className={`theme_toggle ${className}`.trim()}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {mounted ? (isDark ? <Sun aria-hidden /> : <Moon aria-hidden />) : <span aria-hidden />}
    </button>
  )
}
