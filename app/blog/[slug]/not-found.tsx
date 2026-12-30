import Link from 'next/link';
import '@/styles/pages/blog-detail.css';
import { Footer, Header } from '@/components/common';

export default function BlogPostNotFound() {
  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section className="page-hero bd-hero bd-notfound-hero">
          <div className="container">
            <div className="page-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog">Blog</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Not Found</span>
              </nav>

              <span className="eyebrow">404 · Guide Unavailable</span>
              <h1>Article not found</h1>
              <p>
                We couldn&apos;t find the London workplace guide you were
                looking for. It may have been moved, renamed, or the web
                address may contain a typo.
              </p>

              <div className="bd-notfound-actions">
                <Link href="/blog" className="btn btn--primary">
                  <span>Browse All Articles</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5"
                      stroke="currentColor"
                      strokeWidth="1.275"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <Link href="/contactus/" className="btn btn--outline">
                  <span>Get a Free Quote</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5"
                      stroke="currentColor"
                      strokeWidth="1.275"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
