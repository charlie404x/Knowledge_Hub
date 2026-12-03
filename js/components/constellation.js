// Mapa de conocimiento: cada nodo es un área (tamaño según sus temas) y las líneas,
// los vínculos declarados entre áreas en los datos. Los nodos son enlaces navegables.
import { esc } from '../core/dom.js';
import { href } from '../core/router.js';
import { catalog } from '../services/catalog.js';
import { learning } from '../services/learning.js';

export function mountConstellation(box, panel) {
  const svg = box.querySelector('svg');
  const areas = catalog.areas();
  let selected = areas[0].id;

  const showPanel = (id) => {
    const a = catalog.area(id);
    const p = learning.areaProgress(id);
    panel.dataset.tone = a.tone;
    panel.innerHTML = `<span class="cp-kicker">${a.origin === 'original' ? 'Área del documento original' : 'Área complementaria'}</span>
      <a href="${href.area(a.id)}" class="cp-title">${esc(a.name)}</a>
      <span class="cp-meta">${a.subjects.length} asignaturas · ${a.topicCount} temas · ${p.pct}% completado</span>`;
  };

  const draw = () => {
    const W = box.clientWidth;
    const H = box.clientHeight;
    if (!W || !H) return;
    const cx = W / 2;
    const cy = H / 2;
    const R1 = Math.min(W, H) * 0.25;
    const R2 = Math.min(W, H) * 0.43;
    const inner = areas.filter((a) => a.origin === 'original');
    const outer = areas.filter((a) => a.origin !== 'original');
    const pos = new Map();
    const place = (list, R, off) => list.forEach((a, i) => {
      const ang = off + (i / list.length) * Math.PI * 2;
      pos.set(a.id, [cx + Math.cos(ang) * R * (W > H ? 1.18 : 1), cy + Math.sin(ang) * R]);
    });
    place(inner, R1, -Math.PI / 2);
    place(outer, R2, -Math.PI / 2 + Math.PI / outer.length);
    const maxT = Math.max(...areas.map((a) => a.topicCount));
    const rad = (a) => 9 + Math.sqrt(a.topicCount / maxT) * (W < 420 ? 9 : 13);

    const links = [];
    const seen = new Set();
    for (const a of areas) for (const r of a.related) {
      const k = [a.id, r].sort().join('|');
      if (seen.has(k) || !pos.has(r)) continue;
      seen.add(k);
      links.push([a.id, r]);
    }
    const sel = selected;
    const linkHTML = links.map(([a, b]) => {
      const [x1, y1] = pos.get(a);
      const [x2, y2] = pos.get(b);
      const on = a === sel || b === sel;
      const mx = (x1 + x2) / 2 + (cy - (y1 + y2) / 2) * 0.18;
      const my = (y1 + y2) / 2 + ((x1 + x2) / 2 - cx) * 0.18;
      return `<path class="cl-link ${on ? 'on' : ''}" data-a="${a}" data-b="${b}" d="M${x1},${y1} Q${mx},${my} ${x2},${y2}"/>`;
    }).join('');
    const nodeHTML = areas.map((a) => {
      const [x, y] = pos.get(a.id);
      const r = rad(a);
      const p = learning.areaProgress(a.id).pct;
      const c = 2 * Math.PI * (r + 4);
      return `<a href="${href.area(a.id)}" class="cl-node ${a.id === sel ? 'sel' : ''}" data-id="${a.id}" data-tone="${a.tone}" aria-label="${esc(a.name)}: ${a.topicCount} temas">
        <circle class="cl-halo" cx="${x}" cy="${y}" r="${r + 9}"/>
        ${p ? `<circle class="cl-prog" cx="${x}" cy="${y}" r="${r + 4}" stroke-dasharray="${c * p / 100} ${c}" transform="rotate(-90 ${x} ${y})"/>` : ''}
        <circle class="cl-dot ${a.origin}" cx="${x}" cy="${y}" r="${r}"/>
        <text x="${x}" y="${y + 4.5}" text-anchor="middle">${String(a.num).padStart(2, '0')}</text>
      </a>`;
    }).join('');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<ellipse class="cl-orbit" cx="${cx}" cy="${cy}" rx="${R1 * (W > H ? 1.18 : 1)}" ry="${R1}"/>
      <ellipse class="cl-orbit" cx="${cx}" cy="${cy}" rx="${R2 * (W > H ? 1.18 : 1)}" ry="${R2}"/>
      ${linkHTML}${nodeHTML}`;
  };

  const select = (id) => {
    if (id === selected) return;
    selected = id;
    svg.querySelectorAll('.cl-node').forEach((n) => n.classList.toggle('sel', n.dataset.id === id));
    svg.querySelectorAll('.cl-link').forEach((l) => l.classList.toggle('on', l.dataset.a === id || l.dataset.b === id));
    showPanel(id);
  };
  svg.addEventListener('mouseover', (e) => { const n = e.target.closest('.cl-node'); if (n) select(n.dataset.id); });
  svg.addEventListener('focusin', (e) => { const n = e.target.closest('.cl-node'); if (n) select(n.dataset.id); });

  const ro = new ResizeObserver(draw);
  ro.observe(box);
  draw();
  showPanel(selected);
  return () => ro.disconnect();
}
