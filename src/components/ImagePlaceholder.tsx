import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Renders an actual image if `src` is provided, otherwise displays
 * an editorial photo-slot placeholder so the user can supply photos later.
 */
export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  src,
  alt,
  label,
  className = '',
  compact = false,
}) => {
  if (src && src.trim().length > 0) {
    return (
      <img
        src={src}
        alt={alt}
        className={`w-full h-full ${className || 'object-cover'}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#F7FAFC] flex flex-col items-center justify-center text-center border border-dashed border-[#C5D3E3] select-none ${
        compact ? 'p-2' : 'p-6'
      } ${className}`}
      aria-label={alt}
    >
      <div
        className={`rounded-full bg-white border border-[#DCE5F0] flex items-center justify-center text-[#71717A] shadow-xs ${
          compact ? 'w-7 h-7 mb-1' : 'w-11 h-11 mb-3'
        }`}
      >
        <ImageIcon className={compact ? 'w-3.5 h-3.5' : 'w-5 h-5'} />
      </div>
      {!compact && (
        <>
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#71717A] font-semibold">
            PHOTO SLOT
          </span>
          {label && (
            <span className="mt-1 text-[11px] font-serif text-[#0F2942] max-w-[200px] leading-snug">
              {label}
            </span>
          )}
        </>
      )}
    </div>
  );
};
