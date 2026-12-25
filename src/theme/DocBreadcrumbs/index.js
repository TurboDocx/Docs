import React from 'react';
import Link from '@docusaurus/Link';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { useDoc, useDocsSidebar, useSidebarBreadcrumbs } from '@docusaurus/plugin-content-docs/client';
import StructuredData from '@theme/DocBreadcrumbs/StructuredData';

// The trail starts at the area. Unlisted pages (the TurboPartner SDKs, Zapier) are in no menu, so they
// get the trail of the section they belong to.
const AREAS = {
  guides: { label: 'Guides', href: '/docs/How-to-Use-the-AI-Assistant' },
  integrations: { label: 'Integrations', href: '/docs/category/integrations' },
  developers: { label: 'Developers', href: '/docs/API' },
};
const UNLISTED = {
  SDKs: [AREAS.developers, { label: 'API & SDK basics', href: '/docs/API' }],
  Integrations: [AREAS.integrations],
};

function Trail({ items }) {
  return (
    <nav className={ThemeClassNames.docs.docBreadcrumbs} aria-label="Breadcrumbs">
      <ul className="breadcrumbs">
        {items.map(({ label, href }, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${label}${href}`} className={isLast ? 'breadcrumbs__item breadcrumbs__item--active' : 'breadcrumbs__item'}>
              {href && !isLast ? <Link className="breadcrumbs__link" href={href}><span>{label}</span></Link> : <span className="breadcrumbs__link">{label}</span>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function UnlistedTrail() {
  const { metadata, frontMatter } = useDoc();
  const section = UNLISTED[metadata.id.split('/')[0]];
  // The docs home is above the areas: it has no trail.
  return section ? <Trail items={[...section, { label: frontMatter.sidebar_label || metadata.title }]} /> : null;
}

export default function DocBreadcrumbs() {
  const breadcrumbs = useSidebarBreadcrumbs();
  const sidebar = useDocsSidebar();
  if (!breadcrumbs) return <UnlistedTrail />;
  return (
    <>
      <StructuredData breadcrumbs={breadcrumbs} />
      <Trail items={[AREAS[sidebar.name], ...breadcrumbs.map((item) => ({ label: item.label, href: item.type === 'category' && item.linkUnlisted ? undefined : item.href }))]} />
    </>
  );
}
