'use client';

import { useState } from 'react';
import LunaDesk from '@/components/LunaDesk';
import OfferCard from '@/components/OfferCard';

// "Job interview" hero. Swap back to the original with NEXT_PUBLIC_HIRE_HERO=false.
export default function HireHero({ offer }) {
  const [started, setStarted] = useState(false);

  return (
    <section className="hire-hero">
      <div className="hire-confetti" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => <i key={i} />)}
      </div>
      <div className="wrap hire-grid">
        <div className="hire-copy">
          <h1>Your next employee is waiting for an interview.</h1>
          <p className="hire-sub">Give Luna your store. Ask her what your customers ask. See if you&apos;d hire her.</p>

          {/* A plain GET form, so it also works before JavaScript loads. */}
          <form className="hire-form" action="/interview" method="get" onSubmit={() => setStarted(true)}>
            <label htmlFor="hire-url" className="sr-only">Your store URL</label>
            <input id="hire-url" name="url" type="text" inputMode="url" autoComplete="url" required placeholder="yourstore.com" />
            <button type="submit">Interview Luna for free</button>
          </form>
          <p className="hire-assurance">10 free questions · No signup · No installation</p>
          <p className="hire-control">She handles the questions. You stay in control.</p>
        </div>

        <div className="hire-stage">
          <LunaDesk started={started} />
          {offer?.available && <OfferCard offer={offer} />}
        </div>
      </div>
    </section>
  );
}
