import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { dayKey, defaultEntity as entity } from '../src/model.js';
const window = new Window();
for (const key of ['window','document','customElements','HTMLElement','Element','Document','CSSStyleSheet','ShadowRoot','CustomEvent','Event']) {
  globalThis[key] = window[key];
}
globalThis.__VERSION__ = 'test';
await import('../src/ha-cockpit.js');
const tag = 'ha-cockpit';
const Card = customElements.get(tag);
const data = (ms = 600000) => {
  const now = Date.now(), date = dayKey(now);
  return { state:new Date(now).toISOString(), attributes:{
    schema_version:1, date, valid_until:new Date(now+ms).toISOString(),
    readiness:{status:'available',date,value:73,tier:'green'},
    recovery:{status:'available',date,score:80,sleep_hours:7.5},
    training:{status:'planned',next:{sport:'cycling',duration_min:45}},
  }};
};
function mount(options = {}, host = document.body) {
  const card = document.createElement(tag);
  card.setConfig({entity,...options});
  card.hass = {states:{[entity]:data()}};
  host.append(card);
  return card;
}
const text = card => card.shadowRoot.querySelector('button').textContent.replace(/\s+/g,' ');
afterEach(() => document.body.replaceChildren());

test('duplicate imports register one card and one editor', async () => {
  await import('../src/ha-cockpit.js?reload');
  assert.equal(customElements.get(tag),Card);
  assert.equal(window.customCards.filter(c=>c.type === tag).length,1);
  assert.ok(customElements.get(tag+'-editor'));
});

test('same hass object switches locale and state without leaving stale measurements', async () => {
  const card = mount();
  await card.updateComplete;
  assert.match(text(card),/73%/);
  assert.match(text(card),/Cycling/);
  card.hass.language = 'de';
  card.hass = card.hass;
  await card.updateComplete;
  assert.match(text(card),/Radfahren/);
  assert.match(text(card),/7,5h/);
  card.hass.states[entity].state = 'unavailable';
  card.hass = card.hass;
  await card.updateComplete;
  assert.match(text(card),/Nicht verfügbar/);
  assert.doesNotMatch(text(card),/73|Radfahren/);
});

test('missing sensor is disabled, untrusted title is plain text, detail event follows new entity', async () => {
  const card = mount({ name:'<img src=x>' });
  await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('img'),null);
  assert.ok(text(card).includes('<img src=x>'));
  const other = 'sensor.second';
  card.setConfig({ entity:other });
  await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('button').disabled,true);
  card.hass = {states:{[other]:data()}};
  await card.updateComplete;
  let event;
  document.addEventListener('hass-more-info',e => {event=e;},{once:true});
  card.shadowRoot.querySelector('button').click();
  assert.deepEqual(event.detail,{entityId:other});
  assert.ok(event.bubbles && event.composed);
});

test('compact layout and optional sections reduce height', async () => {
  const card = mount();
  await card.updateComplete;
  const size = card.getCardSize();
  card.setConfig({entity,layout:'compact',show_metrics:false,show_training:false});
  await card.updateComplete;
  assert.ok(card.getCardSize() < size);
  assert.equal(card.getGridOptions().rows,'auto');
  assert.equal(card.shadowRoot.querySelector('.scene,.metrics,.session'),null);
});

test('simultaneous states updates and reconnection discard obsolete subscription callbacks', async () => {
  let releases = 0;
  const callbacks = [];
  const host = document.createElement('div');
  host.addEventListener('context-request', e => {
    assert.equal(e.context,'states');
    assert.equal(e.subscribe,true);
    callbacks.push(e.callback);
  });
  document.body.append(host);
  const card = mount({},host);
  callbacks[0]({[entity]:{state:'unknown'}},()=>releases++);
  callbacks[0]({[entity]:{state:'unavailable'}});
  await card.updateComplete;
  assert.match(text(card),/Unavailable/);
  card.remove();
  assert.equal(releases,1);
  host.append(card);
  callbacks[1]({[entity]:data()},()=>releases++);
  callbacks[0]({});
  await card.updateComplete;
  assert.match(text(card),/73%/);
  card.remove();
  assert.equal(releases,2);
});

test('the card expires between updates and clears the timer when removed', async t => {
  t.mock.timers.enable({ apis:['Date','setTimeout'], now:Date.parse('2026-12-14T08:00:00Z') });
  const card = mount();
  card.hass = {states:{[entity]:data(100)}};
  await card.updateComplete;
  assert.match(text(card),/Cycling/);
  t.mock.timers.tick(150);
  await card.updateComplete;
  assert.match(text(card),/Snapshot expired/);
  assert.doesNotMatch(text(card),/73%|Cycling/);
  card.remove();
  assert.equal(card._expiry,undefined);
});

test('editor bootstraps once, filters sensors and keeps unrelated settings on partial updates', async () => {
  let loads = 0;
  window.loadCardHelpers = async () => ({createCardElement: () => ({constructor:{
    getConfigElement:async () => { loads++; customElements.define('ha-form',class extends HTMLElement {}); },
  }})});
  const editor = await Card.getConfigElement();
  editor.setConfig({entity,type:'custom:'+tag,extra:7,name:'Today'});
  editor.hass = {states:{[entity]:data(),'sensor.bad':{attributes:{}}}};
  document.body.append(editor);
  await editor.updateComplete;
  assert.deepEqual(editor.shadowRoot.querySelector('#basic').schema[0].selector.entity,
    {domain:'sensor',include_entities:[entity]});
  let result;
  editor.addEventListener('config-changed',e => { result=e.detail.config; });
  const change = (form,value) => editor.shadowRoot.querySelector(form).dispatchEvent(
    new CustomEvent('value-changed',{detail:{value}}));
  change('#options',{show_training:false});
  assert.equal(result.name,'Today');
  change('#basic',{layout:'compact'});
  assert.equal(result.show_training,false);
  assert.equal(result.extra,7);
  assert.equal(result.type,'custom:'+tag);
  change('#options',{name:''});
  assert.ok(!('name' in result));
  await Card.getConfigElement();
  assert.equal(loads,1);
});
