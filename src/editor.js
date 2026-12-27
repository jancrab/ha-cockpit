import { LitElement, html, nothing } from 'lit';
import { defaults, isSnapshot } from './model.js';
import { language } from './text.js';

export class CockpitEditor extends LitElement {
  static properties = { hass: { attribute: false, hasChanged: () => true }, _config: { state: true } };

  setConfig(config) { this._config = { ...config }; }

  _change(event) {
    event.stopPropagation();
    const values = event.detail.value;
    const next = { ...this._config, ...values };
    if (Object.hasOwn(values, 'name') && !values.name) delete next.name;
    this._config = next;
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: { ...next } }, bubbles: true, composed: true,
    }));
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const t = language(this.hass);
    const data = { ...defaults, ...this._config };
    const candidates = Object.entries(this.hass.states ?? {}).filter(([id, s]) =>
      id.startsWith('sensor.') && isSnapshot(s.attributes)).map(([id]) => id);
    const selector = { domain: 'sensor' };
    if (candidates.length) selector.include_entities = candidates;
    const basic = [
      { name: 'entity', required: true, selector: { entity: selector } },
      { name: 'layout', required: true, selector: { select: {
        options: ['full', 'compact'].map(value => ({ value, label: t[value] })),
      } } },
    ];
    const options = [
      { name: 'name', selector: { text: {} } },
      { name: 'show_metrics', selector: { boolean: {} } },
      { name: 'show_training', selector: { boolean: {} } },
    ];
    const form = (id, schema) => html`<ha-form id=${id} .hass=${this.hass} .schema=${schema}
      .data=${Object.fromEntries(schema.map(({ name }) => [name, data[name]]))}
      .computeLabel=${field => t[field.name]} @value-changed=${this._change}></ha-form>`;
    return html`${form('basic', basic)}
      <details><summary style="cursor:pointer;line-height:44px">${t.options}</summary>
        ${form('options', options)}
      </details>`;
  }
}
