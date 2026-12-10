import express from 'express';

const router = express.Router();

const CACHE_MS = 6 * 60 * 60 * 1000;
let cache = { at: 0, data: null };

/**
 * GET /api/google-reviews
 * Pulls the latest reviews from the Google Business Profile through the Google Places API (New).
 * Requires env: GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID. Returns configured:false when unset
 * so the website simply hides the section. Google returns at most 5 reviews per request.
 */
router.get('/', async (req, res) => {
  const key = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();
  if (!key || !placeId) {
    return res.json({ success: true, configured: false, reviews: [] });
  }

  if (cache.data && Date.now() - cache.at < CACHE_MS) {
    return res.json(cache.data);
  }

  try {
    const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const response = await fetch(url, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
      },
    });
    if (!response.ok) throw new Error(`Places API ${response.status}`);
    const place = await response.json();

    const reviews = (place.reviews || []).map((r) => ({
      author: r.authorAttribution?.displayName || 'Google user',
      authorUrl: r.authorAttribution?.uri || null,
      photo: r.authorAttribution?.photoUri || null,
      rating: r.rating || 5,
      text: r.text?.text || r.originalText?.text || '',
      when: r.relativePublishTimeDescription || '',
      publishedAt: r.publishTime || null,
    }));

    const data = {
      success: true,
      configured: true,
      rating: place.rating || null,
      total: place.userRatingCount || null,
      mapsUrl: place.googleMapsUri || null,
      reviews,
    };
    cache = { at: Date.now(), data };
    res.json(data);
  } catch (err) {
    console.error('Google reviews fetch failed:', err.message);
    if (cache.data) return res.json(cache.data);
    res.json({ success: true, configured: true, reviews: [], error: true });
  }
});

export default router;
