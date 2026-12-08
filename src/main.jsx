import React, { lazy, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './effects.css';
import './projects.css';
import './enhancements.css';

const CaseStudy = lazy(() => import('./components/CaseStudy'));
const App = lazy(() => import('./App'));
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
  <Suspense fallback={<main className="case-page" role="status">Loading portfolio…</main>}>
    {project ? <CaseStudy id={project}/> : <App/>}
    <InitialAnchor/>
  </Suspense>
);
