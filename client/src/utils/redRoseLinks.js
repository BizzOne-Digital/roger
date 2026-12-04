/**
 * Red Rose Special — Registration & Inquiry Form (BoothBook).
 * Used by "Register & Inquire" and "Claim Your Red Rose Special". No payment or contract.
 * Override at build time with VITE_INQUIRY_FORM_URL if the form address ever changes.
 */
export const INQUIRY_FORM_URL =
  import.meta.env.VITE_INQUIRY_FORM_URL?.trim() ||
  'https://redrosephotobooth.boothbook.com/forms/Red';

/**
 * "Claim Your Red Rose Special" form (BoothBook). Separate from the general inquiry form above.
 * Override at build time with VITE_CLAIM_SPECIAL_FORM_URL if the form address changes.
 */
export const CLAIM_SPECIAL_FORM_URL =
  import.meta.env.VITE_CLAIM_SPECIAL_FORM_URL?.trim() ||
  'https://redrosephotobooth.boothbook.com/forms/red-rose-special';
