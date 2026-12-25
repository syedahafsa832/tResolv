import LunaDesk from '@/components/LunaDesk';
import OfferCard from '@/components/OfferCard';
import { HOLIDAY_THEME } from '@/lib/offer';

// "Job interview" hero. Swap back to the original with NEXT_PUBLIC_HIRE_HERO=false;
// turn the seasonal styling and offer off with NEXT_PUBLIC_HOLIDAY_THEME=false.
export default function HireHero({ offer }) {
  return (
    <section className={`hire-hero${HOLIDAY_THEME ? ' is-holiday' : ''}`}>
      <div className="wrap hire-grid">
        <div className="hire-copy">
          <p className="hire-eyebrow">
            {HOLIDAY_THEME ? 'Year-end hiring · ' : ''}AI customer support employee for Shopify stores
          </p>
          <h1>Your next employee is waiting for an interview.</h1>
          <p className="hire-sub">Give Luna your store. Ask her what your customers ask. See if you&apos;d hire her.</p>

          {/* A plain GET form, so it also works before JavaScript loads. */}
          <form className="hire-form" action="/interview" method="get">
            <label htmlFor="hire-url" className="sr-only">Your store URL</label>
            <input id="hire-url" name="url" type="text" inputMode="url" autoComplete="url" required placeholder="yourstore.com" />
            <button type="submit">Interview Luna for free</button>
          </form>
          <ul className="hire-assurance">
            <li>10 free questions</li>
            <li>No signup</li>
            <li>No installation</li>
          </ul>
          <p className="hire-control">She handles the questions. You stay in control.</p>
        </div>

        <div className="hire-stage">
          <LunaDesk />
          {HOLIDAY_THEME && <OfferCard offer={offer} />}
        </div>
      </div>
    </section>
  );
}
