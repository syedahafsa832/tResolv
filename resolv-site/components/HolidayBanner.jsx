'use client';

import { useEffect, useRef, useState } from 'react';

const KEY = 'holiday_banner_dismissed';

export default function HolidayBanner() {
  const [dismissed, setDismissed] = useState(true);
  const ref = useRef(null);

  useEffect(() => {
    setDismissed(sessionStorage.getItem(KEY) === '1');
  }, []);

  // The fixed nav sits below the banner using --banner-h.
  useEffect(() => {
    const sync = () => {
      const h = dismissed ? 0 : ref.current?.offsetHeight || 0;
      document.documentElement.style.setProperty('--banner-h', `${h}px`);
    };
    sync();
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('resize', sync);
      document.documentElement.style.setProperty('--banner-h', '0px');
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className="holiday-banner" ref={ref} role="region" aria-label="Holiday offer">
      <a href="https://app.tresolv.online/upgrade">The Holiday Hiring Event — Hire Luna for $9/month.</a>
      <button
        type="button"
        aria-label="Dismiss holiday offer banner"
        onClick={() => { sessionStorage.setItem(KEY, '1'); setDismissed(true); }}
      >
        ×
      </button>
    </div>
  );
}
