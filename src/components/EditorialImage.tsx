import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#E5E0D6] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E3DDD2] to-[#D4CCC0] p-6 text-center"
        >
          <span className="font-logo text-xl tracking-tight text-[#0F0F0F]/70">
            Label PJMittal
          </span>
          <span className="mt-2 text-xs tracking-wide text-[#161616]/60">
            {fallbackTitle || alt}
          </span>
        </div>
      )}
    </div>
  );
};
