'use strict';
document.documentElement.classList.add('js-ready');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let savedMotion = null;
try { savedMotion = localStorage.getItem('parth-motion'); } catch (_) { /* Storage is optional. */ }
let motionPaused = savedMotion === null ? motionPreference.matches : savedMotion === 'paused';
const motionButton = document.querySelector('.motion-toggle');
function applyMotion() {
  document.documentElement.classList.toggle('motion-paused', motionPaused);
  motionButton.setAttribute('aria-pressed', String(motionPaused));
  motionButton.setAttribute('aria-label', motionPaused ? 'Play animations' : 'Pause animations');
  motionButton.title = motionPaused ? 'Play animations' : 'Pause animations';
  motionButton.firstElementChild.textContent = motionPaused ? '▷' : 'Ⅱ';
}
applyMotion();
motionButton.addEventListener('click', () => { motionPaused = !motionPaused; applyMotion(); try { localStorage.setItem('parth-motion', motionPaused ? 'paused' : 'playing'); } catch (_) {} });
motionPreference.addEventListener('change', event => { motionPaused = event.matches; applyMotion(); });
const navigation = document.querySelector('#navigation');
const menuToggle = document.querySelector('.menu-toggle');
function closeMenu() { navigation.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); }
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; menuToggle.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open); });
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
window.matchMedia('(min-width: 601px)').addEventListener('change', closeMenu);
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }); }, { threshold: .05 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  const navObserver = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) navigation.querySelectorAll('a').forEach(link => { if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); }); }); }, { rootMargin: '-10% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('main>section[id]').forEach(element => navObserver.observe(element));
}
const projectCards = [...document.querySelectorAll('.project-card')];
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  projectCards.forEach(card => { const visible = category === 'all' || card.dataset.category.split(' ').includes(category); card.hidden = !visible; if (visible) { count++; card.classList.add('is-visible'); } });
  document.querySelector('#project-count').textContent = `${count} PROJECT${count === 1 ? '' : 'S'}`;
}));
document.querySelector('#copy-email').addEventListener('click', async () => { const status = document.querySelector('#copy-status'); try { if (!navigator.clipboard) throw new Error('Unavailable'); await navigator.clipboard.writeText('dhage.parth82@gmail.com'); status.textContent = 'Email address copied.'; } catch (_) { status.textContent = 'Select the email address to copy it, or click it to send a message.'; } });
function updateLocalTime() { document.querySelector('.local-time').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()) + ' IST'; }
updateLocalTime(); setInterval(updateLocalTime, 60000);
document.querySelector('#year').textContent = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Kolkata', year: 'numeric' }).format(new Date());
let scrollPending = false;
function updateProgress() { const available = document.documentElement.scrollHeight - innerHeight; document.querySelector('.reading-progress').style.transform = `scaleX(${available > 0 ? scrollY / available : 0})`; scrollPending = false; }
addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateProgress); } }, { passive: true });
addEventListener('resize', updateProgress); updateProgress();
// Project notes expose real implementation details without a simulated terminal.
document.querySelectorAll('[data-panel]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-panel]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('.notebook-panel').forEach(panel => {
      panel.hidden = panel.id !== 'panel-' + button.dataset.panel;
    });
  });
});

const stackNotes = {
  interface: 'React provides interfaces for farmer and buyer workflows.',
  api: 'Express REST endpoints connect the interface to listings, bidding, and application logic.',
  data: 'SQLite stores application records through Sequelize in the team prototype.'
};
document.querySelectorAll('[data-stack]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-stack]').forEach(node => node.setAttribute('aria-pressed', String(node === button)));
    document.querySelector('#stack-explanation').textContent = stackNotes[button.dataset.stack];
  });
});

const sceneContent = {
  software: {
    project: 'AGRI-HANDSHAKE',
    layers: [
      ['INTERFACE', 'React', 'Farmer & buyer workflows', 'The React interface brings crop listings, bidding, and user workflows together.'],
      ['SERVICE', 'Express', 'REST APIs', 'Express connects the frontend, application logic, and persistence through REST APIs.'],
      ['PERSISTENCE', 'SQLite', 'Sequelize models', 'SQLite persistence is integrated through Sequelize. Smart contract escrow runs separately on a local Hardhat network.']
    ]
  },
  ml: {
    project: 'EMOTION DETECTION',
    layers: [
      ['FEATURES', 'TF-IDF', '5,000 text features', 'Text preprocessing and TF-IDF turn text into a 5,000-feature representation for classification.'],
      ['MODEL', 'XGBoost', '300 estimators', 'The classifier was evaluated across six emotion classes on 2,000 validation samples.'],
      ['INFERENCE', 'Flask', 'Serialized model artifacts', 'A Flask inference application uses the saved model, vectorizer, and label encoder.']
    ]
  },
  data: {
    project: 'AI DATA ANALYST / IN DEVELOPMENT',
    layers: [
      ['INGESTION', 'CSV', 'Dataset upload', 'CSV ingestion provides the entry point for dataset inspection and analysis.'],
      ['PROFILING', 'Pandas', 'Structure & missing values', 'Dataset profiling surfaces structure and missing values before analytical operations.'],
      ['ANALYSIS', 'FastAPI', 'Analytical functions', 'Three analytical functions support six aggregation operations and five time-series frequencies. LLM-based selection remains in development.']
    ]
  }
};
const computeCanvas = document.querySelector('#compute-canvas');
const computeLayers = [...document.querySelectorAll('[data-layer]')];
let activeScene = 'software';
let activeLayer = 0;
let sceneManuallySelected = false;
function selectLayer(index) {
  activeLayer = index;
  const layer = sceneContent[activeScene].layers[index];
  computeLayers.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.layer) === index)));
  document.querySelector('#layer-name').textContent = layer[0] + ' / ' + layer[1];
  document.querySelector('#layer-description').textContent = layer[3];
}
function selectScene(scene) {
  if (!sceneContent[scene]) return;
  activeScene = scene;
  computeCanvas.dataset.scene = scene;
  document.querySelector('#scene-project').textContent = sceneContent[scene].project;
  document.querySelectorAll('[data-scene]').forEach(button => {
    if (button.tagName === 'BUTTON') button.setAttribute('aria-pressed', String(button.dataset.scene === scene));
  });
  computeLayers.forEach(button => {
    const layer = sceneContent[scene].layers[Number(button.dataset.layer)];
    button.querySelector('.layer-type').textContent = layer[0];
    button.querySelector('strong').textContent = layer[1];
    button.querySelector('.layer-detail').textContent = layer[2];
  });
  document.querySelectorAll('.story-chapter').forEach(chapter => chapter.classList.toggle('is-active', chapter.dataset.chapter === scene));
  document.querySelectorAll('.scene-progress i').forEach((indicator, index) => indicator.classList.toggle('is-active', index === ['software', 'ml', 'data'].indexOf(scene)));
  selectLayer(activeLayer);
}
computeLayers.forEach(button => button.addEventListener('click', () => selectLayer(Number(button.dataset.layer))));
document.querySelectorAll('button[data-scene]').forEach(button => button.addEventListener('click', () => {
  sceneManuallySelected = true;
  selectScene(button.dataset.scene);
}));
const layerToggle = document.querySelector('#layer-toggle');
layerToggle.addEventListener('click', () => {
  const expanded = layerToggle.getAttribute('aria-pressed') !== 'true';
  layerToggle.setAttribute('aria-pressed', String(expanded));
  layerToggle.textContent = expanded ? 'Collapse layers' : 'Separate layers';
  computeCanvas.classList.toggle('layers-collapsed', !expanded);
});
selectScene('software');

// Native scrolling chooses the nearby chapter; it never takes over wheel or touch input.
if ('IntersectionObserver' in window) {
  const chapterObserver = new IntersectionObserver(entries => {
    if (sceneManuallySelected) return;
    const chapter = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (chapter && matchMedia('(min-width: 901px)').matches) selectScene(chapter.target.dataset.chapter);
  }, { rootMargin: '-20% 0px -35% 0px', threshold: [0, .2, .5] });
  document.querySelectorAll('.story-chapter').forEach(chapter => chapterObserver.observe(chapter));
  const motionObserver = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('in-motion', entry.isIntersecting)), { rootMargin: '50px' });
  document.querySelectorAll('.project-notebook, .compute-canvas, .project-preview').forEach(element => motionObserver.observe(element));
} else {
  document.querySelectorAll('.project-notebook, .compute-canvas, .project-preview').forEach(element => element.classList.add('in-motion'));
}

// A button choice takes precedence over automatic scroll positioning, including
// the browser's own scroll-to-focus when a control is outside the viewport.
function resumeScrollScene() {
  if (!sceneManuallySelected) return;
  sceneManuallySelected = false;
  requestAnimationFrame(() => {
    if (!matchMedia('(min-width: 901px)').matches) return;
    const chapters = [...document.querySelectorAll('.story-chapter')];
    const visible = chapters.filter(chapter => {
      const box = chapter.getBoundingClientRect();
      return box.bottom > 120 && box.top < innerHeight;
    });
    visible.sort((a, b) => {
      const boxA = a.getBoundingClientRect(), boxB = b.getBoundingClientRect();
      return Math.abs(boxA.top + boxA.height / 2 - innerHeight / 2) - Math.abs(boxB.top + boxB.height / 2 - innerHeight / 2);
    });
    if (visible[0]) selectScene(visible[0].dataset.chapter);
  });
}
addEventListener('wheel', resumeScrollScene, { passive: true });
addEventListener('touchmove', resumeScrollScene, { passive: true });
addEventListener('keydown', event => {
  if (event.target.closest('button, input, textarea, select, [contenteditable="true"]')) return;
  if (['PageDown', 'PageUp', 'Home', 'End', 'ArrowDown', 'ArrowUp', ' '].includes(event.key)) resumeScrollScene();
});

// Small, bounded pointer responses enhance mouse input; all actions remain tap/keyboard accessible.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.project-notebook, .compute-canvas, .project-card').forEach(surface => {
    let pendingPointer = false;
    let pointerX = .5, pointerY = .5;
    surface.addEventListener('pointermove', event => {
      if (motionPaused || event.pointerType !== 'mouse') return;
      const box = surface.getBoundingClientRect();
      pointerX = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
      pointerY = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
      if (pendingPointer) return;
      pendingPointer = true;
      requestAnimationFrame(() => {
        surface.style.setProperty('--pointer-x', pointerX);
        surface.style.setProperty('--pointer-y', pointerY);
        pendingPointer = false;
      });
    });
    surface.addEventListener('pointerleave', () => {
      surface.style.setProperty('--pointer-x', .5);
      surface.style.setProperty('--pointer-y', .5);
    });
  });
}

// Decorative pointer feedback keeps the native cursor and never captures input.
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const cursorHalo = document.createElement('div');
cursorHalo.className = 'cursor-halo';
cursorHalo.setAttribute('aria-hidden', 'true');
cursorHalo.innerHTML = '<span class="cursor-outline"></span><span class="cursor-point"></span>';
document.body.appendChild(cursorHalo);
let cursorFrame = 0;
let cursorStarted = false;
let cursorX = 0, cursorY = 0, cursorTargetX = 0, cursorTargetY = 0;
function hideCursorHalo() {
  cursorHalo.classList.remove('is-visible', 'is-pressed', 'is-interactive');
  cursorStarted = false;
  if (cursorFrame) cancelAnimationFrame(cursorFrame);
  cursorFrame = 0;
}
function drawCursorHalo() {
  cursorFrame = 0;
  if (motionPaused || motionPreference.matches || !finePointer.matches || document.hidden) {
    hideCursorHalo();
    return;
  }
  cursorX += (cursorTargetX - cursorX) * .24;
  cursorY += (cursorTargetY - cursorY) * .24;
  cursorHalo.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
  if (Math.abs(cursorTargetX - cursorX) + Math.abs(cursorTargetY - cursorY) > .15) {
    cursorFrame = requestAnimationFrame(drawCursorHalo);
  }
}
document.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !finePointer.matches || motionPaused || motionPreference.matches) {
    hideCursorHalo();
    return;
  }
  cursorTargetX = event.clientX;
  cursorTargetY = event.clientY;
  if (!cursorStarted) {
    cursorX = cursorTargetX;
    cursorY = cursorTargetY;
    cursorStarted = true;
  }
  cursorHalo.classList.add('is-visible');
  cursorHalo.classList.toggle('is-interactive', Boolean(event.target.closest('a, button, summary, input, [role="button"]')));
  if (!cursorFrame) cursorFrame = requestAnimationFrame(drawCursorHalo);
}, { passive: true });
document.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse') cursorHalo.classList.add('is-pressed');
  else hideCursorHalo();
}, { passive: true });
document.addEventListener('pointerup', () => cursorHalo.classList.remove('is-pressed'), { passive: true });
document.addEventListener('pointerout', event => { if (!event.relatedTarget) hideCursorHalo(); }, { passive: true });
document.addEventListener('keydown', hideCursorHalo);
document.addEventListener('visibilitychange', () => { if (document.hidden) hideCursorHalo(); });
addEventListener('blur', hideCursorHalo);
finePointer.addEventListener('change', hideCursorHalo);
motionPreference.addEventListener('change', hideCursorHalo);
