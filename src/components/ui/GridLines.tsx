'use client'

/**
 * 섹션 배경에 깔리는 세로 헤어라인.
 * 컨테이너 폭에 맞춰 균등 분할되며, 콘텐츠 뒤에서 지면의 구조만 드러냅니다.
 */
export default function GridLines ({ columns = 4 }: { columns?: number }) {
  return (
    <div className='grid_lines' aria-hidden>
      <div className='container grid_lines_inner'>
        {Array.from({ length: columns + 1 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  )
}
