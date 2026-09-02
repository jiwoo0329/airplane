'use client'

import Image from 'next/image'

/** 섹션 사이를 끊어 주는 풀블리드 이미지 띠. */
export default function ImageDivider ({
  image,
  left,
  right
}: {
  image: string
  left?: string
  right?: string
}) {
  return (
    <div className='image_divider'>
      <Image src={image} alt='' fill sizes='100vw' style={{ objectFit: 'cover' }} />

      {(left || right) && (
        <div className='container image_divider_label'>
          <span>{left}</span>
          <span>{right}</span>
        </div>
      )}
    </div>
  )
}
