import React, { useCallback, useEffect, useReducer, useState } from 'react';
import { IconSearch } from '@tabler/icons-react';
import SearchDialog from '@site/src/search/SearchDialog';
import { loadIndex } from '@site/src/search/load.mjs';
import { readRecent, saveRecent } from '@site/src/search/recent.mjs';
import { reduce, START } from '@site/src/search/state.mjs';
import { OPEN_SEARCH } from '@site/src/search/open.mjs';

const isTyping = (element) => element?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(element?.tagName ?? '');

// The search box in the top bar and the window it opens (src/search).
export default function SearchBar() {
  const [state, dispatch] = useReducer(reduce, START);
  const [modifier, setModifier] = useState('Ctrl K');

  useEffect(() => {
    dispatch({ type: 'recall', recent: readRecent() });
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setModifier('⌘K');
  }, []);

  useEffect(() => {
    if (state.recent.length > 0) saveRecent(state.recent);
  }, [state.recent]);

  const prepare = useCallback(() => {
    loadIndex().then((index) => dispatch({ type: 'loaded', index }), () => dispatch({ type: 'failed' }));
  }, []);

  // Opening downloads the data, and so do Try again and reopening after a failure.
  useEffect(() => {
    if (state.open && state.data === 'none') prepare();
  }, [state.open, state.data, prepare]);

  const open = useCallback(() => dispatch({ type: 'open' }), []);

  useEffect(() => {
    const onKeyDown = (event) => {
      const shortcut = event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey);
      const slash = event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !isTyping(document.activeElement);
      if (!shortcut && !slash) return;
      event.preventDefault();
      open();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_SEARCH, open); // the search box on the docs home
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_SEARCH, open);
    };
  }, [open]);

  return (
    <>
      <button type="button" className="dx-trigger" aria-haspopup="dialog" aria-label="Search the docs" onClick={open}>
        <IconSearch size={18} aria-hidden />
        <span className="dx-trigger-label">Search the docs</span>
        <kbd className="dx-kb">{modifier}</kbd>
      </button>
      <SearchDialog state={state} dispatch={dispatch} />
    </>
  );
}
