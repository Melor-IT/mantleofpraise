import { notFound } from 'next/navigation';
import '../../style/globals.css';
import '../../style/main.css';
import { locales, messages } from '../../lib/site';
import SiteShell from '../../components/fix/SiteShell';
import { siteUrl } from '../../lib/site';
import { getDonationQr } from '../../lib/donationQr';
import OrganizationData from '../../components/static/OrganizationData';

export const metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: '/images/logo-mini.png' }
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  const direction = locale === 'fa' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={direction}>
      <body>
        <OrganizationData locale={locale} />
        <SiteShell locale={locale} messages={messages[locale]} donationQr={await getDonationQr()}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
