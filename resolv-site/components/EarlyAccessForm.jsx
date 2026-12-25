'use client';

import { useState } from 'react';

export default function EarlyAccessForm({ apiUrl }) {
  const [state, setState] = useState({ status: 'idle' });

  const submit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    setState({ status: 'sending' });
    try {
      const res = await fetch(`${apiUrl}/api/v2/preview/early-access`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok) return setState({ status: 'sent' });
      const data = await res.json().catch(() => ({}));
      setState({ status: 'error', message: typeof data.detail === 'string' ? data.detail : 'Please check your details and try again.' });
    } catch {
      setState({ status: 'error', message: "We couldn't send that. Please email hello@tresolv.online." });
    }
  };

  if (state.status === 'sent') {
    return (
      <div className="ea-card" role="status">
        <h2>Application received.</h2>
        <p>We&apos;ll read it ourselves and reply by email to arrange your setup. Nothing has been charged.</p>
        <a className="iv-secondary" href="/interview">Interview Luna while you wait</a>
      </div>
    );
  }

  return (
    <form className="ea-card" onSubmit={submit}>
      <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Work email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label>Store address<input name="store_url" required minLength={3} maxLength={300} placeholder="yourstore.com" /></label>
      <label>Support emails per month
        <select name="monthly_tickets" defaultValue="Under 50">
          {['Under 50', '50–100', '100–300', 'Over 300'].map((v) => <option key={v}>{v}</option>)}
        </select>
      </label>
      <label>What takes most of your time? <small>(optional)</small><textarea name="note" rows={3} maxLength={1000} /></label>
      <input className="ea-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state.status === 'error' && <p className="iv-alert" role="alert">{state.message}</p>}
      <button className="iv-primary" type="submit" disabled={state.status === 'sending'}>
        {state.status === 'sending' ? 'Sending…' : 'Apply for early access'}
      </button>
      <p className="ea-fine">No payment details. We use these only to contact you about tResolv. <a href="/privacy">Privacy policy</a></p>
    </form>
  );
}
