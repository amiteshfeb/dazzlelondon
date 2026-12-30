import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    const industryAliases = [
    ['corporate-multi-site-offices', 'corporate-and-multi-site-cleaning-london'],
    ['embassies-sensitive-environments', 'embassy-cleaning-london'],
    ['technology-ai-companies', 'technology-company-cleaning-london'],
    ['theatres-cinemas-visitor-centres', 'theatres-cinema-cleaning-london'],
    ['gyms-health-clubs', 'gym-health-club-cleaning-london'],
    ['co-working-spaces', 'co-working-cleaning-london'],
    ['education-settings', 'school-and-education-cleaning-london'],
    ];
    const blogAliases = [
      ['retail-cleaning-welcoming-professional-store', 'retail-cleaning-guide'],
      ['how-often-should-office-be-cleaned-london-guide', 'office-cleaning-schedule-london'],
      ['office-cleaning-cost-london-2026-pricing-guide', 'office-cleaning-costs-london'],
    ];
    return [
      { source: '/contact', destination: '/contactus/', permanent: true },
      ...blogAliases.flatMap(([previous, canonical]) => [
        { source: `/blog/${previous}`, destination: `/blogs/${canonical}/`, permanent: true },
        { source: `/blogs/${previous}`, destination: `/blogs/${canonical}/`, permanent: true },
      ]),
      { source: '/blog/:slug', destination: '/blogs/:slug/', permanent: true },
      ...industryAliases.map(([previous, canonical]) => ({
        source: `/industries/${previous}`,
        destination: `/industries/${canonical}/`,
        permanent: true,
      })),
      { source: '/locations/city-of-london', destination: '/locations/london/city-of-london/', permanent: true },
      { source: '/locations/shoreditch', destination: '/locations/london/shoreditch/', permanent: true },
      { source: '/locations/west-end', destination: '/locations/london/west-end/', permanent: true },
      { source: '/locations/canary-wharf', destination: '/locations/london/canary-wharf/', permanent: true },
      { source: '/locations/south-london', destination: '/locations/london/south-london/', permanent: true },
      { source: '/locations/holborn', destination: '/locations/london/holborn/', permanent: true },
      { source: '/locations/kings-cross', destination: '/locations/london/kings-cross-euston/', permanent: true },
      { source: '/locations/stratford', destination: '/locations/london/stratford-olympic-park/', permanent: true },
      { source: '/locations/london/bank', destination: '/locations/london/bank-station/', permanent: true },
      { source: '/locations/london/kings-cross', destination: '/locations/london/kings-cross-euston/', permanent: true },
      { source: '/locations/london/stratford', destination: '/locations/london/stratford-olympic-park/', permanent: true },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
