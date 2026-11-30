import { Link } from 'react-router-dom';
import { resolveImageUrl } from '../../utils/imageUrl';
import { trackEvent } from '../../utils/trackEvent';

export default function AlbumCard({ album }) {
  const count = album.photos?.length || 0;
  const cover = album.coverUrl || album.photos?.[0]?.url;

  return (
    <Link
      to={`/gallery/${album.slug}`}
      onClick={() => trackEvent('gallery_album_open', album.slug)}
      className="group card-luxury flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-antiqueGold"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
        {cover ? (
          <img
            src={resolveImageUrl(cover)}
            alt={`${album.title} album cover`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-warmIvory/50 text-sm">
            Photos coming soon
          </div>
        )}
        <span className="absolute bottom-2 right-2 bg-charcoal/80 text-warmIvory text-xs font-bold px-2.5 py-1 rounded-sm">
          {count} {count === 1 ? 'photo' : 'photos'}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-antiqueGold mb-1.5">
          {album.category}
        </p>
        <h3 className="card-title mb-2">{album.title}</h3>
        {album.description && (
          <p className="card-text text-sm line-clamp-3">{album.description}</p>
        )}
        <span className="mt-auto pt-4 text-sm font-bold text-richRose group-hover:text-antiqueGold transition-colors">
          View album →
        </span>
      </div>
    </Link>
  );
}
