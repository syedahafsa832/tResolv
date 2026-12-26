import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import EarlyAccessForm from '@/components/EarlyAccessForm';
import { buildMetadata } from '@/lib/seo';
import { API_URL } from '@/lib/offer';

export const metadata = buildMetadata({
  title: 'Apply for early access | tResolv',
  description: 'Apply to have Luna, the AI customer support employee for Shopify stores, set up with founder help.',
  path: '/early-access',
});

export default function EarlyAccessPage() {
  return (
    <>
      <Nav />
      <main className="interview-page">
        <div className="wrap ea">
          <div>
            <h1>Hire Luna, with our help.</h1>
            <p>We&apos;re onboarding our first stores one at a time. Tell us about yours and the founder will help you set it up.</p>
            <ul>
              <li>We help you connect Shopify and forward your support email</li>
              <li>You review Luna&apos;s first replies before anything is sent</li>
              <li>Holiday plan: $9 a month, 50 AI-assisted conversations</li>
              <li>Applying costs nothing and charges nothing</li>
            </ul>
          </div>
          <EarlyAccessForm apiUrl={API_URL} />
        </div>
      </main>
      <Footer />
    </>
  );
}
