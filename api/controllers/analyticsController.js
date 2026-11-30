import PageView from '../models/PageView.js';
import SiteEvent from '../models/SiteEvent.js';
import AppError from '../utils/AppError.js';

const parseReferrerHost = (referrer) => {
  if (!referrer) return '';
  try {
    return new URL(referrer).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

export const recordPageView = async (req, res, next) => {
  try {
    const path = String(req.body.path || '').trim();
    if (!path || !path.startsWith('/')) {
      return next(new AppError('Invalid page path.', 400));
    }

    const referrer = String(req.body.referrer || '').trim().slice(0, 2048);
    const sessionId = String(req.body.sessionId || '').trim().slice(0, 64);
    const userAgent = String(req.headers['user-agent'] || '').slice(0, 512);

    await PageView.create({
      path: path.slice(0, 512),
      referrer,
      referrerHost: parseReferrerHost(referrer),
      sessionId,
      userAgent,
    });

    res.status(201).json({ success: true });
  } catch (error) {
    next(error);
  }
};

const ALLOWED_EVENTS = new Set([
  'cta_register_inquire',
  'cta_book_event',
  'cta_claim_special',
  'phone_click',
  'email_click',
  'gallery_album_open',
]);

export const recordEvent = async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    if (!ALLOWED_EVENTS.has(name)) {
      return next(new AppError('Unknown event.', 400));
    }
    await SiteEvent.create({
      name,
      label: String(req.body.label || '').trim().slice(0, 128),
      path: String(req.body.path || '').trim().slice(0, 512),
      sessionId: String(req.body.sessionId || '').trim().slice(0, 64),
    });
    res.status(201).json({ success: true });
  } catch (error) {
    next(error);
  }
};

export const getAnalyticsSummary = async (req, res, next) => {
  try {
    const days = Math.min(Math.max(parseInt(req.query.days, 10) || 30, 1), 365);
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const match = { createdAt: { $gte: since } };

    const [totals, topPages, topReferrers, uniqueSessions, eventCounts, eventByPlacement, keyPages] =
      await Promise.all([
      PageView.countDocuments(match),
      PageView.aggregate([
        { $match: match },
        { $group: { _id: '$path', views: { $sum: 1 } } },
        { $sort: { views: -1 } },
        { $limit: 12 },
      ]),
      PageView.aggregate([
        { $match: { ...match, referrerHost: { $ne: '' } } },
        { $group: { _id: '$referrerHost', views: { $sum: 1 } } },
        { $sort: { views: -1 } },
        { $limit: 12 },
      ]),
      PageView.distinct('sessionId', { ...match, sessionId: { $ne: '' } }),
      SiteEvent.aggregate([
        { $match: match },
        { $group: { _id: '$name', clicks: { $sum: 1 }, sessions: { $addToSet: '$sessionId' } } },
        { $sort: { clicks: -1 } },
      ]),
      SiteEvent.aggregate([
        { $match: match },
        { $group: { _id: { name: '$name', label: '$label' }, clicks: { $sum: 1 } } },
        { $sort: { clicks: -1 } },
        { $limit: 25 },
      ]),
      PageView.aggregate([
        { $match: { ...match, path: { $in: ['/', '/pricing', '/services', '/gallery', '/contact', '/booking'] } } },
        { $group: { _id: '$path', views: { $sum: 1 }, sessions: { $addToSet: '$sessionId' } } },
      ]),
    ]);

    res.json({
      success: true,
      days,
      summary: {
        totalPageViews: totals,
        uniqueSessions: uniqueSessions.length,
        topPages: topPages.map((row) => ({ path: row._id, views: row.views })),
        topReferrers: topReferrers.map((row) => ({ source: row._id, views: row.views })),
        events: eventCounts.map((row) => ({
          name: row._id,
          clicks: row.clicks,
          sessions: row.sessions.filter(Boolean).length,
        })),
        eventPlacements: eventByPlacement.map((row) => ({
          name: row._id.name,
          label: row._id.label,
          clicks: row.clicks,
        })),
        keyPages: keyPages.map((row) => ({
          path: row._id,
          views: row.views,
          sessions: row.sessions.filter(Boolean).length,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
};
