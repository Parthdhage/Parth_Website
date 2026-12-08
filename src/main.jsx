import React, { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import './effects.css';
import './projects.css';
import './enhancements.css';

const CaseStudy = lazy(() => import('./components/CaseStudy'));
const project = window.location.pathname.match(/^\/projects\/([a-z]+)\/?$/)?.[1];

createRoot(document.getElementById('root')).render(project ? <Suspense fallback={<main className="case-page">Loading project…</main>}><CaseStudy id={project} /></Suspense> : <App />);
