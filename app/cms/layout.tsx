import type { Metadata } from 'next';
import '@/styles/pages/cms.css';
import { CmsAuthProvider } from '@/components/cms/AuthProvider';

export const metadata: Metadata = {
  title: 'Blog CMS | Dazzle London',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CmsAuthProvider>
      <div className="cms-shell">{children}</div>
    </CmsAuthProvider>
  );
}
