import { usePageMeta } from '../hooks/usePageMeta';
import PageHero from '../components/ui/PageHero';
import ExpoGallerySection from '../components/home/ExpoGallerySection';

export default function GalleryPage() {
  usePageMeta({
    title: 'Gallery',
    description:
      'Photos and video from the Sacramento Bridal & Wedding Expo at the Red Rose Photo Booth.',
  });

  return (
    <>
      <PageHero
        variant="gallery"
        title={<>Caught on Camera at the <span className="text-gradient-gold">Bridal &amp; Wedding Expo</span></>}
        subtitle="Big smiles, bold props, and a whole lot of love from the Sacramento Bridal & Wedding Expo."
      />
      <ExpoGallerySection showHeader={false} />
    </>
  );
}
