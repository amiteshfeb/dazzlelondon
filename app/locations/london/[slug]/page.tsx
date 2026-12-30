import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocationDetailContent } from '@/components/locations/LocationDetailContent';
import {
  getLocationBySlug,
  LONDON_AREAS_DIRECTORY,
} from '@/data/locations';

export const dynamicParams = false;

export function generateStaticParams() {
  return LONDON_AREAS_DIRECTORY.map((area) => ({ slug: area.slug }));
}

function resolveLondonArea(slug: string) {
  const area = LONDON_AREAS_DIRECTORY.find((item) => item.slug === slug);
  if (!area) return null;
  const directLocation = getLocationBySlug(slug);
  const parentLocation = getLocationBySlug(area.parentDistrictSlug);
  const baseLocation = directLocation ?? parentLocation;
  if (!baseLocation) return null;
  return { area, directLocation, baseLocation };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolveLondonArea(slug);

  if (!resolved) {
    notFound();
  }

  const { area, directLocation, baseLocation } = resolved;
  const title = directLocation
    ? directLocation.metaTitle
    : `Office Cleaning ${area.name} (${area.postcodeHint}) | Dazzle London`;
  const description = directLocation
    ? directLocation.metaDescription
    : `Commercial and office cleaning services in ${area.name} (${area.postcodeHint}), ${area.regionLabel}. Real Living Wage teams, GPS-verified audits, and £10M Public & Staff Liability.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/locations/london/${area.slug}/`,
    },
    openGraph: {
      title: `${title} | Dazzle`,
      description,
      url: `/locations/london/${area.slug}/`,
      images: [
        {
          url: baseLocation.heroImage.src,
          alt: baseLocation.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Dazzle`,
      description,
      images: [baseLocation.heroImage.src],
    },
  };
}

export default async function LondonAreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = resolveLondonArea(slug);

  if (!resolved) {
    notFound();
  }

  const { area, baseLocation, directLocation } = resolved;
  const location = directLocation ?? {
    ...baseLocation,
    slug: area.slug,
    name: area.name,
    regionLabel: area.regionLabel,
    postcodes: area.postcodeHint,
    heroEyebrow: `Local coverage · ${area.name}`,
    heroImage: { ...baseLocation.heroImage, alt: 'Commercial workspace cleaning in London' },
    officeAddress: undefined,
    hq: false,
    summary: `Explore commercial cleaning coverage for workplaces in ${area.name} and the wider ${area.regionLabel} area.`,
    lead: `Request a tailored commercial and office cleaning quote for your premises in ${area.name} (${area.postcodeHint}).`,
    keyAreas: [area.name, area.regionLabel],
    localHighlights: [
      { title: 'Tailored cleaning specifications', description: 'Discuss your premises, opening hours and cleaning needs with our team.' },
      { title: 'Local operational support', description: 'Plan a cleaning schedule and management arrangements to match your workplace.' },
    ],
    faqs: [
      { question: `How do I arrange cleaning in ${area.name}?`, answer: 'Request a quote with your workplace postcode and the services you need.' },
      { question: 'Can I combine several workplace services?', answer: 'Our team can discuss an appropriate cleaning specification and optional workplace services.' },
    ],
  };
  return <LocationDetailContent location={location} parentSlug={baseLocation.slug} areaSlug={area.slug} />;
}
