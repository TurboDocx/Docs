import React, { useEffect, useRef } from 'react';
import { useHistory } from '@docusaurus/router';
import {
  IconAlertCircle, IconBook2, IconCode, IconExternalLink, IconHash, IconHistory, IconInfoCircle, IconKey, IconPencil,
  IconPlug, IconReceipt, IconSearch, IconTerminal2, IconX,
} from '@tabler/icons-react';
import { BROWSE } from '../suggested.mjs';
import { isDev, marks, viewOf } from '../state.mjs';
import { mailTo } from '../../utils/contact.mjs';

// Draws what state.mjs says. The browser's own modal dialog keeps Tab inside, blocks the page behind
// and closes on Esc (and on Android's back gesture).
const LIST = 'docs-search-results';
const rowId = (i) => `${LIST}-${i}`;
const ICONS = { Guides: IconBook2, TurboSign: IconPencil, TurboQuote: IconReceipt, Integrations: IconPlug };
const SIDES = [
  { side: 'app', label: 'Using TurboDocx', hint: 'in the app, no code', none: 'none for this search' },
  { side: 'dev', label: 'For developers', hint: 'code, API and SDKs', none: 'none for this search' },
];
const AUDIENCES = [['all', 'All'], ['app', 'Using TurboDocx'], ['dev', 'For developers']];
const pageCount = (n) => `${n} page${n === 1 ? '' : 's'}`;

const Marked = ({ text, terms }) => marks({ text, terms }).map(([piece, hit], i) => (hit ? <mark key={i}>{piece}</mark> : piece));

const Where = ({ page }) => (
  <span className="dx-where">
    <span className={isDev(page) ? 'dx-aud dx-aud--dev' : 'dx-aud'}>{isDev(page) ? 'Developer' : 'App guide'}</span> {page.c.join(' > ')}
  </span>
);

export function ResultPage({ page, terms }) {
  const Icon = ICONS[page.b] ?? (page.m ? IconTerminal2 : IconCode);
  return (
    <>
      <span className="dx-row-icon"><Icon size={16} aria-hidden /></span>
      <span className="dx-row-text">
        <span className="dx-row-title">
          {page.m && <span className={`dx-method dx-method--${page.m.toLowerCase()}`}>{page.m}</span>}
          <Marked text={page.t} terms={terms} />
        </span>
        <span className="dx-row-about">{page.d}</span>
        <Where page={page} />
      </span>
    </>
  );
}

function Row({ row, i, active, terms, onGo, onPoint, dispatch }) {
  const common = { id: rowId(i), role: 'option', tabIndex: -1, 'aria-selected': i === active, onMouseMove: () => i !== active && onPoint(i) };
  if (row.kind === 'cross' || row.kind === 'more') {
    const isCross = row.kind === 'cross';
    const Icon = row.side === 'dev' ? IconCode : IconBook2;
    return (
      <button type="button" {...common} className={isCross ? 'dx-cross' : 'dx-more'} onClick={() => onGo({ row, i })}>
        {isCross ? <><Icon size={16} aria-hidden /><span className="dx-cross-text">{row.text}</span><span className="dx-cross-go">Show these</span></> : 'Show more pages'}
      </button>
    );
  }
  const href = row.kind === 'section' ? `${row.page.u}#${row.section[1]}` : row.page.u;
  return (
    <a {...common} href={href} className={row.kind === 'section' ? 'dx-row dx-row--section' : 'dx-row'} onClick={(event) => onGo({ row, i, event })}>
      {row.kind === 'section' ? (
        <><IconHash size={14} aria-hidden /><span className="dx-row-title"><Marked text={row.section[0]} terms={terms} /></span></>
      ) : (
        <ResultPage page={row.page} terms={terms} />
      )}
      <kbd className="dx-kb dx-row-key" aria-hidden>Enter</kbd>
    </a>
  );
}

function Chips({ view, state, dispatch }) {
  const allChosen = view.chip === 'All' && state.audience === 'all';
  return (
    <>
      <div className="dx-audiences" role="group" aria-label="Who the pages are for">
        {AUDIENCES.map(([audience, label]) => (
          <button key={audience} type="button" aria-pressed={state.audience === audience} onClick={() => dispatch({ type: 'audience', audience })}>
            {label}<small>{pageCount(view.audiences[audience])}</small>
          </button>
        ))}
      </div>
      <div className="dx-facets" role="group" aria-label="Filter results" data-audience={state.audience}>
        <button type="button" className="dx-chip dx-chip--all" aria-pressed={allChosen} onClick={() => dispatch({ type: 'chip', chip: 'All' })}>
          All <span className="dx-n">{view.audiences.all}</span>
        </button>
        {SIDES.map(({ side, label, hint, none }) => (
          <div key={side} className="dx-facet" role="group" aria-label={label} data-side={side}>
            <span className="dx-facet-label">{label}<small>{hint}</small></span>
            {view.chips[side].map(([chip, n]) => (
              <button key={chip} type="button" className="dx-chip" aria-pressed={view.chip === chip} onClick={() => dispatch({ type: 'chip', chip })}>
                {side === 'dev' && <IconCode size={14} aria-hidden />}{chip} <span className="dx-n">{n}</span>
              </button>
            ))}
            {view.chips[side].length === 0 && <span className="dx-facet-none">{none}</span>}
          </div>
        ))}
      </div>
    </>
  );
}

const Note = ({ children }) => <div className="dx-note"><IconInfoCircle size={16} aria-hidden /><span>{children}</span></div>;

function Preview({ row }) {
  const { page, section } = row;
  // Six headings, moved along so the chosen one is always among them.
  const from = Math.max(0, page.h.findIndex(([, id]) => id === section?.[1]) - 4);
  return (
    <aside className="dx-peek" aria-label="Preview of the selected result">
      <Where page={page} />
      <div className="dx-peek-title">{page.t}</div>
      <p>{page.d}</p>
      {page.h.length > 0 && (
        <>
          <div className="dx-label">On this page</div>
          <ul>{page.h.slice(from, from + 6).map(([text, id]) => <li key={id} className={section?.[1] === id ? 'is-here' : undefined}>{text}</li>)}</ul>
        </>
      )}
      <div className="dx-peek-foot"><kbd className="dx-kb">Enter</kbd> <span>Opens at <b>{section ? section[0] : 'the top of the page'}</b></span></div>
    </aside>
  );
}

const Loading = () => (
  <div className="dx-loading" aria-hidden>
    <span className="dx-label">Getting search ready</span>
    {[62, 48, 70, 54].map((width) => <div key={width}><i /><span><i style={{ width: `${width}%` }} /><i style={{ width: '88%' }} /></span></div>)}
  </div>
);

export default function SearchDialog({ state, dispatch }) {
  const history = useHistory();
  const dialog = useRef(null);
  const input = useRef(null);
  const list = useRef(null);
  const view = viewOf(state);
  const row = view.rows[view.active];
  const query = state.query.trim();

  useEffect(() => {
    if (state.open && !dialog.current.open) {
      dialog.current.showModal();
      input.current.focus();
      input.current.select();
    } else if (!state.open && dialog.current.open) {
      dialog.current.close(); // the browser gives focus back to the search box
    }
  }, [state.open]);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [view.active, state.open]);

  const close = () => dispatch({ type: 'close' });
  // Chips and "show these" change the list, not the place: typing goes on where it was.
  const act = (action) => {
    dispatch(action);
    input.current.focus();
  };
  const visit = (href) => {
    if (query) dispatch({ type: 'remember', query });
    close();
    history.push(href, { fromSearch: query });
  };
  const go = ({ row: chosen, i, event }) => {
    if (chosen.kind === 'cross') return act({ type: 'chip', chip: chosen.chip, audience: state.audience === 'all' ? 'all' : chosen.side });
    if (chosen.kind === 'more') return act({ type: 'more', active: i });
    const href = chosen.kind === 'section' ? `${chosen.page.u}#${chosen.section[1]}` : chosen.page.u;
    const newTab = event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button > 0);
    if (newTab) {
      if (query) dispatch({ type: 'remember', query });
      if (event.type === 'keydown') window.open(href, '_blank', 'noopener');
      return undefined; // a click opens the link's own new tab
    }
    event?.preventDefault();
    return visit(href);
  };
  const onKeyDown = (event) => {
    if (event.target !== input.current || event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      dispatch({ type: 'move', by: event.key === 'ArrowDown' ? 1 : -1 });
    } else if (event.key === 'Enter' && row) {
      event.preventDefault();
      go({ row, i: view.active, event });
    }
  };
  const { answer } = view;

  return (
    <dialog
      ref={dialog}
      className="dx-search"
      aria-label="Search the docs"
      onKeyDown={onKeyDown}
      onClose={() => state.open && close()}
      onClick={(event) => event.target === dialog.current && close()}
    >
      <div className="dx-search-box">
        <div className="dx-search-input">
          <IconSearch size={20} aria-hidden />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-label="Search the docs"
            aria-expanded="true"
            aria-controls={LIST}
            aria-autocomplete="list"
            aria-activedescendant={row ? rowId(view.active) : undefined}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            enterKeyHint="go"
            maxLength={200}
            placeholder="Search guides, integrations and the API"
            value={state.query}
            onChange={(event) => dispatch({ type: 'type', query: event.target.value })}
          />
          {state.query && <button type="button" className="dx-icon-button" aria-label="Clear search" onClick={() => act({ type: 'clear' })}><IconX size={18} aria-hidden /></button>}
          <button type="button" className="dx-kb dx-esc" aria-label="Close search" onClick={close}>esc</button>
          <button type="button" className="dx-cancel" onClick={close}>Cancel</button>
        </div>
        {view.kind === 'results' && view.audiences.all > 0 && <Chips view={view} state={state} dispatch={act} />}
        <div className="dx-cols">
          <div className="dx-list" ref={list} onScroll={(event) => event.currentTarget.toggleAttribute('data-scrolled', event.currentTarget.scrollTop > 0)}>
            {view.kind === 'loading' && <Loading />}
            {view.kind === 'failed' && (
              <div className="dx-failed" role="alert">
                <IconAlertCircle size={18} aria-hidden />
                <span><b>Search could not load.</b> Check your connection and try again. The pages below still work.</span>
                <button type="button" className="dx-button" onClick={() => act({ type: 'retry' })}>Try again</button>
              </div>
            )}
            {view.kind === 'none' && (
              <div className="dx-empty">
                <span className="dx-empty-icon"><IconSearch size={20} aria-hidden /></span>
                <b>No results for "{query}"</b>
                <p>Check the spelling, or try another word for the same thing. If the docs should cover this, <a href={mailTo({ subject: 'Docs feedback', body: `I searched the docs for: ${query}\n` })}>tell the docs team</a>.</p>
                {state.literal && <button type="button" className="dx-button" onClick={() => act({ type: 'type', query: state.query })}>Search with spelling fixed</button>}
              </div>
            )}
            {view.corrected && <Note>Showing results for <b>{view.corrected}</b>. <button type="button" className="dx-link" onClick={() => act({ type: 'literal' })}>Search for "{query}" instead</button></Note>}
            {view.emptyChip && <Note>Nothing under {view.emptyChip} for this search. Showing all results.</Note>}
            {answer && (
              <div className="dx-answer">
                <span className="dx-row-icon"><IconKey size={18} aria-hidden /></span>
                <div>
                  <b>{answer.title}</b>
                  <p>{answer.text}</p>
                  {answer.href ? (
                    <a className="dx-button" href={answer.href} target="_blank" rel="noopener">{answer.action} <IconExternalLink size={14} aria-hidden /></a>
                  ) : (
                    <button type="button" className="dx-button" onClick={() => visit(`${answer.page}#${answer.anchor}`)}>{answer.action}</button>
                  )}
                </div>
              </div>
            )}
            {view.kind === 'suggest' && state.recent.length > 0 && (
              <>
                <div className="dx-label">Recent searches</div>
                <div className="dx-pills">{state.recent.map((q) => <button key={q} type="button" className="dx-chip" onClick={() => act({ type: 'type', query: q })}><IconHistory size={16} aria-hidden />{q}</button>)}</div>
              </>
            )}
            <div id={LIST} role="listbox" aria-label={query ? 'Results' : 'Suggested pages'}>
              {view.groups.map((group) => (
                <div key={group.name} role="group" aria-label={group.name}>
                  <div className="dx-label" aria-hidden>{group.name}</div>
                  {group.rows.map((r) => {
                    const i = view.rows.indexOf(r);
                    return <Row key={`${r.kind}${r.chip ?? ''}${r.page?.u ?? ''}${r.section?.[1] ?? ''}`} row={r} i={i} active={view.active} terms={view.terms} onGo={go} onPoint={(active) => dispatch({ type: 'point', active })} />;
                  })}
                </div>
              ))}
            </div>
            {['suggest', 'none', 'failed'].includes(view.kind) && (
              <>
                <div className="dx-label">Browse by product</div>
                <div className="dx-pills">{BROWSE.map(([name, href]) => <a key={name} className="dx-chip" href={href} onClick={(event) => { if (!event.metaKey && !event.ctrlKey) { event.preventDefault(); visit(href); } }}>{name}</a>)}</div>
              </>
            )}
          </div>
          {row?.page && ['suggest', 'results'].includes(view.kind) && <Preview row={row} />}
        </div>
        <div className="dx-search-foot" aria-hidden>
          <span><kbd className="dx-kb">↑</kbd><kbd className="dx-kb">↓</kbd> move</span>
          <span><kbd className="dx-kb">Enter</kbd> open</span>
          <span><kbd className="dx-kb">esc</kbd> close</span>
          <span className="dx-search-count">{view.pages ?? view.status}</span>
        </div>
        <div className="dx-sr-only" role="status">{state.open ? view.status : ''}</div>
      </div>
    </dialog>
  );
}
