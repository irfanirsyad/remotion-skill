import React from 'react';

type IconProps = {
  size?: number;
  color?: string;
};

export const QrisIcon: React.FC<IconProps> = ({size = 24, color = '#38BDF8'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="7" height="7" rx="1.5" stroke={color} strokeWidth="2" />
    <rect x="5.5" y="5.5" width="2" height="2" fill={color} />
    <rect x="14" y="3" width="7" height="7" rx="1.5" stroke={color} strokeWidth="2" />
    <rect x="16.5" y="5.5" width="2" height="2" fill={color} />
    <rect x="3" y="14" width="7" height="7" rx="1.5" stroke={color} strokeWidth="2" />
    <rect x="5.5" y="16.5" width="2" height="2" fill={color} />
    <path d="M14 14h3v3h-3zM18.5 14H21v2.5h-2.5zM14 18.5h2.5V21H14zM18.5 18.5H21V21h-2.5z" fill={color} />
  </svg>
);

export const EWalletIcon: React.FC<IconProps> = ({size = 24, color = '#10B981'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2.5" y="5" width="19" height="14" rx="3" stroke={color} strokeWidth="2" />
    <path d="M15.5 10h6v4h-6a2 2 0 0 1 0-4Z" stroke={color} strokeWidth="1.8" fill="rgba(16,185,129,0.16)" />
    <circle cx="17.5" cy="12" r="1" fill={color} />
  </svg>
);

export const PaylaterIcon: React.FC<IconProps> = ({size = 24, color = '#FF6B3D'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
    <path d="M12 7v5l3.5 2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18.5 3.5l2 2" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const CashIcon: React.FC<IconProps> = ({size = 22, color = '#F59E0B'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2.5" y="6" width="19" height="12" rx="2" stroke={color} strokeWidth="1.9" />
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.9" />
    <path d="M6 9.5v5M18 9.5v5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const CardChipIcon: React.FC<IconProps> = ({size = 22, color = '#F59E0B'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" stroke={color} strokeWidth="1.9" />
    <path d="M2.5 10h19" stroke={color} strokeWidth="1.8" />
    <rect x="6" y="13.5" width="4.5" height="2.8" rx="0.6" fill={color} />
  </svg>
);

export const NfcWaveIcon: React.FC<IconProps> = ({size = 22, color = '#38BDF8'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M8.5 8.5a5 5 0 0 1 0 7" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M11.8 6a8.5 8.5 0 0 1 0 12" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M15.2 3.5a12 12 0 0 1 0 17" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);
