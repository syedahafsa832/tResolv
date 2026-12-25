'use client';

import { useEffect, useRef, useState } from 'react';
import LunaDesk from '@/components/LunaDesk';
import OfferCard from '@/components/OfferCard';

const SUGGESTED = [
  'How long does shipping take?',
  'What is your return policy?',
  'What do you sell and what does it cost?',
  'Where is order 1051?',
];

async function post(apiUrl, path, body) {
  let res;
  try {
    res = await fetch(`${apiUrl}/api/v2/preview/${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw { code: 'limit', message: "Luna can't be reached right now. You can still try the sample store demo." };
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data.detail?.code ? data.detail : { code: 'error', message: 'Something went wrong. Please try again.' };
  return data;
}

export default function InterviewRoom({ apiUrl, initialUrl, offer }) {
  const [url, setUrl] = useState(initialUrl);
  const [session, setSession] = useState(null);
  const [turns, setTurns] = useState([]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const autoStarted = useRef(false);

  const start = async (address) => {
    setBusy(true);
    setError(null);
    try {
      setSession(await post(apiUrl, 'sessions', { url: address }));
      setTurns([]);
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (initialUrl && !autoStarted.current) {
      autoStarted.current = true;
      start(initialUrl);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const ask = async (text) => {
    if (!text.trim() || busy) return;
    setBusy(true);
    setError(null);
    try {
      const answer = await post(apiUrl, 'ask', { token: session.token, question: text });
      setTurns((t) => [...t, { question: text, ...answer }]);
      setSession((s) => ({ ...s, questions_left: answer.questions_left }));
      setQuestion('');
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };

  const finished = session && (session.questions_left <= 0 || error?.code === 'done');
  const unavailable = error?.code === 'limit';

  return (
    <div className="wrap interview">
      <div className="interview-side">
        <LunaDesk started={Boolean(session) || busy} />
      </div>

      <div className="interview-main">
        <h1>Interview Luna</h1>

        {!session && (
          <>
            <p className="hire-sub">Luna reads up to eight public pages of your store, then answers ten questions. No signup, installation or payment.</p>
            <form className="hire-form" onSubmit={(e) => { e.preventDefault(); start(url); }}>
              <label htmlFor="interview-url" className="sr-only">Your store URL</label>
              <input id="interview-url" type="text" inputMode="url" required placeholder="yourstore.com" value={url} onChange={(e) => setUrl(e.target.value)} />
              <button type="submit" disabled={busy}>{busy ? 'Luna is reading your store…' : 'Interview Luna for free'}</button>
            </form>
          </>
        )}

        {session && (
          <>
            <p className="interview-meta">
              <strong>{session.store}</strong> · {session.questions_left} of 10 questions left
            </p>
            <p className="interview-meta">Luna read: {session.pages.map((p, i) => (
              <span key={p.id}>{i > 0 && ', '}<a href={p.url} target="_blank" rel="noopener noreferrer nofollow">{p.title}</a></span>
            ))}</p>
            <div className="interview-orders">
              <strong>Fictional demo orders for order-tracking questions</strong>
              {session.demo_orders.map((o) => <span key={o.number}>Order {o.number}: {o.summary}</span>)}
              <small>No real customer or order data is used.</small>
            </div>

            <div className="interview-log" aria-live="polite">
              {turns.map((t, i) => (
                <div key={i}>
                  <p className="interview-q">{t.question}</p>
                  <div className="interview-a">
                    <p>{t.answer}</p>
                    {!t.verified && <p className="interview-unverified">Luna couldn&apos;t verify this from your public pages.</p>}
                    {t.uses_demo_order && <p className="interview-unverified">Uses a fictional demo order.</p>}
                    {t.sources.length > 0 && (
                      <p className="interview-sources">Sources: {t.sources.map((s, j) => (
                        <span key={s.url}>{j > 0 && ', '}<a href={s.url} target="_blank" rel="noopener noreferrer nofollow">{s.title}</a></span>
                      ))}</p>
                    )}
                  </div>
                </div>
              ))}
              {busy && <p className="interview-meta">Luna is thinking…</p>}
            </div>

            {!finished && !unavailable && (
              <>
                <div className="interview-chips">
                  {SUGGESTED.map((s) => <button key={s} type="button" disabled={busy} onClick={() => ask(s)}>{s}</button>)}
                </div>
                <form className="hire-form" onSubmit={(e) => { e.preventDefault(); ask(question); }}>
                  <label htmlFor="interview-question" className="sr-only">Your question</label>
                  <input id="interview-question" maxLength={400} required placeholder="Ask what your customers ask" value={question} onChange={(e) => setQuestion(e.target.value)} />
                  <button type="submit" disabled={busy}>Ask Luna</button>
                </form>
              </>
            )}
          </>
        )}

        {error && error.code !== 'done' && <p className="interview-error" role="alert">{error.message}</p>}
        {unavailable && <p><a className="inline-link" href="/#scenario-explorer">Try the sample store demo →</a></p>}

        {(finished || unavailable || turns.length > 0) && (
          <div className="interview-next">
            <h2>{finished ? "That's the interview. Would you hire her?" : 'Like what you hear?'}</h2>
            <a className="btn btn-primary" href="https://app.tresolv.online/signup">Start your free trial</a>
            <p className="interview-meta">14 days, 25 AI replies, no credit card. No automatic charges.</p>
            {offer?.available && <OfferCard offer={offer} />}
          </div>
        )}
      </div>
    </div>
  );
}
