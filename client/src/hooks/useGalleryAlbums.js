import { useEffect, useState } from 'react';
import { galleryAPI } from '../api/client';
import { DEFAULT_ALBUMS } from '../data/galleryDefaults';

const merge = (apiAlbums) => {
  const active = (apiAlbums || []).filter((a) => a.isActive !== false);
  const slugs = new Set(active.map((a) => a.slug));
  // Admin-managed albums first (newest work), then built-in albums not replaced by an admin album.
  return [...active, ...DEFAULT_ALBUMS.filter((a) => !slugs.has(a.slug))];
};

/** Albums for the public gallery. Falls back to the built-in album if the API is unreachable. */
export default function useGalleryAlbums() {
  const [state, setState] = useState({ loading: true, albums: DEFAULT_ALBUMS });

  useEffect(() => {
    let cancelled = false;
    galleryAPI
      .getAll()
      .then(({ data }) => {
        if (!cancelled) setState({ loading: false, albums: merge(data.albums) });
      })
      .catch(() => {
        if (!cancelled) setState({ loading: false, albums: DEFAULT_ALBUMS });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
