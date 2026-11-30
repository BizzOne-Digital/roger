import { Link } from 'react-router-dom';
import { SectionHeader } from '../ui/SectionTypography';
import AlbumCard from '../gallery/AlbumCard';
import useGalleryAlbums from '../../hooks/useGalleryAlbums';

/** Homepage teaser for the event gallery: latest albums plus a link to the full gallery. */
export default function GalleryPreviewSection({ limit = 3 }) {
  const { albums } = useGalleryAlbums();
  const preview = albums.slice(0, limit);

  if (preview.length === 0) return null;

  return (
    <section
      className="section-padding bg-softBlush border-t border-antiqueGold/15"
      aria-labelledby="home-gallery-title"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Event Photo Gallery"
          title={<span id="home-gallery-title">Real Events. Real Smiles.</span>}
          subtitle="See guests, backdrops, and personalized prints from recent celebrations."
          className="mb-8 md:mb-10"
        />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {preview.map((album) => (
            <li key={album._id || album.slug}>
              <AlbumCard album={album} />
            </li>
          ))}
        </ul>
        <div className="text-center mt-10">
          <Link to="/gallery" className="btn-primary inline-flex">
            View the Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
