import { Link } from 'react-router-dom';
import { PhoneIcon, EmailIcon } from '../icons/Icons';
import BrandLogo from '../ui/BrandLogo';
import TheKnotBadge from '../ui/TheKnotBadge';
import { BUSINESS } from '../../utils/constants';
import SocialLinks from '../ui/SocialLinks';
import { RegisterInquireCta } from '../cta/CtaButtons';
import { trackEvent } from '../../utils/trackEvent';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-warmIvory">
      <div className="gold-line" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-14 pb-4 md:pb-5 min-w-0 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="inline-flex items-center mb-4 group" aria-label="Red Rose Photo Booth LLC — Home">
              <BrandLogo size="footer" className="transition-opacity group-hover:opacity-90" />
            </Link>
            <p className="text-body-muted-light text-base">
              Red Rose Photo Booth brings unforgettable photo booth experiences to weddings, corporate events, and celebrations across Sacramento and the Bay Area.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-antiqueGold mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {['About', 'Services', 'Pricing', 'Gallery', 'Shop', 'Booking', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-warmIvory/90 hover:text-antiqueGold transition-colors text-base font-semibold"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-antiqueGold mb-4">Contact</h3>
            <ul className="space-y-3 text-base">
              <li className="flex items-start gap-2 text-warmIvory/90 font-medium">
                <PhoneIcon className="w-4 h-4 text-antiqueGold mt-0.5 shrink-0" />
                <a href={`tel:${BUSINESS.phoneRaw}`} onClick={() => trackEvent('phone_click', 'footer')} className="hover:text-antiqueGold font-semibold">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-warmIvory/90 font-medium">
                <EmailIcon className="w-4 h-4 text-antiqueGold mt-0.5 shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} onClick={() => trackEvent('email_click', 'footer')} className="hover:text-antiqueGold font-semibold break-all">
                  {BUSINESS.email}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-antiqueGold font-semibold hover:text-warmIvory transition-colors"
                >
                  Leave a Google Review →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-antiqueGold mb-4">Owner & Operator</h3>
            <p className="text-warmIvory font-bold text-base mb-2">{BUSINESS.owner}</p>
            <p className="text-body-muted-light mb-4">
              Hours: Mon–Sat 9AM–6PM
            </p>
            <RegisterInquireCta placement="footer" tone="dark" showCaption={false} align="left" className="mb-5" />
            <p className="font-display text-lg font-semibold text-antiqueGold mb-3">Follow Us</p>
            <SocialLinks variant="footer" />
          </div>
        </div>

        <div className="mt-10 md:mt-12 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-warmIvory/75">
            Find us on The Knot
          </p>
          <TheKnotBadge />
        </div>

        <div className="gold-line my-5 md:my-6" />
        <p className="text-center text-warmIvory/70 text-sm md:text-base font-medium pb-1">
          &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. {BUSINESS.serviceArea}.
        </p>
      </div>
    </footer>
  );
}
