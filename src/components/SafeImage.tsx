import React, { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'eager',
  width,
  height,
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FFF5FA] via-[#FCE7F3] to-[#F3E8FF] p-4 text-center text-[#C9789F] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="h-8 w-8 opacity-80" aria-hidden="true" />
        <span className="font-[family-name:var(--font-script)] text-lg leading-tight">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
};
