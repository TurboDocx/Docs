import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { IconCheck, IconThumbDown, IconThumbUp } from '@tabler/icons-react';
import { mailTo } from '@site/src/utils/contact.mjs';

// "Was this page helpful?". The docs keep no feedback of their own: "No" writes an email to the docs team,
// and the answer goes to the site's own analytics when that is switched on (GTM_CONTAINER_ID).
const record = (helpful) => window.dataLayer?.push({ event: 'docs_feedback', helpful });

function Feedback({ page }) {
  const [step, setStep] = useState('ask');
  const [text, setText] = useState('');
  const next = useRef(null);
  useEffect(() => {
    if (step !== 'ask') next.current?.focus();
  }, [step]);

  if (step === 'done') {
    return <p className="dx-feedback-done" role="status" tabIndex={-1} ref={next}><IconCheck size={18} aria-hidden /> {text ? 'Thanks. Send the email that just opened and it reaches the docs team.' : 'Thanks for telling us.'}</p>;
  }
  if (step === 'write') {
    const send = (event) => {
      event.preventDefault();
      window.location.href = mailTo({ subject: 'Docs feedback', body: `Page: ${page}\n\n${text}` });
      setStep('done');
    };
    return (
      <form className="dx-feedback-form" onSubmit={send}>
        <label htmlFor="docs-feedback">What were you looking for?</label>
        <textarea id="docs-feedback" ref={next} rows={3} required maxLength={1500} value={text} onChange={(event) => setText(event.target.value)} />
        <div>
          <button type="submit" className="dx-button dx-button--primary">Send feedback</button>
          <button type="button" className="dx-button dx-button--quiet" onClick={() => { setText(''); setStep('ask'); }}>Cancel</button>
        </div>
      </form>
    );
  }
  const answer = (helpful) => () => {
    record(helpful);
    setStep(helpful ? 'done' : 'write');
  };
  return (
    <>
      <b>Was this page helpful?</b>
      <button type="button" className="dx-button" onClick={answer(true)}><IconThumbUp size={16} aria-hidden /> Yes</button>
      <button type="button" className="dx-button" onClick={answer(false)}><IconThumbDown size={16} aria-hidden /> No</button>
    </>
  );
}

export default function DocItemFooter() {
  const { metadata } = useDoc();
  const { pathname } = useLocation();
  const { siteConfig } = useDocusaurusContext();
  const { lastUpdatedAt } = metadata;
  return (
    <footer className="dx-page-end">
      <Feedback key={pathname} page={`${siteConfig.url}${pathname}`} />
      {lastUpdatedAt && (
        <span className="dx-page-date">
          Updated <time dateTime={new Date(lastUpdatedAt).toISOString()}>{new Date(lastUpdatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</time>
        </span>
      )}
    </footer>
  );
}
