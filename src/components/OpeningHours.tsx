import { Clock } from 'lucide-react';
import { OASIS_HOURS, isOasisOpenNow } from '../data/oasisData';

interface OpenStatusBadgeProps {
  variant?: 'bento-top' | 'bento-card' | 'menu-hero';
}

export function OpenStatusBadge({ variant = 'bento-card' }: OpenStatusBadgeProps) {
  const isOpen = isOasisOpenNow();

  if (variant === 'bento-top') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] md:text-xs font-bold tracking-wide px-2.5 md:px-3 py-1 rounded-full bg-[#331A00]/14 text-[#331A00]">
        <span
          className={`w-2 h-2 rounded-full ${isOpen ? 'bg-[#1F6F3D]' : 'bg-[#7A3500]'}`}
        />
        {isOpen
          ? 'Open Now · Boring Rd'
          : `Opens ${OASIS_HOURS.openLabel} · Boring Rd`}
      </span>
    );
  }

  if (variant === 'menu-hero') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF5EC]/12 border border-[#F2A55D]/25 px-2.5 py-0.5 text-[11px] font-bold text-[#F2A55D]">
        <span
          className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-[#4ADE80]' : 'bg-[#F2A55D]'}`}
        />
        {isOpen
          ? `Open Now · Till ${OASIS_HOURS.closeLabel}`
          : `Opens Daily · ${OASIS_HOURS.openLabel}`}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
        isOpen ? 'bg-[#1F6F3D] text-[#FBF5EC]' : 'bg-[#4B2800] text-[#F2A55D]'
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {isOpen ? 'Open' : OASIS_HOURS.openLabel}
    </span>
  );
}

interface OpeningHoursInlineProps {
  showIcon?: boolean;
  className?: string;
  iconClassName?: string;
}

export function OpeningHoursInline({
  showIcon = true,
  className = 'inline-flex items-center gap-1.5',
  iconClassName = 'w-3.5 h-3.5 text-[#F2A55D] shrink-0',
}: OpeningHoursInlineProps) {
  return (
    <span className={className}>
      {showIcon && <Clock className={iconClassName} aria-hidden="true" />}
      <span>
        {OASIS_HOURS.daysLabel} · {OASIS_HOURS.rangeLabel}
      </span>
    </span>
  );
}
