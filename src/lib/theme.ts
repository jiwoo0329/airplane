/**
 * 테마 상수 — 서버 컴포넌트(layout)와 클라이언트 Provider 가 함께 참조합니다.
 * 'use client' 파일에 두면 서버에서 값을 읽을 수 없으므로 별도 모듈로 분리합니다.
 */

export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'ila-theme'

/**
 * 첫 페인트 이전에 html[data-theme] 을 확정해 화면 깜빡임(FOUC)을 막습니다.
 * 저장된 선택값이 없으면 OS 설정을 따릅니다.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=(s==='light'||s==='dark')?s:(m?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`
