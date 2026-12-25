import Link from 'next/link';
import { tiers } from '@/content/pricing';
import Reveal from '@/components/Reveal';
import { HOLIDAY_THEME } from '@/lib/offer';
// `linkToPage`: the homepage links through to the full /pricing page. With the
// holiday theme on, the $9 plan is featured. No purchase button until Shopify
// billing is approved.
export default function Pricing({ linkToPage = false, offer }) {
  const cards = HOLIDAY_THEME
    ? [holidayTier(offer), ...tiers.map((t) => ({ ...t, featured: false }))]
    : tiers;
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <Reveal as="div" className="eyebrow"><span className="eyebrow-dot" />Pricing</Reveal>
        <Reveal as="h2" className="section-title" delay={80}>Simple monthly pricing.</Reveal>
        <Reveal as="p" className="section-sub" delay={140}>
          Start with a 14-day free trial: 25 AI replies, no credit card, no automatic charges. No setup fees.
        </Reveal>
        <Reveal as="div" className={`price-grid${HOLIDAY_THEME ? ' price-grid-four' : ''}`} delay={200}>
          {cards.map(({ id, tier, name, desc, price, per, cta, href, features, featured, badge }) => (
            <div key={id} className={`price-card${featured ? ' price-card-holiday' : ''}`}>
              {badge && <div className="price-popular">{badge}</div>}
              <div className="price-tier">{tier}</div>
              <div className="price-name">{name}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
                <span className="price-amount">{price}</span>
                <span className="price-per">{per}</span>
              </div>
              <p className="price-desc">{desc}</p>
              <a href={href} className="price-btn">{cta}</a>
              <ul className="price-features">
                {features.map((f) => (
                  <li key={f} className="price-feat"><span className="price-check">✓</span>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
        <p className="price-allowance">
          A conversation is one customer case Luna successfully helps with, including up to six AI turns within seven days.
          Spam, duplicates, failed replies and human-only cases don&apos;t count. You&apos;re told at 80% and 100%. At your limit,
          messages keep arriving and new cases go to you: no overage charges and no automatic upgrades.
        </p>
        {linkToPage && (
          <p className="section-sub" style={{ marginTop: 16, maxWidth: 'none' }}>
            <Link href="/pricing" className="inline-link">See full pricing and trial terms →</Link>
          </p>
        )}
      </div>
    </section>
  );
}

function holidayTier(offer) {
  return {
    id: 'holiday',
    tier: 'Holiday',
    name: 'Luna’s first job',
    desc: 'The year-end offer for your first customer conversations.',
    price: '$9',
    per: '/month',
    featured: true,
    badge: 'Year-end offer',
    cta: offer?.available ? 'Join the holiday offer →' : 'Apply for early access →',
    href: offer?.available ? 'https://app.tresolv.online/upgrade' : '/early-access',
    features: [
      '50 AI-assisted conversations a month',
      'Email and storefront chat',
      'Live Shopify order lookup',
      'You approve replies and sensitive actions',
      'No automatic overage charges',
    ],
  };
}
