export const defaults = Object.freeze({ layout: 'full', show_metrics: true, show_training: true });
export const defaultEntity = 'sensor.cockpit_datenstand';

export function validateConfig(config) {
  if (typeof config?.entity !== 'string' || !/^sensor\.[a-z0-9_]+$/.test(config.entity)) {
    throw new Error('Choose a Cockpit snapshot sensor, for example ' + defaultEntity + '.');
  }
  const options = { ...defaults, ...config };
  if (!['full', 'compact'].includes(options.layout)) throw new Error('Layout must be full or compact.');
  if (options.name !== undefined && typeof options.name !== 'string') throw new Error('Name must be text.');
  for (const key of ['show_metrics', 'show_training']) {
    if (typeof options[key] !== 'boolean') throw new Error(key + ' must be true or false.');
  }
  return options;
}

export function isSnapshot(attributes) {
  return attributes?.schema_version === 1 &&
    (!attributes.device_class || attributes.device_class === 'timestamp') &&
    ['readiness', 'recovery', 'training'].some(key => attributes[key] && typeof attributes[key] === 'object');
}

export function stubConfig(hass) {
  const match = Object.entries(hass?.states ?? {}).find(([id, state]) =>
    id.startsWith('sensor.') && isSnapshot(state?.attributes));
  return { entity: match?.[0] ?? defaultEntity };
}

// Cockpit v1 defines its training day in Berlin, independent of the dashboard time zone.
const trainingDay = new Intl.DateTimeFormat('sv-SE', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Berlin',
});
export const dayKey = ms => trainingDay.format(ms);
const timestamp = value => typeof value === 'string' && /(?:Z|[+-]\d\d:\d\d)$/.test(value)
  ? Date.parse(value) : NaN;
const measurement = (n, max = Infinity) => Number.isFinite(n) && n >= 0 && n <= max ? n : null;
const sectionState = (part, day) => {
  if (part?.status === 'available') return part.date === day ? 'available' : 'stale';
  return ['stale', 'missing', 'error'].includes(part?.status) ? part.status : 'missing';
};
const trainingStates = ['rest', 'done', 'omitted', 'unassigned', 'no_plan', 'error'];
export const sports = {
  cycling: 'bike', gym: 'dumbbell', swim: 'swim', run: 'run', mobility: 'yoga', other: 'calendar-clock',
};

function nextSession(part, day) {
  if (part?.status !== 'planned' || !part.next) {
    return { status: trainingStates.includes(part?.status) ? part.status : 'error' };
  }
  const { sport, start, duration_min } = part.next;
  const time = timestamp(start);
  return {
    status: 'planned',
    sport: Object.hasOwn(sports, sport) ? sport : 'other',
    time: Number.isFinite(time) && dayKey(time) === day ? time : null,
    duration: measurement(duration_min) || null,
    count: Number.isInteger(part.open_count) && part.open_count > 1 ? part.open_count : null,
  };
}

export function snapshot(states, id, now = Date.now()) {
  if (states == null) return { status: 'loading' };
  const entity = states[id];
  if (!entity) return { status: 'notFound' };
  if (entity.state === 'unavailable') return { status: 'unavailable' };
  if (!entity.state || entity.state === 'unknown') return { status: 'unknown' };
  const data = entity.attributes;
  if (!isSnapshot(data)) return { status: 'unsupported' };
  const updated = timestamp(entity.state);
  const expires = Math.min(timestamp(data.valid_until), updated + 900_000);
  if (!Number.isFinite(expires) || expires <= now || updated > now + 60_000 ||
      data.date !== dayKey(now) || data.date !== dayKey(updated)) return { status: 'expired' };

  const r = data.readiness;
  let readiness = sectionState(r, data.date);
  const score = readiness === 'available' ? measurement(r.value, 100) : null;
  if (score === null && readiness === 'available') readiness = 'missing';
  const tier = score !== null && ['green', 'yellow', 'red'].includes(r.tier) ? r.tier : null;
  const recovery = sectionState(data.recovery, data.date);
  const m = recovery === 'available' ? data.recovery : {};
  return {
    status: 'current', updated, expires, score, tier, readiness, recovery,
    metrics: {
      recovery: measurement(m.score, 100), sleep: measurement(m.sleep_hours, 24),
      pulse: measurement(m.resting_hr_bpm), hrv: measurement(m.hrv_ms),
    },
    training: nextSession(data.training, data.date),
  };
}
