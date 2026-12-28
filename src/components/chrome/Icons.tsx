import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const CurioMark: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" />
    <path d="M16.5 7.5A6.5 6.5 0 1 0 16.5 16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="12" cy="12" r="1.8" fill="var(--accent-active)" />
  </svg>
);

export const ArrowUpRightIcon: React.FC<IconProps> = ({ className = '', size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const XRayIcon: React.FC<IconProps> = ({ className = '', size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 1.5" />
    <line x1="6" y1="2" x2="6" y2="14" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.6" />
    <line x1="10" y1="2" x2="10" y2="14" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.6" />
    <circle cx="8" cy="8" r="1.5" fill="currentColor" />
  </svg>
);

export const CommandIcon: React.FC<IconProps> = ({ className = '', size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path
      d="M5.5 5.5H4a1.5 1.5 0 1 1 1.5-1.5v8a1.5 1.5 0 1 1-1.5-1.5h8a1.5 1.5 0 1 1-1.5 1.5V4a1.5 1.5 0 1 1 1.5 1.5h-6.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className = '', size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M8 2.5V10.5M8 10.5L5 7.5M8 10.5L11 7.5M3 13H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RefreshIcon: React.FC<IconProps> = ({ className = '', size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M13 8a5 5 0 1 1-1.46-3.54L13 6M13 2.5V6H9.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className = '', size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M3.2 8.4L6.5 11.6L12.8 4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const WaveformGlyph: React.FC<{ active: boolean }> = ({ active }) => (
  <span className="inline-flex items-end gap-[2px] h-3 w-3.5" aria-hidden="true">
    {[0.45, 0.9, 0.6, 1.0].map((h, i) => (
      <span
        key={i}
        className="w-[2px] transition-all duration-300"
        style={{
          height: active ? `${Math.round(h * 11)}px` : '3px',
          backgroundColor: 'currentColor',
          opacity: active ? 1 : 0.45,
        }}
      />
    ))}
  </span>
);
