// 앱 마크: 초록 바탕 모니터 속 말풍선 두 줄. public/favicon.svg 와 같은 그림이다.
export function PickleMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#1F7A4D" />
      <rect x="11" y="14" width="42" height="28" rx="4" fill="#fff" />
      <path d="M26 50h12M32 42v8" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <rect x="18" y="21" width="20" height="5" rx="2.5" fill="#1F7A4D" />
      <rect x="26" y="30" width="20" height="5" rx="2.5" fill="#8FD3A8" />
    </svg>
  )
}
