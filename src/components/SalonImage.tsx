import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SalonImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackLabel,
  loading = 'eager',
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#F3F1F2] text-[#5E5459] px-6 py-8 text-center ${className}`}
      >
        <ImageOff className="h-6 w-6 opacity-60" aria-hidden="true" />
        <span className="font-display text-lg text-[#1C191B]">
          {fallbackLabel || "Stacy's Nails & Spa"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
