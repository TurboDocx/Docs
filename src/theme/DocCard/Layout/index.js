import React from 'react';
import Link from '@docusaurus/Link';
import isInternalUrl from '@docusaurus/isInternalUrl';
import { IconChevronRight, IconExternalLink, IconFileText, IconFolder } from '@tabler/icons-react';

// One row of a contents list: what the page is called and what it is for. Styles: src/css/doc-cards.scss
export default function DocCardLayout({ item, href, title, description }) {
  const Icon = item.type === 'category' ? IconFolder : isInternalUrl(href) ? IconFileText : IconExternalLink;
  return (
    <Link href={href} className="dx-task">
      <Icon size={18} aria-hidden />
      <span>
        {title}
        {description && <small>{description}</small>}
      </span>
      <IconChevronRight size={16} aria-hidden />
    </Link>
  );
}
