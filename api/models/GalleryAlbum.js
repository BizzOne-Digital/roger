import mongoose from 'mongoose';

export const GALLERY_CATEGORIES = [
  'Weddings & Receptions',
  'California Bridal & Wedding Expo',
  'Corporate Events',
  'University & School Celebrations',
  'Birthday Parties',
  'Holiday Celebrations',
  'Special Occasions',
  'Photo Booth Setups & Backdrops',
  'Personalized Prints & Keepsakes',
];

const photoSchema = new mongoose.Schema({
  url: { type: String, required: true },
  alt: { type: String, default: '', maxlength: 300 },
});

const galleryAlbumSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    category: { type: String, required: true, enum: GALLERY_CATEGORIES },
    description: { type: String, default: '', maxlength: 1000 },
    eventDate: { type: Date },
    coverUrl: { type: String, default: '' },
    photos: [photoSchema],
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

galleryAlbumSchema.index({ isActive: 1, sortOrder: 1, createdAt: -1 });

export default mongoose.model('GalleryAlbum', galleryAlbumSchema);
