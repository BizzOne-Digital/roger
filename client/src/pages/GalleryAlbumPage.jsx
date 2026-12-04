import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import Lightbox from '../components/gallery/Lightbox';
import { RegisterInquireCta } from '../components/cta/CtaButtons';
import useGalleryAlbums from '../hooks/useGalleryAlbums';
import { resolveImageUrl } from '../utils/imageUrl';

export default function GalleryAlbumPage() {
  const { slug } = useParams();
  const { albums, loading } = useGalleryAlbums();
  const album = albums.find((a) => a.slug === slug);
  const [active, setActive] = useState(null);

  usePageMeta({
    title: album ? `${album.title} Photos` : 'Event Photo Gallery',
    description: album?.description || 'Event photo album by Red Rose Photo Booth.',
  });

  const photos = album?.photos || [];
  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  );

  if (!album) {
    return (
      <section className="section-padding bg-warmIvory min-h-[60vh] flex items-center">
        <div className="max-w-xl mx-auto text-center pt-24">
          <h1 className="section-heading text-3xl mb-4">
            {loading ? 'Loading album…' : 'We could not find that album'}
          </h1>
          {!loading && (
            <Link to="/gallery" className="btn-primary">
              Back to all albums
            </Link>
          )}
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        variant="gallery"
        eyebrow={album.category}
        title={album.title}
        subtitle={album.description}
        compact
      />

      <section className="section-padding bg-softBlush pt-6 md:pt-10">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-bold text-richRose hover:text-antiqueGold transition-colors mb-6"
          >
            ← All albums
          </Link>

          {album.videoUrl && (
            <div className="max-w-3xl mx-auto mb-10 md:mb-12 rounded-lg overflow-hidden border border-antiqueGold/30 shadow-md bg-charcoal">
              <video
                className="w-full h-auto block"
                controls
                playsInline
                preload="metadata"
                aria-label={`Highlights from ${album.title}`}
              >
                <source src={album.videoUrl} type="video/mp4" />
              </video>
            </div>
          )}

          {photos.length === 0 ? (
            <p className="text-center text-body-muted">Photos for this album are coming soon.</p>
          ) : (
            <ul className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4">
              {photos.map((photo, i) => (
                <li key={`${photo.url}-${i}`} className="mb-3 md:mb-4 break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="block w-full overflow-hidden rounded-md border border-antiqueGold/25 bg-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-antiqueGold"
                    aria-label={`Enlarge photo ${i + 1} of ${photos.length}`}
                  >
                    <img
                      src={resolveImageUrl(photo.url)}
                      alt={photo.alt || `${album.title} photo ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block transition-transform duration-300 hover:scale-105"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="text-center mt-10">
            <Link to="/gallery" className="btn-secondary">
              Back to main gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-warmIvory border-t border-antiqueGold/15">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-heading text-2xl md:text-3xl mb-3">
            Planning a celebration of your own?
          </h2>
          <RegisterInquireCta placement="gallery-album" />
        </div>
      </section>

      <Lightbox
        photos={photos.map((p) => ({ ...p, alt: p.alt || `${album.title} photo` }))}
        index={active}
        onClose={close}
        onStep={step}
        label={`${album.title} photo viewer`}
      />
    </>
  );
}
