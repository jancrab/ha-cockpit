import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { snapshot, validateConfig, stubConfig, defaultEntity, dayKey } from '../src/model.js';
import { formats } from '../src/text.js';

const fixture = JSON.parse(readFileSync(new URL('../examples/fixture.json', import.meta.url)));
const now = Date.parse(fixture.generated_at);
const source = overrides => ({ state: fixture.generated_at, attributes: { ...fixture, ...overrides } });
const view = (overrides, at = now) => snapshot({ s: source(overrides) }, 's', at);

test('minimal YAML gets the same defaults as the editor, without mutating input', () => {
  const config = Object.freeze({ entity: defaultEntity, extra: true });
  assert.deepEqual(validateConfig(config), { ...config, layout: 'full', show_training: true, show_metrics: true });
  for (const entity of [null, 1, [], 'sensor.', 'switch.example', 'sensor.not valid', 'sensor.x.y']) {
    assert.throws(() => validateConfig({ entity }));
  }
  for (const change of [{ layout:'bad' }, { show_training:'false' }, { show_metrics:1 }, { name:[] }]) {
    assert.throws(() => validateConfig({ ...config, ...change }));
  }
});

test('preview stub selects a matching sensor only', () => {
  assert.deepEqual(stubConfig(), { entity:defaultEntity });
  const states = { 'switch.one':source(), 'sensor.two':source({ device_class:'temperature' }), 'sensor.valid':source() };
  assert.deepEqual(stubConfig({ states }), { entity:'sensor.valid' });
});

test('differentiate absent, loading, wrong schema, unknown and offline', () => {
  assert.equal(snapshot(undefined,'s').status,'loading');
  assert.equal(snapshot({},'s').status,'notFound');
  for (const state of ['unavailable','unknown']) {
    assert.deepEqual(snapshot({ s:{ ...source(), state } },'s',now), {status:state});
  }
  assert.equal(view({schema_version:2}).status,'unsupported');
  assert.equal(view({device_class:'temperature'}).status,'unsupported');
});

test('maps the sample and formats its workout in the selected time zone', () => {
  const v = view();
  assert.equal(v.score,82);
  assert.deepEqual(v.metrics, {recovery:81, sleep:7.5, pulse:50, hrv:60});
  assert.equal(v.training.duration,75);
  const fmt = formats({ locale:{ language:'de-DE', time_format:'24' }, config:{ time_zone:'UTC' } });
  assert.equal(fmt.time(v.training.time),'16:30');
  assert.equal(fmt.number(v.metrics.sleep),'7,5');
});

test('genuine zeroes survive, missing or implausible readings stay empty', () => {
  const v = view({ readiness:{...fixture.readiness,value:0}, recovery:{
    ...fixture.recovery, score:0, sleep_hours:0, resting_hr_bpm:null, hrv_ms:-1,
  } });
  assert.equal(v.score,0);
  assert.deepEqual(v.metrics, {recovery:0,sleep:0,pulse:null,hrv:null});
  assert.equal(view({ readiness:{...fixture.readiness,value:101} }).score,null);
});

test('readiness, recovery and planning can fail independently', () => {
  for (const status of ['missing','stale','error']) {
    const v = view({ readiness:{...fixture.readiness,status} });
    assert.equal(v.score,null);
    assert.equal(v.tier,null);
    assert.equal(v.metrics.sleep,7.5);
    assert.equal(v.training.status,'planned');
  }
  const old = view({ recovery:{ ...fixture.recovery, date:'2026-12-13' } });
  assert.equal(old.metrics.sleep,null);
  assert.equal(old.recovery,'stale');
  assert.equal(old.score,82);
  for (const status of ['done','omitted','rest','unassigned','no_plan','error']) {
    assert.deepEqual(view({training:{...fixture.training,status}}).training,{status});
  }
});

test('never invent an unknown start, session length or sport', () => {
  const next = {sport:'unsupported', start:'2026-12-13T21:00:00Z', duration_min:null};
  assert.deepEqual(view({ training:{status:'planned',next,open_count:2} }).training,
    {status:'planned',sport:'other',time:null,duration:null,count:2});
  assert.equal(view({training:{status:'planned'}}).training.status,'error');
});

test('expired or malformed snapshots suppress every value including the plan', () => {
  assert.equal(view({},now + 899999).status,'current');
  assert.deepEqual(view({},now + 900000),{status:'expired'});
  assert.equal(view({valid_until:'garbage'}).status,'expired');
  assert.equal(view({valid_until:'2027-01-03T00:00:00Z'},now+900001).status,'expired');
  assert.equal(view({date:'2026-12-13'}).status,'expired');
  assert.equal(dayKey(Date.parse('2026-06-02T22:00Z')),'2026-06-03');
  assert.equal(dayKey(Date.parse('2026-12-02T22:00Z')),'2026-12-02');
});

test('English remains the default with no HA locale', () => {
  assert.equal(formats({}).number(7.5),'7.5');
});
