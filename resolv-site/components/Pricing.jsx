import Link from 'next/link';
import { tiers } from '@/content/pricing';
import Reveal from '@/components/Reveal';
// `linkToPage`: the homepage summary links through to the full /pricing page.
// With the holiday offer on sale, the homepage shows just the trial and $9
// plan; larger plans stay on /pricing.
export default function Pricing({ linkToPage = false, offer }) {
  const holiday = offer?.available ? offer : null;
  const shown = holiday && linkToPage ? [] : tiers;
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <Reveal as="div" className="eyebrow"><span className="eyebrow-dot" />Pricing</Reveal>
        <Reveal as="h2" className="section-title" delay={80}>Simple monthly pricing.</Reveal>
        <Reveal as="p" className="section-sub" delay={140}>
          Start with a 14-day free trial: 25 AI replies, no credit card, no automatic charges. No setup fees.
        </Reveal>
        <Reveal as="div" className={`price-grid${holiday && linkToPage ? ' price-grid-two' : holiday ? ' price-grid-four' : ''}`} delay={200}>
          {holiday && (
            <div className="price-card price-card-holiday">
              <div className="price-popular">Holiday offer</div>
              <div className="price-tier">Holiday</div>
              <div className="price-name">Hire Luna</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
                <span className="price-amount">${holiday.price_usd}</span>
                <span className="price-per">/month</span>
              </div>
              <p className="price-desc">Join during the offer and keep this price while you stay subscribed.</p>
              <a href="https://app.tresolv.online/upgrade" className="price-btn">Join the holiday offer →</a>
              <ul className="price-features">
                {[`${holiday.conversations} AI-assisted conversations a month`, 'Email and storefront chat', 'Live Shopify order lookup', 'You approve sensitive actions', 'No automatic overage charges'].map((f) => (
                  <li key={f} className="price-feat"><span className="price-check">✓</span>{f}</li>
                ))}
              </ul>
            </div>
          )}
          {holiday && linkToPage && (
            <div className="price-card">
              <div className="price-tier">Free trial</div>
              <div className="price-name">Meet Luna first</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
                <span className="price-amount">$0</span>
                <span className="price-per">for 14 days</span>
              </div>
              <p className="price-desc">No credit card, and nothing is charged when it ends.</p>
              <a href="https://app.tresolv.online/signup" className="price-btn">Start free trial →</a>
              <ul className="price-features">
                {['25 AI replies', 'Gmail + Shopify', 'Human approval before replies and actions'].map((f) => (
                  <li key={f} className="price-feat"><span className="price-check">✓</span>{f}</li>
                ))}
              </ul>
            </div>
          )}
          {shown.map(({ id, tier, kicker, name, desc, price, per, cta, href, plusNote, features, quote, featured, popular }) => (
            <div key={id} className={`price-card${featured ? ' featured' : ''}`}>
              {popular && <div className="price-popular">Most popular</div>}
              <div className="price-tier">{tier}</div>
              <div className="price-kicker">{kicker}</div>
              <div className="price-name">{name}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
                <span className="price-amount">{price}</span>
                <span className="price-per">{per}</span>
              </div>
              <p className="price-desc">{desc}</p>
              <a href={href} target="_blank" rel="noopener" className="price-btn">{cta}</a>
              {plusNote && <p className="price-plus-note">{plusNote}</p>}
              <ul className="price-features">
                {features.map((f) => (
                  <li key={f} className="price-feat">
                    <span className="price-check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <p className="price-quote">"{quote}"</p>
            </div>
          ))}
        </Reveal>
        {linkToPage && (
          <p className="section-sub" style={{ marginTop: 28, maxWidth: 'none' }}>
            <Link href="/pricing" className="inline-link">{holiday ? 'Need more volume? See larger plans →' : 'See full pricing and trial terms →'}</Link>
          </p>
        )}
      </div>
    </section>
  );
}
