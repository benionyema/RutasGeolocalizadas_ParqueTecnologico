/* React solo en las partes interactivas de la portada: tarjetas y planificador. */
function Card({ r }) {
  const [miss, setMiss] = useState(false), src = 'images/' + PHOTO[r.id], n = loc(r, 'name');
  return html`<article className="ruta-card h-100 d-flex flex-column">
  <div className="foto">${miss ? html`<p className="m-0 fw-bold">${t('card_missing')}<br/><code>${src}</code></p>` : html`<img src=${src} alt=${t('photo_alt', { n })} loading="lazy" onError=${() => setMiss(true)}/>`}</div>
  <div className="p-3 d-flex flex-column flex-grow-1 gap-2">
   <h3 className="h5 m-0">${n}</h3><div><${Badge} d=${r.difficulty}/></div>
   <p className="m-0">${loc(r, 'desc')}</p>
   <p className="m-0 fw-bold">${fmt(r.km)} ${t('km')} · ${t('oneway')}</p>
   <a className="btn btn-primary mt-auto" href=${'rutas.html#' + r.id}>${t('card_view')}<span className="visually-hidden">: ${n}</span></a>
  </div></article>`}
function useRoutes() { const [s, set] = useState({ r: [], err: false }); useEffect(() => { loadRoutes().then(r => set({ r, err: false })).catch(() => set({ r: [], err: true })) }, []); return s }
function Featured() {
  useLang(); const { r, err } = useRoutes();
  if (err) return html`<p className="alert alert-danger" role="alert">${t('load_err')}</p>`;
  return html`<div className="row g-4">${r.map(x => html`<div className="col-md-6 col-xl-4" key=${x.id}><${Card} r=${x}/></div>`)}</div>`
}
function Planner() {
  useLang(); const { r } = useRoutes();
  const [days, setDays] = useState(''), [ints, setInts] = useState([]), [errs, setErrs] = useState([]), [plan, setPlan] = useState(null), sum = useRef(), out = useRef();
  function submit(e) {
    e.preventDefault(); const er = [];
    if (days.trim() === '') er.push(['days', 'err_days_req']); else if (!/^[1-7]$/.test(days.trim())) er.push(['days', 'err_days_range']);
    if (!ints.length) er.push(['ints', 'err_int']);
    setErrs(er); setPlan(null);
    if (er.length) { setTimeout(() => sum.current && sum.current.focus(), 0); return }
    const sc = r.map(x => ({ r: x, m: x.cats.filter(c => ints.includes(c)) })).sort((a, b) => b.m.length - a.m.length || a.r.km - b.r.km);
    const n = +days.trim(); setPlan({ list: Array.from({ length: n }, (_, i) => sc[i % sc.length]), extra: n > sc.length });
    setTimeout(() => out.current && out.current.focus(), 0)
  }
  const err = k => { const e = errs.find(x => x[0] === k); return e && e[1] };
  const toggle = c => setInts(ints.includes(c) ? ints.filter(x => x !== c) : [...ints, c]);
  return html`<div className="row g-4"><div className="col-lg-6">
  <form onSubmit=${submit} noValidate>
   ${errs.length > 0 && html`<div ref=${sum} tabIndex="-1" role="alert" className="alert alert-danger"><p className="fw-bold m-0">${t('err_sum')}</p><ul className="m-0">${errs.map(([k, m]) => html`<li key=${k}><a href=${'#f-' + k}>${t(m)}</a></li>`)}</ul></div>`}
   <div className="mb-3"><label className="form-label" htmlFor="f-days">${t('plan_days')}</label>
    <input id="f-days" className=${'form-control' + (err('days') ? ' is-invalid' : '')} type="text" inputMode="numeric" value=${days} onChange=${e => setDays(e.target.value)} aria-required="true" aria-invalid=${!!err('days')} aria-describedby=${err('days') ? 'e-days' : undefined}/>
    ${err('days') && html`<p id="e-days" className="invalid-msg mt-1 mb-0">${t(err('days'))}</p>`}</div>
   <fieldset className="mb-3" id="f-ints" tabIndex="-1" aria-describedby=${err('ints') ? 'e-ints' : undefined}><legend className="fs-6">${t('plan_int')}</legend>
    ${INTS.map(c => html`<div className="form-check" key=${c}><input className="form-check-input" type="checkbox" id=${'i-' + c} checked=${ints.includes(c)} onChange=${() => toggle(c)}/><label className="form-check-label" htmlFor=${'i-' + c}>${t('int_' + c)}</label></div>`)}
    ${err('ints') && html`<p id="e-ints" className="invalid-msg mt-1 mb-0">${t(err('ints'))}</p>`}</fieldset>
   <button className="btn btn-primary" type="submit">${t('plan_submit')}</button>
  </form></div>
  <div className="col-lg-6" aria-live="polite">${plan && html`<div ref=${out} tabIndex="-1"><h3 className="h4">${t('plan_result')}</h3>
   <ol className="list-unstyled">${plan.list.map((p, i) => html`<li key=${i} className="list-ruta"><h4 className="h5">${t('plan_day', { n: i + 1 })}: ${loc(p.r, 'name')}</h4>
    <p className="m-0"><${Badge} d=${p.r.difficulty}/> ${fmt(p.r.km)} ${t('km')}</p>
    <p className="m-0">${t('plan_match')}: ${p.m.length ? p.m.map(c => t('int_' + c)).join(', ') : t('plan_none')}.</p>
    <a href=${'rutas.html#' + p.r.id}>${t('card_view')}</a></li>`)}</ol>
   ${plan.extra && html`<p>${t('plan_extra')}</p>`}</div>`}</div></div>`
}
ReactDOM.createRoot(document.getElementById('featured-root')).render(html`<${Featured}/>`);
ReactDOM.createRoot(document.getElementById('planner-root')).render(html`<${Planner}/>`);
