import React, { lazy, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './effects.css';
import './projects.css';
import './enhancements.css';
import './readability.css';

const CaseStudy = lazy(() => import('./components/CaseStudy'));
const App = lazy(() => import('./App'));
// The static loader is visible before the bundle arrives; reuse its markup
// during route-level Suspense, without imposing a minimum loading time.
const initialLoader=document.querySelector('#root > .portfolio-loading')?.outerHTML;
function LoadingScreen(){
  return initialLoader ? <div dangerouslySetInnerHTML={{__html:initialLoader}}/> : <div className="portfolio-loading" role="status">Loading portfolio…</div>;
}
const project = window.location.pathname.match(/^\/projects\/([a-z]+)\/?$/)?.[1];

function InitialAnchor() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    }
  }, []);
  return null;
}

createRoot(document.getElementById('root')).render(
  <Suspense fallback={<LoadingScreen/>}>
    {project ? <CaseStudy id={project}/> : <App/>}
    <InitialAnchor/>
  </Suspense>
);
