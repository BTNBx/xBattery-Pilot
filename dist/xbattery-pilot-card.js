const BP_VERSION = "0.4.1";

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
    accHead: "Yesterday's forecast",
    accSolar: "solar",
    accLoad: "load",
    accBelow: "{v}% too low",
    accAbove: "{v}% too high",
    accExact: "on target",
    acc7: "Last 7 days",
    pvFactor: "solar correction ×{v}",
    locked: "Target locked for this window",
    progress: "{a}% → {b}%",
    eta: "ends ~{t}",
    tomorrowAt: "{t} tomorrow",
    dNone: "No charge",
    dHold: "Hold {v}%",
    dCharge: "Charge to {v}%",
    rHold: "Safety reserve: holds the battery at {v}% during the window and runs the house on off-peak grid",
    rMargin: "Safety charge: keeps {v} kWh of reserve above the minimum",
    rAvoid: "Avoids {v} kWh of mid-peak/peak grid",
    rCovered: "Solar and battery cover the load",
    rOffpeak: "All the grid needed is off-peak, so charging does not pay off",
    rSolar: "Charging does not pay off because forecast solar fills the battery",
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
    accHead: "Previsão de ontem",
    accSolar: "solar",
    accLoad: "consumo",
    accBelow: "{v}% abaixo do real",
    accAbove: "{v}% acima do real",
    accExact: "certa",
    acc7: "Últimos 7 dias",
    pvFactor: "correção solar ×{v}",
    locked: "Alvo fixo nesta janela",
    progress: "{a}% → {b}%",
    eta: "acaba ~{t}",
    tomorrowAt: "{t} de amanhã",
    dNone: "Sem carga",
    dHold: "Manter {v}%",
    dCharge: "Carregar até {v}%",
    rHold: "Reserva de segurança: segura a bateria em {v}% na janela e usa a rede em vazio",
    rMargin: "Carga de segurança: mantém {v} kWh de reserva acima do mínimo",
    rAvoid: "Evita {v} kWh de rede em cheias/ponta",
    rCovered: "Solar e bateria cobrem o consumo",
    rOffpeak: "A rede necessária é toda em vazio, por isso carregar não compensa",
    rSolar: "Carregar não compensa porque o solar previsto enche a bateria",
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
    if (this._config.compact !== true && Date.now() - (this._accAt || 0) > 1800000) {
      this._accAt = Date.now();
      this._loadAcc();
    }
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

  _accIds() {
    const pick = (a, b) => (this._hass.states[this._e(a)] ? this._e(a) : this._e(b));
    return [pick("solar_error_yesterday", "desvio_solar_ontem"), pick("load_error_yesterday", "desvio_consumo_ontem")];
  }

  // Daily forecast errors of the last 7 days, from the history of the two accuracy sensors
  async _loadAcc() {
    const [pvId, loadId] = this._accIds();
    const start = new Date(Date.now() - 8 * 86400000);
    try {
      const res = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: start.toISOString(),
        entity_ids: [pvId, loadId],
        minimal_response: true,
        no_attributes: true,
      });
      const byDay = (id) => {
        const m = {};
        for (const p of res?.[id] || []) {
          const v = Number(p.s);
          if (isNaN(v)) continue;
          const t = new Date((p.lu ?? p.lc) * 1000);
          // The value shown on day D is about day D-1
          const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1).toDateString();
          m[d] = v;
        }
        return m;
      };
      const pv = byDay(pvId);
      const load = byDay(loadId);
      const out = [];
      for (let i = 7; i >= 1; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const k = d.toDateString();
        out.push({ d, pv: pv[k] ?? null, load: load[k] ?? null });
      }
      this._acc = out;
      this._sig = null;
      this._render();
    } catch (e) {
      this._acc = null;
    }
  }

  _accBars(key) {
    if (!Array.isArray(this._acc)) return "";
    const w = 9;
    const g = 3;
    const h = 22;
    const mid = h / 2;
    let svg = `<svg class="mb" viewBox="0 0 ${7 * (w + g)} ${h}" width="${7 * (w + g)}" height="${h}">`;
    svg += `<line x1="0" x2="${7 * (w + g)}" y1="${mid}" y2="${mid}" stroke="currentColor" opacity=".25" stroke-width="1"/>`;
    this._acc.forEach((p, i) => {
      const v = p[key];
      const x = i * (w + g);
      if (v === null) {
        svg += `<rect x="${x}" y="${mid - 1}" width="${w}" height="2" fill="currentColor" opacity=".2"/>`;
        return;
      }
      const bh = Math.max(2, (Math.min(Math.abs(v), 50) / 50) * (mid - 1));
      const col = Math.abs(v) <= 10 ? "var(--bp-pv)" : "var(--bp-cheias)";
      const day = p.d.toLocaleDateString(this._locale(), { weekday: "short", day: "numeric" });
      svg += `<rect x="${x}" y="${v > 0 ? mid - bh : mid}" width="${w}" height="${bh}" rx="1.5" fill="${col}"><title>${day}: ${this._accWord(v)}</title></rect>`;
    });
    return svg + "</svg>";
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
    return 8;
  }

  getGridOptions() {
    return { columns: 12, rows: 8, min_columns: 6 };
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
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${svg}</svg>`;
  }

  _story(rows, a, target, hold) {
    if (!rows.length) return "";
    const T = (iso) => this._time(iso);
    const tm = (r) => new Date(r.t).getTime();
    const today = new Date().toDateString();
    // Time with "tomorrow" when it is not today
    const TD = (iso) => (new Date(iso).toDateString() === today ? T(iso) : this._t("tomorrowAt", { t: T(iso) }));
    const ws = a.window_start ? new Date(a.window_start).getTime() : null;
    const we = a.window_end ? new Date(a.window_end).getTime() : null;
    const ev = []; // [time, text]
    const socWs = this._a("soc_window_start");
    if (target > 0 && hold) {
      ev.push([ws, this._t("sHold", { a: T(a.window_start), b: T(a.window_end), v: Math.round(target) })]);
    } else if (target > 0) {
      const done = rows.find((r) => ws !== null && tm(r) >= ws && tm(r) < we && r.soc >= target - 0.5);
      const kwh = this._n(this._a("grid_charge"), 1);
      ev.push([
        ws,
        done
          ? this._t("sCharge", { t: T(a.window_start), v: Math.round(target), kwh, e: T(new Date(tm(done) + 1800000).toISOString()) })
          : this._t("sChargeNoEnd", { t: T(a.window_start), v: Math.round(target), kwh }),
      ]);
    } else {
      let txt = this._t("sNoCharge");
      if (socWs !== null && socWs !== undefined && a.window_start) txt += " " + this._t("sArrive", { t: T(a.window_start), v: this._n(socWs, 0) });
      ev.push([ws ?? 0, txt]);
    }
    let lo = rows[0];
    rows.forEach((r) => {
      if (r.soc < lo.soc - 0.01) lo = r;
    });
    const minSoc = Number(a.min_soc);
    if (lo !== rows[0]) {
      ev.push([tm(lo), this._t(lo.soc <= minSoc + 0.5 ? "sMin" : "sLow", { v: this._n(lo.soc, 0), t: TD(lo.t) })]);
    }
    const pv = Number(this._a("pv_forecast") || 0);
    const after = rows.filter((r) => we === null || tm(r) >= we);
    if (pv >= 0.5 && after.length) {
      let hi = after[0];
      after.forEach((r) => {
        if (r.soc > hi.soc + 0.01) hi = r;
      });
      ev.push([
        tm(hi),
        hi.soc >= 99
          ? this._t("sFull", { pv: this._n(pv, 1), t: TD(hi.t) })
          : this._t("sSolar", { pv: this._n(pv, 1), v: this._n(hi.soc, 0), t: TD(hi.t) }),
      ]);
    }
    ev.sort((x, y) => x[0] - y[0]);
    const out = ev.map((e) => e[1]);
    const g = Number(this._a("grid_forecast") || 0);
    const pmin = Math.min(...rows.map((r) => r.price));
    const peak = rows.filter((r) => r.price > pmin + 1e-9).reduce((s, r) => s + r.grid, 0) / 1000;
    if (g < 0.05) out.push(this._t("sNoGrid"));
    else
      out.push(
        this._t(peak >= 0.05 ? "sGridPeak" : "sGridOff", { g: this._n(g, 1), c: this._n(this._a("cost"), 2), p: this._n(peak, 1) })
      );
    const cur = Number(this._a("curtailed") || 0);
    if (cur > 0.05) out.push(this._t("sCurtail", { v: this._n(cur, 1) }));
    return out.join(" ");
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
    else if (/^evita|^avoids/.test(low)) k = "rAvoid";
    else if (/cobrem|cover the load/.test(low)) k = "rCovered";
    else if (/solar previsto|forecast solar/.test(low)) k = "rSolar";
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

  _bind() {
    const svg = this.shadowRoot.querySelector("svg");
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
        ha-card { padding: 16px; overflow: hidden; }
        .head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
        .title { font-size: 11px; letter-spacing: .04em; font-weight: 700; opacity: .6; }
        .ver { font-weight: 500; opacity: .75; margin-left: 6px; padding: 1px 6px; border-radius: 8px; background: rgba(127,127,127,.18); font-size: 10px; }
        .decision { font-size: 24px; font-weight: 700; margin-top: 4px; line-height: 1.15; display: flex; align-items: center; gap: 6px; }
        .decision ha-icon { --mdc-icon-size: 24px; flex-shrink: 0; }
        .reason { font-size: 13px; opacity: .8; margin-top: 4px; line-height: 1.3; }
        .sub { font-size: 12px; opacity: .55; margin-top: 2px; }
        .side { text-align: right; white-space: nowrap; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
        .bat { display: flex; align-items: center; gap: 4px; color: var(--bp-soc); }
        .bat ha-icon { --mdc-icon-size: 30px; }
        .bat .v { font-size: 26px; font-weight: 700; line-height: 1; }
        .bat .u { font-size: 13px; opacity: .7; font-weight: 600; }
        .save .v { font-size: 16px; font-weight: 700; color: var(--bp-pv); }
        .save .l { font-size: 11px; opacity: .6; }
        .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 14px 0 10px; }
        .tile { background: rgba(127,127,127,.12); border-radius: 14px; padding: 10px 12px; min-width: 0; text-align: center; }
        .tile .v { font-size: 17px; font-weight: 600; white-space: nowrap; display: flex; align-items: center; justify-content: center; gap: 6px; }
        .tile .v ha-icon { --mdc-icon-size: 16px; opacity: .55; flex-shrink: 0; }
        .tile[style] { background: color-mix(in srgb, var(--c) 14%, transparent); border: 1px solid color-mix(in srgb, var(--c) 28%, transparent); }
        .tile[style] .v ha-icon { color: var(--c); opacity: 1; }
        .tile .u { font-size: 12px; opacity: .6; font-weight: 500; }
        .tile .l { font-size: 11px; opacity: .6; margin-top: 2px; }
        .tile .x { font-size: 10px; opacity: .5; margin-top: 1px; }
        svg { width: 100%; height: auto; display: block; touch-action: pan-y; color: var(--primary-text-color); }
        .axis { font-size: 10px; fill: var(--secondary-text-color); }
        .info { font-size: 12px; min-height: 40px; display: flex; flex-direction: column; gap: 4px; margin-top: 8px; color: var(--secondary-text-color); }
        .info .row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 16px; }
        .info .row span { display: inline-flex; align-items: center; white-space: nowrap; }
        .info b { color: var(--primary-text-color); }
        .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 5px; vertical-align: middle; }
        .sq { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 5px; vertical-align: middle; }
        .story { display: flex; gap: 8px; align-items: flex-start; font-size: 13px; line-height: 1.45; text-align: justify; hyphens: auto; background: rgba(127,127,127,.10); border-radius: 14px; padding: 10px 12px; margin: 0 0 12px; }
        .story ha-icon { --mdc-icon-size: 18px; opacity: .55; flex-shrink: 0; margin-top: 1px; }
        .warn { font-size: 12px; color: var(--bp-cheias); margin-top: 6px; }
        .lock { --mdc-icon-size: 18px; opacity: .7; margin-left: 2px; }
        .prog { margin: 12px 0 2px; }
        .prog .bar { position: relative; height: 10px; border-radius: 6px; background: rgba(127,127,127,.18); overflow: visible; }
        .prog .fill { height: 100%; border-radius: 6px; background: var(--bp-soc); transition: width .6s; }
        .prog .mark { position: absolute; top: -3px; width: 2px; height: 16px; background: currentColor; opacity: .7; transform: translateX(-1px); }
        .prog .pt { display: flex; justify-content: space-between; font-size: 12px; margin-top: 4px; color: var(--secondary-text-color); }
        .acc { font-size: 11.5px; color: var(--secondary-text-color); margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(127,127,127,.18); }
        .acc .pvf { color: var(--bp-pv); }
        .acc-b { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; margin-top: 6px; }
        .acc-l { opacity: .8; }
        .acc-r { display: inline-flex; align-items: center; gap: 6px; }
        .mb { display: block; }
        .acc + .foot { border-top: none; margin-top: 4px; padding-top: 0; }
        .foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px; font-size: 11px; color: var(--secondary-text-color); margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(127,127,127,.18); }
        .good { color: var(--bp-pv); }
        .bad { color: var(--bp-cheias); }
        .err { padding: 8px 0; color: var(--error-color, #FF453A); font-size: 13px; }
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
    const winTxt = a.window_start && a.window_end ? `${this._t("window")} ${this._t("range", { a: this._time(a.window_start), b: this._time(a.window_end) })}` : "";
    const curtailed = Number(this._a("curtailed") || 0);
    const socNow = a.soc_entity ? this._st(a.soc_entity) : null;
    const gridCharge = Number(this._a("grid_charge") || 0);

    const tile = (icon, val, label, unit, d, extra = "", color = "") => `
      <div class="tile"${color ? ` style="--c:${color}"` : ""}><div class="v"><ha-icon icon="${icon}"></ha-icon><span>${this._n(val, d)} <span class="u">${unit}</span></span></div><div class="l">${label}</div>${extra ? `<div class="x">${extra}</div>` : ""}</div>`;
    const socN = socNow === null ? null : Number(socNow);
    const batIcon =
      socN === null || isNaN(socN)
        ? "mdi:battery-unknown"
        : socN >= 95
          ? "mdi:battery"
          : socN < 5
            ? "mdi:battery-outline"
            : `mdi:battery-${Math.min(90, Math.max(10, Math.round(socN / 10) * 10))}`;
    const winStart = a.window_start ? this._time(a.window_start) : "";

    const accCls = (v) => (v === null ? "" : Math.abs(Number(v)) <= 10 ? "good" : "bad");
    const accPv = this._a("acc_pv");
    const accLoad = this._a("acc_load");
    const noAcc = (accPv === null || accPv === undefined) && (accLoad === null || accLoad === undefined);
    const pvF = Number(a.pv_factor);
    const accTxt = noAcc
      ? this._t("accEmpty")
      : `${this._t("accHead")}: ${this._t("accSolar")} <span class="${accCls(accPv ?? null)}">${this._accWord(accPv)}</span> · ${this._t("accLoad")} <span class="${accCls(accLoad ?? null)}">${this._accWord(accLoad)}</span>`;
    const accBlock =
      this._config.compact === true || noAcc
        ? ""
        : `<div class="acc">
            <div class="acc-t">${accTxt}${pvF && Math.abs(pvF - 1) >= 0.01 ? ` · <span class="pvf">${this._t("pvFactor", { v: this._n(pvF, 2) })}</span>` : ""}</div>
            ${Array.isArray(this._acc) ? `<div class="acc-b"><span class="acc-l">${this._t("acc7")}</span><span class="acc-r"><span>${this._t("accSolar")}</span>${this._accBars("pv")}</span><span class="acc-r"><span>${this._t("accLoad")}</span>${this._accBars("load")}</span></div>` : ""}
          </div>`;
    const updTxt = a.updated_at ? `${this._t("updated")} ${this._time(a.updated_at)}` : "";
    let modeTxt = ["control", "controlo"].includes(a.mode) ? this._t("control") : this._t("readOnly");
    const ctl = this._config.control_entity ? this._hass.states[this._config.control_entity] : null;
    if (ctl) {
      const inWin =
        a.window_start && a.window_end && Date.now() >= new Date(a.window_start).getTime() && Date.now() < new Date(a.window_end).getTime();
      if (ctl.state !== "on") modeTxt = `<span class="bad">${this._t("controlOff")}</span>`;
      else if (inWin && charging)
        modeTxt = `<span style="color:var(--bp-soc)">${this._t(hold ? "holdingNow" : "chargingNow", { v: Math.round(target) })}</span>`;
      else modeTxt = this._t("control");
    }
    const inWindow =
      a.window_start && a.window_end && Date.now() >= new Date(a.window_start).getTime() && Date.now() < new Date(a.window_end).getTime();
    let progress = "";
    if (inWindow && charging && !hold && socN !== null && !isNaN(socN) && socN < target) {
      const done = rows.find((r) => r.soc >= target - 0.5);
      const pct = Math.max(0, Math.min(100, socN));
      progress = `<div class="prog">
          <div class="bar"><div class="fill" style="width:${pct}%"></div><div class="mark" style="left:${Math.min(100, target)}%"></div></div>
          <div class="pt"><span>${this._t("progress", { a: this._n(socN, 0), b: Math.round(target) })}</span>${done ? `<span>${this._t("eta", { t: this._time(new Date(new Date(done.t).getTime() + 1800000).toISOString()) })}</span>` : ""}</div>
        </div>`;
    }
    const lockIcon = a.target_locked && inWindow ? `<ha-icon class="lock" icon="mdi:lock" title="${this._esc(this._t("locked"))}"></ha-icon>` : "";
    const decColor = hold ? "var(--bp-vazio)" : charging ? "var(--bp-soc)" : "inherit";
    const decIcon = hold ? "mdi:battery-lock" : charging ? "mdi:battery-charging-high" : "mdi:battery-check-outline";

    this._body(style).innerHTML = `
        <div class="head">
          <div>
            <div class="title">${this._esc(this._config.title)}${this._config.show_version === false ? "" : `<span class="ver">${this._esc(this._version())}</span>`}</div>
            <div class="decision" style="color:${decColor}"><ha-icon icon="${decIcon}"></ha-icon>${this._esc(this._decisionText(target, hold, plan.state))}${lockIcon}</div>
            ${a.reason ? `<div class="reason">${this._esc(this._reasonText(a.reason))}</div>` : ""}
            <div class="sub">${winTxt}</div>
          </div>
          <div class="side">
            <div class="bat"><ha-icon icon="${batIcon}"></ha-icon><span class="v">${this._n(socNow, 0)}</span><span class="u">%</span></div>
            ${savings > 0 ? `<div class="save"><div class="v">${this._n(savings, 2)} €</div><div class="l">${this._t("savings")}</div></div>` : ""}
          </div>
        </div>
        ${progress}
        ${this._config.compact === true ? "" : `<div class="tiles">
          ${tile("mdi:transmission-tower", this._a("grid_forecast"), this._t("gridForecast"), "kWh", 1, gridCharge > 0 ? this._t("includesCharge", { v: this._n(gridCharge) }) : "", "var(--bp-grid)")}
          ${tile("mdi:currency-eur", this._a("cost"), this._t("cost"), "€", 2, "", "var(--bp-cheias)")}
          ${tile("mdi:battery-clock-outline", this._a("soc_window_start"), winStart ? this._t("socAt", { t: winStart }) : this._t("socStart"), "%", 0, "", "var(--bp-soc)")}
          ${tile("mdi:solar-power-variant", this._a("pv_forecast"), this._t("solar"), "kWh", 1, "", "var(--bp-pv)")}
          ${tile("mdi:home-lightning-bolt-outline", this._a("load_forecast"), this._t("load"), "kWh", 1, "", "var(--bp-load)")}
          ${tile("mdi:battery-low", this._a("soc_min"), this._t("minSoc"), "%", 0, "", "var(--bp-soc)")}
        </div>`}
        ${this._config.show_story === false || !rows.length ? "" : `<div class="story"><ha-icon icon="mdi:text-box-outline"></ha-icon><span>${this._esc(this._story(rows, a, target, hold))}</span></div>`}
        ${rows.length ? this._chart(rows, a, target, hold) : `<div class="err">${this._t("noPlan")}</div>`}
        <div class="info"></div>
        ${accBlock}
        <div class="foot"><span>${this._config.compact === true && !noAcc ? accTxt : ""}</span><span>${updTxt} · ${modeTxt}</span></div>
      `;

    this._select(null);
    this._bind();
  }
}

// Visual editor shown in the dashboard card editor.
const BP_EDITOR_LABELS = {
  en: {
    title: "Title",
    entity: "Plan entity (leave empty to find it automatically)",
    control_entity: "Inverter control automation",
    language: "Language",
    history_hours: "Hours of actual SOC before now (0 = off)",
    show_story: "Show the plain-language summary",
    show_version: "Show the version next to the title",
    compact: "Compact mode (no tiles or accuracy history)",
    background: "Background (CSS, e.g. #0f1729 or a gradient)",
    auto: "Automatic (Home Assistant language)",
  },
  pt: {
    title: "Título",
    entity: "Entidade do plano (vazio para a encontrar sozinho)",
    control_entity: "Automação que controla o inversor",
    language: "Língua",
    history_hours: "Horas de SOC real antes de agora (0 = desligado)",
    show_story: "Mostrar o resumo em texto",
    show_version: "Mostrar a versão ao lado do título",
    compact: "Modo compacto (sem balões nem histórico de precisão)",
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
      { name: "history_hours", selector: { number: { min: 0, max: 24, step: 1, mode: "slider" } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "show_story", selector: { boolean: {} } },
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
      show_story: true,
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
