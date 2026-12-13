import { useEffect, useRef, useState } from 'react';
import { searchPortfolio } from '../commands';

export default function CommandPalette({ jump, open }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const input = useRef(null);
  const active = useRef(null);
  const results = searchPortfolio(query);
  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => { active.current?.scrollIntoView({ block: 'nearest' }); }, [selected]);

  function pick(result) {
    if (!result) return;
    if (result.dialog) open(result.dialog);
    else if (result.href.startsWith('#')) jump(result.href);
    else if (result.href.startsWith('https://')) window.open(result.href, '_blank', 'noopener,noreferrer');
    else location.assign(result.href);
  }

  function keyDown(event) {
    if (!results.length) return;
    const { key } = event;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      setSelected((selected + results.length + (key === 'ArrowDown' ? 1 : -1)) % results.length);
    }
    if (key === 'Enter') {
      event.preventDefault();
      pick(results[selected]);
    }
  }

  return <div className="command-palette">
    <label htmlFor="portfolio-search">Search by project, skill or action</label>
    <input id="portfolio-search" className="form-input" type="search" ref={input} value={query}
      role="combobox" autoComplete="off" aria-autocomplete="list" aria-expanded={results.length > 0}
      aria-controls="search-results" aria-activedescendant={results.length ? 'search-result-' + selected : undefined}
      onChange={event => { setQuery(event.target.value); setSelected(0); }} onKeyDown={keyDown}/>
    <p className="search-status" role="status">{results.length ? results.length + ' results' : 'No matching results'}</p>
    <ul id="search-results" role="listbox" aria-label="Search results">
      {results.map((result, index) => <li key={result.href || result.dialog} role="option"
        id={'search-result-' + index} aria-selected={index === selected} ref={index === selected ? active : null}
        onMouseDown={event => event.preventDefault()} onClick={() => pick(result)}>
        {result.title}<span aria-hidden="true">↗</span>
      </li>)}
    </ul>
    {!results.length && <a className="paper-link" href="#all-projects" onClick={event => { event.preventDefault(); jump('#all-projects'); }}>Browse all projects</a>}
  </div>;
}
