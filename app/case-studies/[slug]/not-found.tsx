import Link from 'next/link';
import { Button, Footer, Header } from '@/components/common';

export default function CaseStudyNotFound() {
  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section
          className="section"
          style={{ paddingTop: '160px', paddingBottom: '120px', textAlign: 'center' }}
        >
          <div className="container">
            <span className="eyebrow">404</span>
            <h1>Case study not found</h1>
            <p style={{ margin: '16px auto 28px', maxWidth: '520px' }}>
              We couldn’t find that client story. Explore our featured London
              office cleaning case studies below.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="primary" href="/case-studies" showArrow>
                View All Case Studies
              </Button>
              <Link href="/" style={{ alignSelf: 'center', textDecoration: 'underline' }}>
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
