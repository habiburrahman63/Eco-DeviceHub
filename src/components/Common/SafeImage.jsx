import React, { useState, useEffect } from 'react';

const DEFAULT_FALLBACK = "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&h=600&crop=center&q=80";

const normalizeUnsplashUrl = (url) => {
  if (!url || typeof url !== 'string') return url;
  if (url.includes('images.unsplash.com')) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('fit', 'crop');
      parsed.searchParams.set('w', '600');
      parsed.searchParams.set('h', '600');
      parsed.searchParams.set('crop', 'center');
      parsed.searchParams.set('auto', 'format');
      parsed.searchParams.set('q', '80');
      return parsed.toString();
    } catch (e) {
      return url;
    }
  }
  return url;
};

export default function SafeImage({ src, alt, className, fallbackSrc = DEFAULT_FALLBACK, ...props }) {
  const normalizedSrc = normalizeUnsplashUrl(src);
  const [imgSrc, setImgSrc] = useState(normalizedSrc);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(normalizeUnsplashUrl(src));
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(normalizeUnsplashUrl(fallbackSrc));
    }
  };

  return (
    <img
      src={imgSrc || DEFAULT_FALLBACK}
      alt={alt || "DeviceHub Electronics"}
      className={className}
      onError={handleError}
      loading="lazy"
      {...props}
    />
  );
}

