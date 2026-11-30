import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { galleryAPI, uploadAPI } from '../../api/client';
import { LoadingSpinner } from '../../components/ui/Shared';
import { resolveImageUrl } from '../../utils/imageUrl';
import { GALLERY_CATEGORIES } from '../../data/galleryDefaults';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_EDGE = 2200;
const FIELD = 'input-luxury bg-charcoal/50 text-warmIvory border-antiqueGold/20 w-full';

const emptyAlbum = {
  title: '',
  category: GALLERY_CATEGORIES[0],
  description: '',
  eventDate: '',
  coverUrl: '',
  photos: [],
  isActive: true,
};

/**
 * Phone and DSLR photos are often larger than the 8 MB upload limit and slow to load.
 * Resize to a web-friendly size in the browser before uploading.
 */
async function prepareImage(file) {
  if (file.type === 'image/gif') return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const w = Math.round(bitmap.width * scale);
    const h = Math.round(bitmap.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
    bitmap.close?.();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
    return new File([blob], name, { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

export default function AdminGallery() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyAlbum);
  const [uploading, setUploading] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);

  const load = useCallback(() => {
    galleryAPI
      .getAllAdmin()
      .then(({ data }) => setAlbums(data.albums))
      .catch(() => toast.error('Failed to load albums'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditing('new');
    setForm(emptyAlbum);
  };

  const openEdit = (album) => {
    setEditing(album._id);
    setForm({
      title: album.title,
      category: album.category,
      description: album.description || '',
      eventDate: album.eventDate ? album.eventDate.slice(0, 10) : '',
      coverUrl: album.coverUrl || '',
      photos: album.photos.map((p) => ({ url: p.url, alt: p.alt || '' })),
      isActive: album.isActive,
    });
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => {
      if (!ALLOWED.includes(f.type)) {
        toast.error(`${f.name}: only JPG, PNG, WebP or GIF images`);
        return false;
      }
      return true;
    });
    if (!files.length) return;

    const added = [];
    for (let i = 0; i < files.length; i += 1) {
      setUploading(`Uploading ${i + 1} of ${files.length}…`);
      try {
        const prepared = await prepareImage(files[i]);
        const { data } = await uploadAPI.upload(prepared, 'gallery');
        added.push({ url: data.url, alt: '' });
      } catch (err) {
        toast.error(`${files[i].name}: ${err.message}`);
      }
    }
    setUploading(null);
    if (fileRef.current) fileRef.current.value = '';
    if (added.length) {
      setForm((f) => ({
        ...f,
        photos: [...f.photos, ...added],
        coverUrl: f.coverUrl || added[0].url,
      }));
      toast.success(`${added.length} photo(s) added. Click Save album to publish.`);
    }
  };

  const removePhoto = (index) => {
    setForm((f) => {
      const removed = f.photos[index];
      const photos = f.photos.filter((_, i) => i !== index);
      const coverUrl = f.coverUrl === removed.url ? photos[0]?.url || '' : f.coverUrl;
      return { ...f, photos, coverUrl };
    });
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      toast.error('Please enter an album title');
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, coverUrl: form.coverUrl || form.photos[0]?.url || '' };
      if (editing === 'new') {
        await galleryAPI.create(payload);
        toast.success('Album created');
      } else {
        await galleryAPI.update(editing, payload);
        toast.success('Album updated');
      }
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (album) => {
    if (!confirm(`Delete the album "${album.title}" and all of its photos? This cannot be undone.`)) return;
    try {
      await galleryAPI.delete(album._id);
      toast.success('Album deleted');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const toggleActive = async (album) => {
    try {
      await galleryAPI.update(album._id, {
        ...album,
        eventDate: album.eventDate ? album.eventDate.slice(0, 10) : '',
        isActive: !album.isActive,
      });
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-3">
        <h1 className="font-display text-3xl text-warmIvory">Event Gallery</h1>
        <button onClick={openCreate} className="btn-primary text-sm">
          New Album
        </button>
      </div>
      <p className="text-warmIvory/60 text-sm mb-8 max-w-2xl">
        Create an album for each event, add a title and short description, and upload photos. Published albums
        appear on the public Gallery page right away. The California Bridal &amp; Wedding Expo album is built in;
        create an album with the same title to replace it.
      </p>

      {albums.length === 0 ? (
        <div className="bg-roseNoir border border-antiqueGold/20 rounded-lg p-8 text-center text-warmIvory/70">
          No albums yet. Click <strong>New Album</strong> to add your first event.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {albums.map((album) => (
            <div key={album._id} className="bg-roseNoir border border-antiqueGold/20 rounded-lg overflow-hidden">
              <div className="aspect-[16/9] bg-charcoal">
                {album.coverUrl ? (
                  <img src={resolveImageUrl(album.coverUrl)} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-warmIvory/40 text-sm">
                    No photos yet
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-warmIvory font-semibold">{album.title}</h3>
                  {!album.isActive && (
                    <span className="text-xs uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-velvetRed/30 text-warmIvory shrink-0">
                      Hidden
                    </span>
                  )}
                </div>
                <p className="text-warmIvory/50 text-sm">
                  {album.category} · {album.photos.length} photos
                </p>
                <div className="flex gap-4 mt-3 text-sm">
                  <button onClick={() => openEdit(album)} className="text-antiqueGold hover:underline">
                    Edit
                  </button>
                  <button onClick={() => toggleActive(album)} className="text-warmIvory/70 hover:underline">
                    {album.isActive ? 'Hide' : 'Show'}
                  </button>
                  <button onClick={() => handleDelete(album)} className="text-velvetRed hover:underline">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-charcoal/80" onClick={() => !uploading && setEditing(null)} />
          <div className="relative bg-roseNoir border border-antiqueGold/30 rounded-lg p-6 max-w-2xl w-full max-h-[92vh] overflow-y-auto">
            <h2 className="font-display text-xl text-warmIvory mb-4">
              {editing === 'new' ? 'New Album' : 'Edit Album'}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="label-luxury text-warmIvory/70">Event title</label>
                <input
                  className={FIELD}
                  value={form.title}
                  placeholder="e.g. Smith Wedding Reception"
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-luxury text-warmIvory/70">Category</label>
                  <select
                    className={FIELD}
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {GALLERY_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-luxury text-warmIvory/70">Event date (optional)</label>
                  <input
                    type="date"
                    className={FIELD}
                    value={form.eventDate}
                    onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="label-luxury text-warmIvory/70">Short description</label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  className={FIELD}
                  value={form.description}
                  placeholder="One or two sentences about the event."
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div>
                <label className="label-luxury text-warmIvory/70">
                  Photos ({form.photos.length}) — click a photo to make it the album cover
                </label>
                <input
                  ref={fileRef}
                  type="file"
                  accept={ALLOWED.join(',')}
                  multiple
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                  disabled={Boolean(uploading)}
                />
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-2">
                  {form.photos.map((p, i) => (
                    <div key={`${p.url}-${i}`} className="relative">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, coverUrl: p.url })}
                        className={`block w-full rounded overflow-hidden border-2 ${
                          form.coverUrl === p.url ? 'border-antiqueGold' : 'border-transparent'
                        }`}
                        aria-label="Use as album cover"
                      >
                        <img
                          src={resolveImageUrl(p.url)}
                          alt=""
                          className="w-full aspect-square object-cover"
                        />
                      </button>
                      {form.coverUrl === p.url && (
                        <span className="absolute bottom-1 left-1 bg-antiqueGold text-charcoal text-[10px] font-bold px-1.5 rounded">
                          COVER
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removePhoto(i)}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-velvetRed text-white rounded-full text-xs"
                        aria-label="Remove photo"
                      >
                        x
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={Boolean(uploading)}
                  className="mt-3 px-4 py-2 border border-dashed border-antiqueGold/40 rounded text-warmIvory/80 text-sm hover:border-antiqueGold disabled:opacity-50"
                >
                  {uploading || 'Add photos (select as many as you like)'}
                </button>
                <p className="text-warmIvory/45 text-xs mt-2">
                  Large photos are automatically resized for fast loading on phones.
                </p>
              </div>

              <label className="flex items-center gap-2 text-warmIvory/70 text-sm">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                />
                Show this album on the public site
              </label>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} disabled={saving || Boolean(uploading)} className="btn-primary text-sm disabled:opacity-50">
                {saving ? 'Saving…' : 'Save album'}
              </button>
              <button
                onClick={() => setEditing(null)}
                disabled={Boolean(uploading)}
                className="btn-secondary text-sm !text-warmIvory"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
