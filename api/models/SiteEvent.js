import mongoose from 'mongoose';

/** Anonymous conversion events (button clicks, form opens) for the admin analytics funnel. */
const siteEventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 64 },
    label: { type: String, default: '', trim: true, maxlength: 128 },
    path: { type: String, default: '', trim: true, maxlength: 512 },
    sessionId: { type: String, default: '', trim: true, maxlength: 64 },
  },
  { timestamps: true }
);

siteEventSchema.index({ createdAt: -1 });
siteEventSchema.index({ name: 1, createdAt: -1 });

export default mongoose.model('SiteEvent', siteEventSchema);
