import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'The Spice Garden',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#13261C] via-[#1B3629] to-[#0C1A13] text-[#FAF6ED] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#C59B43] mb-3 opacity-85" aria-hidden="true" />
        <p className="font-display text-xl tracking-wide text-[#FAF6ED]">{fallbackTitle}</p>
        <p className="text-xs text-[#D6C5A7] mt-1 max-w-[22ch]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
