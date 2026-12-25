import React from 'react';
import { IconBolt, IconCode, IconFile, IconKey, IconMail, IconPencil, IconReceipt, IconSearch, IconShield, IconTerminal2, IconUser } from '@tabler/icons-react';
import { OPEN_SEARCH } from '@site/src/search/open.mjs';

// Parts of the docs home (docs/Welcome-to-TurboDocx.md). The page itself is markdown, so its markdown
// twin keeps every link; only what markdown cannot say is here. Styles: src/css/home.scss
const ICONS = { file: IconFile, sign: IconPencil, quote: IconReceipt, automation: IconBolt, key: IconKey, code: IconCode, terminal: IconTerminal2, user: IconUser, mail: IconMail, shield: IconShield };

export function HomeIcon({ name }) {
  const Icon = ICONS[name];
  return <span className="dx-tile-icon"><Icon size={18} aria-hidden /></span>;
}

export const HomeSearch = () => (
  <button type="button" className="dx-home-search" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH))}>
    <IconSearch size={20} aria-hidden /> <span>What are you trying to do?</span> <kbd className="dx-kb">Ctrl K</kbd>
  </button>
);
