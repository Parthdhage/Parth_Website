import React, { lazy, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './effects.css';
import './projects.css';
import './enhancements.css';
import './readability.css';
import './polish.css';
import { focusDestination } from './navigation';
import { startAnalytics } from './analytics';

const CaseStudy = lazy(() => import('./components/CaseStudy'));
const App = lazy(() => import('./App'));
const Recruiter = lazy(() => import('./components/Recruiter'));
const recruiter = new URLSearchParams(location.search).get('view') === 'recruiter';
// The static loader is visible before the bundle arrives; reuse its markup
// during route-level Suspense, without imposing a minimum loading time.
const initialLoader=document.querySelector('#root > .portfolio-loading')?.outerHTML;
function LoadingScreen(){
  return initialLoader ? <div dangerouslySetInnerHTML={{__html:initialLoader}}/> : <div className="portfolio-loading" role="status">Loading portfolio…</div>;
}
const project = window.location.pathname.match(/^\/projects\/([a-z]+)\/?$/)?.[1];

function InitialAnchor() {
  useEffect(() => {
    function update(focus = false) {
      focusDestination(location.hash, { scroll: true, focus });
    }
    if (performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') update();
    const onHash = () => update(true);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return null;
}

startAnalytics();
createRoot(document.getElementById('root')).render(
  <Suspense fallback={<LoadingScreen/>}>
    {project ? <CaseStudy id={project}/> : recruiter ? <Recruiter/> : <App/>}
    <InitialAnchor/>
  </Suspense>
);
