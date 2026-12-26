import { Link } from 'react-router-dom';

type Props = { light?: boolean; compact?: boolean; onClick?: () => void };

export function Brand({ light = true, compact = false, onClick }: Props) {
  return (
    <Link to="/" className={`brand ${light ? 'brand-light' : 'brand-dark'} ${compact ? 'brand-compact' : ''}`} aria-label="Club Forza home" onClick={onClick}>
      <svg className="brand-mark" viewBox="0 0 58 42" aria-hidden="true">
        <path d="M2 4h42L29 17h18L34 29H17l11-10H12L2 4Z" fill="currentColor" />
        <path d="M20 33h26l-6 6H14l6-6Z" fill="currentColor" />
      </svg>
      {!compact && <span className="brand-word">CLUB FORZA</span>}
    </Link>
  );
}
