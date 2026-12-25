import Nav              from '@/components/Nav';
import Hero             from '@/components/Hero';
import ProblemList      from '@/components/ProblemList';
import ProductVideo     from '@/components/ProductVideo';
import ScenarioExplorer from '@/components/ScenarioExplorer';
import SafetyControl    from '@/components/SafetyControl';
import Pricing          from '@/components/Pricing';
import FAQ              from '@/components/FAQ';
import PreCTA           from '@/components/PreCTA';
import Footer           from '@/components/Footer';
import JsonLd           from '@/components/seo/JsonLd';
import { buildMetadata, softwareApplicationSchema, faqPageSchema, organizationSchema, websiteSchema } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { faqs as homepageFaqs } from '@/content/homepageFaqs';
import HireHero         from '@/components/HireHero';
import HolidayBanner    from '@/components/HolidayBanner';
import { getHolidayOffer } from '@/lib/offer';

export const revalidate = 300;
const SHOW_HIRE_HERO = process.env.NEXT_PUBLIC_HIRE_HERO !== 'false';

export const metadata = buildMetadata({
  title: 'tResolv | AI Support Employee for Shopify Brands',
  description:
    'tResolv receives customer support emails through merchant-configured forwarding, prepares replies using Shopify order context, and sends approved replies through a separate Gmail connection with send-only access. Financial actions require merchant approval.',
  path: '/',
});

const schema = [
  softwareApplicationSchema({
    name: SITE.legalName,
    description:
      'AI support employee for Shopify brands. Resolves customer support tickets over email and live chat, with human approval required for every financial action.',
    path: '/',
  }),
  faqPageSchema(homepageFaqs),
  organizationSchema(),
  websiteSchema(),
];

export default async function Home() {
  const offer = await getHolidayOffer();
  return (
    <>
      <JsonLd data={schema} />
      {offer.available && <HolidayBanner />}
      <Nav />
      <main>
        {SHOW_HIRE_HERO ? <HireHero offer={offer} /> : <Hero />}
        <ProblemList />
        <ProductVideo />
        <ScenarioExplorer />
        <SafetyControl />
        <Pricing linkToPage offer={offer} />
        <FAQ linkToPage />
        <PreCTA />
      </main>
      <Footer />
    </>
  );
}
