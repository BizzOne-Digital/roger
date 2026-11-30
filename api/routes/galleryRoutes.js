import { Router } from 'express';
import {
  listAlbums,
  getAlbumBySlug,
  createAlbum,
  updateAlbum,
  deleteAlbum,
} from '../controllers/galleryController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/', listAlbums);
router.get('/admin/all', protect, listAlbums);
router.get('/slug/:slug', getAlbumBySlug);

router.post('/', protect, createAlbum);
router.put('/:id', protect, updateAlbum);
router.delete('/:id', protect, deleteAlbum);

export default router;
