import { useMemo, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import AlbumCard from '../components/gallery/AlbumCard';
import { RegisterInquireCta } from '../components/cta/CtaButtons';
import useGalleryAlbums from '../hooks/useGalleryAlbums';
import { GALLERY_CATEGORIES } from '../data/galleryDefaults';

export default function GalleryPage() {
  usePageMeta({
    title: 'Event Photo Gallery',
    description:
      'Real events, real guests. Browse photo albums from weddings, corporate events, parties, and expos by Red Rose Photo Booth in Sacramento and the Bay Area.',
  });

  const { albums, loading } = useGalleryAlbums();
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const used = new Set(albums.map((a) => a.category));
    return GALLERY_CATEGORIES.filter((c) => used.has(c));
  }, [albums]);

  const visible = category === 'All' ? albums : albums.filter((a) => a.category === category);

  return (
    <>
      <PageHero
        variant="gallery"
        eyebrow="Event Photo Gallery"
        title={
          <>
            Real Events. <span className="text-gradient-gold">Real Smiles.</span>
          </>
        }
        subtitle="Browse albums from recent celebrations and see the guests, backdrops, and personalized prints that make a Red Rose Photo Booth experience."
      />

      <section className="section-padding bg-softBlush pt-6 md:pt-10">
        <div className="max-w-7xl mx-auto">
          {categories.length > 1 && (
            <div
              className="flex flex-wrap justify-center gap-2 mb-8 md:mb-10"
              role="group"
              aria-label="Filter albums by event type"
            >
              {['All', ...categories].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={`px-4 py-2 text-sm font-bold rounded-sm border transition-colors ${
                    category === c
                      ? 'bg-antiqueGold text-charcoal border-antiqueGold'
                      : 'bg-warmIvory text-charcoal border-antiqueGold/40 hover:bg-antiqueGold/15'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {loading && albums.length === 0 ? (
            <p className="text-center text-body-muted">Loading albums…</p>
          ) : (
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {visible.map((album) => (
                <li key={album._id || album.slug}>
                  <AlbumCard album={album} />
                </li>
              ))}
            </ul>
          )}

          <p className="text-center text-body-muted text-sm mt-10">
            New albums are added after each event. Check back often.
          </p>
        </div>
      </section>

      <section className="section-padding bg-warmIvory border-t border-antiqueGold/15">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-heading text-2xl md:text-3xl mb-3">
            Want moments like these at your event?
          </h2>
          <RegisterInquireCta placement="gallery" />
        </div>
      </section>
    </>
  );
}
