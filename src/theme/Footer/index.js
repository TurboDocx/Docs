import React from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { mailTo } from '@site/src/utils/contact.mjs';

export default function Footer() {
  const { siteConfig } = useDocusaurusContext();
  const { pathname } = useLocation();
  return (
    <footer className="dx-footer">
      <Link className="dx-footer-brand" to="/docs">
        <img src="/img/mark.png" alt="" width="28" height="28" />
        <span style={{ color: 'inherit', fontWeight: 'inherit' }}>TurboDocx</span> <span>Docs</span>
      </Link>
      <a href="https://www.turbodocx.com/?utm_source=docs-site">turbodocx.com</a>
      <a href={mailTo({ subject: 'TurboDocx support' })}>Contact support</a>
      <a href="https://www.turbodocx.com/termsofservice">Terms of Service</a>
      <a href="https://www.turbodocx.com/termsofservice/privacy-policy">Privacy Policy</a>
      <a href={mailTo({ subject: 'Problem with a docs page', body: `Page: ${siteConfig.url}${pathname}\n\nWhat is wrong:\n` })}>Report a problem with this page</a>
    </footer>
  );
}
