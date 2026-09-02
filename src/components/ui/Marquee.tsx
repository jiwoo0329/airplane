'use client'

import { useI18n } from '@/i18n/LocaleProvider'

/**
 * 취급 업무 키워드 띠.
 * 같은 목록을 두 번 이어 붙이고 절반만큼 이동시켜 끊김 없이 순환합니다.
 * 장식 요소이므로 보조기기에는 노출하지 않고, 모션 축소 설정에서는 정지합니다.
 */
export default function Marquee () {
  const { tList } = useI18n()
  const items = tList<string>('marquee.items')

  if (items.length === 0) return null

  return (
    <div className='marquee' aria-hidden>
      <div className='marquee_track'>
        {[0, 1].map(copy => (
          <ul className='marquee_group' key={copy}>
            {items.map(item => (
              <li key={`${copy}-${item}`}>
                <span className='marquee_mark' />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
