import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImageWithFallback({ src, alt, className = '' }: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`bg-[#EAE3D5] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-editorial text-xl text-[#1A362B] font-medium">ReStyle</span>
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#6E5442] mt-1">
          {alt}
        </span>
      </div>
    );
  }

  const resolvedSrc = src.startsWith('/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
