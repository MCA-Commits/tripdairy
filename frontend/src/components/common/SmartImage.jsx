import { useState } from 'react';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#0ea5e9"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="650" cy="110" r="55" fill="#fb923c" opacity="0.85"/>
      <path d="M0 390 L220 250 L410 350 L600 210 L800 370 L800 500 L0 500 Z" fill="#0f172a" opacity="0.45"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="700">✈ TripDiary</text>
      <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#e0f2fe" font-family="sans-serif" font-size="18">Plan Better. Travel Happier. Remember Forever.</text>
    </svg>`
  );

const SmartImage = ({ src, alt, className = '' }) => {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_SVG);

  return (
    <img
      src={imgSrc}
      alt={alt || 'TripDiary travel destination'}
      className={className}
      loading="lazy"
      onError={() => {
        if (imgSrc !== FALLBACK_SVG) setImgSrc(FALLBACK_SVG);
      }}
    />
  );
};

export default SmartImage;
