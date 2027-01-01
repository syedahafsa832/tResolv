'use client';

import { useEffect, useRef, useState } from 'react';
import LunaFigure from '@/components/LunaFigure';
import OfferCard from '@/components/OfferCard';
import { HOLIDAY_THEME } from '@/lib/offer';

const STUDY_STEPS = ['Opening your store', 'Reading your policies and FAQs', 'Checking your help centre and products', 'Getting ready for your questions'];
const SITE_ERRORS = ['unreadable', 'bad_url', 'blocked'];

async function post(apiUrl, path, body) {
  let res;
  try {
    res = await fetch(`${apiUrl}/api/v2/preview/${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw { code: 'offline', message: "Luna can't be reached right now. Please try again in a moment." };
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data.detail?.code ? data.detail : { code: 'error', message: 'Something went wrong. Please try again.' };
  return data;
}

function Luna({ mood, status }) {
  return (
    <div className={`iv-luna is-${mood}`}>
      <div className="iv-luna-stage"><LunaFigure /></div>
      <p className="iv-status" role="status"><i aria-hidden="true" />{status}</p>
    </div>
  );
}

// Shows a new answer as if Luna were typing it. Screen readers and visitors who
// prefer reduced motion get the whole text at once.
function Typed({ text, onDone }) {
  const [shown, setShown] = useState(0);
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text.length);
      done.current();
      return undefined;
    }
    const started = performance.now();
    const duration = Math.min(2400, 500 + text.length * 7);
    const t = setInterval(() => {
      const part = (performance.now() - started) / duration;
      setShown(Math.ceil(text.length * Math.min(part, 1)));
      if (part >= 1) {
        clearInterval(t);
        done.current();
      }
    }, 40);
    return () => clearInterval(t);
  }, [text]);
  return (
    <p>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, shown)}<span className="iv-unwritten">{text.slice(shown)}</span></span>
    </p>
  );
}

function Answer({ turn, typing, onTyped }) {
  if (typing) return <div className="iv-a"><Typed text={turn.answer} onDone={onTyped} /></div>;
  return (
    <div className="iv-a">
      <p>{turn.answer}</p>
      {turn.conflict && (
        <p className="iv-note">Your public pages disagree on this, so Luna explained both instead of guessing.</p>
      )}
      {!turn.verified && !turn.conflict && (
        <p className="iv-note">Not verified from your public pages. In a live inbox, a question like this goes to your team.</p>
      )}
      {turn.uses_demo_order && <p className="iv-note">Based on a fictional sample order.</p>}
      {turn.sources.length > 0 && (
        <details className="iv-sources">
          <summary>{turn.sources.length === 1 ? '1 source' : `${turn.sources.length} sources`}</summary>
          <ul>
            {turn.sources.map((s, i) => (
              <li key={i}><a href={s.url} target="_blank" rel="noopener noreferrer nofollow">{s.title}</a></li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export default function InterviewRoom({ apiUrl, initialUrl, offer }) {
  const [url, setUrl] = useState(initialUrl);
  const [session, setSession] = useState(null);
  const [turns, setTurns] = useState([]);
  const [question, setQuestion] = useState('');
  const [pending, setPending] = useState('');
  const [studying, setStudying] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState(null);
  const [showOrder, setShowOrder] = useState(false);
  const [phase, setPhase] = useState(''); // '', 'typing' or 'done', after an answer arrives
  const autoStarted = useRef(false);
  const end = useRef(null);

  const start = async (address) => {
    setStudying(true);
    setStep(0);
    setError(null);
    try {
      setSession(await post(apiUrl, 'sessions', { url: address }));
      setTurns([]);
    } catch (e) {
      setError(e);
    } finally {
      setStudying(false);
    }
  };

  useEffect(() => {
    if (initialUrl && !autoStarted.current) {
      autoStarted.current = true;
      start(initialUrl);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!studying) return undefined;
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STUDY_STEPS.length - 1)), 3500);
    return () => clearInterval(t);
  }, [studying]);

  useEffect(() => {
    if (turns.length || pending) end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [turns.length, pending]);

  useEffect(() => {
    if (phase !== 'done') return undefined;
    const t = setTimeout(() => setPhase(''), 1800);
    return () => clearTimeout(t);
  }, [phase]);

  const ask = async (text) => {
    if (!text.trim() || pending) return;
    setPending(text);
    setPhase('');
    setError(null);
    try {
      const answer = await post(apiUrl, 'ask', {
        token: session.token,
        question: text,
        // Lets Luna follow "and during a sale?". The server trims and distrusts it.
        history: turns.slice(-3).map((t) => ({ question: t.question, answer: t.answer })),
      });
      setPhase('typing');
      setTurns((t) => [...t, { question: text, ...answer }]);
      setSession((s) => ({ ...s, questions_left: answer.questions_left }));
      setQuestion('');
    } catch (e) {
      setError(e);
    } finally {
      setPending('');
    }
  };

  const finished = Boolean(session) && (session.questions_left <= 0 || error?.code === 'done');
  // The next-step buttons sit under a long log: bring them into view.
  useEffect(() => {
    if (finished) document.querySelector('.iv-next')?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [finished, turns.length]);
  const limited = error?.code === 'limit';
  const expired = error?.code === 'expired';
  const badSite = !session && SITE_ERRORS.includes(error?.code);
  const last = turns[turns.length - 1];
  const order = session?.demo_orders?.[0];
  const left = session?.questions_left ?? 10;
  const suggestions = Array.isArray(session?.suggested_questions)
    ? session.suggested_questions.filter((q) => typeof q === 'string' && q.length <= 400 && !turns.some((t) => t.question === q)).slice(0, 5)
    : [];

  let mood = 'idle';
  let status = 'Waiting for your store';
  if (studying) { mood = 'studying'; status = 'Studying your store'; }
  else if (limited) { mood = 'unsure'; status = 'Interview slots are full'; }
  else if (badSite) { mood = 'unsure'; status = "Couldn't read that site"; }
  else if (pending) { mood = 'thinking'; status = 'Thinking'; }
  else if (phase === 'typing') { mood = 'typing'; status = 'Typing'; }
  else if (finished) { mood = 'happy'; status = 'Interview complete'; }
  else if (question.trim()) { mood = 'listening'; status = 'Listening'; }
  else if (phase === 'done' && last?.verified) { mood = 'done'; status = 'Answered'; }
  else if (last?.conflict) { mood = 'done'; status = 'Found two different policies'; }
  else if (last && !last.verified) { mood = 'unsure'; status = 'Missing information'; }
  else if (session) { mood = 'ready'; status = 'Ready for your questions'; }

  const offerBlock = (
    <div className="iv-next">
      <h2>{finished ? "That's the interview. Would you hire her?" : 'Seen enough? Hire her.'}</h2>
      <p>Start with a 14-day free trial: 25 AI replies, no credit card, no automatic charges.</p>
      <div className="iv-next-actions">
        <a className="iv-primary" href="https://app.tresolv.online/signup">Start free trial</a>
        <a className="iv-secondary" href="/early-access">Apply for early access</a>
      </div>
      {HOLIDAY_THEME && <OfferCard offer={offer} />}
    </div>
  );

  return (
    <div className="wrap iv">
      <aside className="iv-side">
        <Luna mood={mood} status={status} />
        {session ? (
          <div className="iv-store">
            <p className="iv-store-name">{session.store}</p>
            <a href={`https://${session.store}`} target="_blank" rel="noopener noreferrer nofollow">Visit website ↗</a>
            <div className="iv-meter" aria-label={`${left} of 10 questions left`}>
              {Array.from({ length: 10 }, (_, i) => <i key={i} className={i < left ? 'on' : ''} />)}
            </div>
            <p className="iv-muted">{left} of 10 questions left</p>
            <details className="iv-sources">
              <summary>Luna studied {session.pages.length} {session.pages.length === 1 ? 'page' : 'pages and articles'}</summary>
              <ul className="iv-studied">
                {session.pages.map((p) => (
                  <li key={p.id}><a href={p.url} target="_blank" rel="noopener noreferrer nofollow">{p.title}</a></li>
                ))}
              </ul>
            </details>
          </div>
        ) : (
          <p className="iv-muted iv-side-note">Public pages only. No signup and no access to your Shopify data.</p>
        )}
      </aside>

      <section className="iv-main" aria-label="Interview">
        {!session && !studying && !limited && (
          <div className="iv-intro">
            <h1>Interview Luna</h1>
            <p>Enter your store address. Luna reads your public policies, FAQs, help centre and products, then answers ten of your questions.</p>
            <form className="hire-form" onSubmit={(e) => { e.preventDefault(); start(url); }}>
              <label htmlFor="interview-url" className="sr-only">Your store URL</label>
              <input id="interview-url" type="text" inputMode="url" required placeholder="yourstore.com" value={url} onChange={(e) => setUrl(e.target.value)} />
              <button type="submit">Start interview <span aria-hidden="true">→</span></button>
            </form>
            {error && <p className="iv-alert" role="alert">{error.message}</p>}
          </div>
        )}

        {studying && (
          <div className="iv-intro">
            <h1>Luna is studying your store</h1>
            <p>This usually takes under a minute.</p>
            <ol className="iv-steps">
              {STUDY_STEPS.map((s, i) => <li key={s} className={i < step ? 'done' : i === step ? 'now' : ''}>{s}</li>)}
            </ol>
          </div>
        )}

        {limited && (
          <div className="iv-intro">
            <h1>Luna&apos;s interview slots are full</h1>
            <p>We cap free interviews so the service stays affordable. You can still watch Luna work on a sample store.</p>
            <div className="iv-next-actions">
              <a className="iv-primary" href="/#scenario-explorer">See the sample store demo</a>
              <a className="iv-secondary" href="/early-access">Apply for early access</a>
            </div>
          </div>
        )}

        {session && !limited && (
          <>
            <div className="iv-log" aria-live="polite">
              <div className="iv-a">
                <p>Hi, I&apos;m Luna. I&apos;ve read your public pages. Ask me what your customers usually ask.</p>
              </div>
              {turns.map((t, i) => (
                <div className="iv-turn" key={i}>
                  <p className="iv-q">{t.question}</p>
                  <Answer turn={t} typing={phase === 'typing' && i === turns.length - 1} onTyped={() => setPhase('done')} />
                </div>
              ))}
              {pending && (
                <div className="iv-turn">
                  <p className="iv-q">{pending}</p>
                  <div className="iv-a iv-typing" aria-label="Luna is thinking"><i /><i /><i /></div>
                </div>
              )}
              <div ref={end} />
            </div>

            {error && !['done', 'expired'].includes(error.code) && <p className="iv-alert" role="alert">{error.message}</p>}
            {expired && (
              <p className="iv-alert" role="alert">
                {error.message} <button type="button" onClick={() => { setSession(null); setError(null); setTurns([]); setPhase(''); }}>Start again</button>
              </p>
            )}

            {!finished && !expired && (
              <div className="iv-composer">
                <div className="iv-chips">
                  {suggestions.map((s) => <button key={s} type="button" disabled={Boolean(pending)} onClick={() => ask(s)}>{s}</button>)}
                  {order && <button type="button" className="is-order" aria-expanded={showOrder} onClick={() => setShowOrder((v) => !v)}>Try a sample order</button>}
                </div>
                {showOrder && order && (
                  <div className="iv-order">
                    <span>Fictional sample order</span>
                    <p><strong>Order {order.number}</strong> · {order.summary}</p>
                    <button type="button" disabled={Boolean(pending)} onClick={() => { setShowOrder(false); ask(`Where is order ${order.number}?`); }}>
                      Ask “Where is order {order.number}?”
                    </button>
                  </div>
                )}
                <form className="iv-input" onSubmit={(e) => { e.preventDefault(); ask(question); }}>
                  <label htmlFor="interview-question" className="sr-only">Your question</label>
                  <input id="interview-question" maxLength={400} required autoComplete="off" placeholder="Type a question…" value={question} onChange={(e) => setQuestion(e.target.value)} />
                  <button type="submit" disabled={Boolean(pending)}>Ask</button>
                </form>
              </div>
            )}

            {(finished || turns.length >= 3) && offerBlock}
          </>
        )}
      </section>
    </div>
  );
}
