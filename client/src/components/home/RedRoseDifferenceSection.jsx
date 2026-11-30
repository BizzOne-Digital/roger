import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionTypography';

const DIFFERENCES = [
  {
    title: 'Professional DSLR Photography',
    text: 'Sharp, flattering portraits from a real camera, not a phone on a stand.',
  },
  {
    title: 'Studio-Quality Lighting',
    text: 'Every guest looks their best, whether the room is bright, dim, or somewhere in between.',
  },
  {
    title: 'Personalized Print Designs',
    text: 'Photo strips and prints designed around your event, names, date, and style.',
  },
  {
    title: 'Onsite Photo Printing',
    text: 'Guests leave with a keepsake in hand within moments of the shot.',
  },
  {
    title: 'Beautiful Backdrop Selections',
    text: 'Choose a backdrop that suits your venue and your celebration.',
  },
  {
    title: 'Fun, Exciting Props',
    text: 'A prop selection that gets everyone, shy guests included, into the fun.',
  },
  {
    title: 'Unlimited Photo Sessions',
    text: 'No counting shots. Guests can come back as many times as they like.',
  },
  {
    title: 'Professional Setup & Attentive Service',
    text: 'We set up, keep things running smoothly, and help your guests on-site.',
  },
  {
    title: 'Optional Enhancements & Keepsakes',
    text: 'Add-ons and personalized keepsakes to make the experience your own.',
  },
];

export default function RedRoseDifferenceSection({ className = '' }) {
  return (
    <section
      className={`section-padding bg-softBlush border-t border-antiqueGold/15 ${className}`}
      aria-labelledby="red-rose-difference-title"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="The Red Rose Difference"
          title={<span id="red-rose-difference-title">More Than a Photo Booth Rental</span>}
          subtitle="Every Red Rose experience is designed to look great, feel effortless, and give your guests something to take home."
          className="mb-10 md:mb-12"
        />

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {DIFFERENCES.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              className="flex gap-3 bg-warmIvory border border-antiqueGold/25 rounded-lg p-5"
            >
              <span className="text-antiqueGold text-lg leading-6 shrink-0" aria-hidden="true">
                ✦
              </span>
              <div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-charcoal leading-snug">
                  {item.title}
                </h3>
                <p className="text-body-muted text-sm md:text-base mt-1">{item.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="max-w-3xl mx-auto mt-12 md:mt-14 text-center">
          <p className="font-display text-xl md:text-2xl font-semibold text-charcoal mb-2">
            Owner-operated, from first question to final print.
          </p>
          <p className="text-body-muted text-base md:text-lg">
            Red Rose is owned and operated by Roger, so you talk with the person behind your experience. Tell us
            about your celebration and we will help you find the right fit, with no pressure and no obligation.
          </p>
        </div>
      </div>
    </section>
  );
}
