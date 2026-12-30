import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogDetailPage from '@/app/blog/[slug]/page';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';

// Permit the existing case-insensitive lookup and branded not-found route.
export const dynamicParams = true;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return {
    title: {
      absolute: post.metaTitle,
    },
    description: post.metaDescription,
    alternates: {
      canonical: `/blogs/${post.slug}/`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `/blogs/${post.slug}/`,
      siteName: 'Dazzle London',
      locale: 'en_GB',
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.heroImage.src,
          alt: post.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.heroImage.src],
    },
  };
}

export default BlogDetailPage;
