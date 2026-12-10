import RosePetals from '../animations/RosePetals';
import { InquiryOrBookChooser } from '../cta/CtaButtons';

/** Closing homepage section: two clearly separate paths — ask questions, or reserve the date. */
export default function BookingCTA() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-velvet-gradient" />
      <RosePetals count={5} />
      <div className="absolute inset-0 bg-charcoal/40" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h2 className="section-heading-light text-3xl md:text-4xl lg:text-5xl mb-4">
          Your Event Deserves More Than Ordinary Photos.
        </h2>
        <p className="section-lead-light text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Whether you are just starting to plan or ready to reserve your date, we are here to help.
        </p>
        <InquiryOrBookChooser placement="home-bottom" tone="dark" quote />
      </div>
    </section>
  );
}
