import React from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { PageMetadata } from '@docusaurus/theme-common';
import { useCurrentSidebarCategory, useDocById } from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import DocCardList from '@theme/DocCardList';
import DocPaginator from '@theme/DocPaginator';
import Heading from '@theme/Heading';
import { IconArrowRight, IconPlayerPlay } from '@tabler/icons-react';

function StartHere({ item }) {
  const doc = useDocById(item.docId);
  return (
    <Link className="dx-start" href={item.href}>
      <span className="dx-tile-icon"><IconPlayerPlay size={20} aria-hidden /></span>
      <span>
        <small>Start here</small>
        <b>{item.label}</b>
        <span>{doc.description}</span>
      </span>
      <IconArrowRight size={18} aria-hidden />
    </Link>
  );
}

// Contents of a group of pages. `landing` in sidebars.js names the guide to start with and sorts the rest
// under headings. noindex: these pages only list others (and so need no markdown twin).
export default function DocCategoryGeneratedIndexPage({ categoryGeneratedIndex: page }) {
  const category = useCurrentSidebarCategory();
  const { start, sections = {}, developers } = category.customProps ?? {};
  const sorted = Object.entries(sections).map(([name, ids]) => [name, category.items.filter((item) => ids.includes(item.docId))]);
  // Groups inside a group have no docId, so an unset `start` must not match them.
  const first = start && category.items.find((item) => item.docId === start);
  const placed = Object.values(sections).flat();
  const rest = category.items.filter((item) => item !== first && !placed.includes(item.docId));
  return (
    <>
      <PageMetadata title={page.title} description={page.description} keywords={page.keywords} image={useBaseUrl(page.image)} />
      <Head><meta name="robots" content="noindex" /></Head>
      <div className="dx-contents">
        <DocBreadcrumbs />
        <div className="markdown">
          <header><Heading as="h1">{page.title}</Heading></header>
          {page.description && <p className="dx-lead">{page.description}</p>}
          {first && <StartHere item={first} />}
          {sorted.map(([name, items]) => (
            <section key={name}>
              <Heading as="h2">{name}</Heading>
              <DocCardList items={items} />
            </section>
          ))}
          {rest.length > 0 && (
            <section>
              {first && <Heading as="h2">More</Heading>}
              <DocCardList items={rest} />
            </section>
          )}
          {developers && (
            <section>
              <Heading as="h2">For developers</Heading>
              <p>Everything on this page is for using {page.title} in the app. For your own code, see <Link to={developers[1]}>{developers[0]}</Link>.</p>
            </section>
          )}
        </div>
        <DocPaginator previous={page.navigation.previous} next={page.navigation.next} />
      </div>
    </>
  );
}
