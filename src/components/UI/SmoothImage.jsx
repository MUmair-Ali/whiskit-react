import { memo, useEffect, useRef, useState } from 'react';
import { RecipeBookIcon } from './CulinaryIcons';

// Reusable editorial image with warm paper shimmer, instant cache detection,
// smooth fade/settle reveal transition, and zero-broken-image fallback.
const SmoothImage = memo(
  ({
    src,
    alt = '',
    className = '',
    wrapperClassName = '',
    fallbackTitle = '',
    eager = false,
    decoding = 'async',
    onError,
    ...rest
  }) => {
    const imgRef = useRef(null);
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);

    // Reset state whenever src changes, and detect already-cached images immediately
    useEffect(() => {
      setFailed(false);
      const node = imgRef.current;
      if (node && node.complete) {
        if (node.naturalWidth > 0) {
          setLoaded(true);
        } else {
          setLoaded(false);
        }
      } else {
        setLoaded(false);
      }
    }, [src]);

    const handleLoad = () => {
      setLoaded(true);
    };

    const handleError = (e) => {
      setFailed(true);
      setLoaded(true);
      onError?.(e);
    };

    if (!src || failed) {
      return (
        <div
          className={`w-full h-full flex flex-col items-center justify-center gap-2.5 p-6 text-center bg-[var(--surface)] text-[var(--ink-secondary)] ${wrapperClassName}`}
          role="img"
          aria-label={alt || fallbackTitle || 'Dish illustration'}
        >
          <RecipeBookIcon className="w-6 h-6 text-[var(--accent)] opacity-80" />
          {(fallbackTitle || alt) && (
            <span className="font-display italic text-[1.05rem] leading-snug line-clamp-2">
              {fallbackTitle || alt}
            </span>
          )}
        </div>
      );
    }

    return (
      <div className={`relative w-full h-full overflow-hidden bg-[var(--surface)] ${wrapperClassName}`}>
        {/* Warm subtle cookbook paper shimmer while image loads */}
        {!loaded && (
          <div
            className="absolute inset-0 whiskit-shimmer pointer-events-none"
            aria-hidden="true"
          />
        )}

        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={decoding}
          referrerPolicy="no-referrer"
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-full object-cover will-change-transform transition-[opacity,transform] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.045]'
          } ${className}`}
          {...rest}
        />
      </div>
    );
  }
);

export default SmoothImage;
