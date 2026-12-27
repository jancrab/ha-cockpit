const en = {
  title: 'Training today', readiness: 'Readiness', green: 'High', yellow: 'Moderate', red: 'Low',
  loading: 'Loading…', notFound: 'Entity not found', unavailable: 'Unavailable',
  unknown: 'Unknown', unsupported: 'Select a Cockpit snapshot sensor', expired: 'Snapshot expired',
  stale: 'Out of date', missing: 'No data', error: 'Unavailable', updated: 'Updated',
  recovery: 'Recovery', sleep: 'Sleep', pulse: 'Resting HR', hrv: 'HRV',
  planned: 'Up next', done: 'Training complete', rest: 'Rest day', omitted: 'Training skipped',
  unassigned: 'Session undecided', no_plan: 'No active plan', planError: 'Plan unavailable',
  training: 'Today', left: 'left', cycling: 'Cycling', run: 'Running', gym: 'Strength',
  swim: 'Swimming', mobility: 'Mobility', other: 'Workout', details: 'Open sensor details',
  entity: 'Cockpit snapshot sensor', layout: 'Layout', name: 'Title (optional)',
  full: 'Full', compact: 'Compact', show_metrics: 'Show recovery metrics',
  show_training: 'Show next workout', options: 'Display options',
};
const de = {
  title: 'Training heute', readiness: 'Tagesform', green: 'Hoch', yellow: 'Mittel', red: 'Niedrig',
  loading: 'Wird geladen…', notFound: 'Entität nicht gefunden', unavailable: 'Nicht verfügbar',
  unknown: 'Unbekannt', unsupported: 'Cockpit-Datenstand auswählen', expired: 'Datenstand veraltet',
  stale: 'Werte veraltet', missing: 'Keine Werte', error: 'Nicht verfügbar', updated: 'Stand',
  recovery: 'Erholung', sleep: 'Schlaf', pulse: 'Ruhepuls', hrv: 'HRV',
  planned: 'Als Nächstes', done: 'Training erledigt', rest: 'Ruhetag', omitted: 'Training ausgefallen',
  unassigned: 'Einheit offen', no_plan: 'Kein aktiver Plan', planError: 'Plan nicht verfügbar',
  training: 'Heute', left: 'offen', cycling: 'Radfahren', run: 'Laufen', gym: 'Krafttraining',
  swim: 'Schwimmen', mobility: 'Mobilität', other: 'Training', details: 'Sensordetails öffnen',
  entity: 'Cockpit-Datenstand', layout: 'Layout', name: 'Titel (optional)',
  full: 'Vollständig', compact: 'Kompakt', show_metrics: 'Erholungswerte anzeigen',
  show_training: 'Nächstes Training anzeigen', options: 'Anzeigeoptionen',
};

export function language(hass) {
  const locale = hass?.locale?.language || hass?.language || 'en';
  return /^de(?:-|$)/i.test(locale) ? de : en;
}

export function formats(hass) {
  const locale = hass?.locale ?? {};
  const language = locale.language || hass?.language || 'en';
  const clock = locale.time_format;
  const options = { hour: '2-digit', minute: '2-digit' };
  if (clock === '12' || clock === '24') options.hour12 = clock === '12';
  if (locale.time_zone !== 'local' && hass?.config?.time_zone) options.timeZone = hass.config.time_zone;
  const time = new Intl.DateTimeFormat(language, options);
  const number = new Intl.NumberFormat(language, { maximumFractionDigits: 1 });
  return { time: time.format, number: number.format };
}
