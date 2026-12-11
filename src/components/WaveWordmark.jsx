export default function WaveWordmark({
  text = 'sirawich.com',
  className = '',
  subtle = false,
  decorative = false,
}) {
  const chars = text.split('')
  const len = chars.length
  const dotIdx = text.indexOf('.')

  return (
    <span
      className={`wave-wordmark ${className}`}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : text}
    >
      {chars.map((ch, i) => {
        const phase = (i / Math.max(1, len - 1)) * Math.PI * 2.1
        const weight = subtle
          ? Math.round(350 + Math.sin(phase) * 140)
          : Math.round(420 + Math.sin(phase) * 210)
        const isDotPart = dotIdx !== -1 && i >= dotIdx
        return (
          <span
            key={i}
            aria-hidden="true"
            style={{
              fontWeight: isDotPart ? Math.max(200, weight - 150) : weight,
              opacity: isDotPart ? 0.62 : 1,
            }}
          >
            {ch}
          </span>
        )
      })}
    </span>
  )
}
