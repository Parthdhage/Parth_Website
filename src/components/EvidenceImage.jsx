import { lazy, Suspense, useState, useSyncExternalStore } from 'react';
import { projectMedia } from '../projectMedia';
const ProjectArtwork = lazy(() => import('./ProjectArtwork'));

const DetailDialog = lazy(() => import('./DetailDialog'));
const reducedQuery = '(prefers-reduced-motion: reduce)';
function subscribe(callback) {
  const query = matchMedia(reducedQuery);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

export default function EvidenceImage({ id, compact = false, fallback, priority = false }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);
  const quiet = useSyncExternalStore(subscribe, () => matchMedia(reducedQuery).matches, () => true);
  const media = projectMedia[id];
  const src = media?.src ?? '/assets/projects/' + id + '/evidence.webp';
  if (!media || failed) return fallback ? <Suspense fallback={null}><ProjectArtwork project={fallback} quiet/></Suspense> : null;
  const image = large => <img src={src}
    srcSet={large || media.src ? undefined : src.replace('evidence.webp', 'evidence-400.webp') + ' 400w, ' + src + ' 800w'}
    sizes={priority ? '(min-width: 950px) 58vw, 92vw' : compact ? '(min-width: 680px) 45vw, 90vw' : '(min-width: 860px) 800px, 90vw'}
    alt={media.alt} width={media.width} height={media.height} loading={large || priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined} decoding="async" onError={() => setFailed(true)}/>;
  return <figure className="evidence-image">
    {image(false)}
    {!compact && <>
      <figcaption>{media.caption}{media.capturedOn && <> <time dateTime={media.capturedOn}>Captured {new Intl.DateTimeFormat('en', {
        dateStyle: 'medium', timeZone: 'UTC',
      }).format(new Date(media.capturedOn))}</time>.</>} <button className="paper-link" type="button" onClick={event => {
        event.currentTarget.focus();
        setMounted(true);
        setOpen(true);
      }}>View larger image</button></figcaption>
      {mounted && <Suspense fallback={<p role="status">Opening image…</p>}><DetailDialog open={open} title="Project evidence"
        quiet={quiet} wide onClose={() => setOpen(false)} onClosed={() => setMounted(false)}>{image(true)}<p>{media.caption}</p></DetailDialog></Suspense>}
    </>}
  </figure>;
}
