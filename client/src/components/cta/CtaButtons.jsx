import { Link } from 'react-router-dom';
import { INQUIRY_FORM_URL, CLAIM_SPECIAL_FORM_URL } from '../../utils/redRoseLinks';
import { getBookingLinkHref, isBookingLinkExternal } from '../../utils/booking';
import { trackEvent } from '../../utils/trackEvent';

/**
 * The three Red Rose calls to action. Each renders a button plus its helper line so the
 * difference between an inquiry (no commitment) and a booking (reserves the date) is always clear.
 *
 *  - RegisterInquireCta  -> inquiry form   (no payment, no contract)
 *  - ClaimSpecialCta     -> Red Rose Special form (promo wording; use inside promotional sections)
 *  - BookEventCta        -> existing BoothBook booking flow
 *
 * Props: placement (string for analytics, e.g. "home-hero"), tone ("dark" | "light" background),
 *        variant ("primary" | "secondary"), showCaption, align ("center" | "left"), className.
 */

const CAPTIONS = {
  register: {
    text: 'Planning a wedding or special celebration? Check availability for your event date, explore our packages, ask questions, and receive a free personalized quote.',
    emphasis: 'No payment, contract, or commitment required!',
  },
  quote: {
    text: 'No payment or commitment required to inquire.',
  },
  book: {
    text: 'Ready to celebrate? Select your package and reserve your special event date.',
  },
  claim: {
    text: 'Discover our limited-time savings, check availability, and register your interest today. No obligation to book!',
  },
};

function Caption({ tone, align, children, emphasis }) {
  const base = tone === 'dark' ? 'text-warmIvory/85' : 'text-charcoal/80';
  const strong = tone === 'dark' ? 'text-champagneGold' : 'text-richRose';
  return (
    <p
      className={`mt-3 text-sm md:text-base leading-relaxed max-w-md ${base} ${
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      }`}
    >
      {children}
      {emphasis && (
        <>
          {' '}
          <strong className={`font-bold ${strong}`}>{emphasis}</strong>
        </>
      )}
    </p>
  );
}

function CtaWrap({ align, className, children }) {
  return (
    <div
      className={`flex flex-col ${align === 'center' ? 'items-center' : 'items-start'} ${className}`}
    >
      {children}
    </div>
  );
}

const buttonClass = (variant, size) => {
  const base = variant === 'secondary' ? 'btn-secondary' : 'btn-primary';
  const sizing = size === 'lg' ? '!px-10 !py-4 text-lg' : '';
  return `${base} ${sizing} tracking-[0.12em] uppercase text-center w-full sm:w-auto`.trim();
};

function InquiryLink({ event, label, placement, className, children, href = INQUIRY_FORM_URL }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackEvent(event, placement)}
      data-cta={label}
    >
      {children}
    </a>
  );
}

export function RegisterInquireCta({
  placement = 'unknown',
  tone = 'light',
  variant = 'primary',
  size = 'md',
  showCaption = true,
  align = 'center',
  className = '',
  quote = false,
}) {
  return (
    <CtaWrap align={align} className={className}>
      <InquiryLink
        event="cta_register_inquire"
        label={quote ? 'check-availability-quote' : 'register-inquire'}
        placement={placement}
        className={buttonClass(variant, size)}
      >
        {quote ? 'Check Availability & Get a Free Quote' : 'Register & Inquire'}
      </InquiryLink>
      {showCaption && quote && (
        <Caption tone={tone} align={align}>
          {CAPTIONS.quote.text}
        </Caption>
      )}
      {showCaption && !quote && (
        <Caption tone={tone} align={align} emphasis={CAPTIONS.register.emphasis}>
          {CAPTIONS.register.text}
        </Caption>
      )}
    </CtaWrap>
  );
}

/** Quote-focused inquiry button used on the home, wedding and parties pages. */
export function QuoteCta(props) {
  return <RegisterInquireCta {...props} quote />;
}

export function ClaimSpecialCta({
  placement = 'unknown',
  tone = 'light',
  variant = 'primary',
  size = 'md',
  showCaption = true,
  align = 'center',
  className = '',
}) {
  return (
    <CtaWrap align={align} className={className}>
      <InquiryLink
        href={CLAIM_SPECIAL_FORM_URL}
        event="cta_claim_special"
        label="claim-special"
        placement={placement}
        className={buttonClass(variant, size)}
      >
        Claim Your Red Rose Special
      </InquiryLink>
      {showCaption && (
        <Caption tone={tone} align={align}>
          {CAPTIONS.claim.text}
        </Caption>
      )}
    </CtaWrap>
  );
}

export function BookEventCta({
  placement = 'unknown',
  tone = 'light',
  variant = 'secondary',
  size = 'md',
  showCaption = true,
  align = 'center',
  className = '',
}) {
  const href = getBookingLinkHref();
  const external = isBookingLinkExternal();
  const classes = buttonClass(variant, size);
  const onClick = () => trackEvent('cta_book_event', placement);

  return (
    <CtaWrap align={align} className={className}>
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick}
          data-cta="book-event"
        >
          Book Your Event
        </a>
      ) : (
        <Link to={href} className={classes} onClick={onClick} data-cta="book-event">
          Book Your Event
        </Link>
      )}
      {showCaption && (
        <Caption tone={tone} align={align}>
          {CAPTIONS.book.text}
        </Caption>
      )}
    </CtaWrap>
  );
}

/**
 * Two-path chooser: inquiry first (low commitment), booking second (ready to reserve).
 * Keeps the two paths visibly separate so nobody confuses an inquiry with a booking.
 */
export function InquiryOrBookChooser({
  placement = 'unknown',
  tone = 'light',
  className = '',
  quote = false,
}) {
  const panel = 'border-antiqueGold/30 ' + (tone === 'dark' ? 'bg-roseNoir/50' : 'bg-white/70');
  const heading = tone === 'dark' ? 'text-warmIvory' : 'text-charcoal';
  return (
    <div className={`grid md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto ${className}`}>
      <div className={`rounded-lg border p-6 md:p-7 text-center ${panel}`}>
        <h3 className={`font-display text-xl md:text-2xl font-semibold mb-1 ${heading}`}>
          Still exploring?
        </h3>
        <p className="text-xs font-bold uppercase tracking-[0.18em] mb-4 text-antiqueGold">
          Ask first, decide later
        </p>
        <RegisterInquireCta
          placement={`${placement}-chooser`}
          tone={tone}
          variant="primary"
          quote={quote}
        />
      </div>
      <div className={`rounded-lg border p-6 md:p-7 text-center ${panel}`}>
        <h3 className={`font-display text-xl md:text-2xl font-semibold mb-1 ${heading}`}>
          Ready to reserve?
        </h3>
        <p className="text-xs font-bold uppercase tracking-[0.18em] mb-4 text-antiqueGold">
          Lock in your date
        </p>
        <BookEventCta placement={`${placement}-chooser`} tone={tone} variant="secondary" />
      </div>
    </div>
  );
}
