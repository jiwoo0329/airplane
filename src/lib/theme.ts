/**
 * 테마 상수 — 서버 컴포넌트(layout)와 클라이언트 Provider 가 함께 참조합니다.
 * 'use client' 파일에 두면 서버에서 값을 읽을 수 없으므로 별도 모듈로 분리합니다.
 */

export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'ila-theme'

/**
 * 첫 페인트 이전에 실행되는 부트 스크립트.
 *
 * 1. html[data-theme] 확정 — 화면 깜빡임(FOUC) 방지. 저장값이 없으면 OS 설정을 따릅니다.
 * 2. html.js 부착 — 스크롤 등장 효과의 "숨김" 초기 상태를 이 클래스로 한정합니다.
 *    JS 가 실행되지 않으면 클래스가 붙지 않고, 콘텐츠는 처음부터 보이는 상태가 됩니다.
 */
export const THEME_INIT_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=(s==='light'||s==='dark')?s:(m?'dark':'light');d.setAttribute('data-theme',t);}catch(e){}})();`
