// The demo supplies a small stand-in for HA icons and the sensor. All readings are invented.
const paths = {
  'chevron-right':'M9 5l7 7-7 7',
  'battery-heart-variant':'M9 3h6 M6 6h12v15H6Z M9 12q0-3 3-1 3-2 3 1l-3 3Z',
  'weather-night':'M19 16A9 9 0 0 1 9 4a9 9 0 1 0 10 12Z',
  'heart-pulse':'M4 13Q-1 3 7 4q3 0 5 3 2-3 5-3 8-1 3 9l-8 8-5-5 M2 12h6l2-3 3 6 2-3h7',
  'sine-wave':'M2 12C7-10 15 34 22 12',
  bike:'M8 16a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M23 16a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M4.5 16 9 8h7l-4.5 8h-7M7 5h4M8 5l3.5 11M19.5 16l-5-13h4',
  dumbbell:'M2 9v6 M5 6v12M8 8v8m0-4h8m0-4v8m3-10v12m3-9v6',
  'sofa-outline':'M5 10V6h14v4M2 10h4v4h12v-4h4v8H2ZM5 18v2m14-2v2',
  'check-circle-outline':'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M7 12l3 3 7-7',
  'alert-circle-outline':'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v6m0 3v.1',
};
customElements.define('ha-icon', class extends HTMLElement {
  connectedCallback() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const line = document.createElementNS(svg.namespaceURI, 'path');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.style.cssText = 'width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round';
    line.setAttribute('d', paths[this.getAttribute('icon')?.slice(4)] || '');
    svg.append(line);
    this.replaceChildren(svg);
  }
  static observedAttributes = ['icon'];
  attributeChangedCallback() { if (this.isConnected) this.connectedCallback(); }
});

const get = id => document.getElementById(id);
const entity = 'sensor.cockpit_datenstand';
const card = document.querySelector('ha-cockpit');
const output = document.querySelector('output');
const hass = { config: { time_zone: 'Europe/Berlin' } };

function states(scenario) {
  if (scenario === 'loading') return undefined;
  if (scenario === 'notFound') return {};
  const now = Date.now();
  const day = new Intl.DateTimeFormat('sv-SE', { timeZone:'Europe/Berlin' }).format(now);
  const gym = scenario === 'gym';
  const scores = ['stale','missing'].includes(scenario) ? scenario : 'available';
  const status = ['done','rest','error'].includes(scenario) ? scenario : 'planned';
  const state = ['unknown','unavailable'].includes(scenario) ? scenario : new Date(now).toISOString();
  return { [entity]: { state, attributes:{
    schema_version: scenario === 'unsupported' ? 2 : 1, device_class:'timestamp', date:day,
    valid_until:new Date(now + (scenario === 'expired' ? -1 : 900000)).toISOString(),
    readiness:{ status:scores, date:day, value:gym ? 58 : 82, tier:gym ? 'yellow' : 'green' },
    recovery:{ status:scores, date:day, score:81, hrv_ms:60, resting_hr_bpm:50, sleep_hours:7.5 },
    training:{ status, open_count:status === 'planned' ? 1 : 0,
      next:status === 'planned' ? { sport:gym ? 'gym' : 'cycling', start:day+'T16:30:00Z', duration_min:gym ? 45 : 75 } : null },
  } } };
}

function refresh() {
  document.body.classList.toggle('dark',get('dark').checked);
  card.style.setProperty('--width',get('width').value+'px');
  card.setConfig({ entity, layout:get('layout').value, name:get('name').value,
    show_training:get('training').checked, show_metrics:get('metrics').checked });
  hass.states = states(get('scenario').value);
  hass.locale = { language:get('language').value, time_format:'24' };
  card.hass = hass;
  output.textContent = 'Tap the card to simulate the Home Assistant details dialog.';
}

card.addEventListener('hass-more-info', event => { output.textContent = 'Simulated details · ' + event.detail.entityId; });
document.querySelector('form').addEventListener('input',refresh);
const bundle = document.createElement('script');
// The same self-contained, import-free bundle also works offline from a file URL.
if (location.protocol !== 'file:') bundle.type = 'module';
bundle.src = '../dist/ha-cockpit.js';
bundle.onload = refresh;
bundle.onerror = () => { output.textContent = 'Build the card with npm run build, then reload.'; };
document.head.append(bundle);
