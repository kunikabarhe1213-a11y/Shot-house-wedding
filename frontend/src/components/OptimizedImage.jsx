import { useState } from 'react';

const DEFAULT_FALLBACK = '/images/hero-1.jpg';

/**
 * Shared image component with automatic fallback and optimal browser loading/decoding hints.
 */
export default function OptimizedImage({
  src,
  alt = '',
  fallbackSrc = DEFAULT_FALLBACK,
  priority = false,
  className = '',
  ...rest
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  if (src && currentSrc !== src && !currentSrc.includes(fallbackSrc)) {
    setCurrentSrc(src);
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
      className={className}
      {...rest}
    />
  );
}
