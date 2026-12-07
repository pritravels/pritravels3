import React, { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
  style?: React.CSSProperties;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackIcon = 'landscape',
  style,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary via-primary-container to-secondary text-surface-bright p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-primary-fixed-dim mb-1.5 opacity-90">
          {fallbackIcon}
        </span>
        {fallbackTitle && (
          <span className="font-headline-sm text-sm text-surface-bright/90 max-w-[180px] truncate">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
};
