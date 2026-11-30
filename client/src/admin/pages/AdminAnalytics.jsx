import { useCallback, useEffect, useState } from 'react';
import { analyticsAPI } from '../../api/client';
import { LoadingSpinner } from '../../components/ui/Shared';
import toast from 'react-hot-toast';

const EVENT_LABELS = {
  cta_register_inquire: 'Register & Inquire clicks',
  cta_claim_special: 'Claim Your Red Rose Special clicks',
  cta_book_event: 'Book Your Event clicks',
  phone_click: 'Phone number clicks',
  email_click: 'Email clicks',
  gallery_album_open: 'Gallery albums opened',
};

const PLACEMENT_LABELS = {
  header: 'Header button',
  footer: 'Footer button',
  'mobile-menu': 'Mobile menu',
  'home-hero': 'Homepage top',
  'home-special': 'Homepage Red Rose Special',
  'pricing-special': 'Pricing page Red Rose Special',
  'home-bottom-chooser': 'Homepage bottom',
  'pricing-top': 'Pricing page top',
  'pricing-bottom-chooser': 'Pricing page bottom',
  'services-chooser': 'Services page',
  engagement: 'Engagement page',
  contact: 'Contact page',
  gallery: 'Gallery page',
  'gallery-album': 'Gallery album page',
};

const PAGE_LABELS = {
  '/': 'Homepage',
  '/pricing': 'Pricing',
  '/services': 'Services',
  '/gallery': 'Gallery',
  '/contact': 'Contact',
  '/booking': 'Booking',
};

const pct = (part, whole) => (whole ? Math.round((part / whole) * 1000) / 10 : 0);

export default function AdminAnalytics() {
  const [days, setDays] = useState(30);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    analyticsAPI
      .getSummary({ days })
      .then(({ data }) => setSummary(data.summary))
      .catch(() => toast.error('Failed to load analytics'))
      .finally(() => setLoading(false));
  }, [days]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading && !summary) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="font-display text-3xl text-warmIvory">Site Analytics</h1>
        <label className="flex items-center gap-2 text-warmIvory/70 text-sm">
          Period
          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="input-luxury bg-charcoal/50 text-warmIvory border-antiqueGold/20 py-2"
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>
        </label>
      </div>

      <p className="text-warmIvory/60 text-sm mb-6 max-w-2xl">
        Private visitor stats for your site — not shown to the public. Referrer data depends on the visitor&apos;s
        browser; direct visits often appear as blank or your own domain.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <div className="bg-roseNoir border border-antiqueGold/20 rounded-lg p-6">
          <p className="text-warmIvory/50 text-sm">Page views</p>
          <p className="text-3xl font-bold text-antiqueGold mt-2">{summary?.totalPageViews ?? 0}</p>
        </div>
        <div className="bg-roseNoir border border-antiqueGold/20 rounded-lg p-6">
          <p className="text-warmIvory/50 text-sm">Estimated sessions</p>
          <p className="text-3xl font-bold text-champagneGold mt-2">{summary?.uniqueSessions ?? 0}</p>
        </div>
      </div>

      <div className="bg-roseNoir border border-antiqueGold/20 rounded-lg p-6 mb-10">
        <h2 className="font-display text-xl text-warmIvory mb-1">Inquiries and bookings: what visitors click</h2>
        <p className="text-warmIvory/50 text-sm mb-4">
          Counts button clicks on this site. A click on Register &amp; Inquire or Book Your Event means the
          visitor was sent to the BoothBook form; completed forms and bookings are shown in BoothBook.
        </p>
        {summary?.events?.length ? (
          <ul className="space-y-2 text-sm">
            {summary.events.map((row) => (
              <li key={row.name} className="flex justify-between gap-4 text-warmIvory/80">
                <span>{EVENT_LABELS[row.name] || row.name}</span>
                <span className="text-antiqueGold font-semibold shrink-0">
                  {row.clicks}
                  {summary.uniqueSessions ? (
                    <span className="text-warmIvory/50 font-normal">
                      {' '}
                      ({row.sessions} visitors, {pct(row.sessions, summary.uniqueSessions)}% of sessions)
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-warmIvory/50 text-sm">No button clicks recorded yet.</p>
        )}

        {summary?.eventPlacements?.length ? (
          <>
            <h3 className="text-warmIvory text-sm font-semibold mt-6 mb-2">Which button placements work</h3>
            <ul className="space-y-1.5 text-sm">
              {summary.eventPlacements.map((row) => (
                <li key={`${row.name}-${row.label}`} className="flex justify-between gap-4 text-warmIvory/70">
                  <span className="truncate">
                    {EVENT_LABELS[row.name]?.replace(' clicks', '') || row.name}
                    {' — '}
                    {PLACEMENT_LABELS[row.label] || row.label || 'Unknown'}
                  </span>
                  <span className="text-antiqueGold font-semibold shrink-0">{row.clicks}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>

      <div className="bg-roseNoir border border-antiqueGold/20 rounded-lg p-6 mb-10">
        <h2 className="font-display text-xl text-warmIvory mb-1">Where visitors look</h2>
        <p className="text-warmIvory/50 text-sm mb-4">
          Key pages visited. If many visitors view Pricing or Services but few click a button, the page may need a
          clearer next step.
        </p>
        {summary?.keyPages?.length ? (
          <ul className="space-y-2 text-sm">
            {summary.keyPages.map((row) => (
              <li key={row.path} className="flex justify-between gap-4 text-warmIvory/80">
                <span>{PAGE_LABELS[row.path] || row.path}</span>
                <span className="text-antiqueGold font-semibold shrink-0">
                  {row.views} views · {row.sessions} visitors
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-warmIvory/50 text-sm">No page data yet.</p>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-roseNoir border border-antiqueGold/20 rounded-lg p-6">
          <h2 className="font-display text-xl text-warmIvory mb-4">Top pages</h2>
          {summary?.topPages?.length ? (
            <ul className="space-y-2 text-sm">
              {summary.topPages.map((row) => (
                <li key={row.path} className="flex justify-between gap-4 text-warmIvory/80">
                  <span className="truncate">{row.path}</span>
                  <span className="text-antiqueGold font-semibold shrink-0">{row.views}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-warmIvory/50 text-sm">No data yet — browse the public site to collect views.</p>
          )}
        </div>

        <div className="bg-roseNoir border border-antiqueGold/20 rounded-lg p-6">
          <h2 className="font-display text-xl text-warmIvory mb-4">Top referrers</h2>
          {summary?.topReferrers?.length ? (
            <ul className="space-y-2 text-sm">
              {summary.topReferrers.map((row) => (
                <li key={row.source} className="flex justify-between gap-4 text-warmIvory/80">
                  <span className="truncate">{row.source}</span>
                  <span className="text-antiqueGold font-semibold shrink-0">{row.views}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-warmIvory/50 text-sm">No external referrers recorded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
