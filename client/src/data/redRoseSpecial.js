/**
 * Red Rose Special — current wedding promotion.
 * Edit prices, codes, and the deadline here; the banner and its expiry update everywhere.
 */

/** Offer ends at the end of Jan 16, 2027 Pacific time (PST = UTC-8). After this the banner hides itself. */
export const RED_ROSE_SPECIAL_ENDS_AT = '2027-01-17T08:00:00Z';
export const RED_ROSE_SPECIAL_DEADLINE_LABEL = 'January 16, 2027';

export const RED_ROSE_SPECIAL = {
  eyebrow: 'Your celebration. Your memories. Your special savings!',
  title: 'Save up to $200 on your wedding photo booth experience',
  packages: [
    {
      id: 'one-rose',
      name: 'One Red Rose',
      tag: 'The Classic',
      description: '4 hours of photo booth entertainment',
      regular: 950,
      special: 800,
      save: 150,
      code: 'REDROSE150',
    },
    {
      id: 'dozen',
      name: 'The Dozen',
      tag: 'Most Popular',
      description: '5 hours of photo booth entertainment',
      regular: 1150,
      special: 1000,
      save: 150,
      code: 'REDROSE150',
      featured: true,
    },
    {
      id: 'bouquet',
      name: 'The Bouquet',
      tag: 'Red Rose VIP',
      description: 'Our premium wedding photo booth experience',
      regular: 1400,
      special: 1200,
      save: 200,
      code: 'VIP200',
    },
  ],
  deadlineLine: `Reserve your event by ${RED_ROSE_SPECIAL_DEADLINE_LABEL} to claim your savings!`,
  retainerLine: 'Secure your event date with a $100 non-refundable retainer.',
  noCommitmentLine: 'No payment or commitment required to inquire.',
  fineprint:
    'Applicable taxes are additional. Promotional offers are subject to availability and package eligibility.',
};

export const isRedRoseSpecialActive = (now = new Date()) =>
  now.getTime() < new Date(RED_ROSE_SPECIAL_ENDS_AT).getTime();
