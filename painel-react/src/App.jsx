import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { createEngine, TICK_MS, LIMITS, LABEL, CCO, GATEWAYS, rainStage, cur, fmt, worstOf } from './engine.js';

const engine = createEngine();
window.__encostaViva = engine;   // usado pelos testes automáticos
const COLOR = { normal: '#22c55e', atencao: '#f59e0b', critico: '#ef4444' };

function useEngine() {
  useSyncExternalStore(engine.subscribe, engine.getVersion);
  return engine.get();
}

/* ======================= barra superior ======================= */
function TopBar({ S, view, setView }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const st = rainStage(S.rain);
  const lastResp = S.audit.find(a => a.action === 'Alerta confirmado');
  return (
    <>
    <div className="govbar">
      <div className="gb-left"><b>Prefeitura Municipal de Salvador</b><span className="gb-sep" />Secretaria Municipal de Inovação e Tecnologia · Semit</div>
      <div className="gb-right">Centro de Operações · CCO<span className="gb-sep" />Codesal · Defesa Civil de Salvador</div>
    </div>
    <header className="topbar">
      <div className="brand">
        <div className="pms-mark" aria-label="Salvador Prefeitura"><span className="pm-1">SALVADOR</span><span className="pm-2">PREFEITURA</span></div>
        <div className="brand-div" />
        <div>
          <h1>Encosta Viva <span className="pill live"><span className="live-dot" /> AO VIVO</span> <span className="pill synthetic">DADOS SINTÉTICOS</span></h1>
          <p>Monitoramento de encostas em tempo real · painel do CCO</p>
        </div>
      </div>
      <div className="top-stats">
        <div className="tstat"><span className="tl">Chuva 72 h · estágio oficial</span><span className="tv">{S.rain} mm <span className={'state ' + st.cls}>{st.name}</span></span></div>
        <div className="tstat"><span className="tl">Resposta do operador</span><span className="tv">{lastResp ? `${lastResp.responseS} s` : '—'}</span></div>
        <div className="tstat"><span className="tl">Leituras recebidas</span><span className="tv">{S.readings.toLocaleString('pt-BR')}</span></div>
      </div>
      <div className="header-right">
        <div className="tabs">
          <button className={'tab' + (view === 'mapa' ? ' active' : '')} onClick={() => setView('mapa')}>Mapa</button>
          <button className={'tab' + (view === 'rede' ? ' active' : '')} onClick={() => setView('rede')}>Rede de sensores</button>
        </div>
        <div className="clock">{new Date(now).toLocaleTimeString('pt-BR')}</div>
      </div>
    </header>
    <div className="pms-stripe" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    </>
  );
}

/* ======================= mapa em tela cheia ======================= */
// rótulo só aparece quando o ponto sai do normal ou está selecionado (evita poluir o mapa)
const markerHtml = (p, sel) => `<div class="mk ${p.state}${sel ? ' sel' : ''}"><span class="mk-ring"></span><span class="mk-dot"></span>${p.state !== 'normal' || sel ? `<span class="mk-label">${p.id} · ${LABEL[p.state]}</span>` : ''}</div>`;
const mkIcon = (p, sel) => L.divIcon({ className: 'mk-wrap', html: markerHtml(p, sel), iconSize: [30, 30], iconAnchor: [15, 15] });

function Schematic({ S, select, selected }) {
  const SPOT = { 'STP-A': [250, 70], 'STP-B': [318, 98], 'STP-C': [196, 108], 'CUR-D': [392, 262], 'CUR-E': [452, 236] };
  const px = (lat, lng) => [((lng + 38.53) / 0.14) * 600, ((lat + 12.8) / -0.2) * 330];
  const [cx, cy] = px(CCO.lat, CCO.lng);
  return (
    <svg viewBox="0 0 600 330" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      <path d="M0,0 L170,0 C150,60 120,110 135,170 C150,230 105,280 60,330 L0,330 Z" fill="#cfe3f5" />
      <text x="20" y="200" fill="#4f7fb0" fontSize="12" transform="rotate(-70 20 200)">Baía de Todos-os-Santos</text>
      <text x="300" y="150" fill="#64748b" fontSize="11">Subúrbio Ferroviário · São Tomé de Paripe</text>
      <text x="470" y="296" fill="#64748b" fontSize="11">Miolo · Curralinho</text>
      <rect x={cx - 18} y={cy - 10} width="36" height="18" rx="4" fill="#005ca9" /><text x={cx} y={cy + 3} fill="#fff" fontSize="10" fontWeight="700" textAnchor="middle">CCO</text>
      {S.points.map(p => { const [x, y] = SPOT[p.id]; return (
        <g key={p.id} onClick={() => select(p.id)} style={{ cursor: 'pointer' }} className={'sch sch-' + p.id}>
          {p.state === 'critico' && <circle cx={x} cy={y} r="16" fill="none" stroke="#ef4444" strokeWidth="2" className="ring" />}
          {p.id === selected && <circle cx={x} cy={y} r="13" fill="none" stroke="#005ca9" strokeWidth="2" />}
          <circle cx={x} cy={y} r={p.state === 'critico' ? 10 : 8} fill={COLOR[p.state]} stroke="#ffffff" strokeWidth="2" />
          <text x={x} y={y - 14} fill="#0f2742" fontSize="9.5" fontWeight="700" textAnchor="middle">{p.id}</text>
        </g>); })}
      <text x="590" y="322" fill="#475569" fontSize="9" textAnchor="end">esquemático, fora de escala</text>
    </svg>
  );
}

function FullMap({ S, selected, select, mode, setMode, sidebarOpen }) {
  const el = useRef(null), map = useRef(null), markers = useRef({});
  useEffect(() => {
    if (map.current) return;
    try {
      const m = L.map(el.current, { zoomControl: false, scrollWheelZoom: true });
      L.control.zoom({ position: 'bottomleft' }).addTo(m);
      m.fitBounds(S.points.map(p => [p.lat, p.lng]).concat([[CCO.lat, CCO.lng]]), { paddingTopLeft: [390, 40], paddingBottomRight: [80, 40] });
      // Esri Dark Gray: funciona aberto direto do arquivo (file://), sem chave. O OpenStreetMap bloqueia esse uso.
      const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
      const base = L.tileLayer(ESRI + 'World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles © Esri · HERE, Garmin, © OpenStreetMap', maxZoom: 16, className: 'light-tiles' });
      L.tileLayer(ESRI + 'World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16, zIndex: 5 }).addTo(m);
      let ok = false, err = 0;
      base.on('tileload', () => { ok = true; });
      base.on('tileerror', () => { if (++err > 4 && !ok) setMode('esquematico'); });
      base.addTo(m);
      setTimeout(() => { if (!ok) setMode('esquematico'); }, 5000);
      L.marker([CCO.lat, CCO.lng], { icon: L.divIcon({ className: '', html: '<div class="cco-pin">CCO</div>', iconSize: [40, 20], iconAnchor: [20, 10] }) }).addTo(m).bindTooltip(CCO.name);
      S.points.forEach(p => {
        markers.current[p.id] = L.marker([p.lat, p.lng], { icon: mkIcon(p, false), riseOnHover: true }).addTo(m).on('click', () => select(p.id, true)).bindTooltip(`${p.id} · ${p.name.split(' · ')[1]} · ${p.area}`, { direction: 'top', offset: [0, -12] });
        markers.current[p.id].__key = p.state;
      });
      map.current = m;
    } catch (e) { setMode('esquematico'); }
  }, []);
  // atualiza a cor de cada ponto só quando o estado muda (não pisca)
  useEffect(() => {
    S.points.forEach(p => {
      const mk = markers.current[p.id]; if (!mk) return;
      const sel = p.id === selected && sidebarOpen;
      const key = p.state + (sel ? '-s' : '');
      if (mk.__key !== key) { mk.__key = key; mk.setIcon(mkIcon(p, sel)); mk.setZIndexOffset(p.state === 'critico' ? 1000 : p.state === 'atencao' ? 500 : 0); }
    });
  });
  useEffect(() => { if (mode === 'real' && map.current) setTimeout(() => map.current.invalidateSize(), 50); }, [mode]);
  useEffect(() => {
    if (!sidebarOpen || !map.current) return;
    const p = S.points.find(x => x.id === selected);
    const m = map.current;
    // centraliza o ponto na área visível (descontando a barra lateral)
    const pt = m.project([p.lat, p.lng], m.getZoom()).add([210, 0]);
    m.panTo(m.unproject(pt, m.getZoom()), { animate: true });
  }, [selected, sidebarOpen]);
  return (
    <div className="fullmap">
      <div id="map" ref={el} style={{ display: mode === 'real' ? 'block' : 'none' }} />
      <div id="schematic" style={{ display: mode === 'real' ? 'none' : 'block' }}><Schematic S={S} select={id => select(id, true)} selected={sidebarOpen ? selected : null} /></div>
    </div>
  );
}

/* ======================= painéis flutuantes à esquerda ======================= */
function Legend({ S, select }) {
  const c = s => S.points.filter(p => p.state === s).length;
  const areas = [...new Set(S.points.map(p => p.area))];
  return (
    <div className="float legend-card">
      <div className="fhead">Pontos monitorados <span className="tag">{S.points.length}</span></div>
      <div className="leg-row">
        {['normal', 'atencao', 'critico'].map(s => (
          <div key={s} className={'leg ' + s + (c(s) && s !== 'normal' ? ' on' : '')}><span className="ldot" /><b>{c(s)}</b><span>{LABEL[s]}</span></div>
        ))}
      </div>
      {areas.map(a => { const ps = S.points.filter(p => p.area === a); const w = worstOf(ps); return (
        <div key={a} className="area-line">
          <span className="aname">{a}</span>
          <span className="area-dots">{ps.map(p => <button key={p.id} className={'mini ' + p.state} onClick={() => select(p.id, true)}>{p.id}</button>)}</span>
          <span className={'state ' + w}>{LABEL[w]}</span>
        </div>); })}
    </div>
  );
}

const FILTERS = [['todos', 'Todos'], ['piora', '▲ Pioras'], ['melhora', '▼ Melhoras'], ['acao', '✓ Ações']];
const IC = { piora: '▲', melhora: '▼', info: 'i', acao: '✓' };
function Feed({ S }) {
  const [f, setF] = useState('todos');
  const [open, setOpen] = useState(true);
  const list = S.events.filter(e => f === 'todos' || e.kind === f).slice(0, 30);
  const download = () => {
    const blob = new Blob(['﻿' + engine.exportCSV()], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'encosta-viva-avisos.csv'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  return (
    <div className={'float feed' + (open ? '' : ' closed')}>
      <div className="fhead" onClick={() => setOpen(!open)} style={{ cursor: 'pointer' }}>Avisos à prefeitura <span className="tag">{open ? '–' : '+'}</span></div>
      {open && <>
        <div className="filters">{FILTERS.map(([k, l]) => <button key={k} className={'chip' + (f === k ? ' on' : '')} onClick={() => setF(k)}>{l}</button>)}<button className="chip" onClick={download} title="Exportar a linha do tempo em CSV">⬇ CSV</button></div>
        <div className="timeline">
          {list.length ? list.map((e, i) => (
            <div key={e.at + '-' + i} className={'ev ' + e.kind}><div className="ic">{IC[e.kind]}</div><div><div className="t">{e.title}</div><div className="m">{fmt(e.at)} · {e.meta}</div></div></div>
          )) : <div className="empty">Nenhum aviso neste filtro.</div>}
        </div>
      </>}
    </div>
  );
}

/* ======================= barra lateral técnica ======================= */
function Chart({ p }) {
  const W = 460, H = 170, pad = 22, max = 2.6;
  const y = v => H - pad - (Math.min(v, max) / max) * (H - pad * 2);
  const h = p.history, n = Math.max(h.length - 1, 1);
  const x = i => pad + (i / n) * (W - pad * 2);
  const line = h.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.v).toFixed(1)}`).join(' ');
  const raw = h.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.raw).toFixed(1)}`).join(' ');
  const area = h.length ? `${line} L${x(h.length - 1)},${H - pad} L${pad},${H - pad} Z` : '';
  return (
    <div className="chart">
      <svg viewBox="0 0 460 170" preserveAspectRatio="none">
        {[0, 0.5, 1, 1.5, 2, 2.5].map(v => <g key={v}><line x1={pad} x2={W - pad} y1={y(v)} y2={y(v)} stroke="#e3ebf5" /><text x="2" y={y(v) + 3} fill="#64748b" fontSize="9">{v}</text></g>)}
        <rect x={pad} y={y(max)} width={W - pad * 2} height={y(LIMITS.critico) - y(max)} fill="rgba(239,68,68,.07)" />
        <rect x={pad} y={y(LIMITS.critico)} width={W - pad * 2} height={y(LIMITS.atencao) - y(LIMITS.critico)} fill="rgba(245,158,11,.06)" />
        <line x1={pad} x2={W - pad} y1={y(LIMITS.atencao)} y2={y(LIMITS.atencao)} stroke="#f59e0b" strokeDasharray="5 4" />
        <line x1={pad} x2={W - pad} y1={y(LIMITS.critico)} y2={y(LIMITS.critico)} stroke="#ef4444" strokeDasharray="5 4" />
        <text x={W - pad - 2} y={y(LIMITS.critico) - 4} fill="#dc2626" fontSize="9" textAnchor="end" fontWeight="700">CRÍTICO</text>
        <text x={W - pad - 2} y={y(LIMITS.atencao) - 4} fill="#b45309" fontSize="9" textAnchor="end" fontWeight="700">ATENÇÃO</text>
        <path d={raw} fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="2 3" />
        <path d={area} fill="rgba(0,92,169,.12)" />
        <path d={line} fill="none" stroke="#005ca9" strokeWidth="2.2" />
        {h.length > 0 && <circle cx={x(h.length - 1)} cy={y(h[h.length - 1].v)} r="4" fill="#005ca9" />}
      </svg>
      <div className="legend">
        <span><i style={{ background: '#005ca9' }} />Compensada (mm/h)</span>
        <span><i style={{ background: '#94a3b8' }} />Bruta</span>
        <span><i style={{ background: '#f59e0b' }} />Atenção</span>
        <span><i style={{ background: '#ef4444' }} />Crítico</span>
      </div>
    </div>
  );
}
const batColor = b => (b < 30 ? 'var(--crit)' : b < 70 ? 'var(--warn)' : 'var(--ok)');
function Sidebar({ S, selected, open, close }) {
  const p = S.points.find(x => x.id === selected);
  const last = p.history[p.history.length - 1] || { raw: 0 };
  const gw = GATEWAYS.find(g => g.id === p.gw);
  const evs = S.events.filter(e => e.title.includes(p.name)).slice(0, 5);
  return (
    <aside className={'sidebar ' + p.state + (open ? ' open' : '')} aria-hidden={!open}>
      <div className="sb-head">
        <div>
          <div className="sb-id">{p.id} · sensor de trinca</div>
          <h3>{p.name}</h3>
          <div className="point-sub">{p.area} · classe legal <span className="rclass">{p.r}</span></div>
        </div>
        <button className="sb-close" onClick={close} title="Fechar (Esc)">×</button>
      </div>
      <div className={'sb-state ' + p.state}>
        <span className="ldot" /><div><div className="l">Estado do ponto</div><div className="v">{LABEL[p.state]}</div></div>
        <div className="sb-now"><div className="l">Abertura agora</div><div className="v">{cur(p).toFixed(2)} <small>mm/h</small></div></div>
      </div>
      <Chart p={p} />
      <div className="sb-section">Leitura e tratamento</div>
      <div className="metrics two">
        <div className="metric"><div className="l">Compensada</div><div className="v">{cur(p).toFixed(2)}</div><div className="s">mm/h, usada na classificação</div></div>
        <div className="metric"><div className="l">Bruta</div><div className="v">{last.raw.toFixed(2)}</div><div className="s">mm/h, antes do tratamento</div></div>
        <div className="metric"><div className="l">Temperatura</div><div className="v">{p.temp.toFixed(1)}°</div><div className="s">desconta a dilatação do calor</div></div>
        <div className="metric"><div className="l">Limites (Codesal)</div><div className="v">{LIMITS.atencao} · {LIMITS.critico}</div><div className="s">mm/h, atenção · crítico (ilustrativos)</div></div>
      </div>
      <div className="sb-section">Saúde do sensor</div>
      <div className="metrics two">
        <div className="metric"><div className="l">Bateria</div><div className="v">{p.battery}%</div><div className="bar"><i style={{ width: p.battery + '%', background: batColor(p.battery) }} /></div></div>
        <div className="metric"><div className="l">Sinal LoRa</div><div className="v">{p.rssi} <small>dBm</small></div><div className="s">{p.rssi > -95 ? 'bom' : p.rssi > -105 ? 'aceitável' : 'fraco'} · via {gw.id}</div></div>
        <div className="metric"><div className="l">Última leitura</div><div className="v sm">{fmt(p.lastAt)}</div><div className="s">a cada 1,5 s (demo)</div></div>
        <div className="metric"><div className="l">Última vistoria</div><div className="v sm">{p.vistoria}</div><div className="s">{p.confirmedAt ? 'alerta confirmado ' + fmt(p.confirmedAt) : 'sem alerta ativo'}</div></div>
      </div>
      <div className="sb-section">Gateway</div>
      <div className="metric"><div className="v sm">{gw.id} · {gw.name}</div><div className="s">rádio LoRa homologado pela Anatel · online</div></div>
      <div className="sb-section">Histórico deste ponto</div>
      <div className="timeline compact">
        {evs.length ? evs.map((e, i) => <div key={e.at + '-' + i} className={'ev ' + e.kind}><div className="ic">{IC[e.kind]}</div><div><div className="t">{e.title.replace(p.name + ' · ' + p.area + ' · ', '')}</div><div className="m">{fmt(e.at)} · {e.meta}</div></div></div>) : <div className="empty">Sem mudanças desde o início.</div>}
      </div>
      <div className="sb-actions"><button className="btn-ghost" onClick={() => engine.fieldReport(p.id)}>📋 Registrar vistoria do fiscal</button></div>
    </aside>
  );
}

/* ======================= rede de sensores ======================= */
function Network({ S, select, setView }) {
  const okTime = S.points.filter(p => Date.now() - p.lastAt < TICK_MS * 4).length;
  return (
    <div className="container">
      <section className="kpis">
        <div className="kpi"><div className="kpi-label">Sensores ativos</div><div className="kpi-val">{okTime}/{S.points.length}</div><div className="kpi-sub">lote rotativo · ESP32 + LoRa</div></div>
        <div className="kpi"><div className="kpi-label">Gateways online</div><div className="kpi-val">{GATEWAYS.length}/{GATEWAYS.length}</div><div className="kpi-sub">prédios municipais e torres de sirene</div></div>
        <div className="kpi"><div className="kpi-label">Leituras recebidas</div><div className="kpi-val">{S.readings.toLocaleString('pt-BR')}</div><div className="kpi-sub">desde o início da demonstração</div></div>
        <div className="kpi"><div className="kpi-label">Leituras no prazo</div><div className="kpi-val" style={{ color: 'var(--ok)' }}>{Math.round((okTime / S.points.length) * 100)}%</div><div className="kpi-sub">meta do piloto: acima de 95%</div></div>
      </section>
      <div className="card">
        <div className="card-head"><h2>Sensores de campo</h2><span className="tag">compensação térmica na borda</span></div>
        <table className="net">
          <thead><tr><th>Sensor</th><th>Local</th><th>Classe</th><th>Gateway</th><th>Bateria</th><th>Sinal</th><th>Temperatura</th><th>Abertura</th><th>Estado</th></tr></thead>
          <tbody>{S.points.map(p => (
            <tr key={p.id} onClick={() => { select(p.id, true); setView('mapa'); }}>
              <td><b>{p.id}</b></td><td>{p.name.split(' · ')[1]} · {p.area}</td><td><span className="rclass">{p.r}</span></td><td>{p.gw}</td>
              <td><div className="bar inline"><i style={{ width: p.battery + '%', background: batColor(p.battery) }} /></div> {p.battery}%</td>
              <td>{p.rssi} dBm</td><td>{p.temp.toFixed(1)}°</td><td>{cur(p).toFixed(2)} mm/h</td><td><span className={'state ' + p.state}>{LABEL[p.state]}</span></td>
            </tr>))}</tbody>
        </table>
        <p className="note">Clique num sensor para abrir o ponto no mapa. Bateria e sinal são simulados. No piloto, o nó só transmite quando a leitura muda (filtro na borda).</p>
      </div>
      <div className="grid" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="card-head"><h2>Gateways LoRa</h2><span className="tag">rádio homologado Anatel</span></div>
          {GATEWAYS.map(g => <div key={g.id} className="metric"><div className="point-top"><b>{g.id} · {g.name}</b><span className="state normal">Online</span></div><div className="s">{S.points.filter(p => p.gw === g.id).length} sensores · {g.area}</div></div>)}
        </div>
        <div className="card">
          <div className="card-head"><h2>Registro de decisões do operador</h2><span className="tag">auditoria</span></div>
          {S.audit.length ? S.audit.slice(0, 8).map((a, i) => <div key={i} className="metric"><div className="point-top"><b>{a.action} · {a.name}</b><span className="note">{fmt(a.at)}</span></div><div className="s">{a.by} · resposta em {a.responseS} s</div></div>) : <div className="empty">Nenhuma decisão registrada ainda.</div>}
          <p className="note">O software informa a prefeitura. Decidir o alerta e avisar a população (sirene, SMS 40199) é atribuição da prefeitura e da Defesa Civil (Lei 12.608/2012).</p>
        </div>
      </div>
    </div>
  );
}

/* ======================= pré-alerta ======================= */
const DISPATCH = ['Codesal · equipe de vistoria', 'Guarda Civil Municipal · isolamento da área', 'Transalvador · desvio de trânsito', 'Samu · prontidão'];
function AlertModal({ S }) {
  const a = S.alert;
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (!a || a.status !== 'confirmando') { setDone(0); return; }
    const ts = DISPATCH.map((_, i) => setTimeout(() => setDone(i + 1), 350 * (i + 1)));
    ts.push(setTimeout(() => engine.closeAlert(), 350 * 5 + 1600));
    return () => ts.forEach(clearTimeout);
  }, [a && a.status, a && a.at]);
  if (!a) return null;
  const p = S.points.find(x => x.id === a.id);
  return (
    <div className="backdrop show">
      <div className="modal">
        <h2>⚠ Pré-alerta crítico</h2>
        <div className="box"><b>{p.name}</b> · {p.area} · classe {p.r}<br />Velocidade de abertura da trinca: <b>{a.v.toFixed(2)} mm/h</b> (limite crítico {LIMITS.critico} mm/h)<br />Horário: {fmt(a.at)} · operador: {S.operator}</div>
        <p>O sensor indica que o ponto passou do limite crítico. <b>Nada foi enviado para fora do CCO.</b> Confirme após checar o cenário.</p>
        {a.status === 'confirmando'
          ? <ul className="dispatch">{DISPATCH.map((d, i) => <li key={d} className={i < done ? 'done' : ''}><span>{d}</span><span>{i < done ? '✓ informado' : '⏳'}</span></li>)}</ul>
          : <div className="actions"><button className="btn-ghost" onClick={() => engine.dismissAlert()}>Descartar (falso positivo)</button><button className="btn-danger" onClick={() => engine.confirmAlert()}>Confirmar alerta</button></div>}
        <p className="law">O Encosta Viva informa a prefeitura e registra quem confirmou e quando. Avisar a população é decisão da prefeitura e da Defesa Civil (Lei 12.608/2012).</p>
      </div>
    </div>
  );
}

/* ======================= banner ======================= */
function Banner({ S }) {
  const [show, setShow] = useState(false);
  const b = S.banner;
  useEffect(() => { if (!b || Date.now() - b.at > 5000) return; setShow(true); const t = setTimeout(() => setShow(false), 4200); return () => clearTimeout(t); }, [b && b.at]);
  return <div id="banner" className={(show ? 'show' : '') + (b && b.kind === 'warn' ? ' warn' : '')}>{b ? b.msg : ''}</div>;
}

/* ======================= controle da demo ======================= */
function Control({ S, selected, select, hidden, mode, setMode, shifted, openBar }) {
  const [min, setMin] = useState(false);
  if (hidden) return null;
  return (
    <div id="control" className={(min ? 'min' : '') + (shifted ? ' shifted' : '')}>
      <div className="h" onClick={() => setMin(!min)}><span>🎛 Controle da demonstração</span><span>{min ? '+' : '–'}</span></div>
      <div className="body">
        <select value={selected} onChange={e => select(e.target.value, false)}>{S.points.map(p => <option key={p.id} value={p.id}>{p.name.split(' · ')[0]} · {p.area}</option>)}</select>
        <div className="row"><button className="btn-danger" onClick={() => { engine.setTrend(selected, 'piora'); openBar(); }}>▲ Simular piora</button><button className="btn-ok" onClick={() => { engine.setTrend(selected, 'melhora'); openBar(); }}>▼ Simular melhora</button></div>
        <div className="row"><button className="btn-ghost" onClick={() => engine.addRain(40)}>🌧 Chuva +40 mm</button><button className="btn-ghost" onClick={() => engine.resetRain()}>☀ Zerar chuva</button></div>
        <div className="row"><button className="btn-ghost" onClick={() => setMode(mode === 'real' ? 'esquematico' : 'real')}>🗺 {mode === 'real' ? 'Mapa offline' : 'Mapa real'}</button><button className="btn-ghost" onClick={() => engine.reset()}>↺ Reiniciar</button></div>
        <input className="op" value={S.operator} onChange={e => engine.setOperator(e.target.value)} title="Nome do operador que confirma o alerta" />
        <div className="k">Atalhos: P piora · M melhora · C chuva · Enter confirma · R reiniciar · G mapa · Esc fecha a barra · H esconde este painel</div>
      </div>
    </div>
  );
}

/* ======================= app ======================= */
export default function App() {
  const S = useEngine();
  const [view, setView] = useState('mapa');
  const [selected, setSelected] = useState('STP-A');
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mode, setMode] = useState('real');
  const select = (id, openBar) => { setSelected(id); if (openBar) setOpen(true); };

  useEffect(() => { const t = setInterval(() => engine.step(), TICK_MS); return () => clearInterval(t); }, []);
  const level = useMemo(() => worstOf(S.points), [S.points.map(p => p.state).join()]);
  useEffect(() => { document.body.dataset.level = level; }, [level]);

  // teclado da demo
  const ref = useRef({}); ref.current = { selected, mode };
  useEffect(() => {
    const onClick = e => { const b = e.target.closest('button'); if (b) b.blur(); };
    const onKey = e => {
      const tag = e.target.tagName;
      if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const k = e.key.toLowerCase(); const { selected: sel, mode: md } = ref.current;
      if (k === 'enter' || k === ' ') e.preventDefault();
      if (k === 'p') { engine.setTrend(sel, 'piora'); setOpen(true); }
      else if (k === 'm') { engine.setTrend(sel, 'melhora'); setOpen(true); }
      else if (k === 'c') engine.addRain(40);
      else if (k === 'r') { engine.reset(); setOpen(false); }
      else if (k === 'g') setMode(md === 'real' ? 'esquematico' : 'real');
      else if (k === 'h') setHidden(h => !h);
      else if (k === 'escape') setOpen(false);
      else if (k === 'enter') engine.confirmAlert();
    };
    document.addEventListener('click', onClick); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <div className="app">
      <TopBar S={S} view={view} setView={setView} />
      <Banner S={S} />
      <main className="stage-area" style={{ display: view === 'mapa' ? 'block' : 'none' }}>
        <FullMap S={S} selected={selected} select={select} mode={mode} setMode={setMode} sidebarOpen={open} />
        <div className="left-stack">
          <Legend S={S} select={select} />
          <Feed S={S} />
        </div>
        <Sidebar S={S} selected={selected} open={open} close={() => setOpen(false)} />
      </main>
      {view === 'rede' && <main className="page"><Network S={S} select={select} setView={setView} /></main>}
      <footer className="govfoot">
        <div className="gf-brand"><span className="gf-mark">SALVADOR<small>PREFEITURA</small></span><span>Semit · Codesal · Centro de Operações (CCO)</span></div>
        <div className="gf-mid">Encosta Viva · protótipo da equipe 17 · Smart City Hack UNIFACS 2026</div>
        <div className="gf-right">Dados sintéticos para demonstração · Lei 12.608/2012: alerta confirmado por pessoa</div>
      </footer>
      <AlertModal S={S} />
      <Control S={S} selected={selected} select={select} hidden={hidden} mode={mode} setMode={setMode} shifted={open && view === 'mapa'} openBar={() => setOpen(true)} />
    </div>
  );
}
