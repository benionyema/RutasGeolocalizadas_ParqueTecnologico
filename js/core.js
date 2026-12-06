/* Datos compartidos + ayudas de React (htm, sin compilar). */
const START = { lat: 28.52365, lon: -13.89290 };
const html = htm.bind(React.createElement);
const { useState, useEffect, useRef } = React;
const t = (k, p) => I18N.t(k, p);
function useLang() { const [, s] = useState(0); useEffect(() => { const f = () => s(n => n + 1); window.addEventListener('langchange', f); return () => window.removeEventListener('langchange', f) }, []); return I18N.lang }
const loc = (o, k) => o[k + '_' + I18N.lang] || o[k + '_es'];
const fmt = n => n.toFixed(1).replace('.', I18N.lang === 'es' ? ',' : '.');
function haversine(a, b) {
  const R = 6371, r = Math.PI / 180, x = (b[1] - a[1]) * r, y = (b[0] - a[0]) * r;
  const h = Math.sin(x / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(y / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h))
}
async function loadRoutes() {
  const r = await fetch('data/rutas.geojson'); if (!r.ok) throw new Error('HTTP ' + r.status);
  const g = await r.json(), F = g.features;
  return F.filter(f => f.geometry.type === 'LineString').map(f => {
    const c = f.geometry.coordinates, cum = [0];
    for (let i = 1; i < c.length; i++)cum.push(cum[i - 1] + haversine(c[i - 1], c[i]));
    const pois = F.filter(p => p.geometry.type === 'Point' && p.properties.route === f.properties.id).map(p => {
      const i = c.findIndex(q => q[0] === p.geometry.coordinates[0] && q[1] === p.geometry.coordinates[1]);
      return { ...p.properties, coord: p.geometry.coordinates, km: cum[Math.max(i, 0)] }
    });
    return { ...f.properties, coords: c, km: cum[cum.length - 1], pois }
  })
}
const DIF = { easy: { k: 'diff_easy', s: '●', c: 'dif-easy' }, medium: { k: 'diff_medium', s: '◆', c: 'dif-medium' }, hard: { k: 'diff_hard', s: '▲', c: 'dif-hard' } };
function Badge({ d }) { const x = DIF[d]; return html`<span className=${'badge-dif ' + x.c}><span aria-hidden="true">${x.s}</span>${t(x.k)}</span>` }
const PHOTO = { 'estancos-tetir': 'estancos-tetir.jpg', 'rio-cabras': 'rio-cabras.jpg', 'casillas-del-angel': 'casillas-del-angel.jpg' };
const INTS = ['barranco', 'costa', 'pueblos', 'historia'];
