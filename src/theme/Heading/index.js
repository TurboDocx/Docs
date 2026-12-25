import React, { useContext, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { useHistory, useLocation } from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Heading from '@theme-original/Heading';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import MobileContents from '@theme-original/DocItem/TOC/Mobile';
import { ContentsUnderTitle } from '@theme/DocItem/TOC/Mobile';

// Where a search result lands: the heading is tinted, says which search led there, and takes focus,
// so a screen reader starts reading from it (src/search/SearchDialog passes `fromSearch`).
function Landed({ query, children }) {
  const history = useHistory();
  const box = useRef(null);
  useEffect(() => {
    const heading = box.current.lastElementChild;
    // Root.js keeps a new page in place while it settles; this covers a section of the open page.
    if (heading.id) box.current.scrollIntoView({ block: 'start', behavior: 'instant' });
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, []);
  return (
    <div className="dx-landed-box" ref={box}>
      <div className="dx-landed-from">
        <span>From your search: {query}</span>
        <button type="button" className="dx-link" onClick={() => history.replace({ ...history.location, state: undefined })}>Clear highlight</button>
      </div>
      {children}
    </div>
  );
}

function LandingHeading(props) {
  const { hash, state } = useLocation();
  const query = useIsBrowser() && state?.fromSearch;
  const isTarget = hash ? props.id && hash === `#${props.id}` : props.as === 'h1';
  if (!query || !isTarget) return <Heading {...props} />;
  return (
    <Landed query={query}>
      <Heading {...props} className={clsx(props.className, 'dx-landed')} />
    </Landed>
  );
}

// The contents button of the phone layout says how many sections the page has.
function PhoneContents() {
  const count = useDoc().toc.filter(({ level }) => level === 2).length;
  return (
    <div style={count > 1 ? { '--dx-sections': `"${count} sections"` } : undefined}>
      <MobileContents />
    </div>
  );
}

export default function HeadingWrapper(props) {
  const contents = useContext(ContentsUnderTitle) && props.as === 'h1';
  return (
    <>
      <LandingHeading {...props} />
      {contents && <PhoneContents />}
    </>
  );
}
