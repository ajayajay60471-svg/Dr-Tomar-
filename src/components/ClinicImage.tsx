import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ClinicImage({ src, alt, className = '', fallbackTitle }: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F6F7] to-[#E6ECEE] text-[#0F1B24] p-6 border border-[#E2E7EB] ${className}`}
      >
        <Stethoscope className="w-8 h-8 text-[#0D5C63] mb-3" aria-hidden="true" />
        <p className="text-sm font-medium text-center text-[#0F1B24] max-w-xs">
          {fallbackTitle || alt}
        </p>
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
    />
  );
}
