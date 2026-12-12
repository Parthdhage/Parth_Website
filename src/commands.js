import data from './data.json';
import { caseUrl, email, profile, sections, shortResume } from './portfolio';

export const commands = [
  { name: 'about', description: 'Read about Parth', aliases: ['profile', 'bio'], links: [['About Parth', '#about']] },
  { name: 'projects', description: 'Browse the projects', aliases: ['work', 'portfolio'], links: [['All projects', '#all-projects'], ...data.projects.map(project => [project.title, caseUrl(project.id)])] },
  { name: 'skills', description: 'Explore technical skills', aliases: ['toolkit', 'stack'], links: [['Explore the toolkit', '#toolkit']] },
  { name: 'contact', description: 'Write a message', aliases: ['email', 'message'], dialog: 'contact', links: [['Email Parth', 'mailto:' + email], ['Contact section', '#contact']] },
  { name: 'resume', description: 'View résumé', aliases: ['résumé', 'cv'], dialog: 'resume', links: [['Download one-page résumé', shortResume]] },
  { name: 'demo', description: 'Try the emotion classifier', aliases: ['predict', 'classifier'], links: [['Try the emotion classifier', '/projects/emotion#try-it']] },
  { name: 'github', description: 'Open GitHub', aliases: ['repos', 'source'], links: [['GitHub profile', profile]] },
  { name: 'research', description: 'Read the publications', aliases: ['papers', 'publications'], links: [['Research publications', '#research']] },
  { name: 'recruiter', description: 'Open recruiter view', aliases: ['overview', 'hiring'], links: [['Recruiter view', '/?view=recruiter']] },
];

export const commandTerms = command => [command.name, ...command.aliases];
export const findCommand = value => commands.find(command => commandTerms(command).includes(value));

const entries = [
  ...sections.filter(({ id }) => id !== 'home').map(({ id, label, title }) => ({ title: label, href: '#' + id, terms: [title] })),
  ...data.projects.map(project => ({ title: project.title, href: caseUrl(project.id), terms: project.tags })),
  ...commands.filter(command => !['about', 'projects', 'research'].includes(command.name)).map(command => ({
    title: command.description, dialog: command.dialog, href: command.dialog ? undefined : command.links[0][1], terms: commandTerms(command),
  })),
  { title: 'Developer terminal', href: '#terminal', terms: ['shell', 'command'] },
];

export function searchPortfolio(query) {
  const value = query.trim().toLowerCase();
  if (!value) return entries.slice(0, 8);
  return entries.map(entry => {
    const title = entry.title.toLowerCase();
    const terms = entry.terms.map(term => term.toLowerCase());
    const score = title === value ? 0
      : title.startsWith(value) ? 1
      : terms.includes(value) ? 2
      : title.includes(value) || terms.some(term => term.includes(value)) ? 3 : 4;
    return { entry, score };
  }).filter(({ score }) => score < 4).sort((a, b) => a.score - b.score).map(({ entry }) => entry);
}

export function commandSuggestions(prefix) {
  const names = commands.filter(command => command.name.startsWith(prefix));
  const aliases = commands.filter(command => !names.includes(command) && command.aliases.some(alias => alias.startsWith(prefix)));
  return [...names, ...aliases];
}

export function suggestCommand(value) {
  const [prefix] = commandSuggestions(value);
  if (prefix) return prefix.name;
  function distance(word) {
    let row = Array.from({ length: value.length + 1 }, (_, index) => index);
    for (const letter of word) {
      const next = [row[0] + 1];
      for (let index = 0; index < value.length; index++) {
        next.push(Math.min(row[index + 1] + 1, next[index] + 1, row[index] + (value[index] === letter ? 0 : 1)));
      }
      row = next;
    }
    return row.at(-1);
  }
  return commands.map(command => ({ name: command.name, distance: Math.min(...commandTerms(command).map(distance)) }))
    .sort((a, b) => a.distance - b.distance)[0].name;
}
