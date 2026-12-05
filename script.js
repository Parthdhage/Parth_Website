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
// The workbench switches between actual project material and a working calculator.
const benchContent = {
  vehicle: ['TEAM VARCAS / eBAJA', 'I worked on the electrical system. This is the vehicle around it.', 'TEAM VEHICLE RENDER'],
  circuit: ['PROTEUS / CATIA / EMBEDDED C', 'From system layout to simulated control logic.', 'ELECTRICAL SYSTEMS'],
  calculator: ['PYTHON / AXLEMETRY', 'Move the inputs. See the calculation. Open the full app.', 'INTERACTIVE CALCULATION']
};
document.querySelectorAll('[data-bench]').forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.bench;
  document.querySelectorAll('[data-bench]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('.stage-view').forEach(view => { view.hidden = view.id !== 'view-' + selected; });
  document.querySelector('#stage-discipline').textContent = benchContent[selected][0];
  document.querySelector('#stage-caption').textContent = benchContent[selected][1];
  document.querySelector('#stage-source').textContent = benchContent[selected][2];
}));
const torqueInput = document.querySelector('#demo-torque');
const rpmInput = document.querySelector('#demo-rpm');
function updatePower() {
  const torque = Number(torqueInput.value), rpm = Number(rpmInput.value);
  document.querySelector('#torque-value').textContent = torque + ' N·m';
  document.querySelector('#rpm-value').textContent = rpm + ' rpm';
  document.querySelector('#power-value').textContent = (2 * Math.PI * torque * rpm / 60000).toFixed(2);
}
[torqueInput, rpmInput].forEach(input => input.addEventListener('input', updatePower));
updatePower();
const stage = document.querySelector('#workbench-stage');
stage.addEventListener('pointermove', event => {
  if (motionPaused || event.pointerType !== 'mouse') return;
  const box = stage.getBoundingClientRect();
  stage.style.setProperty('--tilt-x', ((event.clientX - box.left) / box.width - .5) * 5 + 'deg');
  stage.style.setProperty('--tilt-y', ((event.clientY - box.top) / box.height - .5) * -4 + 'deg');
});
stage.addEventListener('pointerleave', () => { stage.style.setProperty('--tilt-x', '0deg'); stage.style.setProperty('--tilt-y', '0deg'); });
