import { useEffect, useState } from 'react';
import { googleReviewsAPI } from '../../api/client';
import { BUSINESS } from '../../utils/constants';

function Stars({ rating }) {
  return (
    <span className="text-antiqueGold" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(Math.round(rating))}
      <span className="text-charcoal/20">{'★'.repeat(5 - Math.round(rating))}</span>
    </span>
  );
}

/** Latest reviews from the Google Business Profile. Hides itself when not configured or empty. */
export default function GoogleReviewsSection() {
  const [data, setData] = useState(null);

  useEffect(() => {
    googleReviewsAPI
      .get()
      .then(({ data: d }) => setData(d))
      .catch(() => {});
  }, []);

  if (!data?.configured || !data.reviews?.length) return null;

  return (
    <div className="mb-14">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-charcoal mb-2">
          Latest Google Reviews
        </h2>
        {data.rating && (
          <p className="text-body-muted">
            <Stars rating={data.rating} /> {data.rating.toFixed(1)}
            {data.total ? ` from ${data.total} Google reviews` : ''}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {data.reviews.map((r, i) => (
          <figure
            key={`${r.author}-${i}`}
            className="h-full flex flex-col rounded-lg border border-antiqueGold/30 bg-white/80 p-6"
          >
            <div className="mb-3">
              <Stars rating={r.rating} />
            </div>
            <blockquote className="text-charcoal/90 leading-relaxed flex-1">
              {r.text || 'Left a rating.'}
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-charcoal">
              {r.author}
              {r.when && <span className="font-normal text-charcoal/60"> · {r.when}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="text-center mt-8">
        <a
          href={data.mapsUrl || BUSINESS.googleReviewsViewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex"
        >
          Read All Reviews on Google
        </a>
      </div>
    </div>
  );
}
