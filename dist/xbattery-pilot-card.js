const BP_VERSION = "0.7.0";

// Sora font, served by the integration (SIL Open Font License).
(() => {
  if (document.getElementById("xbp-sora")) return;
  const st = document.createElement("style");
  st.id = "xbp-sora";
  st.textContent = [400, 500, 600, 700]
    .map(
      (w) =>
        `@font-face{font-family:"XBP Sora";font-style:normal;font-weight:${w};font-display:swap;src:url(/xbattery_pilot/fonts/sora-latin-${w}-normal.woff2) format("woff2")}`
    )
    .join("");
  document.head.appendChild(st);
})();

// Plan entity: English ID (new installs) or Portuguese ID (installs before 0.3.0).
const BP_PLAN_IDS = ["plan", "plano"];

const BP_I18N = {
  en: {
    notFound: "Entity not found",
    noPlan: "No plan available",
    window: "Window",
    savings: "forecast savings",
    gridForecast: "Grid forecast",
    includesCharge: "includes {v} kWh of charge",
    cost: "Cost forecast",
    socAt: "SOC at {t}",
    socStart: "SOC at window start",
    solar: "Solar forecast",
    load: "Load forecast",
    minSoc: "Minimum SOC",
    curtailed: "Forecast curtailed solar",
    accEmpty: "Yesterday's accuracy: collecting data",
    accYesterday: "Yesterday: solar {pv} · load {load}",
    updated: "Updated",
    control: "controlling",
    readOnly: "read-only",
    chargeTo: "charge → {v}%",
    windowShort: "window",
    min: "min",
    now: "now",
    lSolar: "Solar",
    lLoad: "Load",
    lGrid: "Grid",
    lSocReal: "Actual SOC",
    range: "{a} to {b}",
    tonight: "tonight",
    secWhy: "Why",
    secNext: "What happens next",
    secChart: "Chart",
    atPower: "at {p} kW",
    startsAt: "starts at {t}",
    holdSub: "holds {v}% from {a} to {b}",
    saves: "saves {v} €",
    costAllOff: "{c} € · all off-peak",
    costPeak: "{c} € · {p} kWh outside off-peak",
    ringTarget: "target {v}%",
    ringMin: "min {v}%",
    evChargingNow: "Charging now",
    evGridNow: "Using the grid now",
    evSolarStart: "Sun starts charging",
    evChargeStart: "Starts charging",
    evTarget: "Reaches the target",
    evHold: "Holds the battery at {v}%",
    evNoCharge: "No grid charge",
    evSolarPeak: "Solar peak",
    evFull: "Battery full",
    evPeakBattery: "Peak on battery only",
    evPeakGrid: "Peak, {v} kWh from the grid",
    evMin: "Reaches the minimum",
    evLow: "Lowest point",
    whyLowSun: "Little sun: {pv} kWh for {load} kWh of load",
    whySun: "Sun: {pv} kWh for {load} kWh of load",
    whyHighSun: "Enough sun: {pv} kWh for {load} kWh of load",
    whyPriceponta: "Peak costs {hi} €/kWh, off-peak {lo}",
    whyPricecheias: "Mid-peak costs {hi} €/kWh, off-peak {lo}",
    whyAllOff: "Off-peak price until the next window",
    accHead: "Yesterday's forecast",
    accSolar: "solar",
    accLoad: "load",
    accBelow: "{v}% low",
    accAbove: "{v}% high",
    accExact: "on target",
    locked: "Target locked for this window",
    progress: "{a}% → {b}%",
    eta: "ends ~{t}",
    tomorrowAt: "{t} tomorrow",
    dNone: "No charge",
    dHold: "Hold {v}%",
    dCharge: "Charge to {v}%",
    rHold: "Safety reserve: holds the battery at {v}% during the window and runs the house on off-peak grid",
    rMargin: "Safety charge: keeps {v} kWh of reserve above the minimum",
    rFull: "Weekly charge to 100% to calibrate the battery",
    rAvoid: "Avoids buying {v} kWh from the grid at mid-peak and peak price",
    rCovered: "Solar and battery are enough for the house",
    rOffpeak: "The energy still needed comes from the grid at off-peak price, so charging the battery does not pay off",
    rSolar: "Charging does not pay off because the solar forecast fills the battery",
    sNoCharge: "No grid charge tonight.",
    sArrive: "The battery reaches {t} at {v}%.",
    sCharge: "At {t} it starts charging from the grid to {v}% ({kwh} kWh) and should finish around {e}.",
    sChargeNoEnd: "At {t} it starts charging from the grid to {v}% ({kwh} kWh).",
    sHold: "From {a} to {b} it holds the battery at {v}% and the house runs on off-peak grid.",
    sMin: "It drops to the {v}% minimum around {t}.",
    sLow: "The lowest point is {v}% around {t}.",
    sFull: "With {pv} kWh of solar the battery is full around {t}.",
    sSolar: "With {pv} kWh of solar the battery climbs to {v}% around {t}.",
    sGridOff: "In total it takes {g} kWh from the grid ({c} €), all off-peak.",
    sGridPeak: "In total it takes {g} kWh from the grid ({c} €), {p} kWh of it outside off-peak.",
    sNoGrid: "No grid is needed.",
    sCurtail: "About {v} kWh of solar will have nowhere to go.",
    lSocPlan: "Planned SOC",
    reserve: "reserve",
    holdShort: "hold {v}%",
    chargingNow: "charging → {v}%",
    holdingNow: "holding {v}%",
    controlOff: "control off",
    paused: "control paused",
    pause: "Pause",
    resume: "Resume",
    actual: "actual",
    vazio: "Off-peak",
    cheias: "Mid-peak",
    ponta: "Peak",
  },
  pt: {
    notFound: "Entidade não encontrada",
    noPlan: "Sem plano disponível",
    window: "Janela",
    savings: "poupança prevista",
    gridForecast: "Rede prevista",
    includesCharge: "inclui {v} kWh de carga",
    cost: "Custo previsto",
    socAt: "SOC às {t}",
    socStart: "SOC início carga",
    solar: "Solar previsto",
    load: "Consumo previsto",
    minSoc: "SOC mínimo",
    curtailed: "Solar desperdiçado previsto",
    accEmpty: "Precisão de ontem: a recolher dados",
    accYesterday: "Ontem: solar {pv} · consumo {load}",
    updated: "Atualizado",
    control: "a controlar",
    readOnly: "só leitura",
    chargeTo: "carga → {v}%",
    windowShort: "janela",
    min: "mín",
    now: "agora",
    lSolar: "Solar",
    lLoad: "Consumo",
    lGrid: "Rede",
    lSocReal: "SOC real",
    range: "{a} às {b}",
    tonight: "esta noite",
    secWhy: "Porquê",
    secNext: "O que vai acontecer",
    secChart: "Gráfico",
    atPower: "a {p} kW",
    startsAt: "começa às {t}",
    holdSub: "segura nos {v}% das {a} às {b}",
    saves: "poupa {v} €",
    costAllOff: "{c} € · tudo em vazio",
    costPeak: "{c} € · {p} kWh fora do vazio",
    ringTarget: "alvo {v}%",
    ringMin: "mín {v}%",
    evChargingNow: "A carregar agora",
    evGridNow: "A usar a rede agora",
    evSolarStart: "O sol começa a carregar",
    evChargeStart: "Começa a carregar",
    evTarget: "Chega ao alvo",
    evHold: "Segura a bateria nos {v}%",
    evNoCharge: "Sem carga pela rede",
    evSolarPeak: "Pico do sol",
    evFull: "Bateria cheia",
    evPeakBattery: "Ponta só com bateria",
    evPeakGrid: "Ponta, {v} kWh da rede",
    evMin: "Chega ao mínimo",
    evLow: "Ponto mais baixo",
    whyLowSun: "Pouco sol: {pv} kWh para {load} kWh de consumo",
    whySun: "Sol: {pv} kWh para {load} kWh de consumo",
    whyHighSun: "Sol que chega: {pv} kWh para {load} kWh de consumo",
    whyPriceponta: "A ponta custa {hi} €/kWh, o vazio {lo}",
    whyPricecheias: "As cheias custam {hi} €/kWh, o vazio {lo}",
    whyAllOff: "Até à próxima janela é tudo preço de vazio",
    accHead: "Previsão de ontem",
    accSolar: "solar",
    accLoad: "consumo",
    accBelow: "{v}% abaixo",
    accAbove: "{v}% acima",
    accExact: "certa",
    locked: "Alvo fixo nesta janela",
    progress: "{a}% → {b}%",
    eta: "acaba ~{t}",
    tomorrowAt: "{t} de amanhã",
    dNone: "Sem carga",
    dHold: "Manter {v}%",
    dCharge: "Carregar até {v}%",
    rHold: "Reserva de segurança: segura a bateria em {v}% na janela e usa a rede em vazio",
    rMargin: "Carga de segurança: mantém {v} kWh de reserva acima do mínimo",
    rFull: "Carga semanal a 100% para calibrar a bateria",
    rAvoid: "Evita comprar {v} kWh à rede em cheias e ponta",
    rCovered: "O solar e a bateria chegam para a casa",
    rOffpeak: "A energia que falta vem toda da rede a preço de vazio, por isso não compensa carregar a bateria",
    rSolar: "Não compensa carregar porque o sol previsto enche a bateria",
    sNoCharge: "Esta noite não carrega da rede.",
    sArrive: "A bateria chega às {t} com {v}%.",
    sCharge: "Às {t} começa a carregar da rede até {v}% ({kwh} kWh) e deve acabar por volta das {e}.",
    sChargeNoEnd: "Às {t} começa a carregar da rede até {v}% ({kwh} kWh).",
    sHold: "Das {a} às {b} segura a bateria nos {v}% e a casa usa a rede em vazio.",
    sMin: "Desce até ao mínimo de {v}% por volta das {t}.",
    sLow: "O ponto mais baixo é {v}% por volta das {t}.",
    sFull: "Com {pv} kWh de solar, a bateria enche por volta das {t}.",
    sSolar: "Com {pv} kWh de solar, a bateria sobe até {v}% por volta das {t}.",
    sGridOff: "No total vai buscar {g} kWh à rede ({c} €), tudo em vazio.",
    sGridPeak: "No total vai buscar {g} kWh à rede ({c} €), dos quais {p} kWh fora do vazio.",
    sNoGrid: "Não precisa da rede.",
    sCurtail: "Sobram cerca de {v} kWh de solar sem onde guardar.",
    lSocPlan: "SOC previsto",
    reserve: "reserva",
    holdShort: "manter {v}%",
    chargingNow: "a carregar → {v}%",
    holdingNow: "a manter {v}%",
    controlOff: "controlo desligado",
    paused: "controlo em pausa",
    pause: "Pausar",
    resume: "Retomar",
    actual: "real",
    vazio: "Vazio",
    cheias: "Cheias",
    ponta: "Ponta",
  },
};

// Values read from the plan attributes (0.3.0+), with fallback to the old sensors.
const BP_ATTRS = {
  target_soc: "soc_alvo",
  grid_forecast: "rede_prevista",
  grid_charge: "carga_pela_rede",
  cost: "custo_previsto",
  savings: "poupanca_prevista",
  pv_forecast: "solar_previsto",
  load_forecast: "consumo_previsto",
  soc_window_start: "soc_no_inicio_da_carga",
  soc_min: "soc_minimo_previsto",
  curtailed: "solar_desperdicado",
  acc_pv: "desvio_solar_ontem",
  acc_load: "desvio_consumo_ontem",
};

const BP_KEYS = [
  "soc_alvo",
  "rede_prevista",
  "carga_pela_rede",
  "custo_previsto",
  "poupanca_prevista",
  "solar_previsto",
  "consumo_previsto",
  "soc_no_inicio_da_carga",
  "soc_minimo_previsto",
  "solar_desperdicado",
  "desvio_solar_ontem",
  "desvio_consumo_ontem",
];

const W = 600;
const H = 264;
const PL = 36;
const PR = 36;
const PT = 18;
const PB = 30;

class XBatteryPilotCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("xbattery-pilot-card-editor");
  }

  static getStubConfig() {
    return { prefix: "sensor.xbattery_pilot_" };
  }

  _lang() {
    const forced = this._config?.language;
    if (forced && forced !== "auto" && BP_I18N[forced]) return forced;
    const l = (this._hass?.locale?.language || this._hass?.language || "en").toLowerCase();
    return l.startsWith("pt") ? "pt" : "en";
  }

  _t(k, vars = {}) {
    const s = (BP_I18N[this._lang()] || BP_I18N.en)[k] ?? BP_I18N.en[k] ?? k;
    return s.replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "");
  }

  _locale() {
    const forced = this._config?.language;
    if (forced && forced !== "auto") return forced === "pt" ? "pt-PT" : forced;
    return this._hass?.locale?.language || this._hass?.language || "en";
  }

  _version() {
    const u = this._hass?.states["update.xbattery_pilot"]?.attributes?.installed_version;
    const v = String(u || BP_VERSION).replace(/^v/i, "");
    return /^\d/.test(v) ? `v${v}` : `v${BP_VERSION}`;
  }

  _planId() {
    if (this._config.entity) return this._config.entity;
    for (const k of BP_PLAN_IDS) {
      const id = this._e(k);
      if (this._hass?.states[id]) return id;
    }
    return this._e(BP_PLAN_IDS[0]);
  }

  _a(k) {
    const plan = this._hass.states[this._planId()];
    const v = plan?.attributes?.[k];
    if (v !== undefined) return v;
    return BP_ATTRS[k] ? this._v(BP_ATTRS[k]) : null;
  }

  setConfig(config) {
    this._config = { prefix: "sensor.xbattery_pilot_", title: "xBattery Pilot", history_hours: 6, ...config };
    this._sig = null;
    this._hist = null;
    this._histAt = 0;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
  }

  set hass(hass) {
    this._hass = hass;
    const plan = hass.states[this._planId()];
    const socId = plan?.attributes?.soc_entity;
    const ids = [this._planId(), ...BP_KEYS.map((k) => this._e(k))];
    if (socId) ids.push(socId);
    if (this._config.control_entity) ids.push(this._config.control_entity);
    if (this._config.pause_entity) ids.push(this._config.pause_entity);
    if (socId && Number(this._config.history_hours) > 0 && Date.now() - this._histAt > 300000) {
      this._histAt = Date.now();
      this._loadHistory(socId);
    }
    const sig = ids
      .map((id) => {
        const st = hass.states[id];
        return st ? `${st.state}@${st.last_updated}` : "-";
      })
      .join("|");
    if (sig === this._sig) return;
    this._sig = sig;
    this._render();
  }

  _accWord(v) {
    if (v === null || v === undefined || isNaN(Number(v))) return "–";
    const n = Math.round(Number(v));
    if (n === 0) return this._t("accExact");
    // v = (forecast - real) / real: negative means the forecast was below the real value
    return this._t(n < 0 ? "accBelow" : "accAbove", { v: Math.abs(n) });
  }

  async _loadHistory(socId) {
    const hours = Math.min(24, Math.max(1, Number(this._config.history_hours) || 6));
    const now = Date.now();
    const slot = 1800000;
    const end = Math.floor(now / slot) * slot;
    const start = end - hours * 2 * slot;
    try {
      const res = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(start).toISOString(),
        end_time: new Date(end).toISOString(),
        entity_ids: [socId],
        minimal_response: true,
        no_attributes: true,
      });
      const pts = (res?.[socId] || [])
        .map((p) => ({ t: (p.lu ?? p.lc) * 1000, v: Number(p.s) }))
        .filter((p) => !isNaN(p.v) && !isNaN(p.t));
      const out = [];
      let last = pts.length ? pts[0].v : null;
      let k = 0;
      for (let t = start; t < end; t += slot) {
        let sum = 0;
        let cnt = 0;
        while (k < pts.length && pts[k].t < t + slot) {
          if (pts[k].t >= t) {
            sum += pts[k].v;
            cnt++;
          }
          last = pts[k].v;
          k++;
        }
        out.push({ t, soc: cnt ? sum / cnt : last });
      }
      this._hist = out.filter((p) => p.soc !== null);
      this._sig = null;
      this._render();
    } catch (e) {
      this._hist = null;
    }
  }

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  _e(k) {
    return `${this._config.prefix}${k}`;
  }

  _st(id) {
    const st = this._hass.states[id];
    if (!st || ["unknown", "unavailable"].includes(st.state)) return null;
    return st.state;
  }

  _v(k) {
    return this._st(this._e(k));
  }

  _n(v, d = 1) {
    if (v === null || v === undefined || v === "" || isNaN(Number(v))) return "–";
    const forced = this._config?.language;
    if (forced && forced !== "auto") {
      // Forced language: fixed decimal separator, independent of browser and HA number settings.
      const txt = Number(v).toFixed(d);
      return forced === "pt" ? txt.replace(".", ",") : txt;
    }
    return Number(v).toLocaleString(this._locale(), { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  _signed(v) {
    if (v === null || v === undefined || isNaN(Number(v))) return null;
    const n = Math.round(Number(v));
    return `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n)} %`;
  }

  _esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  _time(iso) {
    const tz = this._hass?.config?.time_zone;
    return new Date(iso).toLocaleTimeString(this._locale(), { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz });
  }

  _periods(rows) {
    const prices = [...new Set(rows.map((r) => r.price))].sort((a, b) => a - b);
    const lo = prices[0];
    const hi = prices[prices.length - 1];
    return rows.map((r) => (r.price === lo ? "vazio" : r.price === hi && prices.length > 2 ? "ponta" : "cheias"));
  }

  _smooth(pts) {
    const n = pts.length;
    if (n < 3) return pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");
    const dx = [];
    const m = [];
    for (let i = 0; i < n - 1; i++) {
      dx.push(pts[i + 1][0] - pts[i][0]);
      m.push((pts[i + 1][1] - pts[i][1]) / dx[i]);
    }
    const t = [m[0]];
    for (let i = 1; i < n - 1; i++) t.push(m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2);
    t.push(m[n - 2]);
    for (let i = 0; i < n - 1; i++) {
      if (m[i] === 0) {
        t[i] = 0;
        t[i + 1] = 0;
        continue;
      }
      const a = t[i] / m[i];
      const b = t[i + 1] / m[i];
      const h = a * a + b * b;
      if (h > 9) {
        const k = 3 / Math.sqrt(h);
        t[i] = k * a * m[i];
        t[i + 1] = k * b * m[i];
      }
    }
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < n - 1; i++) {
      const h = dx[i] / 3;
      d += ` C ${pts[i][0] + h} ${pts[i][1] + t[i] * h} ${pts[i + 1][0] - h} ${pts[i + 1][1] - t[i + 1] * h} ${pts[i + 1][0]} ${pts[i + 1][1]}`;
    }
    return d;
  }

  _chart(rows, a, target, hold) {
    const n = rows.length;
    const hist = Array.isArray(this._hist) ? this._hist : [];
    const hs = hist.length;
    const cw = W - PL - PR;
    const ch = H - PT - PB;
    const bw = cw / (n + hs);
    const X0 = PL + hs * bw;
    const base = PT + ch;
    const toW = (wh) => wh * 2;

    let maxP = 500;
    rows.forEach((r) => (maxP = Math.max(maxP, toW(r.pv), toW(r.load), toW(r.grid))));
    maxP = Math.ceil(maxP / 500) * 500;

    const x = (i) => X0 + i * bw + bw / 2;
    const xh = (j) => PL + j * bw + bw / 2;
    const yP = (w) => PT + (1 - w / maxP) * ch;
    const yS = (s) => PT + (1 - s / 100) * ch;

    const periods = this._periods(rows);
    const tStart = new Date(a.window_start).getTime();
    const tEnd = new Date(a.window_end).getTime();

    let svg = `<defs><linearGradient id="bp-pv-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--bp-pv)" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="var(--bp-pv)" stop-opacity="0.04"/>
    </linearGradient></defs>`;

    let wi0 = -1;
    let wi1 = -1;
    rows.forEach((r, i) => {
      const t = new Date(r.t).getTime();
      if (t >= tStart && t < tEnd) {
        if (wi0 < 0) wi0 = i;
        wi1 = i;
      }
    });
    if (wi0 >= 0) {
      const wx = X0 + wi0 * bw;
      const ww = (wi1 - wi0 + 1) * bw;
      const on = target > 0;
      svg += `<rect x="${wx}" y="${PT}" width="${ww}" height="${ch}" fill="${on ? "var(--bp-soc)" : "currentColor"}" opacity="${on ? 0.14 : 0.05}" rx="6"/>`;
      svg += `<text x="${wx + ww / 2}" y="${PT - 5}" class="axis" text-anchor="middle"${on ? ' fill="var(--bp-soc)"' : ""}>${on ? this._t(hold ? "holdShort" : "chargeTo", { v: Math.round(target) }) : this._t("windowShort")}</text>`;
      if (target > 0) {
        const ty = yS(target);
        svg += `<line x1="${wx}" x2="${wx + ww}" y1="${ty}" y2="${ty}" stroke="var(--bp-soc)" stroke-width="1.5" stroke-dasharray="5 3"/>`;
      }
    }

    [0, 0.5, 1].forEach((f) => {
      const y = PT + (1 - f) * ch;
      svg += `<line x1="${PL}" x2="${W - PR}" y1="${y}" y2="${y}" stroke="currentColor" opacity="0.08"/>`;
      svg += `<text x="${PL - 6}" y="${y + 3}" class="axis" text-anchor="end">${this._n((maxP * f) / 1000, 1)}</text>`;
      svg += `<text x="${W - PR + 6}" y="${y + 3}" class="axis">${Math.round(100 * f)}%</text>`;
    });
    svg += `<text x="${PL - 6}" y="${PT - 5}" class="axis" text-anchor="end">kW</text>`;
    svg += `<text x="${W - PR + 6}" y="${PT - 5}" class="axis">SOC</text>`;

    const minSoc = Number(a.min_soc);
    if (!isNaN(minSoc) && minSoc > 0) {
      const my = yS(minSoc);
      svg += `<line x1="${PL}" x2="${W - PR}" y1="${my}" y2="${my}" stroke="var(--bp-soc)" stroke-width="1" stroke-dasharray="3 4" opacity="0.55"/>`;
      svg += `<text x="${W - PR + 6}" y="${my + 3}" class="axis" fill="var(--bp-soc)">${this._t("min")}</text>`;
      const margin = Number(a.safety_margin);
      const cap = Number(a.capacity_wh);
      if (margin > 0 && cap > 0) {
        const rs = Math.min(100, minSoc + ((margin * 1000) / cap) * 100);
        const ry = yS(rs);
        svg += `<rect x="${PL}" y="${ry}" width="${cw}" height="${Math.max(0, my - ry)}" fill="var(--bp-soc)" opacity="0.06"/>`;
        svg += `<line x1="${PL}" x2="${W - PR}" y1="${ry}" y2="${ry}" stroke="var(--bp-soc)" stroke-width="1" stroke-dasharray="1 3" opacity="0.5"/>`;
        svg += `<text x="${PL + 3}" y="${ry - 3}" class="axis" fill="var(--bp-soc)" opacity="0.8">${this._t("reserve")}</text>`;
      }
    }

    const ma = (k) =>
      rows.map((_, i) => {
        const v = [rows[i - 1], rows[i], rows[i + 1]].filter(Boolean).map((r) => r[k]);
        return v.reduce((s, z) => s + z, 0) / v.length;
      });
    const pvS = ma("pv");
    const loadS = ma("load");
    const pvLine = this._smooth(rows.map((r, i) => [x(i), yP(toW(r.pv > 0 ? pvS[i] : 0))]));
    svg += `<path d="${pvLine} L ${x(n - 1)} ${base} L ${x(0)} ${base} Z" fill="url(#bp-pv-grad)" stroke="none"/>`;
    svg += `<path d="${pvLine}" fill="none" stroke="var(--bp-pv)" stroke-width="1.6" stroke-linejoin="round"/>`;

    rows.forEach((r, i) => {
      if (r.grid > 0) {
        const h = base - yP(toW(r.grid));
        svg += `<rect x="${X0 + i * bw + bw * 0.2}" y="${base - h}" width="${bw * 0.6}" height="${h}" rx="1.5" fill="var(--bp-grid)" opacity="0.85"/>`;
      }
    });

    const loadPath = this._smooth(rows.map((r, i) => [x(i), yP(toW(loadS[i]))]));
    svg += `<path d="${loadPath}" fill="none" stroke="var(--bp-load)" stroke-width="1.8" stroke-linejoin="round"/>`;

    const socPath = this._smooth(rows.map((r, i) => [x(i), yS(r.soc)]));
    svg += `<path d="${socPath}" fill="none" stroke="var(--bp-soc)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;

    if (hs) {
      svg += `<rect x="${PL}" y="${PT}" width="${hs * bw}" height="${ch}" fill="currentColor" opacity="0.035"/>`;
      const hpts = hist.map((p, j) => [xh(j), yS(p.soc)]);
      hpts.push([x(0), yS(rows[0].soc)]);
      svg += `<path d="${this._smooth(hpts)}" fill="none" stroke="var(--bp-soc)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>`;
      svg += `<text x="${PL + 3}" y="${PT + 9}" class="axis">${this._t("actual")}</text>`;
      hist.forEach((p, j) => {
        svg += `<rect x="${PL + j * bw}" y="${base + 4}" width="${bw + 0.5}" height="5" fill="currentColor" opacity="0.12"/>`;
        const [hh, mm] = this._time(new Date(p.t).toISOString()).split(":").map(Number);
        if (mm === 0 && hh % 3 === 0) {
          svg += `<text x="${PL + j * bw}" y="${H - 6}" class="axis" text-anchor="middle">${String(hh).padStart(2, "0")}h</text>`;
        }
      });
    }

    svg += `<line x1="${X0}" x2="${X0}" y1="${PT}" y2="${base}" stroke="currentColor" stroke-width="1" opacity="0.35"/>`;
    svg += `<text x="${X0 + 3}" y="${PT + 9}" class="axis">${this._t("now")}</text>`;

    rows.forEach((r, i) => {
      svg += `<rect x="${X0 + i * bw}" y="${base + 4}" width="${bw + 0.5}" height="5" fill="var(--bp-${periods[i]})"/>`;
      const hm = this._time(r.t);
      const [hh, mm] = hm.split(":").map(Number);
      if (mm === 0 && hh % 3 === 0) {
        svg += `<text x="${X0 + i * bw}" y="${H - 6}" class="axis" text-anchor="middle">${String(hh).padStart(2, "0")}h</text>`;
      }
    });

    svg += `<line id="cursor" x1="0" x2="0" y1="${PT}" y2="${base}" stroke="currentColor" opacity="0" stroke-width="1"/>`;
    svg += `<circle id="cursor-dot" r="4" cx="0" cy="0" fill="var(--bp-soc)" opacity="0"/>`;
    svg += `<rect id="hit" x="${PL}" y="0" width="${cw}" height="${H}" fill="transparent"/>`;

    this._geo = { n, hs, bw, x, xh, yS, periods };
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${svg}</svg>`;
  }

  _decisionText(target, hold, fallback) {
    if (!this._config.language || this._config.language === "auto") return fallback;
    if (!target) return this._t("dNone");
    return this._t(hold ? "dHold" : "dCharge", { v: Math.round(target) });
  }

  // Reason texts come from the integration in the Home Assistant language;
  // when the card language is forced, known reasons are translated here.
  _reasonText(reason) {
    const txt = String(reason).replace(/\s*—\s*/g, ", ");
    const lang = this._config.language;
    if (!lang || lang === "auto") return txt;
    const low = txt.toLowerCase();
    const num = (txt.match(/[\d]+(?:[.,]\d+)?/) || [""])[0].replace(/[.,]/, lang === "pt" ? "," : ".");
    let k = null;
    if (/reserva de segurança|safety reserve/.test(low)) k = "rHold";
    else if (/carga de segurança|safety charge/.test(low)) k = "rMargin";
    else if (/calibrar|calibrate/.test(low)) k = "rFull";
    else if (/^evita|^avoids/.test(low)) k = "rAvoid";
    else if (/cobrem|chegam para a casa|cover the load|enough for the house/.test(low)) k = "rCovered";
    else if (/solar previsto|sol previsto|forecast solar|solar forecast/.test(low)) k = "rSolar";
    else if (/vazio|off-peak/.test(low)) k = "rOffpeak";
    return k ? this._t(k, { v: num }) : txt;
  }

  // The ha-card element is created once and kept, so card-mod styles and the
  // background stay applied; only its content is re-rendered.
  _body(style) {
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `${style}<ha-card><div id="bp"></div></ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
    }
    const bg = this._config.background;
    card.style.background = bg ? bg : "";
    return card.querySelector("#bp");
  }

  // Sections that open and close; remembered per browser
  _sections() {
    if (!this._open) {
      this._open = { why: true, next: true, chart: false };
      try {
        Object.assign(this._open, JSON.parse(localStorage.getItem("xbattery-pilot-sections") || "{}"));
      } catch (e) {
        /* storage unavailable */
      }
    }
    return this._open;
  }

  _toggle(key) {
    const o = this._sections();
    o[key] = !o[key];
    try {
      localStorage.setItem("xbattery-pilot-sections", JSON.stringify(o));
    } catch (e) {
      /* storage unavailable */
    }
    this._sig = null;
    this._render();
  }

  // 270 degree gauge: current SOC, dashed part still to charge, target tick, minimum in red
  _ring(soc, target, minSoc) {
    const cx = 50;
    const cy = 50;
    const r = 38;
    const pt = (p, rr = r) => {
      const ang = ((135 + (Math.max(0, Math.min(100, p)) / 100) * 270) * Math.PI) / 180;
      return [cx + rr * Math.cos(ang), cy + rr * Math.sin(ang)];
    };
    const arc = (p0, p1) => {
      const [x0, y0] = pt(p0);
      const [x1, y1] = pt(p1);
      const large = ((p1 - p0) / 100) * 270 > 180 ? 1 : 0;
      return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
    };
    const s = soc === null || isNaN(soc) ? 0 : Math.max(0, Math.min(100, soc));
    let out = `<svg class="ring" viewBox="0 0 100 92" role="img" aria-label="${this._esc(this._n(s, 0))}%">`;
    out += `<path d="${arc(0, 100)}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="9" stroke-linecap="round"/>`;
    if (minSoc > 0) out += `<path d="${arc(0, minSoc)}" fill="none" stroke="rgba(255,150,150,.95)" stroke-width="9" stroke-linecap="round"/>`;
    if (target > s + 0.5) out += `<path d="${arc(s, target)}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 4" opacity=".6"/>`;
    if (s > 0.5) out += `<path d="${arc(0, s)}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
    if (target > 0) {
      const [tx, ty] = pt(target, r - 9);
      const [tx2, ty2] = pt(target, r + 9);
      out += `<line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${tx2.toFixed(1)}" y2="${ty2.toFixed(1)}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
    }
    out += `<text x="${cx}" y="${cy + 5}" font-size="22" font-weight="700" fill="#fff" text-anchor="middle">${this._n(s, 0)}<tspan font-size="11" dx="1">%</tspan></text>`;
    const sub = target > 0 ? this._t("ringTarget", { v: Math.round(target) }) : this._t("ringMin", { v: Math.round(minSoc) });
    out += `<text x="${cx}" y="${cy + 20}" font-size="9" fill="rgba(255,255,255,.92)" text-anchor="middle">${this._esc(sub)}</text>`;
    return out + `</svg>`;
  }

  _reasons(rows, a) {
    const out = [];
    const pv = Number(this._a("pv_forecast"));
    const load = Number(this._a("load_forecast"));
    if (!isNaN(pv) && !isNaN(load) && load > 0) {
      const k = pv / load < 0.5 ? "whyLowSun" : pv >= load ? "whyHighSun" : "whySun";
      out.push({ txt: this._t(k, { pv: this._n(pv, 1), load: this._n(load, 1) }), col: "var(--bp-pv)" });
    }
    if (rows.length) {
      const prices = rows.map((r) => r.price);
      const lo = Math.min(...prices);
      const hi = Math.max(...prices);
      if (hi > lo * 1.05) {
        const top = this._periods(rows).includes("ponta") ? "ponta" : "cheias";
        out.push({ txt: this._t("whyPrice" + top, { hi: this._n(hi, 3), lo: this._n(lo, 3) }), col: `var(--bp-${top})` });
      } else {
        out.push({ txt: this._t("whyAllOff"), col: "var(--bp-vazio)" });
      }
    }
    if (a.reason) out.push({ txt: this._reasonText(a.reason), col: "var(--bp-soc)" });
    return out;
  }

  _events(rows, a, target, hold, socN, inWindow) {
    if (!rows.length) return [];
    const ts = (r) => new Date(r.t).getTime();
    const periods = this._periods(rows);
    const colAt = (i) => `var(--bp-${periods[Math.max(0, Math.min(periods.length - 1, i))]})`;
    const ws = a.window_start ? new Date(a.window_start).getTime() : null;
    const we = a.window_end ? new Date(a.window_end).getTime() : null;
    const iAt = (t) => {
      const i = rows.findIndex((r) => ts(r) + 1800000 > t);
      return i < 0 ? rows.length - 1 : i;
    };
    const minSoc = Number(a.min_soc ?? 0);
    const ev = [];
    const nowT = Date.now();
    if (target > 0 && !hold) {
      if (inWindow && socN !== null && !isNaN(socN)) {
        ev.push({ at: nowT, t: this._time(new Date(nowT).toISOString()), txt: this._t("evChargingNow"), soc: `${this._n(socN, 0)}%`, col: colAt(0), now: true });
      } else if (ws !== null) {
        const sw = this._a("soc_window_start");
        ev.push({ at: ws, t: this._time(a.window_start), txt: this._t("evChargeStart"), soc: sw === null || sw === undefined ? "" : `${this._n(sw, 0)}%`, col: colAt(iAt(ws)) });
      }
      const done = rows.find((r) => ws !== null && ts(r) >= ws && ts(r) < we && r.soc >= target - 0.5);
      if (done) {
        const t = ts(done) + 1800000;
        ev.push({ at: t, t: `~${this._time(new Date(t).toISOString())}`, txt: this._t("evTarget"), soc: `${Math.round(target)}%`, col: colAt(iAt(ts(done))) });
      }
    } else if (hold && ws !== null) {
      const t = inWindow ? nowT : ws;
      ev.push({ at: t, t: this._time(new Date(t).toISOString()), txt: this._t("evHold", { v: Math.round(target) }), soc: `${Math.round(target)}%`, col: colAt(iAt(t)), now: inWindow });
    } else if (inWindow && socN !== null && !isNaN(socN)) {
      ev.push({ at: nowT, t: this._time(new Date(nowT).toISOString()), txt: this._t("evGridNow"), soc: `${this._n(socN, 0)}%`, col: colAt(0), now: true });
    } else if (ws !== null && !inWindow) {
      const sw = this._a("soc_window_start");
      ev.push({ at: ws, t: this._time(a.window_start), txt: this._t("evNoCharge"), soc: sw === null || sw === undefined ? "" : `${this._n(sw, 0)}%`, col: colAt(iAt(ws)) });
    }
    // solar peak: highest SOC while the sun is up, after the window
    const sunny = rows.map((r, i) => [r, i]).filter(([r]) => r.pv > 25 && (we === null || ts(r) >= we));
    let peakI = 0;
    const startI = rows.findIndex((r, i) => i > 0 && r.pv > r.load && r.soc > rows[i - 1].soc + 0.3 && (we === null || ts(r) >= we));
    if (startI > 0) {
      ev.push({ at: ts(rows[startI]), t: this._time(rows[startI].t), txt: this._t("evSolarStart"), soc: `${this._n(rows[startI - 1].soc, 0)}%`, col: colAt(startI) });
    }
    if (sunny.length && Number(this._a("pv_forecast") || 0) >= 0.5) {
      const first = sunny[0][1];
      const last = Math.min(rows.length - 1, sunny[sunny.length - 1][1] + 2);
      let hi = first;
      for (let i = first; i <= last; i++) if (rows[i].soc > rows[hi].soc + 0.01) hi = i;
      if (rows[hi].soc > rows[first].soc + 1) {
        peakI = hi;
        ev.push({ at: ts(rows[hi]), t: this._time(rows[hi].t), txt: this._t(rows[hi].soc >= 99 ? "evFull" : "evSolarPeak"), soc: `${this._n(rows[hi].soc, 0)}%`, col: colAt(hi) });
      }
    }
    // first peak period ahead
    const p0 = periods.findIndex((p, i) => p === "ponta" && i > 0);
    if (p0 > 0) {
      let p1 = p0;
      while (p1 + 1 < periods.length && periods[p1 + 1] === "ponta") p1++;
      let g = 0;
      for (let i = p0; i <= p1; i++) g += rows[i].grid;
      g /= 1000;
      ev.push({ at: ts(rows[p0]), t: this._time(rows[p0].t), txt: g < 0.05 ? this._t("evPeakBattery") : this._t("evPeakGrid", { v: this._n(g, 1) }), soc: `${this._n(rows[p0].soc, 0)}%`, col: "var(--bp-ponta)" });
    }
    // lowest point (after the solar peak, if there is one)
    let lo = peakI;
    for (let i = peakI; i < rows.length; i++) if (rows[i].soc < rows[lo].soc - 0.01) lo = i;
    if (lo > peakI) {
      ev.push({ at: ts(rows[lo]), t: this._time(rows[lo].t), txt: this._t(rows[lo].soc <= minSoc + 0.5 ? "evMin" : "evLow"), soc: `${this._n(rows[lo].soc, 0)}%`, col: colAt(lo) });
    }
    ev.sort((x, y) => x.at - y.at);
    return ev.slice(0, 6);
  }

  _legend() {
    return `
      <div class="row">
        <span><i class="dot" style="background:var(--bp-pv)"></i>${this._t("lSolar")}</span>
        <span><i class="dot" style="background:var(--bp-load)"></i>${this._t("lLoad")}</span>
        <span><i class="dot" style="background:var(--bp-grid)"></i>${this._t("lGrid")}</span>
        <span><i class="dot" style="background:var(--bp-soc)"></i>${this._t("lSocPlan")}</span>
        ${this._hist?.length ? `<span><i class="dot" style="background:var(--bp-soc);opacity:.5"></i>${this._t("lSocReal")}</span>` : ""}
      </div>
      <div class="row">
        <span><i class="sq" style="background:var(--bp-vazio)"></i>${this._t("vazio")}</span>
        <span><i class="sq" style="background:var(--bp-cheias)"></i>${this._t("cheias")}</span>
        <span><i class="sq" style="background:var(--bp-ponta)"></i>${this._t("ponta")}</span>
      </div>`;
  }

  _select(i) {
    const root = this.shadowRoot;
    const info = root.querySelector(".info");
    const cursor = root.getElementById("cursor");
    const dot = root.getElementById("cursor-dot");
    if (!info || !cursor) return;
    const g0 = this._geo;
    if (i !== null && i < 0 && g0 && this._hist && i + g0.hs >= 0) {
      const p = this._hist[i + g0.hs];
      const cx = g0.xh(i + g0.hs);
      cursor.setAttribute("x1", cx);
      cursor.setAttribute("x2", cx);
      cursor.setAttribute("opacity", "0.35");
      dot.setAttribute("cx", cx);
      dot.setAttribute("cy", g0.yS(p.soc));
      dot.setAttribute("opacity", "0.6");
      info.innerHTML = `<div class="row"><b>${this._time(new Date(p.t).toISOString())}</b><span><i class="dot" style="background:var(--bp-soc);opacity:.5"></i>${this._t("lSocReal")} ${this._n(p.soc, 0)}%</span></div>`;
      return;
    }
    if (i === null || !this._rows || i < 0 || i >= this._rows.length) {
      cursor.setAttribute("opacity", "0");
      dot.setAttribute("opacity", "0");
      info.innerHTML = this._legend();
      return;
    }
    const r = this._rows[i];
    const g = this._geo;
    const cx = g.x(i);
    cursor.setAttribute("x1", cx);
    cursor.setAttribute("x2", cx);
    cursor.setAttribute("opacity", "0.35");
    dot.setAttribute("cx", cx);
    dot.setAttribute("cy", g.yS(r.soc));
    dot.setAttribute("opacity", "1");
    info.innerHTML = `<div class="row">
      <b>${this._time(r.t)}</b>
      <span><i class="dot" style="background:var(--bp-pv)"></i>${this._n((r.pv * 2) / 1000, 2)} kW</span>
      <span><i class="dot" style="background:var(--bp-load)"></i>${this._n((r.load * 2) / 1000, 2)} kW</span>
      <span><i class="dot" style="background:var(--bp-grid)"></i>${this._n((r.grid * 2) / 1000, 2)} kW</span>
      <span><i class="dot" style="background:var(--bp-soc)"></i>${this._n(r.soc, 0)}%</span>
      </div><div class="row">
      <span><i class="sq" style="background:var(--bp-${g.periods[i]})"></i>${this._t(g.periods[i])} · ${this._n(r.price, 4)} €/kWh</span></div>`;
  }

  _togglePause() {
    const id = this._config.pause_entity;
    if (!id || !this._hass) return;
    const domain = id.split(".")[0];
    const svc = ["input_boolean", "switch"].includes(domain) ? domain : "homeassistant";
    this._hass.callService(svc, "toggle", { entity_id: id });
  }

  _bind() {
    const svg = this.shadowRoot.querySelector("svg.chart");
    if (!svg || !this._geo) return;
    const pick = (ev) => {
      const rect = svg.getBoundingClientRect();
      const px = ((ev.clientX - rect.left) * W) / rect.width;
      const i = Math.floor((px - PL) / this._geo.bw) - this._geo.hs;
      this._select(Math.max(-this._geo.hs, Math.min(this._geo.n - 1, i)));
    };
    svg.addEventListener("pointermove", pick);
    svg.addEventListener("pointerdown", pick);
    svg.addEventListener("pointerleave", () => this._select(null));
  }

  _render() {
    if (!this._hass || !this._config) return;
    const planId = this._planId();
    const plan = this._hass.states[planId];

    const style = `
      <style>
        :host {
          --bp-pv: #22C55E;
          --bp-load: #5AC8FA;
          --bp-grid: #EF4444;
          --bp-soc: #A78BFA;
          --bp-vazio: #3B82F6;
          --bp-cheias: #F59E0B;
          --bp-ponta: #E11D48;
        }
        ha-card { padding: 0; overflow: hidden; font-family: "XBP Sora", var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto)), sans-serif; }
        ha-card button { font-family: inherit; }
        .banner { padding: 14px 14px 14px 18px; color: #fff; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .banner.charge { background: linear-gradient(135deg, #5b3fd6 0%, #7c5cf0 55%, #9a7cff 100%); }
        .banner.hold { background: linear-gradient(135deg, #1d4ed8 0%, #3b82f6 55%, #60a5fa 100%); }
        .banner.idle { background: linear-gradient(135deg, #0f766e 0%, #14968a 55%, #2bb5a5 100%); }
        .bl { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
        .kicker { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 600; letter-spacing: .04em; opacity: .92; }
        .kicker ha-icon { --mdc-icon-size: 13px; }
        .ver { font-weight: 500; padding: 1px 6px; border-radius: 8px; background: rgba(255,255,255,.18); font-size: 10px; letter-spacing: 0; }
        .dec { font-size: 22px; font-weight: 700; line-height: 1.15; }
        .bsub { font-size: 12.5px; }
        .chips { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 2px; }
        .chip { font-size: 12px; font-weight: 600; color: #2a1a7a; background: #fff; border-radius: 999px; padding: 3px 10px; }
        .banner.hold .chip { color: #1e3a8a; }
        .banner.idle .chip { color: #134e4a; }
        .cost { font-size: 11.5px; opacity: .95; }
        .ring { width: 100px; height: 92px; flex-shrink: 0; display: block; }
        .body { padding: 12px 18px 14px; display: flex; flex-direction: column; gap: 12px; }
        .sec { display: flex; flex-direction: column; gap: 8px; }
        button.sh { all: unset; cursor: pointer; display: flex; align-items: center; justify-content: space-between; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--secondary-text-color); min-height: 24px; }
        button.sh:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; border-radius: 4px; }
        button.sh ha-icon { --mdc-icon-size: 18px; transition: transform .2s; }
        button.sh[aria-expanded="false"] ha-icon { transform: rotate(-90deg); }
        .why { display: flex; gap: 10px; align-items: center; font-size: 12.5px; line-height: 1.35; color: var(--primary-text-color); }
        .num { width: 20px; height: 20px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; color: var(--c); background: color-mix(in srgb, var(--c) 20%, transparent); }
        .ev { display: flex; gap: 10px; min-height: 28px; }
        .ev:last-child { min-height: 18px; }
        .ev .t { width: 44px; flex-shrink: 0; text-align: right; font-size: 12px; font-weight: 600; color: var(--secondary-text-color); padding-top: 1px; font-variant-numeric: tabular-nums; }
        .ev .rail { display: flex; flex-direction: column; align-items: center; width: 11px; }
        .ev .d { width: 10px; height: 10px; border-radius: 50%; border: 2px solid var(--c); box-sizing: border-box; flex-shrink: 0; margin-top: 4px; }
        .ev.now .d { width: 11px; height: 11px; background: var(--c); box-shadow: 0 0 0 3px color-mix(in srgb, var(--c) 30%, transparent); }
        .ev .ln { flex: 1; width: 2px; background: var(--c); opacity: .45; margin-top: 3px; }
        .ev:last-child .ln { display: none; }
        .ev .x { flex: 1; font-size: 13px; color: var(--primary-text-color); padding-top: 1px; }
        .ev.now .x, .ev.now .t { font-weight: 600; color: var(--primary-text-color); }
        .ev .s { font-size: 13px; font-weight: 700; color: var(--bp-soc); padding-top: 1px; white-space: nowrap; }
        svg.chart { width: 100%; height: auto; display: block; touch-action: pan-y; color: var(--primary-text-color); }
        .axis { font-size: 10px; fill: var(--secondary-text-color); }
        .info { font-size: 12px; min-height: 40px; display: flex; flex-direction: column; gap: 4px; color: var(--secondary-text-color); }
        .info .row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 16px; }
        .info .row span { display: inline-flex; align-items: center; white-space: nowrap; }
        .info b { color: var(--primary-text-color); }
        .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 5px; vertical-align: middle; }
        .sq { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 5px; vertical-align: middle; }
        .foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px; font-size: 11px; color: var(--secondary-text-color); padding-top: 9px; border-top: 1px solid rgba(127,127,127,.18); }
        .good { color: var(--bp-pv); }
        .bad { color: var(--bp-cheias); }
        .warn { color: #FF9F0A; font-weight: 600; }
        .foot .fr { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        button.pz { display: inline-flex; align-items: center; gap: 4px; font: inherit; font-size: 11px; font-weight: 600; color: var(--primary-text-color); background: rgba(127,127,127,.14); border: 1px solid rgba(127,127,127,.22); border-radius: 999px; padding: 3px 10px 3px 6px; cursor: pointer; }
        button.pz:hover { background: rgba(127,127,127,.24); }
        button.pz.on { color: #FF9F0A; background: rgba(255,159,10,.14); border-color: rgba(255,159,10,.4); }
        button.pz ha-icon { --mdc-icon-size: 16px; }
        .err { padding: 16px; color: var(--error-color, #FF453A); font-size: 13px; }
      </style>`;

    if (!plan) {
      this._body(style).innerHTML = `<div class="title">${this._esc(this._config.title)}</div><div class="err">${this._t("notFound")}: ${this._esc(planId)}</div>`;
      return;
    }

    const a = plan.attributes || {};
    const rows = Array.isArray(a.slots) ? a.slots : [];
    this._rows = rows;
    const target = Number(this._a("target_soc") || 0);
    const charging = target > 0;
    const hold = charging && Number(this._a("grid_charge") || 0) < 0.05;
    const savings = Number(this._a("savings") || 0);
    const socNow = a.soc_entity ? this._st(a.soc_entity) : null;
    const socN = socNow === null ? null : Number(socNow);
    const minSoc = Number(a.min_soc ?? 0);
    const inWindow =
      a.window_start && a.window_end && Date.now() >= new Date(a.window_start).getTime() && Date.now() < new Date(a.window_end).getTime();
    const ws = a.window_start ? this._time(a.window_start) : "";
    const we = a.window_end ? this._time(a.window_end) : "";
    const sec = this._sections();
    const compact = this._config.compact === true;

    // banner
    const done = rows.find(
      (r) => a.window_start && new Date(r.t) >= new Date(a.window_start) && new Date(r.t) < new Date(a.window_end) && r.soc >= target - 0.5
    );
    const eta = done ? this._time(new Date(new Date(done.t).getTime() + 1800000).toISOString()) : "";
    const kw = this._n(Number(a.charge_power_w || 0) / 1000, 1);
    let bsub = "";
    if (charging && !hold) {
      const parts = [inWindow ? this._t("atPower", { p: kw }) : this._t("startsAt", { t: ws })];
      if (eta) parts.push(this._t("eta", { t: eta }));
      bsub = parts.join(" · ");
    } else if (hold) {
      bsub = this._t("holdSub", { v: Math.round(target), a: ws, b: we });
    } else if (ws) {
      bsub = `${this._t("window")} ${this._t("range", { a: ws, b: we })}`;
    }
    const pmin = rows.length ? Math.min(...rows.map((r) => r.price)) : 0;
    const peakKwh = rows.filter((r) => r.price > pmin + 1e-9).reduce((t, r) => t + r.grid, 0) / 1000;
    const cost = this._a("cost");
    const costTxt =
      cost === null || cost === undefined
        ? ""
        : peakKwh >= 0.05
          ? this._t("costPeak", { c: this._n(cost, 2), p: this._n(peakKwh, 1) })
          : this._t("costAllOff", { c: this._n(cost, 2) });
    const lock = a.target_locked && inWindow && (charging || hold) ? `<ha-icon icon="mdi:lock" title="${this._esc(this._t("locked"))}"></ha-icon>` : "";
    const ver = this._config.show_version === false ? "" : `<span class="ver">${this._esc(this._version())}</span>`;
    const banner = `<div class="banner ${hold ? "hold" : charging ? "charge" : "idle"}">
        <div class="bl">
          <span class="kicker">${this._esc(this._config.title)} · ${this._t("tonight")} ${ver}${lock}</span>
          <span class="dec">${this._esc(this._decisionText(target, hold, plan.state))}</span>
          ${bsub ? `<span class="bsub">${this._esc(bsub)}</span>` : ""}
          <div class="chips">${savings > 0.005 ? `<span class="chip">${this._t("saves", { v: this._n(savings, 2) })}</span>` : ""}${costTxt ? `<span class="cost">${this._esc(costTxt)}</span>` : ""}</div>
        </div>
        ${this._ring(socN, charging ? target : 0, minSoc)}
      </div>`;

    // sections
    const head = (key, label) =>
      `<button class="sh" data-sec="${key}" aria-expanded="${sec[key] ? "true" : "false"}"><span>${this._esc(label)}</span><ha-icon icon="mdi:chevron-down"></ha-icon></button>`;
    let body = "";
    if (!compact && this._config.show_why !== false) {
      const list = sec.why
        ? this._reasons(rows, a)
            .map((w, i) => `<div class="why"><span class="num" style="--c:${w.col}">${i + 1}</span><span>${this._esc(w.txt)}</span></div>`)
            .join("")
        : "";
      body += `<div class="sec">${head("why", this._t("secWhy"))}${list}</div>`;
    }
    if (!compact && this._config.show_timeline !== false && rows.length) {
      const list = sec.next
        ? `<div>${this._events(rows, a, target, hold, socN, inWindow)
            .map(
              (e) => `<div class="ev${e.now ? " now" : ""}" style="--c:${e.col}"><span class="t">${this._esc(e.t)}</span><span class="rail"><span class="d"></span><span class="ln"></span></span><span class="x">${this._esc(e.txt)}</span><span class="s">${this._esc(e.soc)}</span></div>`
            )
            .join("")}</div>`
        : "";
      body += `<div class="sec">${head("next", this._t("secNext"))}${list}</div>`;
    }
    const chartOpen = !compact && this._config.show_chart !== false && rows.length && sec.chart;
    if (!compact && this._config.show_chart !== false && rows.length) {
      body += `<div class="sec">${head("chart", this._t("secChart"))}${chartOpen ? `${this._chart(rows, a, target, hold)}<div class="info"></div>` : ""}</div>`;
    }
    if (!rows.length) body += `<div class="err">${this._t("noPlan")}</div>`;

    // footer
    const accCls = (v) => (v === null ? "" : Math.abs(Number(v)) <= 10 ? "good" : "bad");
    const accPv = this._a("acc_pv");
    const accLoad = this._a("acc_load");
    const noAcc = (accPv === null || accPv === undefined) && (accLoad === null || accLoad === undefined);
    const accTxt = noAcc
      ? this._t("accEmpty")
      : `${this._t("accHead")}: ${this._t("accSolar")} <span class="${accCls(accPv ?? null)}">${this._accWord(accPv)}</span> · ${this._t("accLoad")} <span class="${accCls(accLoad ?? null)}">${this._accWord(accLoad)}</span>`;
    const updTxt = a.updated_at ? this._time(a.updated_at) : "";
    let modeTxt = ["control", "controlo"].includes(a.mode) ? this._t("control") : this._t("readOnly");
    const ctl = this._config.control_entity ? this._hass.states[this._config.control_entity] : null;
    if (ctl) {
      if (ctl.state !== "on") modeTxt = `<span class="bad">${this._t("controlOff")}</span>`;
      else if (inWindow && charging) modeTxt = this._t(hold ? "holdingNow" : "chargingNow", { v: Math.round(target) });
      else modeTxt = this._t("control");
    }
    const pz = this._config.pause_entity ? this._hass.states[this._config.pause_entity] : null;
    const paused = pz?.state === "on";
    if (paused) modeTxt = `<span class="warn">${this._t("paused")}</span>`;
    const pauseBtn = pz
      ? `<button class="pz${paused ? " on" : ""}" title="${this._esc(this._t(paused ? "resume" : "pause"))}"><ha-icon icon="${paused ? "mdi:play-circle-outline" : "mdi:pause-circle-outline"}"></ha-icon>${this._esc(this._t(paused ? "resume" : "pause"))}</button>`
      : "";

    this._body(style).innerHTML = `
        ${banner}
        <div class="body">
          ${body}
          <div class="foot"><span>${accTxt}</span><span class="fr">${updTxt} · ${modeTxt}${pauseBtn}</span></div>
        </div>
      `;

    this.shadowRoot.querySelectorAll("button.sh").forEach((b) => b.addEventListener("click", () => this._toggle(b.dataset.sec)));
    const pb = this.shadowRoot.querySelector("button.pz");
    if (pb) pb.addEventListener("click", () => this._togglePause());
    if (chartOpen) {
      this._select(null);
      this._bind();
    }
  }
}

// Visual editor shown in the dashboard card editor.
const BP_EDITOR_LABELS = {
  en: {
    title: "Title",
    entity: "Plan entity (leave empty to find it automatically)",
    control_entity: "Inverter control automation",
    pause_entity: "Pause switch (input_boolean, shows a Pause button)",
    language: "Language",
    history_hours: "Chart: hours of actual SOC before now (0 = off)",
    show_why: "Show why",
    show_timeline: "Show what happens next",
    show_chart: "Show the chart (opens with a tap)",
    show_version: "Show the version next to the title",
    compact: "Compact mode (banner only)",
    background: "Background (CSS, e.g. #0f1729 or a gradient)",
    auto: "Automatic (Home Assistant language)",
  },
  pt: {
    title: "Título",
    entity: "Entidade do plano (vazio para a encontrar sozinho)",
    control_entity: "Automação que controla o inversor",
    pause_entity: "Interruptor de pausa (input_boolean, mostra um botão Pausar)",
    language: "Língua",
    history_hours: "Gráfico: horas de SOC real antes de agora (0 = desligado)",
    show_why: "Mostrar o porquê",
    show_timeline: "Mostrar o que vai acontecer",
    show_chart: "Mostrar o gráfico (abre com um toque)",
    show_version: "Mostrar a versão ao lado do título",
    compact: "Modo compacto (só o banner)",
    background: "Fundo (CSS, ex.: #0f1729 ou um gradiente)",
    auto: "Automática (língua do Home Assistant)",
  },
};

class XBatteryPilotCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    else this._render();
  }

  _labels() {
    const l = (this._hass?.locale?.language || this._hass?.language || "en").toLowerCase();
    return l.startsWith("pt") ? BP_EDITOR_LABELS.pt : BP_EDITOR_LABELS.en;
  }

  _schema() {
    const L = this._labels();
    return [
      { name: "title", selector: { text: {} } },
      {
        name: "language",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "auto", label: L.auto },
              { value: "en", label: "English" },
              { value: "pt", label: "Português" },
            ],
          },
        },
      },
      { name: "entity", selector: { entity: { domain: "sensor", integration: "xbattery_pilot" } } },
      { name: "control_entity", selector: { entity: { domain: "automation" } } },
      { name: "pause_entity", selector: { entity: { domain: ["input_boolean", "switch"] } } },
      { name: "history_hours", selector: { number: { min: 0, max: 24, step: 1, mode: "slider" } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "show_why", selector: { boolean: {} } },
          { name: "show_timeline", selector: { boolean: {} } },
          { name: "show_chart", selector: { boolean: {} } },
          { name: "show_version", selector: { boolean: {} } },
          { name: "compact", selector: { boolean: {} } },
        ],
      },
      { name: "background", selector: { text: {} } },
    ];
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (s) => this._labels()[s.name] ?? s.name;
      this._form.addEventListener("value-changed", (ev) => {
        const cfg = { ...this._config, ...ev.detail.value };
        for (const k of Object.keys(cfg)) {
          if (cfg[k] === "" || cfg[k] === null || cfg[k] === undefined) delete cfg[k];
        }
        if (cfg.language === "auto") delete cfg.language;
        this._config = cfg;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    this._form.data = {
      title: "xBattery Pilot",
      language: "auto",
      history_hours: 6,
      show_why: true,
      show_timeline: true,
      show_chart: true,
      show_version: true,
      ...this._config,
    };
  }
}

if (!customElements.get("xbattery-pilot-card-editor")) {
  customElements.define("xbattery-pilot-card-editor", XBatteryPilotCardEditor);
}

if (!customElements.get("xbattery-pilot-card")) {
  customElements.define("xbattery-pilot-card", XBatteryPilotCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "xbattery-pilot-card",
    name: "xBattery Pilot",
    description: "Overnight battery charge plan (xBattery Pilot)",
    preview: true,
  });
  console.info(
    `%c xBattery Pilot CARD %c v${BP_VERSION} `,
    "color:#fff;background:#34C759;font-weight:700",
    "color:#34C759;background:#1c1c1e"
  );
}
