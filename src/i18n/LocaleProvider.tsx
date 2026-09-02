'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'

import {
  DEFAULT_LOCALE,
  LOCALES,
  dictionary,
  type Locale
} from './dictionary'

const STORAGE_KEY = 'ila-locale'

type LocaleContextValue = {
  locale: Locale
  setLocale: (next: Locale) => void
  /** 점 경로로 문구를 조회합니다. 예) t('nav.about') */
  t: (path: string) => string
  /** 배열 형태의 문구(목록)를 조회합니다. */
  tList: <T = string>(path: string) => T[]
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function isLocale (value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** 중첩 객체에서 'a.b.c' 경로 값을 꺼냅니다. */
function resolve (source: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key]
    }
    return undefined
  }, source)
}

export function LocaleProvider ({ children }: { children: React.ReactNode }) {
  // 서버 렌더 결과와 어긋나지 않도록 항상 기본값으로 시작하고,
  // 마운트 후에 저장된 선택값을 반영합니다.
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(STORAGE_KEY)
    } catch {
      stored = null
    }

    if (isLocale(stored)) {
      setLocaleState(stored)
      return
    }

    // 저장값이 없으면 브라우저 언어를 참고합니다.
    const browser = window.navigator.language?.toLowerCase() ?? ''
    if (browser && !browser.startsWith('ko')) setLocaleState('en')
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* 저장 실패는 무시 — 화면 전환은 그대로 동작합니다. */
    }
  }, [])

  const value = useMemo<LocaleContextValue>(() => {
    const messages = dictionary[locale]
    const fallback = dictionary[DEFAULT_LOCALE]

    const t = (path: string) => {
      const found = resolve(messages, path) ?? resolve(fallback, path)
      if (typeof found === 'string') return found
      if (typeof found === 'number') return String(found)
      // 키 오타를 화면에서 바로 알아볼 수 있도록 경로를 그대로 노출합니다.
      return path
    }

    const tList = <T,>(path: string): T[] => {
      const found = resolve(messages, path) ?? resolve(fallback, path)
      return Array.isArray(found) ? (found as T[]) : []
    }

    return { locale, setLocale, t, tList }
  }, [locale, setLocale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useI18n () {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useI18n 은 LocaleProvider 안에서만 사용할 수 있습니다.')
  return ctx
}
