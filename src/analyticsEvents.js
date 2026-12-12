const projects = ['emotion', 'analyst', 'agri', 'gpa', 'axlemetry', 'varcas', 'ebaja'];
const rules = {
  resume_click: { version: ['short', 'full'], placement: ['header', 'footer', 'menu', 'preview', 'recruiter', 'profile', 'terminal'] },
  case_open: { projectId: projects },
  project_outbound: { projectId: projects, destination: ['source', 'live'] },
  demo_complete: { projectId: ['emotion'] },
  contact_accepted: {},
};

export function eventProperties(name, properties = {}) {
  if (!Object.hasOwn(rules, name)) return null;
  const allowed = Object.entries(rules[name]);
  if (allowed.some(([key, values]) => !values.includes(properties[key]))) return null;
  return Object.fromEntries(allowed.map(([key]) => [key, properties[key]]));
}
