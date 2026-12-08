(() => {
if (typeof SITE === 'undefined') {
  document.body.innerHTML = '<p style="padding:24px">content.js has a typing mistake. Check for a missing comma or quote in your last change.</p>';
  return;
}
const S = SITE, page = document.body.dataset.page;
const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yt = u => (u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/) || [])[1];
const kind = u => yt(u) ? 'youtube' : /\.(mp4|webm|mov)$/i.test(u) ? 'video' : 'image';
const wa = S.whatsapp.replace(/\D/g, '');
const cover = p => p.media.find(m => kind(m) === 'image') || 'photos/stonework.jpg';
const logo = `<a class="brand" href="index.html"><svg class="mark" viewBox="0 0 40 40"><path d="M4 30l6-9h13l4 9z" fill="currentColor"/><path d="M11 19l5-8h9l5 8z" fill="#b59f7f"/><path d="M29 30l-3-8h7l4 8z" fill="#8d8a84"/><path d="M4 34h33" stroke="currentColor" stroke-width="1.5"/></svg><span>NATURESTONES</span></a>`;
const section = (body, cls = '') => `<section class="${cls}"><div class="wrap">${body}</div></section>`;
const head = (t, href, label) => `<div class="head"><h2>${t}</h2>${href ? `<a href="${href}">${label}</a>` : ''}</div>`;
const services = () => `<div class="services">${S.services.map(s => `<article class="svc reveal"><div class="ph"><img src="${e(s.photo)}" alt="${e(s.title)}" loading="lazy"></div><h3>${e(s.title)}</h3><p>${e(s.text)}</p></article>`).join('')}</div>`;
const projects = list => `<div class="projects">${list.map(p => `<a class="proj reveal" href="project.html?p=${S.projects.indexOf(p)}" data-cat="${e(p.category)}" data-status="${e(p.status.toLowerCase())}"><div class="ph"><img src="${e(cover(p))}" alt="" loading="lazy"></div><small>${e(p.category)} · ${e(p.status)}</small><h3>${e(p.title)}</h3></a>`).join('')}</div>`;
const grid = items => `<div class="masonry">${items.map(({u, cat, cap}) => {
  const k = kind(u), id = yt(u);
  const inner = k === 'video' ? `<video src="${e(u)}#t=0.5" preload="metadata" muted playsinline></video><span class="play">▶</span>`
    : `<img src="${id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : e(u)}" alt="${e(cap)}" loading="lazy">${id ? '<span class="play">▶</span>' : ''}`;
  return `<button class="tile reveal" data-type="${k}" data-cat="${e(cat)}" data-src="${id ? `https://www.youtube-nocookie.com/embed/${id}` : e(u)}" data-cap="${e(cap)}">${inner}</button>`;
}).join('')}</div>`;
const filters = (key, options) => `<div class="filters" data-key="${key}">${options.map(([v, l], i) => `<button class="${i ? '' : 'on'}" data-v="${e(v)}">${e(l)}</button>`).join('')}</div>`;
const cats = () => [['', 'Every category'], ...[...new Set(S.projects.map(p => p.category))].map(c => [c, c])];
const updates = () => S.updates.length ? `<div class="updates">${S.updates.map(u => `<article class="reveal"><small>${e(u.date)}</small><h3>${e(u.title)}</h3><p>${e(u.text)}</p></article>`).join('')}</div>` : '<p class="dim">New updates will appear here.</p>';

// With no server, the form opens WhatsApp or email with the message filled in.
const enquiry = () => `<section class="dark" id="enquiry"><div class="wrap split"><div><h2>Tell us about your space</h2><p>${wa ? 'Your message opens in WhatsApp, ready to send.' : S.email ? 'Your message opens in your email app, ready to send.' : 'Contact details coming soon.'}</p></div>
${wa || S.email ? `<form id="form"><label>Name<input name="name" required></label><label>Service<select name="service"><option>Not sure yet</option>${S.services.map(s => `<option>${e(s.title)}</option>`).join('')}</select></label><label>Message<textarea name="message" rows="4" required></textarea></label><button class="btn light">Send enquiry</button></form>` : ''}</div></section>`;

let main = '';
if (page === 'index') main = `<section class="hero" style="background-image:url('${e(S.mainPhoto)}')"><div class="wrap"><h1>Transforming Spaces with Natural Elegance.</h1><p>${e(S.intro)}</p><a class="btn light" href="projects.html">Explore Our Projects</a></div></section>`
  + section(head('Our Services', 'services.html', 'All services') + services())
  + section(head('Featured Projects', 'projects.html', 'All projects') + projects(S.projects.slice(0, 3)), 'beige')
  + section(head('Latest Updates') + updates()) + enquiry();
if (page === 'about') main = section(`<h1>About Us</h1><p class="lead">${e(S.about)}</p><a class="btn" href="projects.html">See our work</a>`);
if (page === 'services') main = section('<h1>Our Services</h1>' + services()) + enquiry();
if (page === 'projects') main = section('<h1>Projects</h1>' + filters('status', [['', 'All'], ['completed', 'Completed'], ['ongoing', 'Ongoing']]) + filters('cat', cats()) + projects(S.projects) + '<p class="dim empty" hidden>No projects match yet.</p>');
if (page === 'project') {
  const p = S.projects[new URLSearchParams(location.search).get('p')];
  main = section(p ? `<a href="projects.html">← All projects</a><h1>${e(p.title)}</h1><p class="dim">${[p.category, p.status, p.date].filter(Boolean).map(e).join(' · ')}</p><p class="lead">${e(p.description)}</p>${grid(p.media.map(u => ({u, cat: p.category, cap: p.title})))}` : '<h1>Project not found</h1><a class="btn" href="projects.html">All projects</a>');
}
if (page === 'gallery') {
  const seen = new Set(), items = [];
  S.projects.forEach(p => p.media.forEach(u => { if (!seen.has(u)) { seen.add(u); items.push({u, cat: p.category, cap: p.title}); } }));
  main = section('<h1>Gallery</h1>' + filters('type', [['', 'Photos & videos'], ['image', 'Photos'], ['video youtube', 'Videos']]) + filters('cat', cats()) + grid(items) + '<p class="dim empty" hidden>Nothing here yet.</p>');
}
if (page === 'contact') main = section(`<h1>Contact</h1><p class="lead">${[S.phone && 'Phone: ' + S.phone, S.email && 'Email: ' + S.email, S.address].filter(Boolean).map(e).join('<br>')}</p>`) + enquiry();

const nav = [['index', 'Home'], ['about', 'About Us'], ['services', 'Services'], ['projects', 'Projects'], ['gallery', 'Gallery'], ['contact', 'Contact']];
const social = [['Instagram', S.instagram], ['Facebook', S.facebook], ['YouTube', S.youtube]].map(([l, u]) => /^https:\/\//.test(u) ? `<a href="${e(u)}" target="_blank" rel="noopener">${l}</a>` : '').join('');
document.documentElement.classList.add('js');
document.body.className = page === 'index' ? 'home' : '';
document.body.innerHTML = `<header class="top">${logo}<button class="burger" aria-label="Menu"><i></i><i></i></button><nav>${nav.map(([f, l]) => `<a href="${f}.html"${f === page ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav></header><main>${main}</main>
<footer><div class="wrap foot"><div>${logo}<p>Transforming spaces with natural elegance.</p></div><div><h4>Explore</h4><a href="services.html">Services</a><a href="projects.html">Projects</a><a href="gallery.html">Gallery</a></div><div><h4>Contact</h4>${S.phone ? `<a href="tel:${e(S.phone.replace(/[^\d+]/g, ''))}">${e(S.phone)}</a>` : ''}${S.email ? `<a href="mailto:${e(S.email)}">${e(S.email)}</a>` : ''}<span>${e(S.address)}</span><a href="contact.html">Contact us</a></div><div><h4>Follow</h4>${social}</div></div><div class="wrap legal">© ${new Date().getFullYear()} NatureStones</div></footer>`;

const form = document.getElementById('form');
if (form) form.onsubmit = ev => {
  ev.preventDefault();
  const d = new FormData(form), text = `Name: ${d.get('name')}\nService: ${d.get('service')}\n\n${d.get('message')}`;
  location.href = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(text)}` : `mailto:${S.email}?subject=Website%20enquiry&body=${encodeURIComponent(text)}`;
};
const js = document.createElement('script'); js.src = 'site.js'; document.body.append(js);
})();
