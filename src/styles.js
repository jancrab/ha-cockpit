import { css, html } from 'lit';

// The trail is decorative. Its shape and length do not encode training data.
export const landscape = html`<svg class="scene" viewBox="0 0 256 128" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="mist" x2="0" y2="1">
      <stop stop-color="var(--ha-cockpit-sky)"/>
      <stop offset=".73" stop-color="var(--ha-cockpit-glow)"/>
    </linearGradient>
    <linearGradient id="fade">
      <stop stop-color="white" stop-opacity="0"/>
      <stop offset=".4" stop-color="white"/>
    </linearGradient>
    <mask id="haze"><rect width="256" height="128" fill="url(#fade)"/></mask>
    <path id="pine" d="M0 0l-3 8h1.5l-3 6H-2l-4 7H6l-4-7h2.5l-3-6H3Z"/>
  </defs>
  <g mask="url(#haze)">
    <path fill="url(#mist)" d="M0 0h256v128H0z"/>
    <g fill="var(--ha-cockpit-sun)">
      <circle cx="142" cy="51" r="44" opacity=".14"/>
      <circle cx="142" cy="51" r="32" opacity=".22"/>
      <circle cx="142" cy="51" r="21"/>
    </g>
    <path fill="#fff" opacity=".52" d="M81 34h52l-23-3-10 1zm66-12h43l-21-3zm66 14h43v-7l-21 4z"/>
    <path fill="var(--ha-cockpit-far)" d="M0 85l51-26 24 6 19-17 43 23 37-29 17 10 39-21 26 10v87H0z"/>
    <path fill="var(--ha-cockpit-mid)" d="M55 96l34-26 25 8 15-15 10 2 47-37 8 4 9-9 27 33 26 11v61H55z"/>
    <path fill="#fff" opacity=".75" d="M163 46l23-18 8 4 9-9 18 22-13-8-5 5-9-5-7 7-5-4z"/>
    <path fill="#133b48" opacity=".25" d="M203 23l27 33 26 11v25l-66-31 16-15-6-4 9-5z"/>
    <path fill="var(--ha-cockpit-near)" d="M0 80l49-7 28-14 56 24 34-7 33-11 38-1 18-11v75H0z"/>
    <path fill="var(--ha-cockpit-ridge)" d="M0 103q62-33 113-7t143-21v53H0z"/>
    <g fill="var(--ha-cockpit-ridge)">
      <use href="#pine" transform="translate(246 48) scale(1.7)"/>
      <use href="#pine" transform="translate(233 61) scale(1.3)"/>
      <use href="#pine" transform="translate(222 73) scale(.8)"/>
      <use href="#pine" transform="translate(209 79) scale(.7)"/>
      <use href="#pine" transform="translate(201 85) scale(.55)"/>
    </g>
    <path fill="none" stroke="#fef9dd" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="3 4"
      d="M83 135Q84 110 142 111T157 94Q132 87 181 77"/>
    <circle cx="181" cy="77" r="10" fill="#fff" opacity=".25"/>
    <circle cx="181" cy="77" r="5" fill="#fff"/>
    <circle cx="181" cy="77" r="2.8" fill="#205e58"/>
  </g>
</svg>`;

export const styles = css`
  :host {
    display:block; container-type:inline-size; font-family:var(--ha-font-family-body, inherit);
    color:var(--primary-text-color,#162d39); font-variant-numeric:tabular-nums;
    --base:var(--ha-card-background,var(--card-background-color,#fff));
    --muted:var(--secondary-text-color,#516574);
    --line:color-mix(in srgb,currentColor 12%,transparent);
    --pad:20px;
  }
  ha-card {
    display:block; overflow:hidden; background:var(--base);
    border-radius:var(--ha-card-border-radius,20px);
    border:1px solid var(--ha-card-border-color,var(--line));
    box-shadow:var(--ha-card-box-shadow,none);
    --tone:var(--muted);
    --ha-cockpit-sky:color-mix(in srgb,#8fbfcb 42%,var(--base));
    --ha-cockpit-glow:color-mix(in srgb,#ffe2ae 70%,var(--base));
    --ha-cockpit-sun:#fff6c1;
    --ha-cockpit-far:color-mix(in srgb,#a6bbaa 68%,var(--base));
    --ha-cockpit-mid:color-mix(in srgb,#589293 78%,var(--base));
    --ha-cockpit-near:color-mix(in srgb,#357876 90%,var(--base));
    --ha-cockpit-ridge:#174d54;
  }
  [data-tier=green] { --tone:#28956f }
  [data-tier=yellow] { --tone:#de9429; --ha-cockpit-sky:color-mix(in srgb,#e6a668 44%,var(--base)); --ha-cockpit-sun:#ffdb85 }
  [data-tier=red] { --tone:#da6463; --ha-cockpit-sky:color-mix(in srgb,#ba98bd 50%,var(--base)); --ha-cockpit-sun:#ffb299 }
  [data-tier=neutral] .scene { filter:grayscale(.85); opacity:.5 }
  button {
    display:block; width:100%; min-height:44px; margin:0; border:0; padding:0;
    background:transparent; color:inherit; font:inherit; text-align:start;
    font-variant-numeric:tabular-nums; cursor:pointer; border-radius:inherit; overflow-wrap:anywhere;
  }
  button:focus-visible { outline:3px solid var(--primary-color,#14838b); outline-offset:-4px }
  button:disabled { cursor:default }
  button:disabled .header ha-icon { visibility:hidden }
  .header,.session,.label,.tier,.compact .copy { display:flex; align-items:center }
  .header { gap:8px; padding:16px var(--pad) 12px; font-size:15px; line-height:20px }
  .header strong { flex:1; font-weight:600 }
  .stamp,.label,.note,.caption { color:var(--muted); line-height:1.35 }
  .stamp,.label { font-size:12px }
  .stamp { max-width:46% }
  ha-icon { display:inline-flex; --mdc-icon-size:18px; width:18px; height:18px; align-items:center; flex:none }
  .header ha-icon { color:var(--muted) }
  .hero { display:flex; align-items:center; position:relative; isolation:isolate; overflow:hidden;
    margin:0 var(--pad); border-radius:14px; background:color-mix(in srgb,var(--tone) 9%,var(--base)) }
  .scene { position:absolute; inset:0 0 0 auto; width:min(76%,256px); height:100%; z-index:-1;
    mask-image:linear-gradient(to right,transparent,#000 38%) }
  .copy { display:grid; gap:4px; padding:16px; max-width:48% }
  .caption,.tier { font-weight:500; font-size:13px }
  .score { font-size:46px; font-weight:600; line-height:1; letter-spacing:-.04em }
  .score small { font-size:22px; font-weight:500; margin-inline-start:4px }
  .tier { gap:6px; line-height:20px }
  i { border-radius:50%; width:8px; height:8px; background:var(--tone) }
  .warning { font-size:17px; line-height:1.25; max-width:15ch }
  [data-tier=neutral] .scene { mask-image:linear-gradient(to right,transparent 35%,#000 85%) }
  .full .hero { min-height:122px }
  .compact .copy { flex-wrap:wrap; gap:8px; padding:12px 16px; max-width:none; width:100% }
  .compact .caption { flex:1 }
  .compact .score { font-size:28px }
  .compact .score small { font-size:16px }
  .metrics { display:grid; grid-template-columns:repeat(4,1fr); gap:12px 8px; padding:16px var(--pad) 0 }
  .label { gap:4px }
  .label ha-icon { --mdc-icon-size:14px; width:14px; height:14px }
  .value { display:block; font-size:19px; font-weight:550; margin-top:4px; line-height:1.2 }
  .value small { font-size:12px; color:var(--muted); margin-inline-start:3px; font-weight:400 }
  .note { display:block; font-size:13px; padding:12px var(--pad) 0 }
  .session { margin:16px var(--pad) 0; gap:12px; flex-wrap:wrap; border-top:1px solid var(--line); padding-top:14px }
  .sport { display:grid; place-items:center; background:color-mix(in srgb,var(--primary-color,#278580) 13%,transparent);
    width:40px; height:40px; border-radius:50% }
  .sport ha-icon { --mdc-icon-size:22px; width:22px; height:22px }
  .workout { flex:1 1 78px }
  .workout strong { display:block; font-size:15px; font-weight:600; margin-top:2px }
  .duration { font-size:14px; font-weight:500 }
  button { padding-bottom:16px }
  @container (max-width: 364px) {
    ha-card { --pad:16px }
    .label ha-icon { display:none }
    .session { gap:8px }
    .duration { font-size:13px }
  }
  @container (max-width: 318px) {
    .metrics { grid-template-columns:repeat(2,1fr) }
    .label ha-icon { display:inline-flex }
    .scene { width:68%; mask-image:linear-gradient(to right,transparent,#000 46%) }
    .duration { margin-inline-start:48px; flex-basis:100% }
    .score { font-size:40px }
  }
  @container (max-width: 239px) {
    .scene { display:none }
    .copy { max-width:100% }
    .header { flex-wrap:wrap }
    .stamp { order:1; max-width:none; width:100% }
    .duration { margin-inline-start:0 }
  }
`;
