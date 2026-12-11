import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  variant: 'hero' | 'pregnancy' | 'oasis';
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  variant,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3ECEE] via-[#FAF9F7] to-[#E6EFEA] ${className}`}
    >
      {variant === 'hero' && (
        <svg viewBox="0 0 400 240" className="h-full w-full max-h-72 opacity-90" fill="none">
          <circle cx="290" cy="70" r="48" fill="#E8D8DD" />
          <path
            d="M110 190C110 140 150 96 200 96C250 96 290 140 290 190"
            stroke="#9D4E63"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M200 66C184 98 168 124 168 152C168 174 182 190 200 190C218 190 232 174 232 152C232 124 216 98 200 66Z"
            fill="#9D4E63"
            fillOpacity="0.22"
            stroke="#9D4E63"
            strokeWidth="2"
          />
          <path
            d="M200 190C166 184 132 162 124 128C154 134 180 156 200 190Z"
            fill="#3D7068"
            fillOpacity="0.25"
            stroke="#3D7068"
            strokeWidth="2"
          />
          <path
            d="M200 190C234 184 268 162 276 128C246 134 220 156 200 190Z"
            fill="#3D7068"
            fillOpacity="0.25"
            stroke="#3D7068"
            strokeWidth="2"
          />
        </svg>
      )}

      {variant === 'pregnancy' && (
        <svg viewBox="0 0 360 260" className="h-full w-full max-h-64 opacity-90" fill="none">
          <circle cx="180" cy="130" r="88" fill="#EFE4E7" />
          <circle cx="180" cy="84" r="22" stroke="#9D4E63" strokeWidth="2.5" />
          <path
            d="M148 188C148 148 162 118 182 118C202 118 220 140 220 166C220 184 206 196 182 196C162 196 148 192 148 188Z"
            fill="#9D4E63"
            fillOpacity="0.18"
            stroke="#9D4E63"
            strokeWidth="2.5"
          />
          <path
            d="M114 210C138 196 222 196 246 210"
            stroke="#3D7068"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'oasis' && (
        <svg viewBox="0 0 360 260" className="h-full w-full max-h-64 opacity-90" fill="none">
          <circle cx="180" cy="130" r="96" stroke="#3D7068" strokeOpacity="0.22" strokeWidth="2" />
          <circle cx="180" cy="130" r="68" stroke="#3D7068" strokeOpacity="0.38" strokeWidth="2" />
          <circle cx="180" cy="130" r="40" fill="#3D7068" fillOpacity="0.14" stroke="#3D7068" strokeWidth="2" />
          <circle cx="180" cy="130" r="10" fill="#3D7068" fillOpacity="0.55" />
        </svg>
      )}
    </div>
  );
};
