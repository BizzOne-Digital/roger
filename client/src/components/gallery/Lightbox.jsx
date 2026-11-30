import { useEffect, useRef } from 'react';
import { resolveImageUrl } from '../../utils/imageUrl';

/**
 * Full-screen photo viewer. Keyboard (Esc, arrows), swipe on phones, tap outside to close.
 */
export default function Lightbox({ photos, index, onClose, onStep, label = 'Photo viewer' }) {
  const touchStartX = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, onClose, onStep]);

  if (index === null || !photos[index]) return null;
  const photo = photos[index];

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 text-warmIvory text-3xl leading-none px-4 py-2 hover:text-antiqueGold focus:outline-none focus-visible:ring-2 focus-visible:ring-antiqueGold"
        aria-label="Close photo"
      >
        ×
      </button>
      {photos.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStep(-1);
          }}
          className="absolute left-1 md:left-6 text-warmIvory text-4xl px-3 py-4 hover:text-antiqueGold"
          aria-label="Previous photo"
        >
          ‹
        </button>
      )}
      <figure className="max-w-full" onClick={(e) => e.stopPropagation()}>
        <img
          src={resolveImageUrl(photo.url)}
          alt={photo.alt || ''}
          className="max-h-[84vh] max-w-full w-auto rounded-md shadow-2xl mx-auto"
        />
        <figcaption className="mt-3 text-center text-warmIvory/80 text-sm">
          {index + 1} of {photos.length}
        </figcaption>
      </figure>
      {photos.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStep(1);
          }}
          className="absolute right-1 md:right-6 text-warmIvory text-4xl px-3 py-4 hover:text-antiqueGold"
          aria-label="Next photo"
        >
          ›
        </button>
      )}
    </div>
  );
}
