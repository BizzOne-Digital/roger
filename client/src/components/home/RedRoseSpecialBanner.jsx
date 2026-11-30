import { motion } from 'framer-motion';
import RosePetals from '../animations/RosePetals';
import { ClaimSpecialCta } from '../cta/CtaButtons';
import { formatPrice } from '../../utils/constants';
import { RED_ROSE_SPECIAL, isRedRoseSpecialActive } from '../../data/redRoseSpecial';

/**
 * Homepage promotional banner for the current Red Rose Special.
 * Hides itself automatically once the offer deadline has passed.
 */
export default function RedRoseSpecialBanner({ placement = 'home-special' }) {
  if (!isRedRoseSpecialActive()) return null;

  const promo = RED_ROSE_SPECIAL;

  return (
    <section
      id="red-rose-special"
      className="relative overflow-hidden section-padding"
      aria-labelledby="red-rose-special-title"
    >
      <div className="absolute inset-0 bg-velvet-gradient" aria-hidden="true" />
      <RosePetals count={4} />
      <div className="absolute inset-0 bg-charcoal/35" aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 gold-line" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 gold-line" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-antiqueGold text-xs sm:text-sm font-bold uppercase tracking-[0.16em] sm:tracking-[0.22em] mb-3">
            {promo.eyebrow}
          </p>
          <h2
            id="red-rose-special-title"
            className="section-heading-light text-3xl md:text-4xl lg:text-5xl"
          >
            {promo.title}
          </h2>
        </div>

        <ul className="grid md:grid-cols-3 gap-5 md:gap-6 items-stretch">
          {promo.packages.map((pkg, i) => (
            <motion.li
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative flex flex-col rounded-lg p-6 md:p-7 text-center border ${
                pkg.featured
                  ? 'border-antiqueGold bg-warmIvory text-charcoal shadow-2xl shadow-black/30 md:-translate-y-2'
                  : 'border-antiqueGold/40 bg-roseNoir/70 text-warmIvory'
              }`}
            >
              <p
                className={`text-xs font-bold uppercase tracking-[0.18em] mb-2 ${
                  pkg.featured ? 'text-richRose' : 'text-antiqueGold'
                }`}
              >
                {pkg.tag}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-semibold mb-2">{pkg.name}</h3>
              <p className={`text-sm md:text-base mb-5 ${pkg.featured ? 'text-charcoal/80' : 'text-warmIvory/85'}`}>
                {pkg.description}
              </p>

              <p className={`text-sm ${pkg.featured ? 'text-charcoal/70' : 'text-warmIvory/70'}`}>
                Regular price{' '}
                <span className="line-through decoration-1">{formatPrice(pkg.regular)}</span>
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-antiqueGold">
                Red Rose Special
              </p>
              <p
                className={`font-display text-5xl md:text-6xl font-semibold leading-none my-2 ${
                  pkg.featured ? 'text-richRose' : 'text-champagneGold'
                }`}
              >
                {formatPrice(pkg.special)}
              </p>
              <p
                className={`inline-block mx-auto mt-2 px-3 py-1 rounded-sm text-sm font-bold ${
                  pkg.featured ? 'bg-richRose text-warmIvory' : 'bg-antiqueGold text-charcoal'
                }`}
              >
                Save {formatPrice(pkg.save)}
              </p>

              <p
                className={`mt-auto pt-5 text-sm ${pkg.featured ? 'text-charcoal/80' : 'text-warmIvory/80'}`}
              >
                Promo code:{' '}
                <span
                  className={`font-bold tracking-[0.12em] ${
                    pkg.featured ? 'text-charcoal' : 'text-champagneGold'
                  }`}
                >
                  {pkg.code}
                </span>
              </p>
            </motion.li>
          ))}
        </ul>

        <div className="text-center mt-10 md:mt-12">
          <p className="font-display text-xl md:text-2xl font-semibold text-warmIvory">
            {promo.deadlineLine}
          </p>
          <p className="text-warmIvory/85 text-base md:text-lg mt-2">{promo.retainerLine}</p>

          <ClaimSpecialCta
            placement={placement}
            tone="dark"
            size="lg"
            className="mt-7"
          />
          <p className="mt-3 text-champagneGold font-bold text-sm md:text-base">
            {promo.noCommitmentLine}
          </p>

          <p className="mt-8 text-warmIvory/60 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            {promo.fineprint}
          </p>
        </div>
      </div>
    </section>
  );
}
