/* Mapa Leaflet (JS normal) + React para filtros, listado y geolocalización. */
const COL = () => document.documentElement.dataset.cb === '1' ? ['#005A8D', '#8F3E00', '#4D4D00'] : ['#0A6F7A', '#6F4A00', '#A3264B'];
const DASH = ['', '10 8', '2 8'];
const mapApi = (() => {
  let map, group = {}, user, acc, ready = false, routes = [];
  const mk = (a, b) => [a[1], a[0]];
  function init(rs) {
    routes = rs;
    const street = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' });
    const topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '© OpenTopoMap (CC-BY-SA)' });
    const sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Imagery © Esri' });
    map = L.map('map', { layers: [street] }).setView([START.lat, START.lon], 12);
    L.control.layers({ [t('layer_street')]: street, [t('layer_topo')]: topo, [t('layer_sat')]: sat }).addTo(map);
    L.marker([START.lat, START.lon], { title: t('popup_start') }).addTo(map).bindPopup(t('popup_start'));
    rs.forEach((r, i) => {
      const ll = r.coords.map(mk), g = L.featureGroup();
      L.polyline(ll, { color: '#fff', weight: 9, opacity: .85 }).addTo(g);
      L.polyline(ll, { color: COL()[i], weight: 5, dashArray: DASH[i] }).addTo(g).bindPopup(loc(r, 'name'));
      r.pois.forEach(p => L.circleMarker(mk(p.coord), { radius: 7, color: '#12232A', weight: 3, fillColor: '#fff', fillOpacity: 1 }).addTo(g).bindPopup('<strong>' + loc(p, 'name') + '</strong><br>' + loc(p, 'desc') + '<br>' + fmt(p.km) + ' ' + t('km')));
      group[r.id] = g; g.addTo(map)
    }); ready = true
  }
  return {
    init,
    show(ids) {
      if (!ready) return; routes.forEach(r => ids.includes(r.id) ? group[r.id].addTo(map) : map.removeLayer(group[r.id]));
      const gs = ids.map(i => group[i].getBounds()); if (gs.length) map.fitBounds(gs.reduce((a, b) => a.extend(b)), { padding: [30, 30] })
    },
    focus(id) { if (!ready) return; map.fitBounds(group[id].getBounds(), { padding: [30, 30] }) },
    setUser(lat, lon, a) {
      if (!ready) return; if (user) map.removeLayer(user), map.removeLayer(acc);
      user = L.marker([lat, lon], { title: t('you') }).addTo(map).bindPopup(t('you')); acc = L.circle([lat, lon], { radius: a, color: '#12232A', weight: 2, fillOpacity: .1 }).addTo(map);
      map.fitBounds(L.latLngBounds([[lat, lon], [START.lat, START.lon]]), { padding: [40, 40] })
    },
    recolor() { routes.forEach((r, i) => group[r.id].eachLayer(l => { if (l.options.dashArray !== undefined && l.options.weight === 5) l.setStyle({ color: COL()[i] }) })) }
  }
})();
function Geo() {
  useLang(); const [st, setSt] = useState({ k: '', p: {} }), [follow, setF] = useState(false), w = useRef(), [off, setOff] = useState(!navigator.onLine);
  useEffect(() => { const a = () => setOff(false), b = () => setOff(true); addEventListener('online', a); addEventListener('offline', b); return () => { removeEventListener('online', a); removeEventListener('offline', b) } }, []);
  const ok = p => {
    const c = p.coords; mapApi.setUser(c.latitude, c.longitude, c.accuracy);
    setSt({ k: 'geo_dist', p: { d: fmt(haversine([c.longitude, c.latitude], [START.lon, START.lat])), a: Math.round(c.accuracy) } })
  };
  const ko = e => setSt({ k: e.code === 1 ? 'geo_denied' : e.code === 3 ? 'geo_timeout' : 'geo_unavailable', p: {} });
  function guard() {
    if (!navigator.geolocation) { setSt({ k: 'geo_unsupported', p: {} }); return false }
    if (!window.isSecureContext && location.hostname !== 'localhost') { setSt({ k: 'geo_https', p: {} }); return false } return true
  }
  function locate() { if (!guard()) return; setSt({ k: 'geo_wait', p: {} }); navigator.geolocation.getCurrentPosition(ok, ko, { enableHighAccuracy: true, timeout: 15000 }) }
  function toggle() {
    if (follow) { navigator.geolocation.clearWatch(w.current); setF(false); return }
    if (!guard()) return; setSt({ k: 'geo_wait', p: {} }); w.current = navigator.geolocation.watchPosition(ok, ko, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 }); setF(true)
  }
  return html`<div className="d-flex flex-wrap gap-2 align-items-center mb-3">
  <button className="btn btn-primary" onClick=${locate}>${t('locate')}</button>
  <button className="btn btn-outline-dark" aria-pressed=${follow} onClick=${toggle}>${follow ? t('unfollow') : t('follow')}</button>
  <a className="btn btn-outline-dark" href="#tramos">${t('map_skip')}</a></div>
  <p role="status" className="fw-bold">${st.k && t(st.k, st.p)}</p>
  ${off && html`<p className="alert alert-warning" role="status">${t('offline')}</p>`}`
}
function List() {
  useLang(); const [rs, setRs] = useState(null), [err, setErr] = useState(false), [dif, setDif] = useState('all'), [cat, setCat] = useState('all'), [max, setMax] = useState(20), [sel, setSel] = useState(null);
  useEffect(() => {
    loadRoutes().then(r => { setRs(r); mapApi.init(r); const h = location.hash.slice(1); if (r.some(x => x.id === h)) { setSel(h); mapApi.focus(h) } }).catch(() => setErr(true));
    const f = () => mapApi.recolor(); addEventListener('cbchange', f); return () => removeEventListener('cbchange', f)
  }, []);
  const vis = rs ? rs.filter(r => (dif === 'all' || r.difficulty === dif) && (cat === 'all' || r.cats.includes(cat)) && r.km <= max) : [];
  useEffect(() => { if (rs) mapApi.show(vis.map(r => r.id)) }, [dif, cat, max, rs]);
  if (err) return html`<p className="alert alert-danger" role="alert">${t('load_err')}</p>`;
  if (!rs) return null;
  const pick = id => { setSel(id); mapApi.focus(id); document.getElementById('map').scrollIntoView({ block: 'nearest' }) };
  return html`<form className="mb-3" onSubmit=${e => e.preventDefault()}><h2 className="h4">${t('f_title')}</h2>
  <div className="row g-3"><div className="col-sm-6"><label className="form-label" htmlFor="fd">${t('f_diff')}</label>
   <select id="fd" className="form-select" value=${dif} onChange=${e => setDif(e.target.value)}><option value="all">${t('f_all')}</option>${Object.keys(DIF).map(k => html`<option key=${k} value=${k}>${t(DIF[k].k)}</option>`)}</select></div>
  <div className="col-sm-6"><label className="form-label" htmlFor="fc">${t('f_cat')}</label>
   <select id="fc" className="form-select" value=${cat} onChange=${e => setCat(e.target.value)}><option value="all">${t('f_all')}</option>${INTS.map(c => html`<option key=${c} value=${c}>${t('int_' + c)}</option>`)}</select></div>
  <div className="col-12"><label className="form-label" htmlFor="fk">${t('f_dist', { n: max })}</label><input id="fk" type="range" className="form-range" min="3" max="20" step="1" value=${max} onChange=${e => setMax(+e.target.value)}/></div></div></form>
  <p role="status" className="fw-bold">${t('results', { n: vis.length })}</p>
  ${vis.length === 0 && html`<p className="alert alert-info">${t('none')}</p>`}
  <section id="tramos" tabIndex="-1" aria-labelledby="tt"><h2 className="h4" id="tt">${t('text_title')}</h2>
  ${vis.map(r => html`<article key=${r.id} id=${r.id} className="list-ruta" aria-current=${sel === r.id}>
   <h3 className="h5">${loc(r, 'name')}</h3><p className="m-0"><${Badge} d=${r.difficulty}/></p>
   <p className="my-2">${loc(r, 'desc')} ${t('distance')}: ${fmt(r.km)} ${t('km')} (${t('oneway')}). ${t('ascent')}: ${r.ascent_m} m.</p>
   <ol className="tramos">${r.pois.slice(1).map((p, i) => html`<li key=${i}>${t('leg', { n: i + 1, a: loc(r.pois[i], 'name'), b: loc(p, 'name'), d: fmt(p.km - r.pois[i].km) })} ${loc(p, 'desc')}</li>`)}</ol>
   <button className="btn btn-outline-dark" onClick=${() => pick(r.id)}>${t('open_map')}<span className="visually-hidden">: ${loc(r, 'name')}</span></button></article>`)}</section>`
}
ReactDOM.createRoot(document.getElementById('geo-root')).render(html`<${Geo}/>`);
ReactDOM.createRoot(document.getElementById('list-root')).render(html`<${List}/>`);
