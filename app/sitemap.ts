import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { CASE_STUDIES } from '@/data/case-studies';
import { INDUSTRIES_CATALOG } from '@/data/industries';
import { LOCATIONS_CATALOG, LONDON_AREAS_DIRECTORY, getLocationHref } from '@/data/locations';
import { SERVICES_CATALOG } from '@/data/services';

/** Canonical launch inventory. Preview remains noindex via the root metadata. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    '/', '/services/', '/industries/', '/locations/', '/contactus/', '/blog/', '/case-studies/',
    ...SERVICES_CATALOG.map((service) => `/services/${service.slug}/`),
    ...INDUSTRIES_CATALOG.map((industry) => `/industries/${industry.slug}/`),
    ...LOCATIONS_CATALOG.map((location) => getLocationHref(location.slug)),
    ...LONDON_AREAS_DIRECTORY.filter((area) => area.slug !== 'crawley-gatwick').map((area) => area.href),
    ...BLOG_POSTS.map((post) => `/blogs/${post.slug}/`),
    ...CASE_STUDIES.map((study) => `/case-studies/${study.slug}/`),
  ]);
  return [...paths].map((path) => ({ url: new URL(path, 'https://dazzle.london').href }));
}
