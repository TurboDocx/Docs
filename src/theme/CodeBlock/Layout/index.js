import React from 'react';
import clsx from 'clsx';
import { useCodeBlockContext } from '@docusaurus/theme-common/internal';
import Container from '@theme/CodeBlock/Container';
import Title from '@theme/CodeBlock/Title';
import Content from '@theme/CodeBlock/Content';
import Buttons from '@theme/CodeBlock/Buttons';

const NAMES = { js: 'JavaScript', javascript: 'JavaScript', ts: 'TypeScript', typescript: 'TypeScript', jsx: 'JSX', tsx: 'TSX', json: 'JSON', php: 'PHP', html: 'HTML', csharp: 'C#', yaml: 'YAML', xml: 'XML', http: 'HTTP', python: 'Python', java: 'Java', go: 'Go', ruby: 'Ruby', text: 'Text' };

// The theme's layout with one bar on top: what the code is, and Copy, always in view.
export default function CodeBlockLayout({ className }) {
  const { metadata } = useCodeBlockContext();
  const { language, title } = metadata;
  return (
    <Container as="div" className={clsx(className, metadata.className, 'dx-code')}>
      <div className="dx-code-bar">
        <span>{title ? <Title>{title}</Title> : NAMES[language] ?? language ?? 'Text'}</span>
        <Buttons />
      </div>
      <Content />
    </Container>
  );
}
