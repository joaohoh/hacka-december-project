import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { createEngine, TICK_MS, LIMITS, LABEL, RANK, CCO, GATEWAYS, rainStage, cur, fmt, worstOf } from './engine.js';

const engine = createEngine();
window.__encostaViva = engine;   // usado pelos testes automáticos
const COLOR = { normal: '#22c55e', atencao: '#f59e0b', critico: '#ef4444' };

function useEngine() {
  useSyncExternalStore(engine.subscribe, engine.getVersion);
  return engine.get();
}

/* ======================= cabeçalho ======================= */
function Header({ view, setView }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  return (
    <header>
      <div className="brand">
        <div className="brand-badge">EV</div>
        <div>
          <h1>Encosta Viva <span className="pill live"><span className="live-dot" /> RECEBENDO LEITURAS</span> <span className="pill synthetic">DADOS SINTÉTICOS · DEMONSTRAÇÃO</span></h1>
          <p>Centro de Controle de Operações · Prefeitura de Salvador · Codesal / Semit</p>
        </div>
      </div>
      <div className="header-right">
        <div className="tabs">
          <button className={'tab' + (view === 'cco' ? ' active' : '')} onClick={() => setView('cco')}>Painel do CCO</button>
          <button className={'tab' + (view === 'rede' ? ' active' : '')} onClick={() => setView('rede')}>Rede de sensores</button>
          <button className={'tab' + (view === 'morador' ? ' active' : '')} onClick={() => setView('morador')}>Visão do morador</button>
        </div>
        <div className="clock">{new Date(now).toLocaleTimeString('pt-BR')}</div>
      </div>
    </header>
  );
}

/* ======================= indicadores ======================= */
function KPIs({ S }) {
  const c = s => S.points.filter(p => p.state === s).length;
  const changes = S.events.filter(e => e.kind === 'piora' || e.kind === 'melhora');
  const st = rainStage(S.rain);
  const lastResp = S.audit.find(a => a.action === 'Alerta confirmado');
  return (
    <section className="kpis">
      <div className="kpi"><div className="kpi-label">Pontos monitorados</div><div className="kpi-val">{S.points.length}</div><div className="kpi-sub">2 áreas · leitura a cada 1,5 s (demo)</div></div>
      <div className={'kpi' + (c('atencao') ? ' on-warn' : '')}><div className="kpi-label">Em atenção</div><div className="kpi-val" style={{ color: 'var(--warn)' }}>{c('atencao')}</div><div className="kpi-sub">acima de {LIMITS.atencao} mm/h</div></div>
      <div className={'kpi' + (c('critico') ? ' on-crit' : '')}><div className="kpi-label">Críticos</div><div className="kpi-val" style={{ color: 'var(--crit)' }}>{c('critico')}</div><div className="kpi-sub">acima de {LIMITS.critico} mm/h</div></div>
      <div className="kpi"><div className="kpi-label">Mudanças de estado</div><div className="kpi-val">{changes.length}</div><div className="kpi-sub">▲ {changes.filter(e => e.kind === 'piora').length} pioras · ▼ {changes.filter(e => e.kind === 'melhora').length} melhoras</div></div>
      <div className="kpi"><div className="kpi-label">Resposta do operador</div><div className="kpi-val">{lastResp ? `${lastResp.responseS} s` : '—'}</div><div className="kpi-sub">do pré-alerta à confirmação</div></div>
      <div className="kpi"><div className="kpi-label">Chuva 72 h · estágio oficial</div><div className="kpi-val">{S.rain} mm</div><div className="kpi-sub"><span className={'state ' + st.cls}>{st.name}</span> · 80 / 150 mm</div></div>
    </section>
  );
}

/* ======================= mapa ======================= */
const SPOT = { 'STP-A': [250, 70], 'STP-B': [318, 98], 'STP-C': [196, 108], 'CUR-D': [392, 262], 'CUR-E': [452, 236] };
function Schematic({ S, select }) {
  const px = (lat, lng) => [((lng + 38.53) / 0.14) * 600, ((lat + 12.8) / -0.2) * 330];
  const [cx, cy] = px(CCO.lat, CCO.lng);
  return (
    <svg viewBox="0 0 600 330" width="100%" height="100%">
      <path d="M0,0 L170,0 C150,60 120,110 135,170 C150,230 105,280 60,330 L0,330 Z" fill="#0c2340" />
      <text x="20" y="200" fill="#3b5b85" fontSize="12" transform="rotate(-70 20 200)">Baía de Todos-os-Santos</text>
      <text x="300" y="150" fill="#64748b" fontSize="12">Subúrbio Ferroviário · São Tomé de Paripe</text>
      <text x="470" y="296" fill="#64748b" fontSize="12">Miolo · Curralinho</text>
      <rect x={cx - 18} y={cy - 10} width="36" height="18" rx="4" fill="#0284c7" /><text x={cx} y={cy + 3} fill="#fff" fontSize="10" fontWeight="700" textAnchor="middle">CCO</text>
      {S.points.map(p => { const [x, y] = SPOT[p.id]; return (
        <g key={p.id} onClick={() => select(p.id)} style={{ cursor: 'pointer' }}>
          {p.state === 'critico' && <circle cx={x} cy={y} r="18" fill="none" stroke="#ef4444" strokeWidth="2" className="ring" />}
          <circle cx={x} cy={y} r={p.state === 'critico' ? 12 : 9} fill={COLOR[p.state]} stroke="#0b1324" strokeWidth="2" />
          <text x={x} y={y - 15} fill="#e5e7eb" fontSize="10.5" textAnchor="middle">{p.id}</text>
        </g>); })}
      <text x="590" y="322" fill="#475569" fontSize="10" textAnchor="end">esquemático, fora de escala</text>
    </svg>
  );
}
function MapCard({ S, selected, select, mode, setMode }) {
  const el = useRef(null), map = useRef(null), markers = useRef({});
  useEffect(() => {
    if (map.current) return;
    try {
      const m = L.map(el.current, { zoomControl: true, scrollWheelZoom: false });
      m.fitBounds(S.points.map(p => [p.lat, p.lng]).concat([[CCO.lat, CCO.lng]]), { padding: [28, 28] });
      // Esri Dark Gray: funciona aberto direto do arquivo (file://), sem chave. O OpenStreetMap bloqueia esse uso.
      const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
      const base = L.tileLayer(ESRI + 'World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles © Esri · HERE, Garmin, © OpenStreetMap', maxZoom: 16, className: 'dark-tiles' });
      L.tileLayer(ESRI + 'World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16, zIndex: 5 }).addTo(m);
      let ok = false, err = 0;
      base.on('tileload', () => { ok = true; });
      base.on('tileerror', () => { if (++err > 4 && !ok) setMode('esquematico'); });
      base.addTo(m);
      setTimeout(() => { if (!ok) setMode('esquematico'); }, 5000);
      L.marker([CCO.lat, CCO.lng], { icon: L.divIcon({ className: '', html: '<div class="cco-pin">CCO</div>' }) }).addTo(m).bindPopup(CCO.name);
      S.points.forEach(p => {
        markers.current[p.id] = L.circleMarker([p.lat, p.lng], { radius: 10, weight: 2, color: '#0b1324', fillOpacity: 0.95 }).addTo(m)
          .on('click', () => select(p.id)).bindTooltip(`${p.name.split(' · ')[0]} · ${p.area}`);
      });
      map.current = m;
    } catch (e) { setMode('esquematico'); }
  }, []);
  useEffect(() => { S.points.forEach(p => { const mk = markers.current[p.id]; if (mk) mk.setStyle({ fillColor: COLOR[p.state], radius: p.state === 'critico' ? 13 : p.id === selected ? 11 : 9 }); }); });
  useEffect(() => { if (mode === 'real' && map.current) setTimeout(() => map.current.invalidateSize(), 50); }, [mode]);
  return (
    <div className="card">
      <div className="card-head"><h2>Mapa dos pontos monitorados</h2><span className="tag">{mode === 'real' ? 'Salvador · piloto São Tomé de Paripe' : 'mapa esquemático (offline)'}</span></div>
      <div id="map" ref={el} style={{ display: mode === 'real' ? 'block' : 'none' }} />
      <div id="schematic" style={{ display: mode === 'real' ? 'none' : 'block' }}><Schematic S={S} select={select} /></div>
      <div className="points">
        {S.points.map(p => (
          <div key={p.id} className={`point ${p.state} ${p.id === selected ? 'sel' : ''}`} onClick={() => select(p.id)}>
            <div className="point-top"><span className="point-name"><span className="dot" />{p.name.split(' · ')[0]}</span><span className={'state ' + p.state}>{LABEL[p.state]}</span></div>
            <div className="point-sub">{p.area} · <span className="rclass">{p.r}</span> · {cur(p).toFixed(2)} mm/h {p.trend === 'piora' ? '↗' : p.trend === 'melhora' ? '↘' : ''}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================= ponto selecionado ======================= */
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
        {[0, 0.5, 1, 1.5, 2, 2.5].map(v => <g key={v}><line x1={pad} x2={W - pad} y1={y(v)} y2={y(v)} stroke="#16213a" /><text x="2" y={y(v) + 3} fill="#64748b" fontSize="9">{v}</text></g>)}
        <rect x={pad} y={y(max)} width={W - pad * 2} height={y(LIMITS.critico) - y(max)} fill="rgba(239,68,68,.07)" />
        <rect x={pad} y={y(LIMITS.critico)} width={W - pad * 2} height={y(LIMITS.atencao) - y(LIMITS.critico)} fill="rgba(245,158,11,.06)" />
        <line x1={pad} x2={W - pad} y1={y(LIMITS.atencao)} y2={y(LIMITS.atencao)} stroke="#f59e0b" strokeDasharray="5 4" />
        <line x1={pad} x2={W - pad} y1={y(LIMITS.critico)} y2={y(LIMITS.critico)} stroke="#ef4444" strokeDasharray="5 4" />
        <text x={W - pad - 2} y={y(LIMITS.critico) - 4} fill="#f87171" fontSize="9" textAnchor="end" fontWeight="700">CRÍTICO</text>
        <text x={W - pad - 2} y={y(LIMITS.atencao) - 4} fill="#fbbf24" fontSize="9" textAnchor="end" fontWeight="700">ATENÇÃO</text>
        <path d={raw} fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="2 3" />
        <path d={area} fill="rgba(56,189,248,.12)" />
        <path d={line} fill="none" stroke="#38bdf8" strokeWidth="2.2" />
        {h.length > 0 && <circle cx={x(h.length - 1)} cy={y(h[h.length - 1].v)} r="4" fill="#38bdf8" />}
      </svg>
      <div className="legend">
        <span><i style={{ background: '#38bdf8' }} />Abertura da trinca, compensada (mm/h)</span>
        <span><i style={{ background: '#64748b' }} />Leitura bruta</span>
        <span><i style={{ background: '#f59e0b' }} />Atenção</span>
        <span><i style={{ background: '#ef4444' }} />Crítico</span>
      </div>
    </div>
  );
}
function Detail({ S, selected }) {
  const p = S.points.find(x => x.id === selected);
  const last = p.history[p.history.length - 1] || { raw: 0 };
  const gw = GATEWAYS.find(g => g.id === p.gw);
  const lastEv = S.events.find(e => (e.kind === 'piora' || e.kind === 'melhora') && e.title.startsWith(p.name));
  return (
    <div className="card">
      <div className="card-head"><h2>Ponto selecionado</h2><span className="tag">{p.id}</span></div>
      <div className="detail-head">
        <div><h3>{p.name}</h3><div className="point-sub">{p.area} · classe legal <span className="rclass">{p.r}</span> · sensor de trinca {p.id} · via {gw.id}</div></div>
        <span className={'state ' + p.state} style={{ fontSize: 13, padding: '4px 12px' }}>{LABEL[p.state]}</span>
      </div>
      <div className="metrics">
        <div className="metric"><div className="l">Abertura agora</div><div className="v">{cur(p).toFixed(2)}</div><div className="s">mm/h (compensada)</div></div>
        <div className="metric"><div className="l">Leitura bruta</div><div className="v">{last.raw.toFixed(2)}</div><div className="s">mm/h, antes do tratamento</div></div>
        <div className="metric"><div className="l">Temperatura</div><div className="v">{p.temp.toFixed(1)}°</div><div className="s">usada na compensação</div></div>
        <div className="metric"><div className="l">Última vistoria</div><div className="v" style={{ fontSize: 16 }}>{p.vistoria}</div><div className="s">{p.confirmedAt ? 'alerta confirmado ' + fmt(p.confirmedAt) : 'sem alerta ativo'}</div></div>
      </div>
      <Chart p={p} />
      <div className="metrics">
        <div className="metric"><div className="l">Bateria</div><div className="v" style={{ fontSize: 17 }}>{p.battery}%</div><div className="bar"><i style={{ width: p.battery + '%', background: p.battery < 30 ? 'var(--crit)' : p.battery < 70 ? 'var(--warn)' : 'var(--ok)' }} /></div></div>
        <div className="metric"><div className="l">Sinal LoRa</div><div className="v" style={{ fontSize: 17 }}>{p.rssi} dBm</div><div className="s">{p.rssi > -95 ? 'bom' : p.rssi > -105 ? 'aceitável' : 'fraco'}</div></div>
        <div className="metric"><div className="l">Última leitura</div><div className="v" style={{ fontSize: 17 }}>{fmt(p.lastAt)}</div><div className="s">a cada 1,5 s (demo)</div></div>
        <div className="metric"><div className="l">Última mudança</div><div className="v" style={{ fontSize: 17 }}>{lastEv ? fmt(lastEv.at) : '—'}</div><div className="s">{lastEv ? (lastEv.kind === 'piora' ? '▲ piora' : '▼ melhora') : 'estável desde o início'}</div></div>
      </div>
    </div>
  );
}

/* ======================= linha do tempo ======================= */
const FILTERS = [['todos', 'Todos'], ['piora', '▲ Pioras'], ['melhora', '▼ Melhoras'], ['acao', '✓ Ações'], ['info', 'i Registros']];
function Timeline({ S }) {
  const [f, setF] = useState('todos');
  const ic = { piora: '▲', melhora: '▼', info: 'i', acao: '✓' };
  const list = S.events.filter(e => f === 'todos' || e.kind === f).slice(0, 50);
  const download = () => {
    const blob = new Blob(['﻿' + engine.exportCSV()], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'encosta-viva-avisos.csv'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  return (
    <div className="card">
      <div className="card-head"><h2>Linha do tempo de avisos</h2><button className="btn-ghost small" onClick={download}>⬇ Exportar CSV</button></div>
      <div className="filters">{FILTERS.map(([k, l]) => <button key={k} className={'chip' + (f === k ? ' on' : '')} onClick={() => setF(k)}>{l}</button>)}</div>
      <div className="timeline">
        {list.length ? list.map((e, i) => (
          <div key={e.at + '-' + i} className={'ev ' + e.kind}><div className="ic">{ic[e.kind]}</div><div><div className="t">{e.title}</div><div className="m">{fmt(e.at)} · {e.meta}</div></div></div>
        )) : <div className="empty">Nenhum aviso neste filtro.</div>}
      </div>
    </div>
  );
}

/* ======================= áreas + como funciona ======================= */
function Areas({ S }) {
  const areas = [...new Set(S.points.map(p => p.area))];
  const st = rainStage(S.rain);
  return (
    <div className="card">
      <div className="card-head"><h2>Situação por área</h2><span className="tag">mensageiro</span></div>
      <div className="areas">
        {areas.map(a => { const ps = S.points.filter(p => p.area === a); const w = worstOf(ps); return (
          <div key={a} className={'area ' + w}>
            <div className="point-top"><b>{a}</b><span className={'state ' + w}>{LABEL[w]}</span></div>
            <div className="area-dots">{ps.map(p => <span key={p.id} title={p.name} className={'mini ' + p.state}>{p.id}</span>)}</div>
          </div>); })}
      </div>
      <div className="flow">
        {[['1 · Coletar', 'Sensores de trinca (LoRa), estações da Codesal e Cemaden, registros de campo'], ['2 · Tratar', 'Filtra ruído, compensa temperatura, guarda histórico'], ['3 · Classificar', 'Normal, atenção ou crítico, pelos limites da Codesal'], ['4 · Avisar', 'Toda mudança, de piora e de melhora; crítico exige confirmação humana']].map(([h, d]) => (
          <div key={h} className="metric"><div className="l">{h}</div><div className="s" style={{ fontSize: 12, color: 'var(--text)' }}>{d}</div></div>
        ))}
      </div>
      <div className="metric">
        <div className="l">Estágio oficial da Codesal (chuva acumulada em 72 h)</div>
        <div className="s" style={{ fontSize: 13, color: 'var(--text)', marginTop: 4 }}><span className={'state ' + st.cls}>{st.name}</span> &nbsp; {S.rain} mm em 72 h · Atenção a partir de 80 mm · Alerta a partir de 150 mm</div>
      </div>
      <p className="note">O estado de cada ponto é informação do sensor. Ele aparece ao lado da classe legal (R1 a R4) e do estágio oficial, sem substituí-los. O sistema não prevê ruptura nem dispara sirene sozinho.</p>
    </div>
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
            <tr key={p.id} onClick={() => { select(p.id); setView('cco'); }}>
              <td><b>{p.id}</b></td><td>{p.name.split(' · ')[1]} · {p.area}</td><td><span className="rclass">{p.r}</span></td><td>{p.gw}</td>
              <td><div className="bar inline"><i style={{ width: p.battery + '%', background: p.battery < 30 ? 'var(--crit)' : p.battery < 70 ? 'var(--warn)' : 'var(--ok)' }} /></div> {p.battery}%</td>
              <td>{p.rssi} dBm</td><td>{p.temp.toFixed(1)}°</td><td>{cur(p).toFixed(2)} mm/h</td><td><span className={'state ' + p.state}>{LABEL[p.state]}</span></td>
            </tr>))}</tbody>
        </table>
        <p className="note">Clique num sensor para abrir o ponto no painel. Bateria e sinal são simulados. No piloto, o nó só transmite quando a leitura muda (filtro na borda).</p>
      </div>
      <div className="grid" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="card-head"><h2>Gateways LoRa</h2><span className="tag">rádio homologado Anatel</span></div>
          {GATEWAYS.map(g => <div key={g.id} className="metric"><div className="point-top"><b>{g.id} · {g.name}</b><span className="state normal">Online</span></div><div className="s">{S.points.filter(p => p.gw === g.id).length} sensores · {g.area}</div></div>)}
        </div>
        <div className="card">
          <div className="card-head"><h2>Registro de decisões do operador</h2><span className="tag">auditoria</span></div>
          {S.audit.length ? S.audit.slice(0, 8).map((a, i) => <div key={i} className="metric"><div className="point-top"><b>{a.action} · {a.name}</b><span className="note">{fmt(a.at)}</span></div><div className="s">{a.by} · resposta em {a.responseS} s</div></div>) : <div className="empty">Nenhuma decisão registrada ainda.</div>}
          <p className="note">A decisão de alertar é da Defesa Civil (Lei 12.608/2012). O sistema registra quem confirmou e quando.</p>
        </div>
      </div>
    </div>
  );
}

/* ======================= visão do morador ======================= */
function Public({ S }) {
  const areas = [...new Set(S.points.map(p => p.area))];
  const [area, setArea] = useState(areas[0]);
  const ps = S.points.filter(p => p.area === area);
  const worst = worstOf(ps);
  const recentBetter = S.events.find(e => e.kind === 'melhora' && e.title.includes(area) && e.title.includes('→ Normal'));
  const text = { normal: recentBetter ? 'Situação estabilizada. A Defesa Civil segue acompanhando a área.' : 'Sem alteração no momento. A Defesa Civil acompanha a área.', atencao: 'Atenção: a Defesa Civil identificou mudança e está acompanhando de perto. Fique atento aos avisos.', critico: 'A Defesa Civil está avaliando a área. Siga as orientações oficiais e o SMS 40199.' }[worst];
  const key = d => d.split('/').reverse().join('');
  return (
    <div className="container"><div className="public"><div className="card">
      <div className="card-head"><h2>Encosta Viva · Informação para moradores</h2><span className="tag">pública</span></div>
      <label className="note">Escolha seu bairro</label>
      <select value={area} onChange={e => setArea(e.target.value)}>{areas.map(a => <option key={a}>{a}</option>)}</select>
      <div className={'stage ' + worst}><div className="note">Estágio do bairro</div><div className="big">{LABEL[worst]}</div><div style={{ marginTop: 4 }}>{text}</div></div>
      <div className="row2">
        <div className="metric"><div className="l">Última vistoria da Codesal</div><div className="v" style={{ fontSize: 16 }}>{ps.map(p => p.vistoria).sort((a, b) => key(a).localeCompare(key(b))).slice(-1)[0]}</div></div>
        <div className="metric"><div className="l">Abrigo mais próximo</div><div className="v" style={{ fontSize: 16 }}>{ps[0].abrigo}</div></div>
      </div>
      <div className="metric">
        <div className="l">Viu algo diferente? Avise a Defesa Civil</div>
        <div className="reports" style={{ marginTop: 8 }}>{['trinca nova em muro', 'água minando no barranco', 'lona rasgada', 'entulho na encosta'].map(w => <button key={w} className="btn-ghost" onClick={() => engine.citizenReport(w, area)}>{w[0].toUpperCase() + w.slice(1)}</button>)}</div>
        <p className="note" style={{ marginTop: 6 }}>Emergência: ligue 199. Receba alertas por SMS enviando seu CEP para 40199.</p>
      </div>
      <p className="note">Esta tela não mostra notas ou percentuais de risco de ruas ou imóveis.</p>
    </div></div></div>
  );
}

/* ======================= pré-alerta ======================= */
const DISPATCH = ['Codesal · equipe de vistoria', 'Guarda Civil Municipal · isolamento da área', 'Transalvador · desvio de trânsito', 'Samu · prontidão', 'Moradores · SMS 40199 e sirene local'];
function AlertModal({ S }) {
  const a = S.alert;
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (!a || a.status !== 'confirmando') { setDone(0); return; }
    const ts = DISPATCH.map((_, i) => setTimeout(() => setDone(i + 1), 350 * (i + 1)));
    ts.push(setTimeout(() => engine.closeAlert(), 350 * 6 + 1400));
    return () => ts.forEach(clearTimeout);
  }, [a && a.status, a && a.at]);
  if (!a) return null;
  const p = S.points.find(x => x.id === a.id);
  return (
    <div className="backdrop show">
      <div className="modal">
        <h2>⚠ Pré-alerta crítico</h2>
        <div className="box"><b>{p.name}</b> · {p.area} · classe {p.r}<br />Velocidade de abertura da trinca: <b>{a.v.toFixed(2)} mm/h</b> (limite crítico {LIMITS.critico} mm/h)<br />Horário: {fmt(a.at)} · operador: {S.operator}</div>
        <p>O sensor indica que o ponto passou do limite crítico. <b>Nenhum alerta público foi enviado.</b> Confirme após checar o cenário.</p>
        {a.status === 'confirmando'
          ? <ul className="dispatch">{DISPATCH.map((d, i) => <li key={d} className={i < done ? 'done' : ''}><span>{d}</span><span>{i < done ? '✓ enviado' : '⏳'}</span></li>)}</ul>
          : <div className="actions"><button className="btn-ghost" onClick={() => engine.dismissAlert()}>Descartar (falso positivo)</button><button className="btn-danger" onClick={() => engine.confirmAlert()}>Confirmar alerta</button></div>}
        <p className="law">A decisão de alertar e evacuar é da Defesa Civil (Lei 12.608/2012). O Encosta Viva leva a informação e registra quem confirmou e quando.</p>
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
function Control({ S, selected, select, hidden, mode, setMode }) {
  const [min, setMin] = useState(false);
  if (hidden) return null;
  return (
    <div id="control" className={min ? 'min' : ''}>
      <div className="h" onClick={() => setMin(!min)}><span>🎛 Controle da demonstração</span><span>{min ? '+' : '–'}</span></div>
      <div className="body">
        <select value={selected} onChange={e => select(e.target.value)}>{S.points.map(p => <option key={p.id} value={p.id}>{p.name.split(' · ')[0]} · {p.area}</option>)}</select>
        <div className="row"><button className="btn-danger" onClick={() => engine.setTrend(selected, 'piora')}>▲ Simular piora</button><button className="btn-ok" onClick={() => engine.setTrend(selected, 'melhora')}>▼ Simular melhora</button></div>
        <div className="row"><button className="btn-ghost" onClick={() => engine.addRain(40)}>🌧 Chuva +40 mm</button><button className="btn-ghost" onClick={() => engine.resetRain()}>☀ Zerar chuva</button></div>
        <div className="row"><button className="btn-ghost" onClick={() => engine.fieldReport(selected)}>📋 Fiscal registra vistoria</button><button className="btn-ghost" onClick={() => setMode(mode === 'real' ? 'esquematico' : 'real')}>🗺 {mode === 'real' ? 'Mapa offline' : 'Mapa real'}</button></div>
        <div className="row"><input className="op" value={S.operator} onChange={e => engine.setOperator(e.target.value)} title="Nome do operador que confirma o alerta" /><button className="btn-ghost" onClick={() => engine.reset()}>↺ Reiniciar</button></div>
        <div className="k">Atalhos: P piora · M melhora · C chuva · Enter confirma · R reiniciar · G mapa · H esconder</div>
      </div>
    </div>
  );
}

/* ======================= app ======================= */
export default function App() {
  const S = useEngine();
  const [view, setView] = useState('cco');
  const [selected, setSelected] = useState('STP-A');
  const [hidden, setHidden] = useState(false);
  const [mode, setMode] = useState(typeof L === 'undefined' ? 'esquematico' : 'real');

  useEffect(() => { const t = setInterval(() => engine.step(), TICK_MS); return () => clearInterval(t); }, []);
  const level = useMemo(() => worstOf(S.points), [S.tick, S.points.map(p => p.state).join()]);
  useEffect(() => { document.body.dataset.level = level; }, [level]);

  // teclado da demo (mesmas teclas do protótipo HTML)
  const ref = useRef({}); ref.current = { selected, mode };
  useEffect(() => {
    const onClick = e => { const b = e.target.closest('button'); if (b) b.blur(); };
    const onKey = e => {
      const tag = e.target.tagName;
      if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const k = e.key.toLowerCase(); const { selected: sel, mode: md } = ref.current;
      if (k === 'enter' || k === ' ') e.preventDefault();
      if (k === 'p') engine.setTrend(sel, 'piora');
      else if (k === 'm') engine.setTrend(sel, 'melhora');
      else if (k === 'c') engine.addRain(40);
      else if (k === 'r') engine.reset();
      else if (k === 'g') setMode(md === 'real' ? 'esquematico' : 'real');
      else if (k === 'h') setHidden(h => !h);
      else if (k === 'enter') engine.confirmAlert();
    };
    document.addEventListener('click', onClick); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <>
      <Header view={view} setView={setView} />
      <Banner S={S} />
      <div className="container" style={{ display: view === 'cco' ? 'block' : 'none' }}>
        <KPIs S={S} />
        <section className="grid">
          <MapCard S={S} selected={selected} select={setSelected} mode={mode} setMode={setMode} />
          <Detail S={S} selected={selected} />
        </section>
        <section className="grid">
          <Timeline S={S} />
          <Areas S={S} />
        </section>
      </div>
      {view === 'rede' && <Network S={S} select={setSelected} setView={setView} />}
      {view === 'morador' && <Public S={S} />}
      <AlertModal S={S} />
      <Control S={S} selected={selected} select={setSelected} hidden={hidden} mode={mode} setMode={setMode} />
    </>
  );
}
