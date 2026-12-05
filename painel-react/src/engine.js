/* ============================================================
   Encosta Viva · motor da demonstração (dados 100% sintéticos)
   Núcleo: coletar → tratar → classificar → avisar (piora e melhora)
   Mesmo comportamento do protótipo em HTML puro (prototipo/index.html).
   ============================================================ */
export const STORE = 'encostaViva.react.v1';
export const TICK_MS = 1500;                          // uma leitura a cada 1,5 s (acelerado para a demo)
export const LIMITS = { atencao: 0.5, critico: 1.5 };  // mm/h, ilustrativos ("definidos pela Codesal")
export const HYST = 3;                                 // leituras seguidas abaixo do limite para confirmar melhora
export const RAIN_STAGES = [
  { min: 150, name: 'Alerta', cls: 'critico' },
  { min: 80, name: 'Atenção', cls: 'atencao' },
  { min: 0, name: 'Normal', cls: 'normal' },
];
export const LABEL = { normal: 'Normal', atencao: 'Atenção', critico: 'Crítico' };
export const RANK = { normal: 0, atencao: 1, critico: 2 };
export const CCO = { lat: -12.8935, lng: -38.4845, name: 'CCO · Boa Vista do Lobato' };
export const GATEWAYS = [
  { id: 'GW-01', name: 'Escola Municipal de São Tomé de Paripe', area: 'São Tomé de Paripe' },
  { id: 'GW-02', name: 'Torre de sirene da Codesal · Curralinho', area: 'Curralinho' },
];

const BASE_POINTS = [
  { id: 'STP-A', name: 'Ponto A · Rua da Encosta', area: 'São Tomé de Paripe', r: 'R4', lat: -12.8296, lng: -38.4712, vistoria: '02/12/2026', abrigo: 'Escola Municipal de São Tomé de Paripe', gw: 'GW-01', battery: 92, rssi: -88 },
  { id: 'STP-B', name: 'Ponto B · Escadaria', area: 'São Tomé de Paripe', r: 'R3', lat: -12.8318, lng: -38.4690, vistoria: '02/12/2026', abrigo: 'Escola Municipal de São Tomé de Paripe', gw: 'GW-01', battery: 87, rssi: -95 },
  { id: 'STP-C', name: 'Ponto C · Muro de arrimo', area: 'São Tomé de Paripe', r: 'R3', lat: -12.8275, lng: -38.4738, vistoria: '28/11/2026', abrigo: 'Escola Municipal de São Tomé de Paripe', gw: 'GW-01', battery: 64, rssi: -101 },
  { id: 'CUR-D', name: 'Ponto D · Talude', area: 'Curralinho', r: 'R3', lat: -12.9772, lng: -38.4418, vistoria: '30/11/2026', abrigo: 'Centro comunitário do bairro', gw: 'GW-02', battery: 78, rssi: -92 },
  { id: 'CUR-E', name: 'Ponto E · Crista', area: 'Curralinho', r: 'R2', lat: -12.9789, lng: -38.4397, vistoria: '25/11/2026', abrigo: 'Centro comunitário do bairro', gw: 'GW-02', battery: 81, rssi: -97 },
];

export const rainStage = mm => RAIN_STAGES.find(s => mm >= s.min);
export const cur = p => (p.history.length ? p.history[p.history.length - 1].v : 0);
export const fmt = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
export const worstOf = pts => pts.reduce((w, p) => (RANK[p.state] > RANK[w] ? p.state : w), 'normal');

function freshState() {
  return {
    rain: 12, tick: 0, operator: 'Operador de plantão · CCO',
    points: BASE_POINTS.map((p, i) => ({ ...p, trend: 'estavel', rate: 0.08 + i * 0.03, opening: 0, state: 'normal', below: 0, temp: 27, history: [], confirmedAt: null, lastAt: Date.now() })),
    events: [{ kind: 'info', title: 'Monitoramento iniciado: 5 pontos em São Tomé de Paripe e Curralinho', meta: 'Fonte de dados: sintética (demonstração)', at: Date.now() }],
    alert: null,        // { id, v, at, status: 'aberto' | 'confirmando' }
    audit: [],          // registro de decisões do operador { id, action, by, at, responseS }
    banner: null,       // { msg, kind, at }
    readings: 0,
  };
}

/* ---------- 1. COLETAR (simulação do sensor) + 2. TRATAR ---------- */
function simulate(p) {
  const target = p.trend === 'piora' ? 2.3 : p.trend === 'melhora' ? 0.06 : 0.08 + (p.id.charCodeAt(4) % 3) * 0.04;
  const speed = p.trend === 'piora' ? 0.16 : p.trend === 'melhora' ? 0.22 : 0.1;
  p.rate += (target - p.rate) * speed;
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  p.temp = 26 + 5 * Math.sin(((hour - 9) / 24) * 2 * Math.PI) + (Math.random() - 0.5) * 0.4;
  const thermal = (p.temp - 18) * 0.04;                 // efeito da dilatação no sensor bruto
  const noise = (Math.random() - 0.5) * 0.06;
  const raw = Math.max(0, p.rate + thermal + noise);
  const compensated = Math.max(0, raw - thermal);       // compensação térmica
  const last = p.history.slice(-2).map(h => h.v);
  const smooth = (compensated + last.reduce((a, b) => a + b, 0)) / (last.length + 1); // média móvel curta
  p.opening += smooth * (TICK_MS / 3600000) * 60;
  p.history.push({ t: Date.now(), v: +smooth.toFixed(3), raw: +raw.toFixed(3) });
  if (p.history.length > 60) p.history.shift();
  p.lastAt = Date.now();
  p.rssi = Math.round(p.rssi + (Math.random() - 0.5) * 2);
  if (Math.random() < 0.02) p.battery = Math.max(5, p.battery - 1);
  return smooth;
}

export const classify = v => (v >= LIMITS.critico ? 'critico' : v >= LIMITS.atencao ? 'atencao' : 'normal');

/* ---------- motor com assinatura (para o React) ---------- */
export function createEngine() {
  let S = load() || warm(freshState());
  let version = 0;
  const subs = new Set();
  const emit = () => { version++; try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} subs.forEach(f => f()); };

  function load() { try { const s = JSON.parse(localStorage.getItem(STORE)); if (s && s.points) return s; } catch (e) {} return null; }
  function warm(s) { for (let i = 0; i < 20; i++) s.points.forEach(simulate); s.alert = null; return s; }
  const addEvent = (kind, title, meta) => { S.events.unshift({ kind, title, meta, at: Date.now() }); if (S.events.length > 120) S.events.pop(); };
  const banner = (msg, kind) => { S.banner = { msg, kind, at: Date.now() }; };

  /* ---------- 3. CLASSIFICAR + 4. AVISAR ---------- */
  function changeState(p, next, v) {
    const prev = p.state; p.state = next;
    const worse = RANK[next] > RANK[prev];
    const msg = `${p.name} · ${p.area} · trinca ${v.toFixed(2)} mm/h · ${LABEL[prev]} → ${LABEL[next]}`;
    addEvent(worse ? 'piora' : 'melhora', msg, worse
      ? (next === 'critico' ? 'Pré-alerta enviado ao plantão do CCO · aguardando confirmação humana' : 'Aviso enviado ao painel do CCO e à Codesal')
      : (next === 'normal' ? 'Situação estabilizada · ocorrência pode ser encerrada e a equipe liberada' : 'Melhora registrada · continua em acompanhamento'));
    if (worse && next === 'critico') S.alert = { id: p.id, v, at: Date.now(), status: 'aberto' };
    if (!worse) {
      if (S.alert && S.alert.id === p.id && S.alert.status === 'aberto') S.alert = null;
      banner(next === 'normal' ? `▼ ${p.name} (${p.area}) estabilizado: voltou ao estado Normal` : `▼ ${p.name} (${p.area}) melhorou: ${LABEL[prev]} → ${LABEL[next]}`, 'ok');
    } else if (next === 'atencao') banner(`▲ ${p.name} (${p.area}) piorou: Normal → Atenção`, 'warn');
  }
  function evaluate(p, v) {
    const next = classify(v);
    if (RANK[next] > RANK[p.state]) { changeState(p, next, v); p.below = 0; }
    else if (RANK[next] < RANK[p.state]) { p.below++; if (p.below >= HYST) { changeState(p, next, v); p.below = 0; } }
    else p.below = 0;
  }

  const find = id => S.points.find(p => p.id === id);
  const api = {
    subscribe: f => { subs.add(f); return () => subs.delete(f); },
    getVersion: () => version,
    get: () => S,
    step() { S.tick++; S.points.forEach(p => { evaluate(p, simulate(p)); S.readings++; }); emit(); },
    setTrend(id, tr) {
      const p = find(id); if (!p) return; p.trend = tr;
      if (tr === 'melhora') addEvent('info', `Equipe atuou no local (${p.name}): lona trocada e drenagem desobstruída`, 'Registro de campo · acompanhando a resposta do sensor');
      emit();
    },
    addRain(mm) {
      const before = rainStage(S.rain).name; S.rain += mm; const st = rainStage(S.rain);
      addEvent('info', `Chuva acumulada em 72 h: ${S.rain} mm (pluviômetros Codesal/Cemaden)`, 'Leitura integrada das estações existentes');
      if (st.name !== before) addEvent(st.cls === 'normal' ? 'melhora' : 'piora', `Estágio oficial da Codesal: ${before} → ${st.name}`, st.name === 'Atenção' ? 'Limiar de 80 mm em 72 h atingido' : st.name === 'Alerta' ? 'Limiar de 150 mm em 72 h atingido' : 'Abaixo de 80 mm em 72 h');
      emit();
    },
    resetRain() {
      const before = rainStage(S.rain).name; S.rain = 0;
      addEvent('info', 'Chuva acumulada em 72 h zerada (período seco)', 'Simulação');
      if (before !== 'Normal') addEvent('melhora', `Estágio oficial da Codesal: ${before} → Normal`, 'Abaixo de 80 mm em 72 h');
      emit();
    },
    confirmAlert() {
      const a = S.alert; if (!a || a.status !== 'aberto') return false;   // evita confirmar duas vezes
      const p = find(a.id); a.status = 'confirmando';
      const responseS = Math.max(1, Math.round((Date.now() - a.at) / 1000));
      p.confirmedAt = Date.now();
      S.audit.unshift({ id: p.id, name: p.name, action: 'Alerta confirmado', by: S.operator, at: Date.now(), responseS });
      addEvent('acao', `Alerta CONFIRMADO por ${S.operator} · ${p.name} · ${p.area}`, `Acionados: Codesal, Guarda Civil, Transalvador, Samu, moradores (SMS 40199) · resposta em ${responseS} s`);
      emit();
      return true;
    },
    closeAlert() { if (S.alert) { S.alert = null; emit(); } },
    dismissAlert() {
      const a = S.alert; if (!a || a.status !== 'aberto') return;
      const p = find(a.id);
      S.audit.unshift({ id: p.id, name: p.name, action: 'Pré-alerta descartado', by: S.operator, at: Date.now(), responseS: Math.max(1, Math.round((Date.now() - a.at) / 1000)) });
      addEvent('info', `Pré-alerta descartado por ${S.operator} · ${p.name}`, 'Registrado como falso positivo; nenhum alerta público enviado');
      S.alert = null; emit();
    },
    fieldReport(id) {
      const p = find(id); p.vistoria = new Date().toLocaleDateString('pt-BR');
      addEvent('info', `Fiscal registrou vistoria em ${p.name} · ${p.area}`, 'App do fiscal (offline, sincronizado ao recuperar sinal)');
      emit();
    },
    citizenReport(what, area) {
      addEvent('info', `Morador reportou ${what} · ${area}`, 'Canal público · encaminhado à Codesal para vistoria');
      banner(`Obrigado! Seu aviso sobre ${what} foi enviado à Defesa Civil.`, 'ok'); emit();
    },
    setOperator(name) { S.operator = name || 'Operador de plantão · CCO'; emit(); },
    reset() { try { localStorage.removeItem(STORE); } catch (e) {} S = warm(freshState()); banner('Demonstração reiniciada', 'ok'); emit(); },
    exportCSV() {
      const rows = [['horario', 'tipo', 'evento', 'detalhe']].concat(S.events.slice().reverse().map(e => [new Date(e.at).toLocaleString('pt-BR'), e.kind, e.title, e.meta]));
      return rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n');
    },
  };
  return api;
}
