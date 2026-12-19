import type { Metadata } from 'next';
import { Amiri, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ازيك يا حاجه اميره | تحية طيبة',
  description: 'تطبيق بسيط ودافئ مكتوب فيه ازيك يا حاجه اميره مع دعوات طيبة وتمنيات بالصحة والعافية.',
  openGraph: {
    title: 'ازيك يا حاجه اميره | تحية طيبة',
    description: 'تطبيق بسيط ودافئ مكتوب فيه ازيك يا حاجه اميره مع دعوات طيبة وتمنيات بالصحة والعافية.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ازيك يا حاجه اميره | تحية طيبة',
    description: 'تطبيق بسيط ودافئ مكتوب فيه ازيك يا حاجه اميره مع دعوات طيبة وتمنيات بالصحة والعافية.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${amiri.variable} ${ibmArabic.variable}`}
    >
      <body
        suppressHydrationWarning
        className={`${ibmArabic.className} bg-[#FBF9F5] text-[#1C1917] antialiased selection:bg-[#1F4E3D]/15 selection:text-[#1F4E3D]`}
      >
        {children}
      </body>
    </html>
  );
}
