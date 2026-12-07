import html from './expectability-html';

export const metadata = {
  title: 'Expectability | A gentle pregnancy tracker for your phone',
  description: 'Exact weeks and days, baby size, weekly notes, appointments with calendar reminders and scans in one private place. Opens from a link on your phone. R299 once, no subscription.',
  alternates: { canonical: '/expectability' },
  openGraph: {
    title: 'Expectability | A gentle pregnancy tracker for your phone',
    description: 'Pay once. Your pregnancy, one gentle page at a time.',
    url: '/expectability',
    images: [{ url: '/images/expectability/card.webp', width: 1200, height: 800 }],
  },
};

const LD = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Expectability: Pregnancy Tracker',
  description: 'A private pregnancy tracker that opens from a link on your phone, with exact weeks and days, baby size, weekly notes, appointments with calendar reminders and a place for scans.',
  brand: { '@type': 'Brand', name: 'Dandelion Creations' },
  offers: { '@type': 'Offer', price: '299', priceCurrency: 'ZAR', availability: 'https://schema.org/InStock', url: 'https://dandelioncreations.co.za/expectability' },
};

export default function ExpectabilityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
