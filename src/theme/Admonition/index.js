import React from 'react';
import { processAdmonitionProps } from '@docusaurus/theme-common';
import { IconAlertTriangle, IconInfoCircle } from '@tabler/icons-react';

// Two kinds only: a note adds something useful to know; a warning is for anything that cannot be undone
// or that reaches a real person. Markdown may still say :::tip, :::info, :::caution or :::danger.
const WARNINGS = ['warning', 'caution', 'danger'];

export default function Admonition(props) {
  const { type, title, children } = processAdmonitionProps(props); // a title with code or a link comes in as a child
  const warning = WARNINGS.includes(type);
  const Icon = warning ? IconAlertTriangle : IconInfoCircle;
  return (
    <div className={warning ? 'dx-callout dx-callout--warning' : 'dx-callout'} role="note" aria-label={warning ? 'Warning' : 'Note'}>
      <Icon size={18} aria-hidden />
      <div className="dx-callout-body">
        {title && <p className="dx-callout-title">{title}</p>}
        {children}
      </div>
    </div>
  );
}
