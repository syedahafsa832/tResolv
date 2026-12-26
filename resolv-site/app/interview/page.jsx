import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import InterviewRoom from '@/components/InterviewRoom';
import { buildMetadata } from '@/lib/seo';
import { API_URL, getHolidayOffer } from '@/lib/offer';

export const metadata = buildMetadata({
  title: 'Interview Luna: try AI support on your own store | tResolv',
  description: 'Enter your Shopify store address and ask Luna ten questions about your products and policies. Free, no signup.',
  path: '/interview',
});

export default async function InterviewPage({ searchParams }) {
  const params = await searchParams;
  const initialUrl = typeof params?.url === 'string' ? params.url.slice(0, 300) : '';
  const offer = await getHolidayOffer();
  return (
    <>
      <Nav />
      <main className="interview-page">
        <InterviewRoom apiUrl={API_URL} initialUrl={initialUrl} offer={offer} />
      </main>
      <Footer />
    </>
  );
}
