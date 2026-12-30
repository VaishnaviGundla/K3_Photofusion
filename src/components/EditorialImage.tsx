import { useState } from 'react';
import { Camera } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  monochrome?: boolean;
  priority?: boolean;
  fallbackTitle?: string;
}

/**
 * Lazy-loaded editorial photograph container with smooth fade-in
 * and a refined fallback plate if an image fails to load.
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center',
  monochrome = false,
  priority = false,
  fallbackTitle,
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#ECE7DF] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${monochrome ? 'plate-monochrome' : ''} ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EAE4DA] to-[#DDD5C7] px-6 text-center text-[#5C5750]">
          <Camera className="h-5 w-5 stroke-[1.25] opacity-60" aria-hidden="true" />
          {fallbackTitle && (
            <span className="font-editorial text-lg italic tracking-wide text-[#141210]/70">
              {fallbackTitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
