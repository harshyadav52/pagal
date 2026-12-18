import { SITE } from '../../data/site'

export default function BehanceBadge({ variant = 'solid', className = '' }) {
  return (
    <a
      className={`behance-badge behance-badge--${variant} ${className}`}
      href={SITE.behanceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${SITE.name}'s Behance profile`}
    >
      <span className="behance-mark">Bē</span>
      {variant === 'solid' && <span>Behance</span>}
    </a>
  )
}
