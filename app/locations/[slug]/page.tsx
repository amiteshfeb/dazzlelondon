import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getLocationBySlug,
  LOCATIONS_CATALOG,
  getLocationHref,
} from '@/data/locations';
import { LocationDetailContent } from '@/components/locations/LocationDetailContent';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATIONS_CATALOG.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: getLocationHref(location.slug),
    },
    openGraph: {
      title: `${location.metaTitle} | Dazzle`,
      description: location.metaDescription,
      url: getLocationHref(location.slug),
      images: [
        {
          url: location.heroImage.src,
          alt: location.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${location.metaTitle} | Dazzle`,
      description: location.metaDescription,
      images: [location.heroImage.src],
    },
  };
}

export default async function LocationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();
  return <LocationDetailContent location={location} />;
}
