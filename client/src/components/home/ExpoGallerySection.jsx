import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '../ui/SectionTypography';

const PHOTO_COUNT = 24;
const PHOTOS = Array.from({ length: PHOTO_COUNT }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  return {
    src: `/expo-gallery/expo-${n}.jpg`,
    alt: `Guests at the Red Rose Photo Booth, Sacramento Bridal & Wedding Expo — photo ${i + 1}`,
  };
});

const VIDEO_SRC = '/expo-highlights.mp4';

export default function ExpoGallerySection({ limit = PHOTOS.length, showHeader = true }) {
  const [active, setActive] = useState(null);
  const photos = PHOTOS.slice(0, limit);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, step]);

  return (
    <section
      className="section-padding bg-softBlush border-t border-antiqueGold/15"
      aria-labelledby="expo-gallery-title"
    >
      <div className="max-w-6xl mx-auto">
        {showHeader && (
          <SectionHeader
            eyebrow="Recent Event"
            title="Caught on Camera at the Sacramento Bridal & Wedding Expo"
            subtitle="Big smiles, bold props, and a whole lot of love. See the moments our guests created at the Red Rose Photo Booth."
            className="mb-8 md:mb-10"
          />
        )}
        <span id="expo-gallery-title" className="sr-only">
          Sacramento Bridal and Wedding Expo photo gallery
        </span>

        <div className="max-w-3xl mx-auto mb-10 md:mb-14 rounded-lg overflow-hidden border border-antiqueGold/30 shadow-md bg-charcoal">
          <video
            className="w-full h-auto block"
            controls
            playsInline
            preload="metadata"
            aria-label="Highlights from the Sacramento Bridal & Wedding Expo"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="block w-full overflow-hidden rounded-md border border-antiqueGold/25 bg-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-antiqueGold"
                aria-label={`Enlarge photo ${i + 1}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  width={1500}
                  height={1000}
                  className="w-full h-auto block transition-transform duration-300 hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="text-center mt-10">
          {limit < PHOTOS.length ? (
            <Link to="/gallery" className="btn-primary inline-flex">
              View Full Gallery
            </Link>
          ) : (
            <>
              <p className="text-body-muted text-base md:text-lg mb-4">
                Want moments like these at your wedding?
              </p>
              <Link to="/booking" className="btn-primary inline-flex">
                Book Your Date
              </Link>
            </>
          )}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Expo photo viewer"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 text-warmIvory text-3xl leading-none px-3 py-1 hover:text-antiqueGold"
            aria-label="Close"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-2 md:left-6 text-warmIvory text-4xl px-3 py-2 hover:text-antiqueGold"
            aria-label="Previous photo"
          >
            ‹
          </button>
          <img
            src={photos[active].src}
            alt={photos[active].alt}
            className="max-h-[88vh] max-w-full w-auto rounded-md shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-2 md:right-6 text-warmIvory text-4xl px-3 py-2 hover:text-antiqueGold"
            aria-label="Next photo"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
