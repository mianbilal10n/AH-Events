import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  fallbackTitle = 'AH Events',
}: ResilientImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF7F0] via-[#E9DFD0] to-[#E6D3A5]/60 text-[#29221D] p-6 text-center ${containerClassName}`}
      >
        <Sparkles className="w-6 h-6 text-[#A77C32] mb-2" aria-hidden="true" />
        <span className="font-[family-name:var(--font-display)] text-lg font-medium">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9DFD0] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover transition-all duration-700 ${
          loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-70 blur-sm scale-[1.02]'
        } ${className}`}
      />
    </div>
  );
}
