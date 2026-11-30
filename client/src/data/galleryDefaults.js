/**
 * Built-in gallery content that ships with the site. Albums created in the admin panel
 * (Admin > Gallery) appear alongside these; an admin album with the same slug replaces the built-in one.
 */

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

const EXPO_PHOTO_COUNT = 24;

const expoPhotos = Array.from({ length: EXPO_PHOTO_COUNT }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  return {
    url: `/expo-gallery/expo-${n}.jpg`,
    alt: `Guests enjoying the Red Rose Photo Booth at the California Bridal & Wedding Expo, photo ${i + 1}`,
  };
});

export const DEFAULT_ALBUMS = [
  {
    _id: 'default-expo',
    slug: 'california-bridal-wedding-expo',
    title: 'California Bridal & Wedding Expo',
    category: 'California Bridal & Wedding Expo',
    description:
      'Big smiles, bold props, and a whole lot of love. See the moments guests created at the Red Rose Photo Booth at the Sacramento expo.',
    eventDate: '2026-11-15',
    coverUrl: expoPhotos[0].url,
    photos: expoPhotos,
    videoUrl: '/expo-highlights.mp4',
    isActive: true,
    isDefault: true,
  },
];

export const EXPO_ALBUM_PATH = '/gallery/california-bridal-wedding-expo';
