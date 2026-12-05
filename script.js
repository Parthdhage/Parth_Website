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
// Dependency-free 3D projection. Rendering pauses offscreen and in background tabs.
const canvas = document.querySelector('#network-canvas');
const context = canvas.getContext('2d');
if (context) {
  const points = Array.from({ length: 112 }, (_, i) => { const y = 1 - (i / 111) * 2, r = Math.sqrt(1 - y * y), angle = i * Math.PI * (3 - Math.sqrt(5)); return { x: Math.cos(angle) * r, y, z: Math.sin(angle) * r, group: i % 3 }; });
  const edges = [];
  points.forEach((p, i) => { points.slice(i + 1).forEach((q, j) => { if (Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z) < .42) edges.push([i, i + j + 1]); }); });
  let width = 0, height = 0, rotation = .35, tilt = -.16, dragging = false, previousX = 0, previousY = 0, focus = 'all', inView = true, lastFrame = 0, dirty = true;
  const pointer = { x: 0, y: 0 };
  function sizeCanvas() { const box = canvas.getBoundingClientRect(); width = box.width; height = box.height; const dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); context.setTransform(dpr, 0, 0, dpr, 0, 0); dirty = true; }
  if ('ResizeObserver' in window) new ResizeObserver(sizeCanvas).observe(canvas); else addEventListener('resize', sizeCanvas);
  sizeCanvas();
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { inView = entries[0].isIntersecting; dirty = true; }).observe(canvas);
  canvas.addEventListener('pointerdown', event => { if (event.pointerType === 'touch') return; dragging = true; previousX = event.clientX; previousY = event.clientY; canvas.classList.add('dragging'); canvas.setPointerCapture(event.pointerId); });
  canvas.addEventListener('pointermove', event => { const box = canvas.getBoundingClientRect(); pointer.x = (event.clientX - box.left - width / 2) / width; pointer.y = (event.clientY - box.top - height / 2) / height; if (dragging) { rotation += (event.clientX - previousX) * .008; tilt = Math.max(-.8, Math.min(.8, tilt + (event.clientY - previousY) * .006)); previousX = event.clientX; previousY = event.clientY; } dirty = true; });
  function releasePointer() { dragging = false; canvas.classList.remove('dragging'); }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => canvas.addEventListener(type, releasePointer));
  canvas.addEventListener('pointerleave', () => { pointer.x = 0; pointer.y = 0; dirty = true; });
  const focusContent = { all: ['Python', 'FastAPI', 'Scikit-learn', 'Ideas connect. Systems emerge.'], ai: ['XGBoost', 'Pandas', 'Groq API', 'From raw data to useful intelligence.'], web: ['React', 'REST APIs', 'Node.js', 'Connecting interfaces, APIs, and data.'] };
  document.querySelectorAll('[data-focus]').forEach(button => button.addEventListener('click', () => { focus = button.dataset.focus; document.querySelectorAll('[data-focus]').forEach(item => item.setAttribute('aria-pressed', String(item === button))); ['a', 'b', 'c'].forEach((label, i) => { document.querySelector('#node-label-' + label).textContent = focusContent[focus][i]; }); document.querySelector('#visual-caption').textContent = focusContent[focus][3]; dirty = true; }));
  function render(timestamp) {
    requestAnimationFrame(render);
    if (document.hidden || !inView || (motionPaused && !dirty)) { lastFrame = timestamp; return; }
    const delta = Math.min((timestamp - lastFrame) || 16, 40); lastFrame = timestamp;
    if (!motionPaused && !dragging) rotation += delta * .000085;
    dirty = false; context.clearRect(0, 0, width, height);
    const radius = Math.min(width * .345, height * .38), cx = width / 2, cy = height / 2 + 6, rot = rotation + (motionPaused ? 0 : pointer.x * .12), pitch = tilt + (motionPaused ? 0 : pointer.y * .1);
    const projected = points.map(p => { const x = p.x * Math.cos(rot) + p.z * Math.sin(rot), z = -p.x * Math.sin(rot) + p.z * Math.cos(rot), y = p.y * Math.cos(pitch) - z * Math.sin(pitch), depth = p.y * Math.sin(pitch) + z * Math.cos(pitch), scale = 3.6 / (3.6 - depth); return { x: cx + x * radius * scale, y: cy + y * radius * scale, depth, group: p.group }; });
    context.strokeStyle = '#b9a1e91c'; context.lineWidth = .7; context.beginPath(); context.ellipse(cx, cy, radius * 1.16, radius * .34, -.45, 0, Math.PI * 2); context.stroke(); context.beginPath(); context.ellipse(cx, cy, radius * 1.13, radius * 1.13, 0, 0, Math.PI * 2); context.setLineDash([2, 8]); context.stroke(); context.setLineDash([]);
    const activeGroup = focus === 'ai' ? 0 : focus === 'web' ? 1 : -1;
    edges.forEach(([i, j]) => { const a = projected[i], b = projected[j], alpha = .07 + ((a.depth + b.depth + 2) / 4) * .28, active = activeGroup === -1 || a.group === activeGroup || b.group === activeGroup; context.strokeStyle = active ? `rgba(184,160,236,${alpha})` : `rgba(120,120,145,${alpha * .2})`; context.lineWidth = active ? .7 : .5; context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(b.x, b.y); context.stroke(); });
    projected.sort((a, b) => a.depth - b.depth).forEach(p => { const active = activeGroup === -1 || p.group === activeGroup, alpha = active ? .35 + ((p.depth + 1) / 2) * .65 : .12; context.fillStyle = p.group === 0 && active ? `rgba(214,245,132,${alpha})` : `rgba(204,181,255,${alpha})`; context.shadowBlur = p.depth > .6 && active ? 8 : 0; context.shadowColor = '#b99bea77'; context.beginPath(); context.arc(p.x, p.y, active ? 1.3 + ((p.depth + 1) / 2) * 1.7 : 1, 0, Math.PI * 2); context.fill(); });
    context.shadowBlur = 0; context.fillStyle = '#d6f584'; context.font = '12px monospace'; context.textAlign = 'center'; context.fillText('p.', cx, cy + 4);
  }
  requestAnimationFrame(render);
}
