import GalleryAlbum, { GALLERY_CATEGORIES } from '../models/GalleryAlbum.js';
import AppError from '../utils/AppError.js';
import { deleteStoredUploadsByUrls } from '../services/storedUploadService.js';

const slugify = (text) =>
  String(text || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const cleanPhotos = (photos) =>
  (Array.isArray(photos) ? photos : [])
    .filter((p) => p && typeof p.url === 'string' && p.url.trim())
    .map((p) => ({ url: p.url.trim(), alt: String(p.alt || '').slice(0, 300) }));

const pickFields = (body) => ({
  title: String(body.title || '').trim(),
  category: body.category,
  description: String(body.description || '').slice(0, 1000),
  eventDate: body.eventDate || undefined,
  coverUrl: String(body.coverUrl || '').trim(),
  photos: cleanPhotos(body.photos),
  sortOrder: Number(body.sortOrder) || 0,
  isActive: body.isActive !== false,
});

const validate = (fields) => {
  if (!fields.title) return 'Album title is required.';
  if (!GALLERY_CATEGORIES.includes(fields.category)) return 'Please choose a valid category.';
  return null;
};

/** Public route returns active albums only; the protected /admin/all route (req.admin set) returns every album. */
export const listAlbums = async (req, res, next) => {
  try {
    const filter = req.admin ? {} : { isActive: true };
    const albums = await GalleryAlbum.find(filter).sort({ sortOrder: 1, eventDate: -1, createdAt: -1 });
    res.json({ success: true, albums, categories: GALLERY_CATEGORIES });
  } catch (error) {
    next(error);
  }
};

export const getAlbumBySlug = async (req, res, next) => {
  try {
    const album = await GalleryAlbum.findOne({ slug: req.params.slug, isActive: true });
    if (!album) return next(new AppError('Album not found.', 404));
    res.json({ success: true, album });
  } catch (error) {
    next(error);
  }
};

export const createAlbum = async (req, res, next) => {
  try {
    const fields = pickFields(req.body);
    const problem = validate(fields);
    if (problem) return next(new AppError(problem, 400));

    let slug = slugify(req.body.slug || fields.title);
    if (!slug) return next(new AppError('Could not build a web address from that title.', 400));
    if (await GalleryAlbum.exists({ slug })) slug = `${slug}-${Date.now().toString(36)}`;

    const album = await GalleryAlbum.create({ ...fields, slug });
    res.status(201).json({ success: true, album });
  } catch (error) {
    next(error);
  }
};

export const updateAlbum = async (req, res, next) => {
  try {
    const album = await GalleryAlbum.findById(req.params.id);
    if (!album) return next(new AppError('Album not found.', 404));

    const fields = pickFields(req.body);
    const problem = validate(fields);
    if (problem) return next(new AppError(problem, 400));

    // Photos removed in the editor are no longer referenced: free their stored files.
    const keep = new Set(fields.photos.map((p) => p.url));
    const removed = album.photos.map((p) => p.url).filter((u) => !keep.has(u));

    album.set(fields);
    await album.save();
    await deleteStoredUploadsByUrls(removed);

    res.json({ success: true, album });
  } catch (error) {
    next(error);
  }
};

export const deleteAlbum = async (req, res, next) => {
  try {
    const album = await GalleryAlbum.findByIdAndDelete(req.params.id);
    if (!album) return next(new AppError('Album not found.', 404));
    await deleteStoredUploadsByUrls([album.coverUrl, ...album.photos.map((p) => p.url)]);
    res.json({ success: true, message: 'Album deleted.' });
  } catch (error) {
    next(error);
  }
};
