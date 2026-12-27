import { LitElement, html, nothing } from 'lit';
import { CockpitEditor } from './editor.js';
import { snapshot, sports, stubConfig, validateConfig } from './model.js';
import { language, formats } from './text.js';
import { styles, landscape } from './styles.js';

const tag = 'ha-cockpit';
const icon = name => html`<ha-icon aria-hidden="true" icon=${'mdi:' + name}></ha-icon>`;
const metrics = [
  ['recovery', 'battery-heart-variant', '%'], ['sleep', 'weather-night', 'h'],
  ['pulse', 'heart-pulse', 'bpm'], ['hrv', 'sine-wave', 'ms'],
];

class CockpitCard extends LitElement {
  static properties = {
    hass: { attribute: false, hasChanged: () => true },
    _states: { state: true, hasChanged: () => true }, _config: { state: true },
  };
  static styles = styles;
  static getStubConfig(hass) { return stubConfig(hass); }
  static async getConfigElement() {
    if (!customElements.get('ha-form')) {
      const helpers = await window.loadCardHelpers();
      await helpers.createCardElement({ type: 'entities', entities: [] }).constructor.getConfigElement();
    }
    return document.createElement(tag + '-editor');
  }

  setConfig(config) { this._config = validateConfig(config); }
  getCardSize() {
    return (this._config?.layout === 'compact' ? 2 : 3)
      + Number(this._config?.show_metrics ?? true) + Number(this._config?.show_training ?? true);
  }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }

  connectedCallback() {
    super.connectedCallback();
    const request = new CustomEvent('context-request', { bubbles: true, composed: true, cancelable: true });
    this._request = request;
    request.context = 'states';
    request.subscribe = true;
    request.callback = (states, unsubscribe) => {
      if (this._request !== request) return;
      if (unsubscribe && this._unsubscribe !== unsubscribe) {
        this._unsubscribe?.();
        this._unsubscribe = unsubscribe;
      }
      this._states = states;
    };
    this.dispatchEvent(request);
    document.addEventListener('visibilitychange', this._refresh);
    this.requestUpdate();
  }

  disconnectedCallback() {
    this._request = undefined;
    this._unsubscribe?.();
    this._unsubscribe = this._states = undefined;
    clearTimeout(this._timer);
    this._expiry = undefined;
    document.removeEventListener('visibilitychange', this._refresh);
    super.disconnectedCallback();
  }

  _refresh = () => this.requestUpdate();

  willUpdate() {
    if (!this._config) return;
    this._view = snapshot(this._states ?? this.hass?.states, this._config.entity);
    const expiry = this._view.expires;
    if (this._expiry === expiry || !this.isConnected) return;
    clearTimeout(this._timer);
    this._expiry = expiry;
    if (expiry) this._timer = setTimeout(this._refresh, Math.max(0, expiry - Date.now() + 10));
  }

  _details() {
    this.dispatchEvent(new CustomEvent('hass-more-info', {
      detail: { entityId: this._config.entity }, bubbles: true, composed: true,
    }));
  }

  _measurements(view, t, fmt) {
    if (view.recovery !== 'available') return html`<span class="note">${t.recovery} · ${t[view.recovery]}</span>`;
    return html`<span class="metrics">${metrics.map(([key, symbol, unit]) => {
      const value = view.metrics[key];
      return html`<span class="metric">
        <span class="label">${icon(symbol)}${t[key]}</span>
        <span class="value">${value === null ? html`<span aria-label=${t.missing}>—</span>`
          : html`${fmt.number(value)}<small>${unit}</small>`}</span>
      </span>`;
    })}</span>`;
  }

  _training(session, t, fmt) {
    const { status, time, duration, count, sport } = session;
    const planned = status === 'planned';
    const symbol = planned ? sports[sport] : ({
      done: 'check-circle-outline', rest: 'sofa-outline', error: 'alert-circle-outline',
    })[status] ?? 'calendar-blank-outline';
    const parts = [time != null && fmt.time(time), duration && fmt.number(duration) + ' min'].filter(Boolean);
    return html`<span class="session">
      <span class="sport">${icon(symbol)}</span>
      <span class="workout">
        <span class="label">${planned ? t.planned : t.training}${count ? ' · ' + count + ' ' + t.left : ''}</span>
        <strong>${planned ? t[sport] : t[status === 'error' ? 'planError' : status]}</strong>
      </span>
      ${parts.length ? html`<span class="duration">${parts.join(' · ')}</span>` : nothing}
    </span>`;
  }

  render() {
    if (!this._config) return nothing;
    const t = language(this.hass);
    const fmt = formats(this.hass);
    const view = this._view;
    const current = view.status === 'current';
    const title = this._config.name?.trim() || t.title;
    const { layout, show_metrics, show_training } = this._config;
    return html`<ha-card class=${layout} data-tier=${view.tier ?? 'neutral'}>
      <button type="button" title=${t.details} @click=${this._details}
        ?disabled=${['loading', 'notFound'].includes(view.status)}>
        <span class="header">
          <strong>${title}</strong>
          ${current ? html`<span class="stamp">${t.updated} ${fmt.time(view.updated)}</span>` : nothing}
          ${icon('chevron-right')}
        </span>
        <span class="hero">
          ${layout === 'full' ? landscape : nothing}
          <span class="copy" aria-live="polite" aria-atomic="true">
            <span class="caption">${t.readiness}</span>
            ${view.score != null ? html`<span class="score">${fmt.number(view.score)}<small>%</small></span>
              ${view.tier ? html`<span class="tier"><i></i>${t[view.tier]}</span>` : nothing}`
            : html`<strong class="warning">${t[current ? view.readiness : view.status]}</strong>`}
          </span>
        </span>
        ${current && show_metrics ? this._measurements(view, t, fmt) : nothing}
        ${current && show_training ? this._training(view.training, t, fmt) : nothing}
      </button>
    </ha-card>`;
  }
}

if (!customElements.get(tag)) customElements.define(tag, CockpitCard);
if (!customElements.get(tag + '-editor')) customElements.define(tag + '-editor', CockpitEditor);
window.customCards ??= [];
if (!window.customCards.some(card => card.type === tag)) {
  window.customCards.push({ type: tag, name: 'Cockpit', preview: true,
    description: 'Today’s readiness, recovery and next workout from a Cockpit snapshot sensor.' });
}
console.info(`Cockpit ${__VERSION__}`);
