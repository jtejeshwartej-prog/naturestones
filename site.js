const top_ = document.querySelector('.top'), burger = document.querySelector('.burger');
burger.onclick = () => burger.setAttribute('aria-expanded', top_.classList.toggle('open'));
const onScroll = () => top_.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, {passive: true}); onScroll();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -40px'});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Filters
const chosen = {};
document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
  const group = b.parentElement;
  group.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  chosen[group.dataset.key] = b.dataset.v;
  let shown = 0;
  document.querySelectorAll('.proj, .tile').forEach(item => {
    const ok = Object.entries(chosen).every(([k, v]) => !v || (k === 'type' ? v.split(' ').includes(item.dataset.type) : item.dataset[k] === v));
    item.hidden = !ok; if (ok) { shown++; item.classList.add('in'); }
  });
  const empty = document.querySelector('.empty'); if (empty) empty.hidden = shown > 0;
});

// Full-screen viewer
let box, list = [], at = 0, opener;
function show(i) {
  at = (i + list.length) % list.length;
  const t = list[at], type = t.dataset.type, stage = box.querySelector('.stage');
  const el = document.createElement(type === 'video' ? 'video' : type === 'youtube' ? 'iframe' : 'img');
  el.src = t.dataset.src;
  if (type === 'video') { el.controls = el.autoplay = el.playsInline = true; }
  if (type === 'youtube') el.allow = 'autoplay; fullscreen; encrypted-media';
  if (type === 'image') el.alt = t.dataset.cap;
  const cap = document.createElement('div'); cap.textContent = t.dataset.cap;
  stage.replaceChildren(el, cap);
}
function close() { box.remove(); box = null; document.body.style.overflow = ''; opener.focus(); }
document.querySelectorAll('.tile').forEach(tile => tile.onclick = () => {
  opener = tile; list = [...document.querySelectorAll('.tile:not([hidden])')];
  box = document.createElement('div'); box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<div class="stage"></div><button class="lb-x" aria-label="Close">×</button><button class="lb-p" aria-label="Previous">‹</button><button class="lb-n" aria-label="Next">›</button>';
  document.body.append(box); document.body.style.overflow = 'hidden';
  box.querySelector('.lb-x').onclick = close;
  box.querySelector('.lb-p').onclick = () => show(at - 1);
  box.querySelector('.lb-n').onclick = () => show(at + 1);
  let x = 0;
  box.ontouchstart = e => x = e.touches[0].clientX;
  box.ontouchend = e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 60) show(at + (d < 0 ? 1 : -1)); };
  show(list.indexOf(tile)); box.querySelector('.lb-x').focus();
});
addEventListener('keydown', e => {
  if (!box) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
});
