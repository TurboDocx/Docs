import React, { useEffect, useRef } from 'react';
import { useLocation } from '@docusaurus/router';

// An optional part of a guide, folded away. A link or search result that points inside opens it.
export default function MDXDetails(props) {
  const box = useRef(null);
  const { hash } = useLocation();
  useEffect(() => {
    const target = hash && [...box.current.querySelectorAll('[id]')].find(({ id }) => hash === `#${id}` || hash === `#${encodeURIComponent(id)}`);
    if (!target || box.current.open) return;
    box.current.open = true;
    target.scrollIntoView();
  }, [hash]);
  return <details {...props} ref={box} />;
}
