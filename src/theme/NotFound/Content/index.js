import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import { IconFlag, IconHome, IconSearch, IconX } from '@tabler/icons-react';
import { ResultPage } from '@site/src/search/SearchDialog';
import { loadIndex } from '@site/src/search/load.mjs';
import { readerSearch } from '@site/src/search/reader.mjs';
import { mailTo } from '@site/src/utils/contact.mjs';

const SHOWN = 5;
// "/docs/TurboSign/bulk-send.html" -> "TurboSign bulk send"
const wordsOf = (pathname) =>
  pathname.replace(/^\/docs\//, '').replace(/\.\w+$/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().slice(0, 200);

export default function NotFoundContent() {
  const { siteConfig } = useDocusaurusContext();
  const { pathname } = useLocation();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(null);

  // The served 404 page is the same file for every address, so the address is read in the browser.
  useEffect(() => setQuery(wordsOf(pathname)), [pathname]);
  useEffect(() => {
    loadIndex().then(setIndex, () => {}); // without it the page still has its links
  }, []);

  const found = index && query.trim() ? readerSearch({ index, query }) : null;
  return (
    <main className="dx-not-found">
      <span className="dx-pill">404</span>
      <Heading as="h1">This page does not exist</Heading>
      <p>The link may be old, or the page may have moved. We searched for the words in the address you opened.</p>
      <div className="dx-field">
        <IconSearch size={18} aria-hidden />
        <input type="text" aria-label="Search the docs" autoComplete="off" spellCheck="false" maxLength={200} value={query} onChange={(event) => setQuery(event.target.value)} />
        {query && <button type="button" className="dx-icon-button" aria-label="Clear search" onClick={() => setQuery('')}><IconX size={16} aria-hidden /></button>}
      </div>
      <div role="status" className="dx-sr-only">{found ? `${Math.min(found.results.length, SHOWN)} pages` : ''}</div>
      {found?.results.length > 0 && (
        <>
          <div className="dx-label">Closest pages</div>
          {found.results.slice(0, SHOWN).map(({ page }) => (
            <Link key={page.u} className="dx-row" to={page.u}><ResultPage page={page} terms={found.terms} /></Link>
          ))}
        </>
      )}
      {found?.results.length === 0 && <p>No page matches those words. Try others, or start from the docs home.</p>}
      <div className="dx-actions">
        <Link className="dx-button" to="/docs"><IconHome size={16} aria-hidden /> Docs home</Link>
        <a className="dx-button dx-button--quiet" href={mailTo({ subject: 'Broken docs link', body: `Address: ${siteConfig.url}${pathname}\n\nWhere did you find the link?\n` })}><IconFlag size={16} aria-hidden /> Report a broken link</a>
      </div>
    </main>
  );
}
