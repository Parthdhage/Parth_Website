export const caseUrl = id => '/projects/' + id;

// Team VARCAS was reachable without an account. Axlemetry redirected to
// Streamlit sign-in, so visitors can use its recorded demo or source instead.
const publicAppIds = new Set(['varcas']);

export function sourceAction(project) {
  if (!project.source) return null;
  const url = new URL(project.source);
  if (url.hostname === 'github.com') return { href: url.href, outbound: 'source', label: 'GitHub' };
  if (url.hostname === 'www.linkedin.com') return null;
  return { href: url.href, outbound: 'source', label: 'Project source' };
}

export function projectActions(project, placement) {
  const route = caseUrl(project.id);
  const study = { href: route, label: 'Read case study' };
  const demo = {
    emotion: { href: route + '#try-it', label: 'Try the classifier' },
    analyst: { href: route + '#api-example', label: 'Inspect the API example' },
    ebaja: { href: route + '#vehicle', label: 'See the vehicle design' },
  }[project.id];
  const live = project.live && publicAppIds.has(project.id)
    ? { href: project.live, outbound: 'live', label: project.id === 'varcas' ? 'Visit team website' : 'Open app' } : null;
  const source = sourceAction(project);

  const recording = project.id === 'axlemetry' ? { href: route + '#recording', label: 'Watch recorded demo' } : null;
  if (placement === 'case') return [demo, live, recording, source].filter(Boolean);
  return [study];
}
