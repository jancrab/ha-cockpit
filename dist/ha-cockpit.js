var H=globalThis,O=H.ShadowRoot&&(H.ShadyCSS===void 0||H.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,q=Symbol(),lt=new WeakMap,C=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==q)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(O&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=lt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&lt.set(e,t))}return t}toString(){return this.cssText}},ct=n=>new C(typeof n=="string"?n:n+"",void 0,q),B=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new C(e,n,q)},ht=(n,t)=>{if(O)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=H.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},F=O?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return ct(e)})(n):n;var{is:Ut,defineProperty:Ht,getOwnPropertyDescriptor:Ot,getOwnPropertyNames:Rt,getOwnPropertySymbols:Lt,getPrototypeOf:Dt}=Object,R=globalThis,pt=R.trustedTypes,jt=pt?pt.emptyScript:"",It=R.reactiveElementPolyfillSupport,k=(n,t)=>n,W={toAttribute(n,t){switch(t){case Boolean:n=n?jt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ut=(n,t)=>!Ut(n,t),dt={attribute:!0,type:String,converter:W,reflect:!1,useDefault:!1,hasChanged:ut};Symbol.metadata??=Symbol("metadata"),R.litPropertyMetadata??=new WeakMap;var g=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=dt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Ht(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:r}=Ot(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let l=i?.call(this);r?.call(this,o),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??dt}static _$Ei(){if(this.hasOwnProperty(k("elementProperties")))return;let t=Dt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(k("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(k("properties"))){let e=this.properties,s=[...Rt(e),...Lt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(F(i))}else t!==void 0&&e.push(F(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ht(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:W).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:W;this._$Em=i;let l=o.fromAttribute(e,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(t!==void 0){let o=this.constructor;if(i===!1&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??ut)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:o}=r,l=this[i];o!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[k("elementProperties")]=new Map,g[k("finalized")]=new Map,It?.({ReactiveElement:g}),(R.reactiveElementVersions??=[]).push("2.1.2");var Y=globalThis,mt=n=>n,L=Y.trustedTypes,ft=L?L.createPolicy("lit-html",{createHTML:n=>n}):void 0,vt="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,xt="?"+y,qt=`<${xt}>`,v=document,z=()=>v.createComment(""),M=n=>n===null||typeof n!="object"&&typeof n!="function",X=Array.isArray,Bt=n=>X(n)||typeof n?.[Symbol.iterator]=="function",V=`[ 	
\f\r]`,P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,gt=/-->/g,_t=/>/g,$=RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),yt=/'/g,$t=/"/g,wt=/^(?:script|style|textarea|title)$/i,tt=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),u=tt(1),ie=tt(2),ne=tt(3),x=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),bt=new WeakMap,b=v.createTreeWalker(v,129);function At(n,t){if(!X(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ft!==void 0?ft.createHTML(t):t}var Ft=(n,t)=>{let e=n.length-1,s=[],i,r=t===2?"<svg>":t===3?"<math>":"",o=P;for(let l=0;l<e;l++){let a=n[l],c,d,h=-1,m=0;for(;m<a.length&&(o.lastIndex=m,d=o.exec(a),d!==null);)m=o.lastIndex,o===P?d[1]==="!--"?o=gt:d[1]!==void 0?o=_t:d[2]!==void 0?(wt.test(d[2])&&(i=RegExp("</"+d[2],"g")),o=$):d[3]!==void 0&&(o=$):o===$?d[0]===">"?(o=i??P,h=-1):d[1]===void 0?h=-2:(h=o.lastIndex-d[2].length,c=d[1],o=d[3]===void 0?$:d[3]==='"'?$t:yt):o===$t||o===yt?o=$:o===gt||o===_t?o=P:(o=$,i=void 0);let _=o===$&&n[l+1].startsWith("/>")?" ":"";r+=o===P?a+qt:h>=0?(s.push(c),a.slice(0,h)+vt+a.slice(h)+y+_):a+y+(h===-2?l:_)}return[At(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},T=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0,l=t.length-1,a=this.parts,[c,d]=Ft(t,e);if(this.el=n.createElement(c,s),b.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=b.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(vt)){let m=d[o++],_=i.getAttribute(h).split(y),U=/([.?@])?(.*)/.exec(m);a.push({type:1,index:r,name:U[2],strings:_,ctor:U[1]==="."?G:U[1]==="?"?Z:U[1]==="@"?J:E}),i.removeAttribute(h)}else h.startsWith(y)&&(a.push({type:6,index:r}),i.removeAttribute(h));if(wt.test(i.tagName)){let h=i.textContent.split(y),m=h.length-1;if(m>0){i.textContent=L?L.emptyScript:"";for(let _=0;_<m;_++)i.append(h[_],z()),b.nextNode(),a.push({type:2,index:++r});i.append(h[m],z())}}}else if(i.nodeType===8)if(i.data===xt)a.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf(y,h+1))!==-1;)a.push({type:7,index:r}),h+=y.length-1}r++}}static createElement(t,e){let s=v.createElement("template");return s.innerHTML=t,s}};function A(n,t,e=n,s){if(t===x)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,r=M(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=A(n,i._$AS(n,t.values),i,s)),t}var K=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??v).importNode(e,!0);b.currentNode=i;let r=b.nextNode(),o=0,l=0,a=s[0];for(;a!==void 0;){if(o===a.index){let c;a.type===2?c=new N(r,r.nextSibling,this,t):a.type===1?c=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(c=new Q(r,this,t)),this._$AV.push(c),a=s[++l]}o!==a?.index&&(r=b.nextNode(),o++)}return b.currentNode=v,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},N=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=A(this,t,e),M(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==x&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Bt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(v.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=T.createElement(At(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new K(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=bt.get(t.strings);return e===void 0&&bt.set(t.strings,e=new T(t)),e}k(t){X(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let r of t)i===e.length?e.push(s=new n(this.O(z()),this.O(z()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=mt(t).nextSibling;mt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},E=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let r=this.strings,o=!1;if(r===void 0)t=A(this,t,e,0),o=!M(t)||t!==this._$AH&&t!==x,o&&(this._$AH=t);else{let l=t,a,c;for(t=r[0],a=0;a<r.length-1;a++)c=A(this,l[s+a],e,a),c===x&&(c=this._$AH[a]),o||=!M(c)||c!==this._$AH[a],c===p?t=p:t!==p&&(t+=(c??"")+r[a+1]),this._$AH[a]=c}o&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},G=class extends E{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},Z=class extends E{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},J=class extends E{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=A(this,t,e,0)??p)===x)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Q=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){A(this,t)}};var Wt=Y.litHtmlPolyfillSupport;Wt?.(T,N),(Y.litHtmlVersions??=[]).push("3.3.3");var Et=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let r=e?.renderBefore??null;s._$litPart$=i=new N(t.insertBefore(z(),r),r,void 0,e??{})}return i._$AI(n),i};var et=globalThis,f=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Et(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};f._$litElement$=!0,f.finalized=!0,et.litElementHydrateSupport?.({LitElement:f});var Vt=et.litElementPolyfillSupport;Vt?.({LitElement:f});(et.litElementVersions??=[]).push("4.2.2");var nt=Object.freeze({layout:"full",show_metrics:!0,show_training:!0}),Ct="sensor.cockpit_datenstand";function kt(n){if(typeof n?.entity!="string"||!/^sensor\.[a-z0-9_]+$/.test(n.entity))throw new Error("Choose a Cockpit snapshot sensor, for example "+Ct+".");let t={...nt,...n};if(!["full","compact"].includes(t.layout))throw new Error("Layout must be full or compact.");if(t.name!==void 0&&typeof t.name!="string")throw new Error("Name must be text.");for(let e of["show_metrics","show_training"])if(typeof t[e]!="boolean")throw new Error(e+" must be true or false.");return t}function D(n){return n?.schema_version===1&&(!n.device_class||n.device_class==="timestamp")&&["readiness","recovery","training"].some(t=>n[t]&&typeof n[t]=="object")}function Pt(n){return{entity:Object.entries(n?.states??{}).find(([e,s])=>e.startsWith("sensor.")&&D(s?.attributes))?.[0]??Ct}}var Kt=new Intl.DateTimeFormat("sv-SE",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"Europe/Berlin"}),st=n=>Kt.format(n),it=n=>typeof n=="string"&&/(?:Z|[+-]\d\d:\d\d)$/.test(n)?Date.parse(n):NaN,S=(n,t=1/0)=>Number.isFinite(n)&&n>=0&&n<=t?n:null,St=(n,t)=>n?.status==="available"?n.date===t?"available":"stale":["stale","missing","error"].includes(n?.status)?n.status:"missing",Gt=["rest","done","omitted","unassigned","no_plan","error"],rt={cycling:"bike",gym:"dumbbell",swim:"swim",run:"run",mobility:"yoga",other:"calendar-clock"};function Zt(n,t){if(n?.status!=="planned"||!n.next)return{status:Gt.includes(n?.status)?n.status:"error"};let{sport:e,start:s,duration_min:i}=n.next,r=it(s);return{status:"planned",sport:Object.hasOwn(rt,e)?e:"other",time:Number.isFinite(r)&&st(r)===t?r:null,duration:S(i)||null,count:Number.isInteger(n.open_count)&&n.open_count>1?n.open_count:null}}function zt(n,t,e=Date.now()){if(n==null)return{status:"loading"};let s=n[t];if(!s)return{status:"notFound"};if(s.state==="unavailable")return{status:"unavailable"};if(!s.state||s.state==="unknown")return{status:"unknown"};let i=s.attributes;if(!D(i))return{status:"unsupported"};let r=it(s.state),o=Math.min(it(i.valid_until),r+9e5);if(!Number.isFinite(o)||o<=e||r>e+6e4||i.date!==st(e)||i.date!==st(r))return{status:"expired"};let l=i.readiness,a=St(l,i.date),c=a==="available"?S(l.value,100):null;c===null&&a==="available"&&(a="missing");let d=c!==null&&["green","yellow","red"].includes(l.tier)?l.tier:null,h=St(i.recovery,i.date),m=h==="available"?i.recovery:{};return{status:"current",updated:r,expires:o,score:c,tier:d,readiness:a,recovery:h,metrics:{recovery:S(m.score,100),sleep:S(m.sleep_hours,24),pulse:S(m.resting_hr_bpm),hrv:S(m.hrv_ms)},training:Zt(i.training,i.date)}}var Jt={title:"Training today",readiness:"Readiness",green:"High",yellow:"Moderate",red:"Low",loading:"Loading\u2026",notFound:"Entity not found",unavailable:"Unavailable",unknown:"Unknown",unsupported:"Select a Cockpit snapshot sensor",expired:"Snapshot expired",stale:"Out of date",missing:"No data",error:"Unavailable",updated:"Updated",recovery:"Recovery",sleep:"Sleep",pulse:"Resting HR",hrv:"HRV",planned:"Up next",done:"Training complete",rest:"Rest day",omitted:"Training skipped",unassigned:"Session undecided",no_plan:"No active plan",planError:"Plan unavailable",training:"Today",left:"left",cycling:"Cycling",run:"Running",gym:"Strength",swim:"Swimming",mobility:"Mobility",other:"Workout",details:"Open sensor details",entity:"Cockpit snapshot sensor",layout:"Layout",name:"Title (optional)",full:"Full",compact:"Compact",show_metrics:"Show recovery metrics",show_training:"Show next workout",options:"Display options"},Qt={title:"Training heute",readiness:"Tagesform",green:"Hoch",yellow:"Mittel",red:"Niedrig",loading:"Wird geladen\u2026",notFound:"Entit\xE4t nicht gefunden",unavailable:"Nicht verf\xFCgbar",unknown:"Unbekannt",unsupported:"Cockpit-Datenstand ausw\xE4hlen",expired:"Datenstand veraltet",stale:"Werte veraltet",missing:"Keine Werte",error:"Nicht verf\xFCgbar",updated:"Stand",recovery:"Erholung",sleep:"Schlaf",pulse:"Ruhepuls",hrv:"HRV",planned:"Als N\xE4chstes",done:"Training erledigt",rest:"Ruhetag",omitted:"Training ausgefallen",unassigned:"Einheit offen",no_plan:"Kein aktiver Plan",planError:"Plan nicht verf\xFCgbar",training:"Heute",left:"offen",cycling:"Radfahren",run:"Laufen",gym:"Krafttraining",swim:"Schwimmen",mobility:"Mobilit\xE4t",other:"Training",details:"Sensordetails \xF6ffnen",entity:"Cockpit-Datenstand",layout:"Layout",name:"Titel (optional)",full:"Vollst\xE4ndig",compact:"Kompakt",show_metrics:"Erholungswerte anzeigen",show_training:"N\xE4chstes Training anzeigen",options:"Anzeigeoptionen"};function j(n){let t=n?.locale?.language||n?.language||"en";return/^de(?:-|$)/i.test(t)?Qt:Jt}function Mt(n){let t=n?.locale??{},e=t.language||n?.language||"en",s=t.time_format,i={hour:"2-digit",minute:"2-digit"};(s==="12"||s==="24")&&(i.hour12=s==="12"),t.time_zone!=="local"&&n?.config?.time_zone&&(i.timeZone=n.config.time_zone);let r=new Intl.DateTimeFormat(e,i),o=new Intl.NumberFormat(e,{maximumFractionDigits:1});return{time:r.format,number:o.format}}var I=class extends f{static properties={hass:{attribute:!1,hasChanged:()=>!0},_config:{state:!0}};setConfig(t){this._config={...t}}_change(t){t.stopPropagation();let e=t.detail.value,s={...this._config,...e};Object.hasOwn(e,"name")&&!e.name&&delete s.name,this._config=s,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...s}},bubbles:!0,composed:!0}))}render(){if(!this.hass||!this._config)return p;let t=j(this.hass),e={...nt,...this._config},s=Object.entries(this.hass.states??{}).filter(([a,c])=>a.startsWith("sensor.")&&D(c.attributes)).map(([a])=>a),i={domain:"sensor"};s.length&&(i.include_entities=s);let r=[{name:"entity",required:!0,selector:{entity:i}},{name:"layout",required:!0,selector:{select:{options:["full","compact"].map(a=>({value:a,label:t[a]}))}}}],o=[{name:"name",selector:{text:{}}},{name:"show_metrics",selector:{boolean:{}}},{name:"show_training",selector:{boolean:{}}}],l=(a,c)=>u`<ha-form id=${a} .hass=${this.hass} .schema=${c}
      .data=${Object.fromEntries(c.map(({name:d})=>[d,e[d]]))}
      .computeLabel=${d=>t[d.name]} @value-changed=${this._change}></ha-form>`;return u`${l("basic",r)}
      <details><summary style="cursor:pointer;line-height:44px">${t.options}</summary>
        ${l("options",o)}
      </details>`}};var Tt=u`<svg class="scene" viewBox="0 0 256 128" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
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
</svg>`,Nt=B`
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
`;var w="ha-cockpit",ot=n=>u`<ha-icon aria-hidden="true" icon=${"mdi:"+n}></ha-icon>`,Yt=[["recovery","battery-heart-variant","%"],["sleep","weather-night","h"],["pulse","heart-pulse","bpm"],["hrv","sine-wave","ms"]],at=class extends f{static properties={hass:{attribute:!1,hasChanged:()=>!0},_states:{state:!0,hasChanged:()=>!0},_config:{state:!0}};static styles=Nt;static getStubConfig(t){return Pt(t)}static async getConfigElement(){return customElements.get("ha-form")||await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]}).constructor.getConfigElement(),document.createElement(w+"-editor")}setConfig(t){this._config=kt(t)}getCardSize(){return(this._config?.layout==="compact"?2:3)+Number(this._config?.show_metrics??!0)+Number(this._config?.show_training??!0)}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback();let t=new CustomEvent("context-request",{bubbles:!0,composed:!0,cancelable:!0});this._request=t,t.context="states",t.subscribe=!0,t.callback=(e,s)=>{this._request===t&&(s&&this._unsubscribe!==s&&(this._unsubscribe?.(),this._unsubscribe=s),this._states=e)},this.dispatchEvent(t),document.addEventListener("visibilitychange",this._refresh),this.requestUpdate()}disconnectedCallback(){this._request=void 0,this._unsubscribe?.(),this._unsubscribe=this._states=void 0,clearTimeout(this._timer),this._expiry=void 0,document.removeEventListener("visibilitychange",this._refresh),super.disconnectedCallback()}_refresh=()=>this.requestUpdate();willUpdate(){if(!this._config)return;this._view=zt(this._states??this.hass?.states,this._config.entity);let t=this._view.expires;this._expiry===t||!this.isConnected||(clearTimeout(this._timer),this._expiry=t,t&&(this._timer=setTimeout(this._refresh,Math.max(0,t-Date.now()+10))))}_details(){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:this._config.entity},bubbles:!0,composed:!0}))}_measurements(t,e,s){return t.recovery!=="available"?u`<span class="note">${e.recovery} · ${e[t.recovery]}</span>`:u`<span class="metrics">${Yt.map(([i,r,o])=>{let l=t.metrics[i];return u`<span class="metric">
        <span class="label">${ot(r)}${e[i]}</span>
        <span class="value">${l===null?u`<span aria-label=${e.missing}>—</span>`:u`${s.number(l)}<small>${o}</small>`}</span>
      </span>`})}</span>`}_training(t,e,s){let{status:i,time:r,duration:o,count:l,sport:a}=t,c=i==="planned",d=c?rt[a]:{done:"check-circle-outline",rest:"sofa-outline",error:"alert-circle-outline"}[i]??"calendar-blank-outline",h=[r!=null&&s.time(r),o&&s.number(o)+" min"].filter(Boolean);return u`<span class="session">
      <span class="sport">${ot(d)}</span>
      <span class="workout">
        <span class="label">${c?e.planned:e.training}${l?" \xB7 "+l+" "+e.left:""}</span>
        <strong>${c?e[a]:e[i==="error"?"planError":i]}</strong>
      </span>
      ${h.length?u`<span class="duration">${h.join(" \xB7 ")}</span>`:p}
    </span>`}render(){if(!this._config)return p;let t=j(this.hass),e=Mt(this.hass),s=this._view,i=s.status==="current",r=this._config.name?.trim()||t.title,{layout:o,show_metrics:l,show_training:a}=this._config;return u`<ha-card class=${o} data-tier=${s.tier??"neutral"}>
      <button type="button" title=${t.details} @click=${this._details}
        ?disabled=${["loading","notFound"].includes(s.status)}>
        <span class="header">
          <strong>${r}</strong>
          ${i?u`<span class="stamp">${t.updated} ${e.time(s.updated)}</span>`:p}
          ${ot("chevron-right")}
        </span>
        <span class="hero">
          ${o==="full"?Tt:p}
          <span class="copy" aria-live="polite" aria-atomic="true">
            <span class="caption">${t.readiness}</span>
            ${s.score!=null?u`<span class="score">${e.number(s.score)}<small>%</small></span>
              ${s.tier?u`<span class="tier"><i></i>${t[s.tier]}</span>`:p}`:u`<strong class="warning">${t[i?s.readiness:s.status]}</strong>`}
          </span>
        </span>
        ${i&&l?this._measurements(s,t,e):p}
        ${i&&a?this._training(s.training,t,e):p}
      </button>
    </ha-card>`}};customElements.get(w)||customElements.define(w,at);customElements.get(w+"-editor")||customElements.define(w+"-editor",I);window.customCards??=[];window.customCards.some(n=>n.type===w)||window.customCards.push({type:w,name:"Cockpit",preview:!0,description:"Today\u2019s readiness, recovery and next workout from a Cockpit snapshot sensor."});console.info("Cockpit 0.1.0");
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
