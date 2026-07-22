// ---------- Cursor spotlight ----------
const glow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', (e) => {
  glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
});

// ---------- Live clock (Nigeria) ----------
function updateClock() {
  const t = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Lisbon'
  });
  document.getElementById('clock').textContent = t;
}
updateClock();
setInterval(updateClock, 30000);

// ---------- Projects list ----------
const projects = [
  { n: '01', title: 'Meridian Studio', tag: 'Brand · Web', year: '2025', blurb: 'A living identity system for a boutique architecture practice.', color: '#e07a3c' },
  { n: '02', title: 'Halcyon FM',      tag: 'Product · Audio', year: '2025', blurb: 'Reimagining ambient radio as a spatial, hand-tuned instrument.', color: '#4a90c2' },
  { n: '03', title: 'Field Notes OS',  tag: 'App · Editorial', year: '2024', blurb: 'A writing tool for journalists in the field. Offline-first.',    color: '#7cb87c' },
  { n: '04', title: 'Kioski Coffee',   tag: 'Brand · Retail',  year: '2024', blurb: 'A neighborhood coffee bar in Helsinki. Wordmark and packaging.',  color: '#d4915a' },
];
const list = document.getElementById('projects');
projects.forEach(p => {
  const a = document.createElement('a');
  a.className = 'project';
  a.href = '#';
  a.innerHTML = `
    <span class="p-num">${p.n}</span>
    <span class="p-title">${p.title}</span>
    <span class="p-blurb">${p.blurb}</span>
    <span class="p-tag mono">${p.tag}</span>
    <span class="p-year">${p.year}</span>
    <div class="p-preview" style="background: linear-gradient(135deg, ${p.color}, #2a251f);"></div>
  `;
  list.appendChild(a);
});

// ---------- Interactive dot matrix ----------
const pg = document.getElementById('playground');
const COLS = 24, ROWS = 12;
const cells = [];
for (let i = 0; i < COLS * ROWS; i++) {
  const cell = document.createElement('div');
  cell.className = 'cell';
  const dot = document.createElement('span');
  cell.appendChild(dot);
  pg.appendChild(cell);
  cells.push(dot);
}
pg.addEventListener('mousemove', (e) => {
  const r = pg.getBoundingClientRect();
  const mx = (e.clientX - r.left) / r.width;
  const my = (e.clientY - r.top) / r.height;
  cells.forEach((dot, i) => {
    const col = i % COLS, row = Math.floor(i / COLS);
    const dx = col / (COLS - 1) - mx;
    const dy = row / (ROWS - 1) - my;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const scale = Math.max(0.3, 1.8 - dist * 3);
    const hue = 40 - dist * 60;
    dot.style.transform = `scale(${scale})`;
    dot.style.background = `hsl(${hue}, 80%, 60%)`;
  });
});
pg.addEventListener('mouseleave', () => {
  cells.forEach(d => { d.style.transform = 'scale(1)'; d.style.background = ''; });
});

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
