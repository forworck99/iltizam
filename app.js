(()=>{var ip=()=>{};var ap=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let i=r.charCodeAt(n);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(i=65536+((i&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Kv=function(r){let e=[],t=0,n=0;for(;t<r.length;){let i=r[t++];if(i<128)e[n++]=String.fromCharCode(i);else if(i>191&&i<224){let s=r[t++];e[n++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=r[t++],o=r[t++],c=r[t++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|c&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let s=r[t++],o=r[t++];e[n++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},cp={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let i=0;i<r.length;i+=3){let s=r[i],o=i+1<r.length,c=o?r[i+1]:0,u=i+2<r.length,h=u?r[i+2]:0,f=s>>2,m=(s&3)<<4|c>>4,_=(c&15)<<2|h>>6,S=h&63;u||(S=64,o||(_=64)),n.push(t[f],t[m],t[_],t[S])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(ap(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):Kv(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let i=0;i<r.length;){let s=t[r.charAt(i++)],c=i<r.length?t[r.charAt(i)]:0;++i;let h=i<r.length?t[r.charAt(i)]:64;++i;let m=i<r.length?t[r.charAt(i)]:64;if(++i,s==null||c==null||h==null||m==null)throw new Jc;let _=s<<2|c>>4;if(n.push(_),h!==64){let S=c<<4&240|h>>2;if(n.push(S),m!==64){let D=h<<6&192|m;n.push(D)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},Jc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Hv=function(r){let e=ap(r);return cp.encodeByteArray(e,!0)},Xc=function(r){return Hv(r).replace(/\./g,"")},Zs=function(r){try{return cp.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Zc(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Qv=()=>Zc().__FIREBASE_DEFAULTS__,Jv=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},Yv=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Zs(r[1]);return e&&JSON.parse(e)},eo=()=>{try{return ip()||Qv()||Jv()||Yv()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},up=r=>{var e,t;return(t=(e=eo())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[r]};var eu=()=>{var r;return(r=eo())===null||r===void 0?void 0:r.config},tu=r=>{var e;return(e=eo())===null||e===void 0?void 0:e[`_${r}`]};var Xs=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};function zt(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function to(r){return(await fetch(r,{credentials:"include"})).ok}var Ci={};function Xv(){let r={prod:[],emulator:[]};for(let e of Object.keys(Ci))Ci[e]?r.emulator.push(e):r.prod.push(e);return r}function Zv(r){let e=document.getElementById(r),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",r),t=!0),{created:t,element:e}}var sp=!1;function nu(r,e){if(typeof window>"u"||typeof document>"u"||!zt(window.location.host)||Ci[r]===e||Ci[r]||sp)return;Ci[r]=e;function t(_){return`__firebase__banner__${_}`}let n="__firebase__banner",s=Xv().prod.length>0;function o(){let _=document.getElementById(n);_&&_.remove()}function c(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function u(_,S){_.setAttribute("width","24"),_.setAttribute("id",S),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function h(){let _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{sp=!0,o()},_}function f(_,S){_.setAttribute("id",S),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function m(){let _=Zv(n),S=t("text"),D=document.getElementById(S)||document.createElement("span"),P=t("learnmore"),b=document.getElementById(P)||document.createElement("a"),V=t("preprendIcon"),k=document.getElementById(V)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){let N=_.element;c(N),f(b,P);let B=h();u(k,V),N.append(k,D,b,B),document.body.appendChild(N)}s?(D.innerText="Preview backend disconnected.",k.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(k.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,D.innerText="Preview backend running in this workspace."),D.setAttribute("id",S)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}function pe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function lp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(pe())}function hp(){var r;let e=(r=eo())===null||r===void 0?void 0:r.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function dp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function fp(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function pp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function mp(){let r=pe();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function ru(){return!hp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function iu(){return!hp()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function no(){try{return typeof indexedDB=="object"}catch{return!1}}function gp(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(n);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var ew="FirebaseError",Ge=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=ew,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Rt.prototype.create)}},Rt=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?tw(s,n):"Error",c=`${this.serviceName}: ${o} (${i}).`;return new Ge(i,c,n)}};function tw(r,e){return r.replace(nw,(t,n)=>{let i=e[n];return i!=null?String(i):`<${n}?>`})}var nw=/\{\$([^}]+)}/g;function _p(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function ht(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let i of t){if(!n.includes(i))return!1;let s=r[i],o=e[i];if(op(s)&&op(o)){if(!ht(s,o))return!1}else if(s!==o)return!1}for(let i of n)if(!t.includes(i))return!1;return!0}function op(r){return r!==null&&typeof r=="object"}function hr(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function dr(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[i,s]=n.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function fr(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function yp(r,e){let t=new Yc(r,e);return t.subscribe.bind(t)}var Yc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let i;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");rw(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:n},i.next===void 0&&(i.next=Qc),i.error===void 0&&(i.error=Qc),i.complete===void 0&&(i.complete=Qc);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function rw(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function Qc(){}var bA=4*60*60*1e3;function fe(r){return r&&r._delegate?r._delegate:r}var Xe=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Rn="[DEFAULT]";var su=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Xs;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&n.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let n=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(sw(e))try{this.getOrInitializeService({instanceIdentifier:Rn})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});n.resolve(s)}catch{}}}}clearInstance(e=Rn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Rn){return this.instances.has(e)}getOptions(e=Rn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[s,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);n===c&&o.resolve(i)}return i}onInit(e,t){var n;let i=this.normalizeInstanceIdentifier(t),s=(n=this.onInitCallbacks.get(i))!==null&&n!==void 0?n:new Set;s.add(e),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let i of n)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:iw(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Rn){return this.component?this.component.multipleInstances?e:Rn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function iw(r){return r===Rn?void 0:r}function sw(r){return r.instantiationMode==="EAGER"}var ro=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new su(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var ow=[],X;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(X||(X={}));var aw={debug:X.DEBUG,verbose:X.VERBOSE,info:X.INFO,warn:X.WARN,error:X.ERROR,silent:X.SILENT},cw=X.INFO,uw={[X.DEBUG]:"log",[X.VERBOSE]:"log",[X.INFO]:"info",[X.WARN]:"warn",[X.ERROR]:"error"},lw=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),i=uw[e];if(i)console[i](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Gt=class{constructor(e){this.name=e,this._logLevel=cw,this._logHandler=lw,this._userLogHandler=null,ow.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in X))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?aw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,X.DEBUG,...e),this._logHandler(this,X.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,X.VERBOSE,...e),this._logHandler(this,X.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,X.INFO,...e),this._logHandler(this,X.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,X.WARN,...e),this._logHandler(this,X.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,X.ERROR,...e),this._logHandler(this,X.ERROR,...e)}};var hw=(r,e)=>e.some(t=>r instanceof t),vp,wp;function dw(){return vp||(vp=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function fw(){return wp||(wp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Ip=new WeakMap,au=new WeakMap,Ep=new WeakMap,ou=new WeakMap,uu=new WeakMap;function pw(r){let e=new Promise((t,n)=>{let i=()=>{r.removeEventListener("success",s),r.removeEventListener("error",o)},s=()=>{t(dt(r.result)),i()},o=()=>{n(r.error),i()};r.addEventListener("success",s),r.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Ip.set(t,r)}).catch(()=>{}),uu.set(e,r),e}function mw(r){if(au.has(r))return;let e=new Promise((t,n)=>{let i=()=>{r.removeEventListener("complete",s),r.removeEventListener("error",o),r.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{n(r.error||new DOMException("AbortError","AbortError")),i()};r.addEventListener("complete",s),r.addEventListener("error",o),r.addEventListener("abort",o)});au.set(r,e)}var cu={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return au.get(r);if(e==="objectStoreNames")return r.objectStoreNames||Ep.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return dt(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function Tp(r){cu=r(cu)}function gw(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(io(this),e,...t);return Ep.set(n,e.sort?e.sort():[e]),dt(n)}:fw().includes(r)?function(...e){return r.apply(io(this),e),dt(Ip.get(this))}:function(...e){return dt(r.apply(io(this),e))}}function _w(r){return typeof r=="function"?gw(r):(r instanceof IDBTransaction&&mw(r),hw(r,dw())?new Proxy(r,cu):r)}function dt(r){if(r instanceof IDBRequest)return pw(r);if(ou.has(r))return ou.get(r);let e=_w(r);return e!==r&&(ou.set(r,e),uu.set(e,r)),e}var io=r=>uu.get(r);function Ap(r,e,{blocked:t,upgrade:n,blocking:i,terminated:s}={}){let o=indexedDB.open(r,e),c=dt(o);return n&&o.addEventListener("upgradeneeded",u=>{n(dt(o.result),u.oldVersion,u.newVersion,dt(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var yw=["get","getKey","getAll","getAllKeys","count"],vw=["put","add","delete","clear"],lu=new Map;function bp(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(lu.get(e))return lu.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,i=vw.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(i||yw.includes(t)))return;let s=async function(o,...c){let u=this.transaction(o,i?"readwrite":"readonly"),h=u.store;return n&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return lu.set(e,s),s}Tp(r=>({...r,get:(e,t,n)=>bp(e,t)||r.get(e,t,n),has:(e,t)=>!!bp(e,t)||r.has(e,t)}));var du=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(ww(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function ww(r){let e=r.getComponent();return e?.type==="VERSION"}var fu="@firebase/app",Sp="0.13.2";var Pt=new Gt("@firebase/app"),Iw="@firebase/app-compat",Ew="@firebase/analytics-compat",Tw="@firebase/analytics",bw="@firebase/app-check-compat",Aw="@firebase/app-check",Sw="@firebase/auth",Rw="@firebase/auth-compat",Pw="@firebase/database",Cw="@firebase/data-connect",kw="@firebase/database-compat",Dw="@firebase/functions",Nw="@firebase/functions-compat",Ow="@firebase/installations",xw="@firebase/installations-compat",Vw="@firebase/messaging",Lw="@firebase/messaging-compat",Mw="@firebase/performance",Fw="@firebase/performance-compat",Uw="@firebase/remote-config",qw="@firebase/remote-config-compat",$w="@firebase/storage",Bw="@firebase/storage-compat",jw="@firebase/firestore",zw="@firebase/ai",Gw="@firebase/firestore-compat",Ww="firebase",Kw="11.10.0";var pu="[DEFAULT]",Hw={[fu]:"fire-core",[Iw]:"fire-core-compat",[Tw]:"fire-analytics",[Ew]:"fire-analytics-compat",[Aw]:"fire-app-check",[bw]:"fire-app-check-compat",[Sw]:"fire-auth",[Rw]:"fire-auth-compat",[Pw]:"fire-rtdb",[Cw]:"fire-data-connect",[kw]:"fire-rtdb-compat",[Dw]:"fire-fn",[Nw]:"fire-fn-compat",[Ow]:"fire-iid",[xw]:"fire-iid-compat",[Vw]:"fire-fcm",[Lw]:"fire-fcm-compat",[Mw]:"fire-perf",[Fw]:"fire-perf-compat",[Uw]:"fire-rc",[qw]:"fire-rc-compat",[$w]:"fire-gcs",[Bw]:"fire-gcs-compat",[jw]:"fire-fst",[Gw]:"fire-fst-compat",[zw]:"fire-vertex","fire-js":"fire-js",[Ww]:"fire-js-all"};var so=new Map,Qw=new Map,mu=new Map;function Rp(r,e){try{r.container.addComponent(e)}catch(t){Pt.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Kt(r){let e=r.name;if(mu.has(e))return Pt.debug(`There were multiple attempts to register component ${e}.`),!1;mu.set(e,r);for(let t of so.values())Rp(t,r);for(let t of Qw.values())Rp(t,r);return!0}function Di(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Be(r){return r==null?!1:r.settings!==void 0}var Jw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Wt=new Rt("app","Firebase",Jw);var gu=class{constructor(e,t,n){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Xe("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Wt.create("app-deleted",{appName:this._name})}};var Ht=Kw;function vu(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n=Object.assign({name:pu,automaticDataCollectionEnabled:!0},e),i=n.name;if(typeof i!="string"||!i)throw Wt.create("bad-app-name",{appName:String(i)});if(t||(t=eu()),!t)throw Wt.create("no-options");let s=so.get(i);if(s){if(ht(t,s.options)&&ht(n,s.config))return s;throw Wt.create("duplicate-app",{appName:i})}let o=new ro(i);for(let u of mu.values())o.addComponent(u);let c=new gu(t,n,o);return so.set(i,c),c}function wu(r=pu){let e=so.get(r);if(!e&&r===pu&&eu())return vu();if(!e)throw Wt.create("no-app",{appName:r});return e}function it(r,e,t){var n;let i=(n=Hw[r])!==null&&n!==void 0?n:r;t&&(i+=`-${t}`);let s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Pt.warn(c.join(" "));return}Kt(new Xe(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var Yw="firebase-heartbeat-database",Xw=1,ki="firebase-heartbeat-store",hu=null;function Dp(){return hu||(hu=Ap(Yw,Xw,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(ki)}catch(t){console.warn(t)}}}}).catch(r=>{throw Wt.create("idb-open",{originalErrorMessage:r.message})})),hu}async function Zw(r){try{let t=(await Dp()).transaction(ki),n=await t.objectStore(ki).get(Np(r));return await t.done,n}catch(e){if(e instanceof Ge)Pt.warn(e.message);else{let t=Wt.create("idb-get",{originalErrorMessage:e?.message});Pt.warn(t.message)}}}async function Pp(r,e){try{let n=(await Dp()).transaction(ki,"readwrite");await n.objectStore(ki).put(e,Np(r)),await n.done}catch(t){if(t instanceof Ge)Pt.warn(t.message);else{let n=Wt.create("idb-set",{originalErrorMessage:t?.message});Pt.warn(n.message)}}}function Np(r){return`${r.name}!${r.options.appId}`}var eI=1024,tI=30,_u=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new yu(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Cp();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>tI){let o=rI(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(n){Pt.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Cp(),{heartbeatsToSend:n,unsentEntries:i}=nI(this._heartbeatsCache.heartbeats),s=Xc(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Pt.warn(t),""}}};function Cp(){return new Date().toISOString().substring(0,10)}function nI(r,e=eI){let t=[],n=r.slice();for(let i of r){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),kp(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),kp(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var yu=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return no()?gp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Zw(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Pp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Pp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function kp(r){return Xc(JSON.stringify({version:2,heartbeats:r})).length}function rI(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}function iI(r){Kt(new Xe("platform-logger",e=>new du(e),"PRIVATE")),Kt(new Xe("heartbeat",e=>new _u(e),"PRIVATE")),it(fu,Sp,r),it(fu,Sp,"esm2017"),it("fire-js","")}iI("");var sI="firebase",oI="11.10.0";it(sI,oI,"app");function oo(r,e){var t={};for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&e.indexOf(n)<0&&(t[n]=r[n]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,n=Object.getOwnPropertySymbols(r);i<n.length;i++)e.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(r,n[i])&&(t[n[i]]=r[n[i]]);return t}function Yp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Xp=Yp,Zp=new Rt("auth","Firebase",Yp());var po=new Gt("@firebase/auth");function aI(r,...e){po.logLevel<=X.WARN&&po.warn(`Auth (${Ht}): ${r}`,...e)}function co(r,...e){po.logLevel<=X.ERROR&&po.error(`Auth (${Ht}): ${r}`,...e)}function st(r,...e){throw Gu(r,...e)}function pt(r,...e){return Gu(r,...e)}function em(r,e,t){let n=Object.assign(Object.assign({},Xp()),{[e]:t});return new Rt("auth","Firebase",n).create(e,{appName:r.name})}function kt(r){return em(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Gu(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return Zp.create(r,...e)}function $(r,e,...t){if(!r)throw Gu(e,...t)}function ft(r){let e="INTERNAL ASSERTION FAILED: "+r;throw co(e),new Error(e)}function Dt(r,e){r||ft(e)}function Su(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.href)||""}function cI(){return Op()==="http:"||Op()==="https:"}function Op(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.protocol)||null}function uI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(cI()||fp()||"connection"in navigator)?navigator.onLine:!0}function lI(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}var Cn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Dt(t>e,"Short delay should be less than long delay!"),this.isMobile=lp()||pp()}get(){return uI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function Wu(r,e){Dt(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var mo=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ft("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ft("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ft("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var hI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var dI=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],fI=new Cn(3e4,6e4);function _e(r,e){return r.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:r.tenantId}):e}async function Re(r,e,t,n,i={}){return tm(r,i,async()=>{let s={},o={};n&&(e==="GET"?o=n:s={body:JSON.stringify(n)});let c=hr(Object.assign({key:r.config.apiKey},o)).slice(1),u=await r._getAdditionalHeaders();u["Content-Type"]="application/json",r.languageCode&&(u["X-Firebase-Locale"]=r.languageCode);let h=Object.assign({method:e,headers:u},s);return dp()||(h.referrerPolicy="no-referrer"),r.emulatorConfig&&zt(r.emulatorConfig.host)&&(h.credentials="include"),mo.fetch()(await nm(r,r.config.apiHost,t,c),h)})}async function tm(r,e,t){r._canInitEmulator=!1;let n=Object.assign(Object.assign({},hI),e);try{let i=new Ru(r),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw Oi(r,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let c=s.ok?o.errorMessage:o.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Oi(r,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw Oi(r,"email-already-in-use",o);if(u==="USER_DISABLED")throw Oi(r,"user-disabled",o);let f=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw em(r,f,h);st(r,f)}}catch(i){if(i instanceof Ge)throw i;st(r,"network-request-failed",{message:String(i)})}}async function Yt(r,e,t,n,i={}){let s=await Re(r,e,t,n,i);return"mfaPendingCredential"in s&&st(r,"multi-factor-auth-required",{_serverResponse:s}),s}async function nm(r,e,t,n){let i=`${e}${t}?${n}`,s=r,o=s.config.emulator?Wu(r.config,i):`${r.config.apiScheme}://${i}`;return dI.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function pI(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Ru=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(pt(this.auth,"network-request-failed")),fI.get())})}};function Oi(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let i=pt(r,e,n);return i.customData._tokenResponse=t,i}function xp(r){return r!==void 0&&r.enterprise!==void 0}var go=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return pI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function rm(r,e){return Re(r,"GET","/v2/recaptchaConfig",_e(r,e))}async function mI(r,e){return Re(r,"POST","/v1/accounts:delete",e)}async function _o(r,e){return Re(r,"POST","/v1/accounts:lookup",e)}function xi(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function im(r,e=!1){let t=fe(r),n=await t.getIdToken(e),i=Ku(n);$(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s?.sign_in_provider;return{claims:i,token:n,authTime:xi(Iu(i.auth_time)),issuedAtTime:xi(Iu(i.iat)),expirationTime:xi(Iu(i.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Iu(r){return Number(r)*1e3}function Ku(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return co("JWT malformed, contained fewer than 3 sections"),null;try{let i=Zs(t);return i?JSON.parse(i):(co("Failed to decode base64 JWT payload"),null)}catch(i){return co("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Vp(r){let e=Ku(r);return $(e,"internal-error"),$(typeof e.exp<"u","internal-error"),$(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Mi(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof Ge&&gI(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function gI({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}var Pu=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Fi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=xi(this.lastLoginAt),this.creationTime=xi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function yo(r){var e;let t=r.auth,n=await r.getIdToken(),i=await Mi(r,_o(t,{idToken:n}));$(i?.users.length,t,"internal-error");let s=i.users[0];r._notifyReloadListener(s);let o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?om(s.providerUserInfo):[],c=_I(r.providerData,o),u=r.isAnonymous,h=!(r.email&&s.passwordHash)&&!c?.length,f=u?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new Fi(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(r,m)}async function sm(r){let e=fe(r);await yo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function _I(r,e){return[...r.filter(n=>!e.some(i=>i.providerId===n.providerId)),...e]}function om(r){return r.map(e=>{var{providerId:t}=e,n=oo(e,["providerId"]);return{providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}})}async function yI(r,e){let t=await tm(r,{},async()=>{let n=hr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=r.config,o=await nm(r,i,"/v1/token",`key=${s}`),c=await r._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:n};return r.emulatorConfig&&zt(r.emulatorConfig.host)&&(u.credentials="include"),mo.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function vI(r,e){return Re(r,"POST","/v2/accounts:revokeToken",_e(r,e))}var Vi=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){$(e.idToken,"internal-error"),$(typeof e.idToken<"u","internal-error"),$(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Vp(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){$(e.length!==0,"internal-error");let t=Vp(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:($(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:i,expiresIn:s}=await yI(e,t);this.updateTokensAndExpiration(n,i,Number(s))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:i,expirationTime:s}=t,o=new r;return n&&($(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),i&&($(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&($(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return ft("not implemented")}};function Qt(r,e){$(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var Jt=class r{constructor(e){var{uid:t,auth:n,stsTokenManager:i}=e,s=oo(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Pu(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Fi(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Mi(this,this.stsTokenManager.getToken(this.auth,e));return $(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return im(this,e)}reload(){return sm(this)}_assign(e){this!==e&&($(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new r(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){$(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await yo(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Be(this.auth.app))return Promise.reject(kt(this.auth));let e=await this.getIdToken();return await Mi(this,mI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var n,i,s,o,c,u,h,f;let m=(n=t.displayName)!==null&&n!==void 0?n:void 0,_=(i=t.email)!==null&&i!==void 0?i:void 0,S=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,D=(o=t.photoURL)!==null&&o!==void 0?o:void 0,P=(c=t.tenantId)!==null&&c!==void 0?c:void 0,b=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,V=(h=t.createdAt)!==null&&h!==void 0?h:void 0,k=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:N,emailVerified:B,isAnonymous:H,providerData:F,stsTokenManager:w}=t;$(N&&w,e,"internal-error");let y=Vi.fromJSON(this.name,w);$(typeof N=="string",e,"internal-error"),Qt(m,e.name),Qt(_,e.name),$(typeof B=="boolean",e,"internal-error"),$(typeof H=="boolean",e,"internal-error"),Qt(S,e.name),Qt(D,e.name),Qt(P,e.name),Qt(b,e.name),Qt(V,e.name),Qt(k,e.name);let v=new r({uid:N,auth:e,email:_,emailVerified:B,displayName:m,isAnonymous:H,photoURL:D,phoneNumber:S,tenantId:P,stsTokenManager:y,createdAt:V,lastLoginAt:k});return F&&Array.isArray(F)&&(v.providerData=F.map(I=>Object.assign({},I))),b&&(v._redirectEventId=b),v}static async _fromIdTokenResponse(e,t,n=!1){let i=new Vi;i.updateFromServerResponse(t);let s=new r({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:n});return await yo(s),s}static async _fromGetAccountInfoResponse(e,t,n){let i=t.users[0];$(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?om(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!s?.length,c=new Vi;c.updateFromIdToken(n);let u=new r({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Fi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,h),u}};var Lp=new Map;function Ct(r){Dt(r instanceof Function,"Expected a class definition");let e=Lp.get(r);return e?(Dt(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,Lp.set(r,e),e)}var vo=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};vo.type="NONE";var Cu=vo;function uo(r,e,t){return`firebase:${r}:${e}:${t}`}var wo=class r{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:s}=this.auth;this.fullUserKey=uo(this.userKey,i.apiKey,s),this.fullPersistenceKey=uo("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await _o(this.auth,{idToken:e}).catch(()=>{});return t?Jt._fromGetAccountInfoResponse(this.auth,t,e):null}return Jt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new r(Ct(Cu),e,n);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||Ct(Cu),o=uo(n,e.config.apiKey,e.name),c=null;for(let h of t)try{let f=await h._get(o);if(f){let m;if(typeof f=="string"){let _=await _o(e,{idToken:f}).catch(()=>{});if(!_)break;m=await Jt._fromGetAccountInfoResponse(e,_,f)}else m=Jt._fromJSON(e,f);h!==s&&(c=m),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new r(s,e,n):(s=u[0],c&&await s._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(o)}catch{}})),new r(s,e,n))}};function Mp(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(lm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(am(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(dm(e))return"Blackberry";if(fm(e))return"Webos";if(cm(e))return"Safari";if((e.includes("chrome/")||um(e))&&!e.includes("edge/"))return"Chrome";if(hm(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function am(r=pe()){return/firefox\//i.test(r)}function cm(r=pe()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function um(r=pe()){return/crios\//i.test(r)}function lm(r=pe()){return/iemobile/i.test(r)}function hm(r=pe()){return/android/i.test(r)}function dm(r=pe()){return/blackberry/i.test(r)}function fm(r=pe()){return/webos/i.test(r)}function Hu(r=pe()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function wI(r=pe()){var e;return Hu(r)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function II(){return mp()&&document.documentMode===10}function pm(r=pe()){return Hu(r)||hm(r)||fm(r)||dm(r)||/windows phone/i.test(r)||lm(r)}function mm(r,e=[]){let t;switch(r){case"Browser":t=Mp(pe());break;case"Worker":t=`${Mp(pe())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ht}/${n}`}var ku=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=s=>new Promise((o,c)=>{try{let u=e(s);o(u)}catch(u){c(u)}});n.onAbort=t,this.queue.push(n);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};async function EI(r,e={}){return Re(r,"GET","/v2/passwordPolicy",_e(r,e))}var TI=6,Du=class{constructor(e){var t,n,i,s;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:TI,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(n=e.allowedNonAlphanumericCharacters)===null||n===void 0?void 0:n.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,n,i,s,o,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(n=u.meetsMaxPasswordLength)!==null&&n!==void 0?n:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let i=0;i<e.length;i++)n=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var Nu=class{constructor(e,t,n,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Io(this),this.idTokenSubscription=new Io(this),this.beforeStateQueue=new ku(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Zp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Ct(t)),this._initializationPromise=this.queue(async()=>{var n,i,s;if(!this._deleted&&(this.persistenceManager=await wo.create(this,e),(n=this._resolvePersistenceManagerAvailable)===null||n===void 0||n.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await _o(this,{idToken:e}),n=await Jt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Be(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let n=await this.assertedPersistence.getCurrentUser(),i=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i?._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&u?.user&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return $(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await yo(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=lI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Be(this.app))return Promise.reject(kt(this));let t=e?fe(e):null;return t&&$(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&$(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Be(this.app)?Promise.reject(kt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Be(this.app)?Promise.reject(kt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ct(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await EI(this),t=new Du(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Rt("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await vI(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Ct(e)||this._popupRedirectResolver;$(t,this,"argument-error"),this.redirectPersistenceManager=await wo.create(this,[Ct(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let n=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==n&&(this.lastNotifiedUid=n,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if($(c,this,"internal-error"),c.then(()=>{o||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,n,i);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return $(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=mm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let n=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());n&&(t["X-Firebase-Client"]=n);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Be(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&aI(`Error while retrieving App Check token: ${t.error}`),t?.token}};function gt(r){return fe(r)}var Io=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=yp(t=>this.observer=t)}get next(){return $(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Uo={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function bI(r){Uo=r}function gm(r){return Uo.loadJS(r)}function AI(){return Uo.recaptchaEnterpriseScript}function SI(){return Uo.gapiScript}function _m(r){return`__${r}${Math.floor(Math.random()*1e6)}`}var Ou=class{constructor(){this.enterprise=new xu}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},xu=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var RI="recaptcha-enterprise",Li="NO_RECAPTCHA",Eo=class{constructor(e){this.type=RI,this.auth=gt(e)}async verify(e="verify",t=!1){async function n(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,c)=>{rm(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new go(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,o(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,o,c){let u=window.grecaptcha;xp(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{o(h)}).catch(()=>{o(Li)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Ou().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{n(this.auth).then(c=>{if(!t&&xp(window.grecaptcha))i(c,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=AI();u.length!==0&&(u+=c),gm(u).then(()=>{i(c,s,o)}).catch(h=>{o(h)})}}).catch(c=>{o(c)})})}};async function Ni(r,e,t,n=!1,i=!1){let s=new Eo(r),o;if(i)o=Li;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return n?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Pn(r,e,t,n,i){var s,o;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=r._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await Ni(r,e,t,t==="getOobCode");return n(r,c)}else return n(r,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await Ni(r,e,t,t==="getOobCode");return n(r,u)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((o=r._getRecaptchaConfig())===null||o===void 0)&&o.isProviderEnabled("PHONE_PROVIDER")){let c=await Ni(r,e,t);return n(r,c).catch(async u=>{var h;if(((h=r._getRecaptchaConfig())===null||h===void 0?void 0:h.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let f=await Ni(r,e,t,!1,!0);return n(r,f)}return Promise.reject(u)})}else{let c=await Ni(r,e,t,!1,!0);return n(r,c)}else return Promise.reject(i+" provider is not supported.")}async function PI(r){let e=gt(r),t=await rm(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new go(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Eo(e).verify()}function ym(r,e){let t=Di(r,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(ht(s,e??{}))return i;st(i,"already-initialized")}return t.initialize({options:e})}function CI(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Ct);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function vm(r,e,t){let n=gt(r);$(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let i=!!t?.disableWarnings,s=wm(e),{host:o,port:c}=kI(e),u=c===null?"":`:${c}`,h={url:`${s}//${o}${u}/`},f=Object.freeze({host:o,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!n._canInitEmulator){$(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),$(ht(h,n.config.emulator)&&ht(f,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=h,n.emulatorConfig=f,n.settings.appVerificationDisabledForTesting=!0,zt(o)?(to(`${s}//${o}${u}`),nu("Auth",!0)):i||DI()}function wm(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function kI(r){let e=wm(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(n);if(i){let s=i[1];return{host:s,port:Fp(n.substr(s.length+1))}}else{let[s,o]=n.split(":");return{host:s,port:Fp(o)}}}function Fp(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function DI(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}var kn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return ft("not implemented")}_getIdTokenResponse(e){return ft("not implemented")}_linkToIdToken(e,t){return ft("not implemented")}_getReauthenticationResolver(e){return ft("not implemented")}};async function NI(r,e){return Re(r,"POST","/v1/accounts:signUp",e)}async function OI(r,e){return Yt(r,"POST","/v1/accounts:signInWithPassword",_e(r,e))}async function Im(r,e){return Re(r,"POST","/v1/accounts:sendOobCode",_e(r,e))}async function xI(r,e){return Im(r,e)}async function VI(r,e){return Im(r,e)}async function LI(r,e){return Yt(r,"POST","/v1/accounts:signInWithEmailLink",_e(r,e))}async function MI(r,e){return Yt(r,"POST","/v1/accounts:signInWithEmailLink",_e(r,e))}var Ui=class r extends kn{constructor(e,t,n,i=null){super("password",n),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Pn(e,t,"signInWithPassword",OI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return LI(e,{email:this._email,oobCode:this._password});default:st(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Pn(e,n,"signUpPassword",NI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return MI(e,{idToken:t,email:this._email,oobCode:this._password});default:st(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function pr(r,e){return Yt(r,"POST","/v1/accounts:signInWithIdp",_e(r,e))}var FI="http://localhost",Dn=class r extends kn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):st("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:i}=t,s=oo(t,["providerId","signInMethod"]);if(!n||!i)return null;let o=new r(n,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return pr(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,pr(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,pr(e,t)}buildRequest(){let e={requestUri:FI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=hr(t)}return e}};async function Up(r,e){return Re(r,"POST","/v1/accounts:sendVerificationCode",_e(r,e))}async function UI(r,e){return Yt(r,"POST","/v1/accounts:signInWithPhoneNumber",_e(r,e))}async function qI(r,e){let t=await Yt(r,"POST","/v1/accounts:signInWithPhoneNumber",_e(r,e));if(t.temporaryProof)throw Oi(r,"account-exists-with-different-credential",t);return t}var $I={USER_NOT_FOUND:"user-not-found"};async function BI(r,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return Yt(r,"POST","/v1/accounts:signInWithPhoneNumber",_e(r,t),$I)}var qi=class r extends kn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return UI(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return qI(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return BI(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:i,temporaryProof:s}=e;return!n&&!t&&!i&&!s?null:new r({verificationId:t,verificationCode:n,phoneNumber:i,temporaryProof:s})}};function jI(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function zI(r){let e=dr(fr(r)).link,t=e?dr(fr(e)).deep_link_id:null,n=dr(fr(r)).deep_link_id;return(n?dr(fr(n)).link:null)||n||t||e||r}var To=class r{constructor(e){var t,n,i,s,o,c;let u=dr(fr(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(n=u.oobCode)!==null&&n!==void 0?n:null,m=jI((i=u.mode)!==null&&i!==void 0?i:null);$(h&&f&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=f,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=zI(e);try{return new r(t)}catch{return null}}};var Nn=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Ui._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=To.parseLink(t);return $(n,"argument-error"),Ui._fromEmailAndCode(e,n.code,n.tenantId)}};Nn.PROVIDER_ID="password";Nn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Nn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var bo=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var On=class extends bo{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var $i=class r extends On{constructor(){super("facebook.com")}static credential(e){return Dn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};$i.FACEBOOK_SIGN_IN_METHOD="facebook.com";$i.PROVIDER_ID="facebook.com";var Bi=class r extends On{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Dn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Bi.GOOGLE_SIGN_IN_METHOD="google.com";Bi.PROVIDER_ID="google.com";var ji=class r extends On{constructor(){super("github.com")}static credential(e){return Dn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};ji.GITHUB_SIGN_IN_METHOD="github.com";ji.PROVIDER_ID="github.com";var zi=class r extends On{constructor(){super("twitter.com")}static credential(e,t){return Dn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};zi.TWITTER_SIGN_IN_METHOD="twitter.com";zi.PROVIDER_ID="twitter.com";async function GI(r,e){return Yt(r,"POST","/v1/accounts:signUp",_e(r,e))}var mr=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,i=!1){let s=await Jt._fromIdTokenResponse(e,n,i),o=qp(n);return new r({user:s,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let i=qp(n);return new r({user:e,providerId:i,_tokenResponse:n,operationType:t})}};function qp(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}var Vu=class r extends Ge{constructor(e,t,n,i){var s;super(t.code,t.message),this.operationType=n,this.user=i,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,i){return new r(e,t,n,i)}};function Em(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Vu._fromErrorAndOperation(r,s,e,n):s})}async function WI(r,e,t=!1){let n=await Mi(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return mr._forOperation(r,"link",n)}async function KI(r,e,t=!1){let{auth:n}=r;if(Be(n.app))return Promise.reject(kt(n));let i="reauthenticate";try{let s=await Mi(r,Em(n,i,e,r),t);$(s.idToken,n,"internal-error");let o=Ku(s.idToken);$(o,n,"internal-error");let{sub:c}=o;return $(r.uid===c,n,"user-mismatch"),mr._forOperation(r,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&st(n,"user-mismatch"),s}}async function Tm(r,e,t=!1){if(Be(r.app))return Promise.reject(kt(r));let n="signIn",i=await Em(r,n,e),s=await mr._fromIdTokenResponse(r,n,i);return t||await r._updateCurrentUser(s.user),s}async function bm(r,e){return Tm(gt(r),e)}function Am(r,e,t){var n;$(((n=t.url)===null||n===void 0?void 0:n.length)>0,r,"invalid-continue-uri"),$(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,r,"invalid-dynamic-link-domain"),$(typeof t.linkDomain>"u"||t.linkDomain.length>0,r,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&($(t.iOS.bundleId.length>0,r,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&($(t.android.packageName.length>0,r,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}async function Sm(r){let e=gt(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Qu(r,e,t){let n=gt(r),i={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&Am(n,i,t),await Pn(n,i,"getOobCode",VI,"EMAIL_PASSWORD_PROVIDER")}async function Ju(r,e,t){if(Be(r.app))return Promise.reject(kt(r));let n=gt(r),o=await Pn(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",GI,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&Sm(r),u}),c=await mr._fromIdTokenResponse(n,"signIn",o);return await n._updateCurrentUser(c.user),c}function Yu(r,e,t){return Be(r.app)?Promise.reject(kt(r)):bm(fe(r),Nn.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&Sm(r),n})}async function Xu(r,e){let t=fe(r),i={requestType:"VERIFY_EMAIL",idToken:await r.getIdToken()};e&&Am(t.auth,i,e);let{email:s}=await xI(t.auth,i);s!==r.email&&await r.reload()}function Rm(r,e,t,n){return fe(r).onIdTokenChanged(e,t,n)}function Pm(r,e,t){return fe(r).beforeAuthStateChanged(e,t)}function Zu(r,e,t,n){return fe(r).onAuthStateChanged(e,t,n)}function el(r){return fe(r).signOut()}function $p(r,e){return Re(r,"POST","/v2/accounts/mfaEnrollment:start",_e(r,e))}function HI(r,e){return Re(r,"POST","/v2/accounts/mfaEnrollment:finalize",_e(r,e))}function QI(r,e){return Re(r,"POST","/v2/accounts/mfaEnrollment:start",_e(r,e))}function JI(r,e){return Re(r,"POST","/v2/accounts/mfaEnrollment:finalize",_e(r,e))}var Ao="__sak";var So=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Ao,"1"),this.storage.removeItem(Ao),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var YI=1e3,XI=10,Ro=class extends So{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=pm(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),i=this.localCache[t];n!==i&&e(t,i,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let n=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},s=this.storage.getItem(n);II()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,XI):i()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let i of Array.from(n))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},YI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ro.type="LOCAL";var Cm=Ro;var ZI=1e3;function Eu(r){var e,t;let n=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${n}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Tu(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var Lu=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Tu(e);if(window.cookieStore){let n=await window.cookieStore.get(t);return n?.value}return Eu(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=Tu(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=Tu(e);if(window.cookieStore){let c=h=>{let f=h.changed.find(_=>_.name===n);f&&t(f.value),h.deleted.find(_=>_.name===n)&&t(null)},u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=Eu(n),s=setInterval(()=>{let c=Eu(n);c!==i&&(t(c),i=c)},ZI),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};Lu.type="COOKIE";var Po=class extends So{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Po.type="SESSION";var tl=Po;function eE(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Co=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:i});let c=Array.from(o).map(async h=>h(t.origin,s)),u=await eE(c);t.ports[0].postMessage({status:"done",eventId:n,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Co.receivers=[];function nl(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}var Mu=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((c,u)=>{let h=nl("",20);i.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},n);o={messageChannel:i,onMessage(m){let _=m;if(_.data.eventId===h)switch(_.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(_.data.response);break;default:clearTimeout(f),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function mt(){return window}function tE(r){mt().location.href=r}function km(){return typeof mt().WorkerGlobalScope<"u"&&typeof mt().importScripts=="function"}async function nE(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function rE(){var r;return((r=navigator?.serviceWorker)===null||r===void 0?void 0:r.controller)||null}function iE(){return km()?self:null}var Dm="firebaseLocalStorageDb",sE=1,ko="firebaseLocalStorage",Nm="fbase_key",xn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function qo(r,e){return r.transaction([ko],e?"readwrite":"readonly").objectStore(ko)}function oE(){let r=indexedDB.deleteDatabase(Dm);return new xn(r).toPromise()}function Fu(){let r=indexedDB.open(Dm,sE);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{let n=r.result;try{n.createObjectStore(ko,{keyPath:Nm})}catch(i){t(i)}}),r.addEventListener("success",async()=>{let n=r.result;n.objectStoreNames.contains(ko)?e(n):(n.close(),await oE(),e(await Fu()))})})}async function Bp(r,e,t){let n=qo(r,!0).put({[Nm]:e,value:t});return new xn(n).toPromise()}async function aE(r,e){let t=qo(r,!1).get(e),n=await new xn(t).toPromise();return n===void 0?null:n.value}function jp(r,e){let t=qo(r,!0).delete(e);return new xn(t).toPromise()}var cE=800,uE=3,Do=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Fu(),this.db)}async _withRetries(e){let t=0;for(;;)try{let n=await this._openDb();return await e(n)}catch(n){if(t++>uE)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return km()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Co._getInstance(iE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await nE(),!this.activeServiceWorker)return;this.sender=new Mu(this.activeServiceWorker);let n=await this.sender._send("ping",{},800);n&&!((e=n[0])===null||e===void 0)&&e.fulfilled&&!((t=n[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||rE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Fu();return await Bp(e,Ao,"1"),await jp(e,Ao),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>Bp(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(n=>aE(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>jp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=qo(i,!1).getAll();return new xn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],n=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)n.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!n.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let i of Array.from(n))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),cE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Do.type="LOCAL";var Om=Do;function zp(r,e){return Re(r,"POST","/v2/accounts/mfaSignIn:start",_e(r,e))}function lE(r,e){return Re(r,"POST","/v2/accounts/mfaSignIn:finalize",_e(r,e))}function hE(r,e){return Re(r,"POST","/v2/accounts/mfaSignIn:finalize",_e(r,e))}var XA=_m("rcb"),ZA=new Cn(3e4,6e4);var lo="recaptcha";async function dE(r,e,t){var n;if(!r._getRecaptchaConfig())try{await PI(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){$(s.type==="enroll",r,"internal-error");let o={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Pn(r,o,"mfaSmsEnrollment",async(f,m)=>{if(m.phoneEnrollmentInfo.captchaResponse===Li){$(t?.type===lo,f,"argument-error");let _=await bu(f,m,t);return $p(f,_)}return $p(f,m)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneSessionInfo.sessionInfo}else{$(s.type==="signin",r,"internal-error");let o=((n=i.multiFactorHint)===null||n===void 0?void 0:n.uid)||i.multiFactorUid;$(o,r,"missing-multi-factor-info");let c={mfaPendingCredential:s.credential,mfaEnrollmentId:o,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Pn(r,c,"mfaSmsSignIn",async(m,_)=>{if(_.phoneSignInInfo.captchaResponse===Li){$(t?.type===lo,m,"argument-error");let S=await bu(m,_,t);return zp(m,S)}return zp(m,_)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Pn(r,s,"sendVerificationCode",async(h,f)=>{if(f.captchaResponse===Li){$(t?.type===lo,h,"argument-error");let m=await bu(h,f,t);return Up(h,m)}return Up(h,f)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).sessionInfo}}finally{t?._reset()}}async function bu(r,e,t){$(t.type===lo,r,"argument-error");let n=await t.verify();$(typeof n=="string",r,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,o=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:n,captchaResponse:o,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,o=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:s,clientType:o,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:n}),i}var Gi=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=gt(e)}verifyPhoneNumber(e,t){return dE(this.auth,e,fe(t))}static credential(e,t){return qi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?qi._fromTokenResponse(t,n):null}};Gi.PROVIDER_ID="phone";Gi.PHONE_SIGN_IN_METHOD="phone";function fE(r,e){return e?Ct(e):($(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}var Wi=class extends kn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return pr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return pr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return pr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function pE(r){return Tm(r.auth,new Wi(r),r.bypassAuthState)}function mE(r){let{auth:e,user:t}=r;return $(t,e,"internal-error"),KI(t,new Wi(r),r.bypassAuthState)}async function gE(r){let{auth:e,user:t}=r;return $(t,e,"internal-error"),WI(t,new Wi(r),r.bypassAuthState)}var No=class{constructor(e,t,n,i,s=!1){this.auth=e,this.resolver=n,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:n,postBody:i,tenantId:s,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:n,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return pE;case"linkViaPopup":case"linkViaRedirect":return gE;case"reauthViaPopup":case"reauthViaRedirect":return mE;default:st(this.auth,"internal-error")}}resolve(e){Dt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Dt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var _E=new Cn(2e3,1e4);var Uu=class r extends No{constructor(e,t,n,i,s){super(e,t,i,s),this.provider=n,this.authWindow=null,this.pollId=null,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return $(e,this.auth,"internal-error"),e}async onExecution(){Dt(this.filter.length===1,"Popup operations only handle one event");let e=nl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(pt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(pt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,r.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,n;if(!((n=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||n===void 0)&&n.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(pt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,_E.get())};e()}};Uu.currentPopupAction=null;var yE="pendingRedirect",ho=new Map,qu=class extends No{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=ho.get(this.auth._key());if(!e){try{let n=await vE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}ho.set(this.auth._key(),e)}return this.bypassAuthState||ho.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function vE(r,e){let t=EE(e),n=IE(r);if(!await n._isAvailable())return!1;let i=await n._get(t)==="true";return await n._remove(t),i}function wE(r,e){ho.set(r._key(),e)}function IE(r){return Ct(r._redirectPersistence)}function EE(r){return uo(yE,r.config.apiKey,r.name)}async function TE(r,e,t=!1){if(Be(r.app))return Promise.reject(kt(r));let n=gt(r),i=fE(n,e),o=await new qu(n,i,t).execute();return o&&!t&&(delete o.user._redirectEventId,await n._persistUserIfCurrent(o.user),await n._setRedirectUser(null,e)),o}var bE=10*60*1e3,$u=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!AE(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var n;if(e.error&&!xm(e)){let i=((n=e.error.code)===null||n===void 0?void 0:n.split("auth/")[1])||"internal-error";t.onError(pt(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=bE&&this.cachedEventUids.clear(),this.cachedEventUids.has(Gp(e))}saveEventToCache(e){this.cachedEventUids.add(Gp(e)),this.lastProcessedEventTime=Date.now()}};function Gp(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function xm({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function AE(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return xm(r);default:return!1}}async function SE(r,e={}){return Re(r,"GET","/v1/projects",e)}var RE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,PE=/^https?/;async function CE(r){if(r.config.emulator)return;let{authorizedDomains:e}=await SE(r);for(let t of e)try{if(kE(t))return}catch{}st(r,"unauthorized-domain")}function kE(r){let e=Su(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let o=new URL(r);return o.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===n}if(!PE.test(t))return!1;if(RE.test(r))return n===r;let i=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(n)}var DE=new Cn(3e4,6e4);function Wp(){let r=mt().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function NE(r){return new Promise((e,t)=>{var n,i,s;function o(){Wp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Wp(),t(pt(r,"network-request-failed"))},timeout:DE.get()})}if(!((i=(n=mt().gapi)===null||n===void 0?void 0:n.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=mt().gapi)===null||s===void 0)&&s.load)o();else{let c=_m("iframefcb");return mt()[c]=()=>{gapi.load?o():t(pt(r,"network-request-failed"))},gm(`${SI()}?onload=${c}`).catch(u=>t(u))}}).catch(e=>{throw fo=null,e})}var fo=null;function OE(r){return fo=fo||NE(r),fo}var xE=new Cn(5e3,15e3),VE="__/auth/iframe",LE="emulator/auth/iframe",ME={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},FE=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function UE(r){let e=r.config;$(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?Wu(e,LE):`https://${r.config.authDomain}/${VE}`,n={apiKey:e.apiKey,appName:r.name,v:Ht},i=FE.get(r.config.apiHost);i&&(n.eid=i);let s=r._getFrameworks();return s.length&&(n.fw=s.join(",")),`${t}?${hr(n).slice(1)}`}async function qE(r){let e=await OE(r),t=mt().gapi;return $(t,r,"internal-error"),e.open({where:document.body,url:UE(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:ME,dontclear:!0},n=>new Promise(async(i,s)=>{await n.restyle({setHideOnLeave:!1});let o=pt(r,"network-request-failed"),c=mt().setTimeout(()=>{s(o)},xE.get());function u(){mt().clearTimeout(c),i(n)}n.ping(u).then(u,()=>{s(o)})}))}var $E={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},BE=500,jE=600,zE="_blank",GE="http://localhost",Oo=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function WE(r,e,t,n=BE,i=jE){let s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-n)/2,0).toString(),c="",u=Object.assign(Object.assign({},$E),{width:n.toString(),height:i.toString(),top:s,left:o}),h=pe().toLowerCase();t&&(c=um(h)?zE:t),am(h)&&(e=e||GE,u.scrollbars="yes");let f=Object.entries(u).reduce((_,[S,D])=>`${_}${S}=${D},`,"");if(wI(h)&&c!=="_self")return KE(e||"",c),new Oo(null);let m=window.open(e||"",c,f);$(m,r,"popup-blocked");try{m.focus()}catch{}return new Oo(m)}function KE(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}var HE="__/auth/handler",QE="emulator/auth/handler",JE=encodeURIComponent("fac");async function Kp(r,e,t,n,i,s){$(r.config.authDomain,r,"auth-domain-config-required"),$(r.config.apiKey,r,"invalid-api-key");let o={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Ht,eventId:i};if(e instanceof bo){e.setDefaultLanguage(r.languageCode),o.providerId=e.providerId||"",_p(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(let[f,m]of Object.entries(s||{}))o[f]=m}if(e instanceof On){let f=e.getScopes().filter(m=>m!=="");f.length>0&&(o.scopes=f.join(","))}r.tenantId&&(o.tid=r.tenantId);let c=o;for(let f of Object.keys(c))c[f]===void 0&&delete c[f];let u=await r._getAppCheckToken(),h=u?`#${JE}=${encodeURIComponent(u)}`:"";return`${YE(r)}?${hr(c).slice(1)}${h}`}function YE({config:r}){return r.emulator?Wu(r,QE):`https://${r.authDomain}/${HE}`}var Au="webStorageSupport",Bu=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=tl,this._completeRedirectFn=TE,this._overrideRedirectResult=wE}async _openPopup(e,t,n,i){var s;Dt((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");let o=await Kp(e,t,n,Su(),i);return WE(e,o,nl())}async _openRedirect(e,t,n,i){await this._originValidation(e);let s=await Kp(e,t,n,Su(),i);return tE(s),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(Dt(s,"If manager is not set, promise should be"),s)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await qE(e),n=new $u(e);return t.register("authEvent",i=>($(i?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Au,{type:Au},i=>{var s;let o=(s=i?.[0])===null||s===void 0?void 0:s[Au];o!==void 0&&t(!!o),st(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=CE(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return pm()||cm()||Hu()}},Vm=Bu,xo=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return ft("unexpected MultiFactorSessionType")}}},ju=class r extends xo{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return HI(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return lE(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Vo=class{constructor(){}static assertion(e){return ju._fromCredential(e)}};Vo.FACTOR_ID="phone";var Lo=class{static assertionForEnrollment(e,t){return Mo._fromSecret(e,t)}static assertionForSignIn(e,t){return Mo._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let n=e;$(typeof((t=n.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await QI(n.user.auth,{idToken:n.credential,totpEnrollmentInfo:{}});return Fo._fromStartTotpMfaEnrollmentResponse(i,n.user.auth)}};Lo.FACTOR_ID="totp";var Mo=class r extends xo{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return $(typeof this.secret<"u",e,"argument-error"),JI(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){$(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return hE(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Fo=class r{constructor(e,t,n,i,s,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var n;let i=!1;return(ao(e)||ao(t))&&(i=!0),i&&(ao(e)&&(e=((n=this.auth.currentUser)===null||n===void 0?void 0:n.email)||"unknownuser"),ao(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ao(r){return typeof r>"u"||r?.length===0}var Hp="@firebase/auth",Qp="1.10.8";var zu=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){$(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function XE(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function ZE(r){Kt(new Xe("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=n.options;$(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:o,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:mm(r)},h=new Nu(n,i,s,u);return CI(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Kt(new Xe("auth-internal",e=>{let t=gt(e.getProvider("auth").getImmediate());return(n=>new zu(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),it(Hp,Qp,XE(r)),it(Hp,Qp,"esm2017")}var eT=5*60,tT=tu("authIdTokenMaxAge")||eT,Jp=null,nT=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>tT)return;let i=t?.token;Jp!==i&&(Jp=i,await fetch(r,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function rl(r=wu()){let e=Di(r,"auth");if(e.isInitialized())return e.getImmediate();let t=ym(r,{popupRedirectResolver:Vm,persistence:[Om,Cm,tl]}),n=tu("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let s=new URL(n,location.origin);if(location.origin===s.origin){let o=nT(s.toString());Pm(t,o,()=>o(t.currentUser)),Rm(t,c=>o(c))}}let i=up("auth");return i&&vm(t,`http://${i}`),t}function rT(){var r,e;return(e=(r=document.getElementsByTagName("head"))===null||r===void 0?void 0:r[0])!==null&&e!==void 0?e:document}bI({loadJS(r){return new Promise((e,t)=>{let n=document.createElement("script");n.setAttribute("src",r),n.onload=e,n.onerror=i=>{let s=pt("internal-error");s.customData=i,t(s)},n.type="text/javascript",n.charset="UTF-8",rT().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});ZE("Browser");var Lm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Mm={};var Nt,il;(function(){var r;function e(w,y){function v(){}v.prototype=y.prototype,w.D=y.prototype,w.prototype=new v,w.prototype.constructor=w,w.C=function(I,E,A){for(var g=Array(arguments.length-2),J=2;J<arguments.length;J++)g[J-2]=arguments[J];return y.prototype[E].apply(I,g)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(n,t),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(w,y,v){v||(v=0);var I=Array(16);if(typeof y=="string")for(var E=0;16>E;++E)I[E]=y.charCodeAt(v++)|y.charCodeAt(v++)<<8|y.charCodeAt(v++)<<16|y.charCodeAt(v++)<<24;else for(E=0;16>E;++E)I[E]=y[v++]|y[v++]<<8|y[v++]<<16|y[v++]<<24;y=w.g[0],v=w.g[1],E=w.g[2];var A=w.g[3],g=y+(A^v&(E^A))+I[0]+3614090360&4294967295;y=v+(g<<7&4294967295|g>>>25),g=A+(E^y&(v^E))+I[1]+3905402710&4294967295,A=y+(g<<12&4294967295|g>>>20),g=E+(v^A&(y^v))+I[2]+606105819&4294967295,E=A+(g<<17&4294967295|g>>>15),g=v+(y^E&(A^y))+I[3]+3250441966&4294967295,v=E+(g<<22&4294967295|g>>>10),g=y+(A^v&(E^A))+I[4]+4118548399&4294967295,y=v+(g<<7&4294967295|g>>>25),g=A+(E^y&(v^E))+I[5]+1200080426&4294967295,A=y+(g<<12&4294967295|g>>>20),g=E+(v^A&(y^v))+I[6]+2821735955&4294967295,E=A+(g<<17&4294967295|g>>>15),g=v+(y^E&(A^y))+I[7]+4249261313&4294967295,v=E+(g<<22&4294967295|g>>>10),g=y+(A^v&(E^A))+I[8]+1770035416&4294967295,y=v+(g<<7&4294967295|g>>>25),g=A+(E^y&(v^E))+I[9]+2336552879&4294967295,A=y+(g<<12&4294967295|g>>>20),g=E+(v^A&(y^v))+I[10]+4294925233&4294967295,E=A+(g<<17&4294967295|g>>>15),g=v+(y^E&(A^y))+I[11]+2304563134&4294967295,v=E+(g<<22&4294967295|g>>>10),g=y+(A^v&(E^A))+I[12]+1804603682&4294967295,y=v+(g<<7&4294967295|g>>>25),g=A+(E^y&(v^E))+I[13]+4254626195&4294967295,A=y+(g<<12&4294967295|g>>>20),g=E+(v^A&(y^v))+I[14]+2792965006&4294967295,E=A+(g<<17&4294967295|g>>>15),g=v+(y^E&(A^y))+I[15]+1236535329&4294967295,v=E+(g<<22&4294967295|g>>>10),g=y+(E^A&(v^E))+I[1]+4129170786&4294967295,y=v+(g<<5&4294967295|g>>>27),g=A+(v^E&(y^v))+I[6]+3225465664&4294967295,A=y+(g<<9&4294967295|g>>>23),g=E+(y^v&(A^y))+I[11]+643717713&4294967295,E=A+(g<<14&4294967295|g>>>18),g=v+(A^y&(E^A))+I[0]+3921069994&4294967295,v=E+(g<<20&4294967295|g>>>12),g=y+(E^A&(v^E))+I[5]+3593408605&4294967295,y=v+(g<<5&4294967295|g>>>27),g=A+(v^E&(y^v))+I[10]+38016083&4294967295,A=y+(g<<9&4294967295|g>>>23),g=E+(y^v&(A^y))+I[15]+3634488961&4294967295,E=A+(g<<14&4294967295|g>>>18),g=v+(A^y&(E^A))+I[4]+3889429448&4294967295,v=E+(g<<20&4294967295|g>>>12),g=y+(E^A&(v^E))+I[9]+568446438&4294967295,y=v+(g<<5&4294967295|g>>>27),g=A+(v^E&(y^v))+I[14]+3275163606&4294967295,A=y+(g<<9&4294967295|g>>>23),g=E+(y^v&(A^y))+I[3]+4107603335&4294967295,E=A+(g<<14&4294967295|g>>>18),g=v+(A^y&(E^A))+I[8]+1163531501&4294967295,v=E+(g<<20&4294967295|g>>>12),g=y+(E^A&(v^E))+I[13]+2850285829&4294967295,y=v+(g<<5&4294967295|g>>>27),g=A+(v^E&(y^v))+I[2]+4243563512&4294967295,A=y+(g<<9&4294967295|g>>>23),g=E+(y^v&(A^y))+I[7]+1735328473&4294967295,E=A+(g<<14&4294967295|g>>>18),g=v+(A^y&(E^A))+I[12]+2368359562&4294967295,v=E+(g<<20&4294967295|g>>>12),g=y+(v^E^A)+I[5]+4294588738&4294967295,y=v+(g<<4&4294967295|g>>>28),g=A+(y^v^E)+I[8]+2272392833&4294967295,A=y+(g<<11&4294967295|g>>>21),g=E+(A^y^v)+I[11]+1839030562&4294967295,E=A+(g<<16&4294967295|g>>>16),g=v+(E^A^y)+I[14]+4259657740&4294967295,v=E+(g<<23&4294967295|g>>>9),g=y+(v^E^A)+I[1]+2763975236&4294967295,y=v+(g<<4&4294967295|g>>>28),g=A+(y^v^E)+I[4]+1272893353&4294967295,A=y+(g<<11&4294967295|g>>>21),g=E+(A^y^v)+I[7]+4139469664&4294967295,E=A+(g<<16&4294967295|g>>>16),g=v+(E^A^y)+I[10]+3200236656&4294967295,v=E+(g<<23&4294967295|g>>>9),g=y+(v^E^A)+I[13]+681279174&4294967295,y=v+(g<<4&4294967295|g>>>28),g=A+(y^v^E)+I[0]+3936430074&4294967295,A=y+(g<<11&4294967295|g>>>21),g=E+(A^y^v)+I[3]+3572445317&4294967295,E=A+(g<<16&4294967295|g>>>16),g=v+(E^A^y)+I[6]+76029189&4294967295,v=E+(g<<23&4294967295|g>>>9),g=y+(v^E^A)+I[9]+3654602809&4294967295,y=v+(g<<4&4294967295|g>>>28),g=A+(y^v^E)+I[12]+3873151461&4294967295,A=y+(g<<11&4294967295|g>>>21),g=E+(A^y^v)+I[15]+530742520&4294967295,E=A+(g<<16&4294967295|g>>>16),g=v+(E^A^y)+I[2]+3299628645&4294967295,v=E+(g<<23&4294967295|g>>>9),g=y+(E^(v|~A))+I[0]+4096336452&4294967295,y=v+(g<<6&4294967295|g>>>26),g=A+(v^(y|~E))+I[7]+1126891415&4294967295,A=y+(g<<10&4294967295|g>>>22),g=E+(y^(A|~v))+I[14]+2878612391&4294967295,E=A+(g<<15&4294967295|g>>>17),g=v+(A^(E|~y))+I[5]+4237533241&4294967295,v=E+(g<<21&4294967295|g>>>11),g=y+(E^(v|~A))+I[12]+1700485571&4294967295,y=v+(g<<6&4294967295|g>>>26),g=A+(v^(y|~E))+I[3]+2399980690&4294967295,A=y+(g<<10&4294967295|g>>>22),g=E+(y^(A|~v))+I[10]+4293915773&4294967295,E=A+(g<<15&4294967295|g>>>17),g=v+(A^(E|~y))+I[1]+2240044497&4294967295,v=E+(g<<21&4294967295|g>>>11),g=y+(E^(v|~A))+I[8]+1873313359&4294967295,y=v+(g<<6&4294967295|g>>>26),g=A+(v^(y|~E))+I[15]+4264355552&4294967295,A=y+(g<<10&4294967295|g>>>22),g=E+(y^(A|~v))+I[6]+2734768916&4294967295,E=A+(g<<15&4294967295|g>>>17),g=v+(A^(E|~y))+I[13]+1309151649&4294967295,v=E+(g<<21&4294967295|g>>>11),g=y+(E^(v|~A))+I[4]+4149444226&4294967295,y=v+(g<<6&4294967295|g>>>26),g=A+(v^(y|~E))+I[11]+3174756917&4294967295,A=y+(g<<10&4294967295|g>>>22),g=E+(y^(A|~v))+I[2]+718787259&4294967295,E=A+(g<<15&4294967295|g>>>17),g=v+(A^(E|~y))+I[9]+3951481745&4294967295,w.g[0]=w.g[0]+y&4294967295,w.g[1]=w.g[1]+(E+(g<<21&4294967295|g>>>11))&4294967295,w.g[2]=w.g[2]+E&4294967295,w.g[3]=w.g[3]+A&4294967295}n.prototype.u=function(w,y){y===void 0&&(y=w.length);for(var v=y-this.blockSize,I=this.B,E=this.h,A=0;A<y;){if(E==0)for(;A<=v;)i(this,w,A),A+=this.blockSize;if(typeof w=="string"){for(;A<y;)if(I[E++]=w.charCodeAt(A++),E==this.blockSize){i(this,I),E=0;break}}else for(;A<y;)if(I[E++]=w[A++],E==this.blockSize){i(this,I),E=0;break}}this.h=E,this.o+=y},n.prototype.v=function(){var w=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);w[0]=128;for(var y=1;y<w.length-8;++y)w[y]=0;var v=8*this.o;for(y=w.length-8;y<w.length;++y)w[y]=v&255,v/=256;for(this.u(w),w=Array(16),y=v=0;4>y;++y)for(var I=0;32>I;I+=8)w[v++]=this.g[y]>>>I&255;return w};function s(w,y){var v=c;return Object.prototype.hasOwnProperty.call(v,w)?v[w]:v[w]=y(w)}function o(w,y){this.h=y;for(var v=[],I=!0,E=w.length-1;0<=E;E--){var A=w[E]|0;I&&A==y||(v[E]=A,I=!1)}this.g=v}var c={};function u(w){return-128<=w&&128>w?s(w,function(y){return new o([y|0],0>y?-1:0)}):new o([w|0],0>w?-1:0)}function h(w){if(isNaN(w)||!isFinite(w))return m;if(0>w)return b(h(-w));for(var y=[],v=1,I=0;w>=v;I++)y[I]=w/v|0,v*=4294967296;return new o(y,0)}function f(w,y){if(w.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(w.charAt(0)=="-")return b(f(w.substring(1),y));if(0<=w.indexOf("-"))throw Error('number format error: interior "-" character');for(var v=h(Math.pow(y,8)),I=m,E=0;E<w.length;E+=8){var A=Math.min(8,w.length-E),g=parseInt(w.substring(E,E+A),y);8>A?(A=h(Math.pow(y,A)),I=I.j(A).add(h(g))):(I=I.j(v),I=I.add(h(g)))}return I}var m=u(0),_=u(1),S=u(16777216);r=o.prototype,r.m=function(){if(P(this))return-b(this).m();for(var w=0,y=1,v=0;v<this.g.length;v++){var I=this.i(v);w+=(0<=I?I:4294967296+I)*y,y*=4294967296}return w},r.toString=function(w){if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(D(this))return"0";if(P(this))return"-"+b(this).toString(w);for(var y=h(Math.pow(w,6)),v=this,I="";;){var E=B(v,y).g;v=V(v,E.j(y));var A=((0<v.g.length?v.g[0]:v.h)>>>0).toString(w);if(v=E,D(v))return A+I;for(;6>A.length;)A="0"+A;I=A+I}},r.i=function(w){return 0>w?0:w<this.g.length?this.g[w]:this.h};function D(w){if(w.h!=0)return!1;for(var y=0;y<w.g.length;y++)if(w.g[y]!=0)return!1;return!0}function P(w){return w.h==-1}r.l=function(w){return w=V(this,w),P(w)?-1:D(w)?0:1};function b(w){for(var y=w.g.length,v=[],I=0;I<y;I++)v[I]=~w.g[I];return new o(v,~w.h).add(_)}r.abs=function(){return P(this)?b(this):this},r.add=function(w){for(var y=Math.max(this.g.length,w.g.length),v=[],I=0,E=0;E<=y;E++){var A=I+(this.i(E)&65535)+(w.i(E)&65535),g=(A>>>16)+(this.i(E)>>>16)+(w.i(E)>>>16);I=g>>>16,A&=65535,g&=65535,v[E]=g<<16|A}return new o(v,v[v.length-1]&-2147483648?-1:0)};function V(w,y){return w.add(b(y))}r.j=function(w){if(D(this)||D(w))return m;if(P(this))return P(w)?b(this).j(b(w)):b(b(this).j(w));if(P(w))return b(this.j(b(w)));if(0>this.l(S)&&0>w.l(S))return h(this.m()*w.m());for(var y=this.g.length+w.g.length,v=[],I=0;I<2*y;I++)v[I]=0;for(I=0;I<this.g.length;I++)for(var E=0;E<w.g.length;E++){var A=this.i(I)>>>16,g=this.i(I)&65535,J=w.i(E)>>>16,ge=w.i(E)&65535;v[2*I+2*E]+=g*ge,k(v,2*I+2*E),v[2*I+2*E+1]+=A*ge,k(v,2*I+2*E+1),v[2*I+2*E+1]+=g*J,k(v,2*I+2*E+1),v[2*I+2*E+2]+=A*J,k(v,2*I+2*E+2)}for(I=0;I<y;I++)v[I]=v[2*I+1]<<16|v[2*I];for(I=y;I<2*y;I++)v[I]=0;return new o(v,0)};function k(w,y){for(;(w[y]&65535)!=w[y];)w[y+1]+=w[y]>>>16,w[y]&=65535,y++}function N(w,y){this.g=w,this.h=y}function B(w,y){if(D(y))throw Error("division by zero");if(D(w))return new N(m,m);if(P(w))return y=B(b(w),y),new N(b(y.g),b(y.h));if(P(y))return y=B(w,b(y)),new N(b(y.g),y.h);if(30<w.g.length){if(P(w)||P(y))throw Error("slowDivide_ only works with positive integers.");for(var v=_,I=y;0>=I.l(w);)v=H(v),I=H(I);var E=F(v,1),A=F(I,1);for(I=F(I,2),v=F(v,2);!D(I);){var g=A.add(I);0>=g.l(w)&&(E=E.add(v),A=g),I=F(I,1),v=F(v,1)}return y=V(w,E.j(y)),new N(E,y)}for(E=m;0<=w.l(y);){for(v=Math.max(1,Math.floor(w.m()/y.m())),I=Math.ceil(Math.log(v)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),A=h(v),g=A.j(y);P(g)||0<g.l(w);)v-=I,A=h(v),g=A.j(y);D(A)&&(A=_),E=E.add(A),w=V(w,g)}return new N(E,w)}r.A=function(w){return B(this,w).h},r.and=function(w){for(var y=Math.max(this.g.length,w.g.length),v=[],I=0;I<y;I++)v[I]=this.i(I)&w.i(I);return new o(v,this.h&w.h)},r.or=function(w){for(var y=Math.max(this.g.length,w.g.length),v=[],I=0;I<y;I++)v[I]=this.i(I)|w.i(I);return new o(v,this.h|w.h)},r.xor=function(w){for(var y=Math.max(this.g.length,w.g.length),v=[],I=0;I<y;I++)v[I]=this.i(I)^w.i(I);return new o(v,this.h^w.h)};function H(w){for(var y=w.g.length+1,v=[],I=0;I<y;I++)v[I]=w.i(I)<<1|w.i(I-1)>>>31;return new o(v,w.h)}function F(w,y){var v=y>>5;y%=32;for(var I=w.g.length-v,E=[],A=0;A<I;A++)E[A]=0<y?w.i(A+v)>>>y|w.i(A+v+1)<<32-y:w.i(A+v);return new o(E,w.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,il=Mm.Md5=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=f,Nt=Mm.Integer=o}).apply(typeof Lm<"u"?Lm:typeof self<"u"?self:typeof window<"u"?window:{});var $o=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Ot={};var sl,iT,gr,ol,Ki,Bo,al,cl,ul;(function(){var r,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,l,d){return a==Array.prototype||a==Object.prototype||(a[l]=d.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof $o=="object"&&$o];for(var l=0;l<a.length;++l){var d=a[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var n=t(this);function i(a,l){if(l)e:{var d=n;a=a.split(".");for(var p=0;p<a.length-1;p++){var T=a[p];if(!(T in d))break e;d=d[T]}a=a[a.length-1],p=d[a],l=l(p),l!=p&&l!=null&&e(d,a,{configurable:!0,writable:!0,value:l})}}function s(a,l){a instanceof String&&(a+="");var d=0,p=!1,T={next:function(){if(!p&&d<a.length){var C=d++;return{value:l(C,a[C]),done:!1}}return p=!0,{done:!0,value:void 0}}};return T[Symbol.iterator]=function(){return T},T}i("Array.prototype.values",function(a){return a||function(){return s(this,function(l,d){return d})}});var o=o||{},c=this||self;function u(a){var l=typeof a;return l=l!="object"?l:a?Array.isArray(a)?"array":l:"null",l=="array"||l=="object"&&typeof a.length=="number"}function h(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function f(a,l,d){return a.call.apply(a.bind,arguments)}function m(a,l,d){if(!a)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var T=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(T,p),a.apply(l,T)}}return function(){return a.apply(l,arguments)}}function _(a,l,d){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:m,_.apply(null,arguments)}function S(a,l){var d=Array.prototype.slice.call(arguments,1);return function(){var p=d.slice();return p.push.apply(p,arguments),a.apply(this,p)}}function D(a,l){function d(){}d.prototype=l.prototype,a.aa=l.prototype,a.prototype=new d,a.prototype.constructor=a,a.Qb=function(p,T,C){for(var L=Array(arguments.length-2),oe=2;oe<arguments.length;oe++)L[oe-2]=arguments[oe];return l.prototype[T].apply(p,L)}}function P(a){let l=a.length;if(0<l){let d=Array(l);for(let p=0;p<l;p++)d[p]=a[p];return d}return[]}function b(a,l){for(let d=1;d<arguments.length;d++){let p=arguments[d];if(u(p)){let T=a.length||0,C=p.length||0;a.length=T+C;for(let L=0;L<C;L++)a[T+L]=p[L]}else a.push(p)}}class V{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function k(a){return/^[\s\xa0]*$/.test(a)}function N(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function B(a){return B[" "](a),a}B[" "]=function(){};var H=N().indexOf("Gecko")!=-1&&!(N().toLowerCase().indexOf("webkit")!=-1&&N().indexOf("Edge")==-1)&&!(N().indexOf("Trident")!=-1||N().indexOf("MSIE")!=-1)&&N().indexOf("Edge")==-1;function F(a,l,d){for(let p in a)l.call(d,a[p],p,a)}function w(a,l){for(let d in a)l.call(void 0,a[d],d,a)}function y(a){let l={};for(let d in a)l[d]=a[d];return l}let v="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(a,l){let d,p;for(let T=1;T<arguments.length;T++){p=arguments[T];for(d in p)a[d]=p[d];for(let C=0;C<v.length;C++)d=v[C],Object.prototype.hasOwnProperty.call(p,d)&&(a[d]=p[d])}}function E(a){var l=1;a=a.split(":");let d=[];for(;0<l&&a.length;)d.push(a.shift()),l--;return a.length&&d.push(a.join(":")),d}function A(a){c.setTimeout(()=>{throw a},0)}function g(){var a=bc;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class J{constructor(){this.h=this.g=null}add(l,d){let p=ge.get();p.set(l,d),this.h?this.h.next=p:this.g=p,this.h=p}}var ge=new V(()=>new bt,a=>a.reset());class bt{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let nt,be=!1,bc=new J,nf=()=>{let a=c.Promise.resolve(void 0);nt=()=>{a.then(pv)}};var pv=()=>{for(var a;a=g();){try{a.h.call(a.g)}catch(d){A(d)}var l=ge;l.j(a),100>l.h&&(l.h++,a.next=l.g,l.g=a)}be=!1};function qt(){this.s=this.s,this.C=this.C}qt.prototype.s=!1,qt.prototype.ma=function(){this.s||(this.s=!0,this.N())},qt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ke(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}ke.prototype.h=function(){this.defaultPrevented=!0};var mv=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return a}();function fi(a,l){if(ke.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var d=this.type=a.type,p=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget){if(H){e:{try{B(l.nodeName);var T=!0;break e}catch{}T=!1}T||(l=null)}}else d=="mouseover"?l=a.fromElement:d=="mouseout"&&(l=a.toElement);this.relatedTarget=l,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:gv[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&fi.aa.h.call(this)}}D(fi,ke);var gv={2:"touch",3:"pen",4:"mouse"};fi.prototype.h=function(){fi.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var pi="closure_listenable_"+(1e6*Math.random()|0),_v=0;function yv(a,l,d,p,T){this.listener=a,this.proxy=null,this.src=l,this.type=d,this.capture=!!p,this.ha=T,this.key=++_v,this.da=this.fa=!1}function Vs(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Ls(a){this.src=a,this.g={},this.h=0}Ls.prototype.add=function(a,l,d,p,T){var C=a.toString();a=this.g[C],a||(a=this.g[C]=[],this.h++);var L=Sc(a,l,p,T);return-1<L?(l=a[L],d||(l.fa=!1)):(l=new yv(l,this.src,C,!!p,T),l.fa=d,a.push(l)),l};function Ac(a,l){var d=l.type;if(d in a.g){var p=a.g[d],T=Array.prototype.indexOf.call(p,l,void 0),C;(C=0<=T)&&Array.prototype.splice.call(p,T,1),C&&(Vs(l),a.g[d].length==0&&(delete a.g[d],a.h--))}}function Sc(a,l,d,p){for(var T=0;T<a.length;++T){var C=a[T];if(!C.da&&C.listener==l&&C.capture==!!d&&C.ha==p)return T}return-1}var Rc="closure_lm_"+(1e6*Math.random()|0),Pc={};function rf(a,l,d,p,T){if(p&&p.once)return of(a,l,d,p,T);if(Array.isArray(l)){for(var C=0;C<l.length;C++)rf(a,l[C],d,p,T);return null}return d=Nc(d),a&&a[pi]?a.K(l,d,h(p)?!!p.capture:!!p,T):sf(a,l,d,!1,p,T)}function sf(a,l,d,p,T,C){if(!l)throw Error("Invalid event type");var L=h(T)?!!T.capture:!!T,oe=kc(a);if(oe||(a[Rc]=oe=new Ls(a)),d=oe.add(l,d,p,L,C),d.proxy)return d;if(p=vv(),d.proxy=p,p.src=a,p.listener=d,a.addEventListener)mv||(T=L),T===void 0&&(T=!1),a.addEventListener(l.toString(),p,T);else if(a.attachEvent)a.attachEvent(cf(l.toString()),p);else if(a.addListener&&a.removeListener)a.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return d}function vv(){function a(d){return l.call(a.src,a.listener,d)}let l=wv;return a}function of(a,l,d,p,T){if(Array.isArray(l)){for(var C=0;C<l.length;C++)of(a,l[C],d,p,T);return null}return d=Nc(d),a&&a[pi]?a.L(l,d,h(p)?!!p.capture:!!p,T):sf(a,l,d,!0,p,T)}function af(a,l,d,p,T){if(Array.isArray(l))for(var C=0;C<l.length;C++)af(a,l[C],d,p,T);else p=h(p)?!!p.capture:!!p,d=Nc(d),a&&a[pi]?(a=a.i,l=String(l).toString(),l in a.g&&(C=a.g[l],d=Sc(C,d,p,T),-1<d&&(Vs(C[d]),Array.prototype.splice.call(C,d,1),C.length==0&&(delete a.g[l],a.h--)))):a&&(a=kc(a))&&(l=a.g[l.toString()],a=-1,l&&(a=Sc(l,d,p,T)),(d=-1<a?l[a]:null)&&Cc(d))}function Cc(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[pi])Ac(l.i,a);else{var d=a.type,p=a.proxy;l.removeEventListener?l.removeEventListener(d,p,a.capture):l.detachEvent?l.detachEvent(cf(d),p):l.addListener&&l.removeListener&&l.removeListener(p),(d=kc(l))?(Ac(d,a),d.h==0&&(d.src=null,l[Rc]=null)):Vs(a)}}}function cf(a){return a in Pc?Pc[a]:Pc[a]="on"+a}function wv(a,l){if(a.da)a=!0;else{l=new fi(l,this);var d=a.listener,p=a.ha||a.src;a.fa&&Cc(a),a=d.call(p,l)}return a}function kc(a){return a=a[Rc],a instanceof Ls?a:null}var Dc="__closure_events_fn_"+(1e9*Math.random()>>>0);function Nc(a){return typeof a=="function"?a:(a[Dc]||(a[Dc]=function(l){return a.handleEvent(l)}),a[Dc])}function De(){qt.call(this),this.i=new Ls(this),this.M=this,this.F=null}D(De,qt),De.prototype[pi]=!0,De.prototype.removeEventListener=function(a,l,d,p){af(this,a,l,d,p)};function Me(a,l){var d,p=a.F;if(p)for(d=[];p;p=p.F)d.push(p);if(a=a.M,p=l.type||l,typeof l=="string")l=new ke(l,a);else if(l instanceof ke)l.target=l.target||a;else{var T=l;l=new ke(p,a),I(l,T)}if(T=!0,d)for(var C=d.length-1;0<=C;C--){var L=l.g=d[C];T=Ms(L,p,!0,l)&&T}if(L=l.g=a,T=Ms(L,p,!0,l)&&T,T=Ms(L,p,!1,l)&&T,d)for(C=0;C<d.length;C++)L=l.g=d[C],T=Ms(L,p,!1,l)&&T}De.prototype.N=function(){if(De.aa.N.call(this),this.i){var a=this.i,l;for(l in a.g){for(var d=a.g[l],p=0;p<d.length;p++)Vs(d[p]);delete a.g[l],a.h--}}this.F=null},De.prototype.K=function(a,l,d,p){return this.i.add(String(a),l,!1,d,p)},De.prototype.L=function(a,l,d,p){return this.i.add(String(a),l,!0,d,p)};function Ms(a,l,d,p){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();for(var T=!0,C=0;C<l.length;++C){var L=l[C];if(L&&!L.da&&L.capture==d){var oe=L.listener,Se=L.ha||L.src;L.fa&&Ac(a.i,L),T=oe.call(Se,p)!==!1&&T}}return T&&!p.defaultPrevented}function uf(a,l,d){if(typeof a=="function")d&&(a=_(a,d));else if(a&&typeof a.handleEvent=="function")a=_(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(a,l||0)}function lf(a){a.g=uf(()=>{a.g=null,a.i&&(a.i=!1,lf(a))},a.l);let l=a.h;a.h=null,a.m.apply(null,l)}class Iv extends qt{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:lf(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function mi(a){qt.call(this),this.h=a,this.g={}}D(mi,qt);var hf=[];function df(a){F(a.g,function(l,d){this.g.hasOwnProperty(d)&&Cc(l)},a),a.g={}}mi.prototype.N=function(){mi.aa.N.call(this),df(this)},mi.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Oc=c.JSON.stringify,Ev=c.JSON.parse,Tv=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function xc(){}xc.prototype.h=null;function ff(a){return a.h||(a.h=a.i())}function pf(){}var gi={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Vc(){ke.call(this,"d")}D(Vc,ke);function Lc(){ke.call(this,"c")}D(Lc,ke);var Tn={},mf=null;function Fs(){return mf=mf||new De}Tn.La="serverreachability";function gf(a){ke.call(this,Tn.La,a)}D(gf,ke);function _i(a){let l=Fs();Me(l,new gf(l))}Tn.STAT_EVENT="statevent";function _f(a,l){ke.call(this,Tn.STAT_EVENT,a),this.stat=l}D(_f,ke);function Fe(a){let l=Fs();Me(l,new _f(l,a))}Tn.Ma="timingevent";function yf(a,l){ke.call(this,Tn.Ma,a),this.size=l}D(yf,ke);function yi(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},l)}function vi(){this.g=!0}vi.prototype.xa=function(){this.g=!1};function bv(a,l,d,p,T,C){a.info(function(){if(a.g)if(C)for(var L="",oe=C.split("&"),Se=0;Se<oe.length;Se++){var ne=oe[Se].split("=");if(1<ne.length){var Ne=ne[0];ne=ne[1];var Oe=Ne.split("_");L=2<=Oe.length&&Oe[1]=="type"?L+(Ne+"="+ne+"&"):L+(Ne+"=redacted&")}}else L=null;else L=C;return"XMLHTTP REQ ("+p+") [attempt "+T+"]: "+l+`
`+d+`
`+L})}function Av(a,l,d,p,T,C,L){a.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+T+"]: "+l+`
`+d+`
`+C+" "+L})}function ar(a,l,d,p){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+Rv(a,d)+(p?" "+p:"")})}function Sv(a,l){a.info(function(){return"TIMEOUT: "+l})}vi.prototype.info=function(){};function Rv(a,l){if(!a.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(a=0;a<d.length;a++)if(Array.isArray(d[a])){var p=d[a];if(!(2>p.length)){var T=p[1];if(Array.isArray(T)&&!(1>T.length)){var C=T[0];if(C!="noop"&&C!="stop"&&C!="close")for(var L=1;L<T.length;L++)T[L]=""}}}}return Oc(d)}catch{return l}}var Us={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},vf={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Mc;function qs(){}D(qs,xc),qs.prototype.g=function(){return new XMLHttpRequest},qs.prototype.i=function(){return{}},Mc=new qs;function $t(a,l,d,p){this.j=a,this.i=l,this.l=d,this.R=p||1,this.U=new mi(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new wf}function wf(){this.i=null,this.g="",this.h=!1}var If={},Fc={};function Uc(a,l,d){a.L=1,a.v=zs(At(l)),a.m=d,a.P=!0,Ef(a,null)}function Ef(a,l){a.F=Date.now(),$s(a),a.A=At(a.v);var d=a.A,p=a.R;Array.isArray(p)||(p=[String(p)]),Lf(d.i,"t",p),a.C=0,d=a.j.J,a.h=new wf,a.g=ep(a.j,d?l:null,!a.m),0<a.O&&(a.M=new Iv(_(a.Y,a,a.g),a.O)),l=a.U,d=a.g,p=a.ca;var T="readystatechange";Array.isArray(T)||(T&&(hf[0]=T.toString()),T=hf);for(var C=0;C<T.length;C++){var L=rf(d,T[C],p||l.handleEvent,!1,l.h||l);if(!L)break;l.g[L.key]=L}l=a.H?y(a.H):{},a.m?(a.u||(a.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,l)):(a.u="GET",a.g.ea(a.A,a.u,null,l)),_i(),bv(a.i,a.u,a.A,a.l,a.R,a.m)}$t.prototype.ca=function(a){a=a.target;let l=this.M;l&&St(a)==3?l.j():this.Y(a)},$t.prototype.Y=function(a){try{if(a==this.g)e:{let Oe=St(this.g);var l=this.g.Ba();let lr=this.g.Z();if(!(3>Oe)&&(Oe!=3||this.g&&(this.h.h||this.g.oa()||jf(this.g)))){this.J||Oe!=4||l==7||(l==8||0>=lr?_i(3):_i(2)),qc(this);var d=this.g.Z();this.X=d;t:if(Tf(this)){var p=jf(this.g);a="";var T=p.length,C=St(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){bn(this),wi(this);var L="";break t}this.h.i=new c.TextDecoder}for(l=0;l<T;l++)this.h.h=!0,a+=this.h.i.decode(p[l],{stream:!(C&&l==T-1)});p.length=0,this.h.g+=a,this.C=0,L=this.h.g}else L=this.g.oa();if(this.o=d==200,Av(this.i,this.u,this.A,this.l,this.R,Oe,d),this.o){if(this.T&&!this.K){t:{if(this.g){var oe,Se=this.g;if((oe=Se.g?Se.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!k(oe)){var ne=oe;break t}}ne=null}if(d=ne)ar(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,$c(this,d);else{this.o=!1,this.s=3,Fe(12),bn(this),wi(this);break e}}if(this.P){d=!0;let rt;for(;!this.J&&this.C<L.length;)if(rt=Pv(this,L),rt==Fc){Oe==4&&(this.s=4,Fe(14),d=!1),ar(this.i,this.l,null,"[Incomplete Response]");break}else if(rt==If){this.s=4,Fe(15),ar(this.i,this.l,L,"[Invalid Chunk]"),d=!1;break}else ar(this.i,this.l,rt,null),$c(this,rt);if(Tf(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Oe!=4||L.length!=0||this.h.h||(this.s=1,Fe(16),d=!1),this.o=this.o&&d,!d)ar(this.i,this.l,L,"[Invalid Chunked Response]"),bn(this),wi(this);else if(0<L.length&&!this.W){this.W=!0;var Ne=this.j;Ne.g==this&&Ne.ba&&!Ne.M&&(Ne.j.info("Great, no buffering proxy detected. Bytes received: "+L.length),Kc(Ne),Ne.M=!0,Fe(11))}}else ar(this.i,this.l,L,null),$c(this,L);Oe==4&&bn(this),this.o&&!this.J&&(Oe==4?Jf(this.j,this):(this.o=!1,$s(this)))}else Gv(this.g),d==400&&0<L.indexOf("Unknown SID")?(this.s=3,Fe(12)):(this.s=0,Fe(13)),bn(this),wi(this)}}}catch{}finally{}};function Tf(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Pv(a,l){var d=a.C,p=l.indexOf(`
`,d);return p==-1?Fc:(d=Number(l.substring(d,p)),isNaN(d)?If:(p+=1,p+d>l.length?Fc:(l=l.slice(p,p+d),a.C=p+d,l)))}$t.prototype.cancel=function(){this.J=!0,bn(this)};function $s(a){a.S=Date.now()+a.I,bf(a,a.I)}function bf(a,l){if(a.B!=null)throw Error("WatchDog timer not null");a.B=yi(_(a.ba,a),l)}function qc(a){a.B&&(c.clearTimeout(a.B),a.B=null)}$t.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(Sv(this.i,this.A),this.L!=2&&(_i(),Fe(17)),bn(this),this.s=2,wi(this)):bf(this,this.S-a)};function wi(a){a.j.G==0||a.J||Jf(a.j,a)}function bn(a){qc(a);var l=a.M;l&&typeof l.ma=="function"&&l.ma(),a.M=null,df(a.U),a.g&&(l=a.g,a.g=null,l.abort(),l.ma())}function $c(a,l){try{var d=a.j;if(d.G!=0&&(d.g==a||Bc(d.h,a))){if(!a.K&&Bc(d.h,a)&&d.G==3){try{var p=d.Da.g.parse(l)}catch{p=null}if(Array.isArray(p)&&p.length==3){var T=p;if(T[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<a.F)Qs(d),Ks(d);else break e;Wc(d),Fe(18)}}else d.za=T[1],0<d.za-d.T&&37500>T[2]&&d.F&&d.v==0&&!d.C&&(d.C=yi(_(d.Za,d),6e3));if(1>=Rf(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else Sn(d,11)}else if((a.K||d.g==a)&&Qs(d),!k(l))for(T=d.Da.g.parse(l),l=0;l<T.length;l++){let ne=T[l];if(d.T=ne[0],ne=ne[1],d.G==2)if(ne[0]=="c"){d.K=ne[1],d.ia=ne[2];let Ne=ne[3];Ne!=null&&(d.la=Ne,d.j.info("VER="+d.la));let Oe=ne[4];Oe!=null&&(d.Aa=Oe,d.j.info("SVER="+d.Aa));let lr=ne[5];lr!=null&&typeof lr=="number"&&0<lr&&(p=1.5*lr,d.L=p,d.j.info("backChannelRequestTimeoutMs_="+p)),p=d;let rt=a.g;if(rt){let Ys=rt.g?rt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ys){var C=p.h;C.g||Ys.indexOf("spdy")==-1&&Ys.indexOf("quic")==-1&&Ys.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(jc(C,C.h),C.h=null))}if(p.D){let Hc=rt.g?rt.g.getResponseHeader("X-HTTP-Session-Id"):null;Hc&&(p.ya=Hc,ae(p.I,p.D,Hc))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-a.F,d.j.info("Handshake RTT: "+d.R+"ms")),p=d;var L=a;if(p.qa=Zf(p,p.J?p.ia:null,p.W),L.K){Pf(p.h,L);var oe=L,Se=p.L;Se&&(oe.I=Se),oe.B&&(qc(oe),$s(oe)),p.g=L}else Hf(p);0<d.i.length&&Hs(d)}else ne[0]!="stop"&&ne[0]!="close"||Sn(d,7);else d.G==3&&(ne[0]=="stop"||ne[0]=="close"?ne[0]=="stop"?Sn(d,7):Gc(d):ne[0]!="noop"&&d.l&&d.l.ta(ne),d.v=0)}}_i(4)}catch{}}var Cv=class{constructor(a,l){this.g=a,this.map=l}};function Af(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Sf(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Rf(a){return a.h?1:a.g?a.g.size:0}function Bc(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function jc(a,l){a.g?a.g.add(l):a.h=l}function Pf(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}Af.prototype.cancel=function(){if(this.i=Cf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Cf(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let l=a.i;for(let d of a.g.values())l=l.concat(d.D);return l}return P(a.i)}function kv(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var l=[],d=a.length,p=0;p<d;p++)l.push(a[p]);return l}l=[],d=0;for(p in a)l[d++]=a[p];return l}function Dv(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var l=[];a=a.length;for(var d=0;d<a;d++)l.push(d);return l}l=[],d=0;for(let p in a)l[d++]=p;return l}}}function kf(a,l){if(a.forEach&&typeof a.forEach=="function")a.forEach(l,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,l,void 0);else for(var d=Dv(a),p=kv(a),T=p.length,C=0;C<T;C++)l.call(void 0,p[C],d&&d[C],a)}var Df=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Nv(a,l){if(a){a=a.split("&");for(var d=0;d<a.length;d++){var p=a[d].indexOf("="),T=null;if(0<=p){var C=a[d].substring(0,p);T=a[d].substring(p+1)}else C=a[d];l(C,T?decodeURIComponent(T.replace(/\+/g," ")):"")}}}function An(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof An){this.h=a.h,Bs(this,a.j),this.o=a.o,this.g=a.g,js(this,a.s),this.l=a.l;var l=a.i,d=new Ti;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),Nf(this,d),this.m=a.m}else a&&(l=String(a).match(Df))?(this.h=!1,Bs(this,l[1]||"",!0),this.o=Ii(l[2]||""),this.g=Ii(l[3]||"",!0),js(this,l[4]),this.l=Ii(l[5]||"",!0),Nf(this,l[6]||"",!0),this.m=Ii(l[7]||"")):(this.h=!1,this.i=new Ti(null,this.h))}An.prototype.toString=function(){var a=[],l=this.j;l&&a.push(Ei(l,Of,!0),":");var d=this.g;return(d||l=="file")&&(a.push("//"),(l=this.o)&&a.push(Ei(l,Of,!0),"@"),a.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&a.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(Ei(d,d.charAt(0)=="/"?Vv:xv,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",Ei(d,Mv)),a.join("")};function At(a){return new An(a)}function Bs(a,l,d){a.j=d?Ii(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function js(a,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);a.s=l}else a.s=null}function Nf(a,l,d){l instanceof Ti?(a.i=l,Fv(a.i,a.h)):(d||(l=Ei(l,Lv)),a.i=new Ti(l,a.h))}function ae(a,l,d){a.i.set(l,d)}function zs(a){return ae(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Ii(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Ei(a,l,d){return typeof a=="string"?(a=encodeURI(a).replace(l,Ov),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Ov(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Of=/[#\/\?@]/g,xv=/[#\?:]/g,Vv=/[#\?]/g,Lv=/[#\?@]/g,Mv=/#/g;function Ti(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function Bt(a){a.g||(a.g=new Map,a.h=0,a.i&&Nv(a.i,function(l,d){a.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}r=Ti.prototype,r.add=function(a,l){Bt(this),this.i=null,a=cr(this,a);var d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(l),this.h+=1,this};function xf(a,l){Bt(a),l=cr(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function Vf(a,l){return Bt(a),l=cr(a,l),a.g.has(l)}r.forEach=function(a,l){Bt(this),this.g.forEach(function(d,p){d.forEach(function(T){a.call(l,T,p,this)},this)},this)},r.na=function(){Bt(this);let a=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let p=0;p<l.length;p++){let T=a[p];for(let C=0;C<T.length;C++)d.push(l[p])}return d},r.V=function(a){Bt(this);let l=[];if(typeof a=="string")Vf(this,a)&&(l=l.concat(this.g.get(cr(this,a))));else{a=Array.from(this.g.values());for(let d=0;d<a.length;d++)l=l.concat(a[d])}return l},r.set=function(a,l){return Bt(this),this.i=null,a=cr(this,a),Vf(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},r.get=function(a,l){return a?(a=this.V(a),0<a.length?String(a[0]):l):l};function Lf(a,l,d){xf(a,l),0<d.length&&(a.i=null,a.g.set(cr(a,l),P(d)),a.h+=d.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var p=l[d];let C=encodeURIComponent(String(p)),L=this.V(p);for(p=0;p<L.length;p++){var T=C;L[p]!==""&&(T+="="+encodeURIComponent(String(L[p]))),a.push(T)}}return this.i=a.join("&")};function cr(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function Fv(a,l){l&&!a.j&&(Bt(a),a.i=null,a.g.forEach(function(d,p){var T=p.toLowerCase();p!=T&&(xf(this,p),Lf(this,T,d))},a)),a.j=l}function Uv(a,l){let d=new vi;if(c.Image){let p=new Image;p.onload=S(jt,d,"TestLoadImage: loaded",!0,l,p),p.onerror=S(jt,d,"TestLoadImage: error",!1,l,p),p.onabort=S(jt,d,"TestLoadImage: abort",!1,l,p),p.ontimeout=S(jt,d,"TestLoadImage: timeout",!1,l,p),c.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=a}else l(!1)}function qv(a,l){let d=new vi,p=new AbortController,T=setTimeout(()=>{p.abort(),jt(d,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:p.signal}).then(C=>{clearTimeout(T),C.ok?jt(d,"TestPingServer: ok",!0,l):jt(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(T),jt(d,"TestPingServer: error",!1,l)})}function jt(a,l,d,p,T){try{T&&(T.onload=null,T.onerror=null,T.onabort=null,T.ontimeout=null),p(d)}catch{}}function $v(){this.g=new Tv}function Bv(a,l,d){let p=d||"";try{kf(a,function(T,C){let L=T;h(T)&&(L=Oc(T)),l.push(p+C+"="+encodeURIComponent(L))})}catch(T){throw l.push(p+"type="+encodeURIComponent("_badmap")),T}}function bi(a){this.l=a.Ub||null,this.j=a.eb||!1}D(bi,xc),bi.prototype.g=function(){return new Gs(this.l,this.j)},bi.prototype.i=function(a){return function(){return a}}({});function Gs(a,l){De.call(this),this.D=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}D(Gs,De),r=Gs.prototype,r.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=l,this.readyState=1,Si(this)},r.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(l.body=a),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ai(this)),this.readyState=0},r.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Si(this)),this.g&&(this.readyState=3,Si(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Mf(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Mf(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}r.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?Ai(this):Si(this),this.readyState==3&&Mf(this)}},r.Ra=function(a){this.g&&(this.response=this.responseText=a,Ai(this))},r.Qa=function(a){this.g&&(this.response=a,Ai(this))},r.ga=function(){this.g&&Ai(this)};function Ai(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Si(a)}r.setRequestHeader=function(a,l){this.u.append(a,l)},r.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=l.next();return a.join(`\r
`)};function Si(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Gs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Ff(a){let l="";return F(a,function(d,p){l+=p,l+=":",l+=d,l+=`\r
`}),l}function zc(a,l,d){e:{for(p in d){var p=!1;break e}p=!0}p||(d=Ff(d),typeof a=="string"?d!=null&&encodeURIComponent(String(d)):ae(a,l,d))}function de(a){De.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}D(de,De);var jv=/^https?$/i,zv=["POST","PUT"];r=de.prototype,r.Ha=function(a){this.J=a},r.ea=function(a,l,d,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Mc.g(),this.v=this.o?ff(this.o):ff(Mc),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(C){Uf(this,C);return}if(a=d||"",d=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var T in p)d.set(T,p[T]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(let C of p.keys())d.set(C,p.get(C));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(d.keys()).find(C=>C.toLowerCase()=="content-type"),T=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(zv,l,void 0))||p||T||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[C,L]of d)this.g.setRequestHeader(C,L);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Bf(this),this.u=!0,this.g.send(a),this.u=!1}catch(C){Uf(this,C)}};function Uf(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.m=5,qf(a),Ws(a)}function qf(a){a.A||(a.A=!0,Me(a,"complete"),Me(a,"error"))}r.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Me(this,"complete"),Me(this,"abort"),Ws(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ws(this,!0)),de.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?$f(this):this.bb())},r.bb=function(){$f(this)};function $f(a){if(a.h&&typeof o<"u"&&(!a.v[1]||St(a)!=4||a.Z()!=2)){if(a.u&&St(a)==4)uf(a.Ea,0,a);else if(Me(a,"readystatechange"),St(a)==4){a.h=!1;try{let L=a.Z();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var p;if(p=L===0){var T=String(a.D).match(Df)[1]||null;!T&&c.self&&c.self.location&&(T=c.self.location.protocol.slice(0,-1)),p=!jv.test(T?T.toLowerCase():"")}d=p}if(d)Me(a,"complete"),Me(a,"success");else{a.m=6;try{var C=2<St(a)?a.g.statusText:""}catch{C=""}a.l=C+" ["+a.Z()+"]",qf(a)}}finally{Ws(a)}}}}function Ws(a,l){if(a.g){Bf(a);let d=a.g,p=a.v[0]?()=>{}:null;a.g=null,a.v=null,l||Me(a,"ready");try{d.onreadystatechange=p}catch{}}}function Bf(a){a.I&&(c.clearTimeout(a.I),a.I=null)}r.isActive=function(){return!!this.g};function St(a){return a.g?a.g.readyState:0}r.Z=function(){try{return 2<St(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),Ev(l)}};function jf(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Gv(a){let l={};a=(a.g&&2<=St(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<a.length;p++){if(k(a[p]))continue;var d=E(a[p]);let T=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let C=l[T]||[];l[T]=C,C.push(d)}w(l,function(p){return p.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ri(a,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||l}function zf(a){this.Aa=0,this.i=[],this.j=new vi,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ri("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ri("baseRetryDelayMs",5e3,a),this.cb=Ri("retryDelaySeedMs",1e4,a),this.Wa=Ri("forwardChannelMaxRetries",2,a),this.wa=Ri("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Af(a&&a.concurrentRequestLimit),this.Da=new $v,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=zf.prototype,r.la=8,r.G=1,r.connect=function(a,l,d,p){Fe(0),this.W=a,this.H=l||{},d&&p!==void 0&&(this.H.OSID=d,this.H.OAID=p),this.F=this.X,this.I=Zf(this,null,this.W),Hs(this)};function Gc(a){if(Gf(a),a.G==3){var l=a.U++,d=At(a.I);if(ae(d,"SID",a.K),ae(d,"RID",l),ae(d,"TYPE","terminate"),Pi(a,d),l=new $t(a,a.j,l),l.L=2,l.v=zs(At(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=ep(l.j,null),l.g.ea(l.v)),l.F=Date.now(),$s(l)}Xf(a)}function Ks(a){a.g&&(Kc(a),a.g.cancel(),a.g=null)}function Gf(a){Ks(a),a.u&&(c.clearTimeout(a.u),a.u=null),Qs(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Hs(a){if(!Sf(a.h)&&!a.s){a.s=!0;var l=a.Ga;nt||nf(),be||(nt(),be=!0),bc.add(l,a),a.B=0}}function Wv(a,l){return Rf(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=l.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=yi(_(a.Ga,a,l),Yf(a,a.B)),a.B++,!0)}r.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let T=new $t(this,this.j,a),C=this.o;if(this.S&&(C?(C=y(C),I(C,this.S)):C=this.S),this.m!==null||this.O||(T.H=C,C=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var p=this.i[d];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(l+=p,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=Kf(this,T,l),d=At(this.I),ae(d,"RID",a),ae(d,"CVER",22),this.D&&ae(d,"X-HTTP-Session-Id",this.D),Pi(this,d),C&&(this.O?l="headers="+encodeURIComponent(String(Ff(C)))+"&"+l:this.m&&zc(d,this.m,C)),jc(this.h,T),this.Ua&&ae(d,"TYPE","init"),this.P?(ae(d,"$req",l),ae(d,"SID","null"),T.T=!0,Uc(T,d,null)):Uc(T,d,l),this.G=2}}else this.G==3&&(a?Wf(this,a):this.i.length==0||Sf(this.h)||Wf(this))};function Wf(a,l){var d;l?d=l.l:d=a.U++;let p=At(a.I);ae(p,"SID",a.K),ae(p,"RID",d),ae(p,"AID",a.T),Pi(a,p),a.m&&a.o&&zc(p,a.m,a.o),d=new $t(a,a.j,d,a.B+1),a.m===null&&(d.H=a.o),l&&(a.i=l.D.concat(a.i)),l=Kf(a,d,1e3),d.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),jc(a.h,d),Uc(d,p,l)}function Pi(a,l){a.H&&F(a.H,function(d,p){ae(l,p,d)}),a.l&&kf({},function(d,p){ae(l,p,d)})}function Kf(a,l,d){d=Math.min(a.i.length,d);var p=a.l?_(a.l.Na,a.l,a):null;e:{var T=a.i;let C=-1;for(;;){let L=["count="+d];C==-1?0<d?(C=T[0].g,L.push("ofs="+C)):C=0:L.push("ofs="+C);let oe=!0;for(let Se=0;Se<d;Se++){let ne=T[Se].g,Ne=T[Se].map;if(ne-=C,0>ne)C=Math.max(0,T[Se].g-100),oe=!1;else try{Bv(Ne,L,"req"+ne+"_")}catch{p&&p(Ne)}}if(oe){p=L.join("&");break e}}}return a=a.i.splice(0,d),l.D=a,p}function Hf(a){if(!a.g&&!a.u){a.Y=1;var l=a.Fa;nt||nf(),be||(nt(),be=!0),bc.add(l,a),a.v=0}}function Wc(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=yi(_(a.Fa,a),Yf(a,a.v)),a.v++,!0)}r.Fa=function(){if(this.u=null,Qf(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=yi(_(this.ab,this),a)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Fe(10),Ks(this),Qf(this))};function Kc(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Qf(a){a.g=new $t(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var l=At(a.qa);ae(l,"RID","rpc"),ae(l,"SID",a.K),ae(l,"AID",a.T),ae(l,"CI",a.F?"0":"1"),!a.F&&a.ja&&ae(l,"TO",a.ja),ae(l,"TYPE","xmlhttp"),Pi(a,l),a.m&&a.o&&zc(l,a.m,a.o),a.L&&(a.g.I=a.L);var d=a.g;a=a.ia,d.L=1,d.v=zs(At(l)),d.m=null,d.P=!0,Ef(d,a)}r.Za=function(){this.C!=null&&(this.C=null,Ks(this),Wc(this),Fe(19))};function Qs(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Jf(a,l){var d=null;if(a.g==l){Qs(a),Kc(a),a.g=null;var p=2}else if(Bc(a.h,l))d=l.D,Pf(a.h,l),p=1;else return;if(a.G!=0){if(l.o)if(p==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var T=a.B;p=Fs(),Me(p,new yf(p,d)),Hs(a)}else Hf(a);else if(T=l.s,T==3||T==0&&0<l.X||!(p==1&&Wv(a,l)||p==2&&Wc(a)))switch(d&&0<d.length&&(l=a.h,l.i=l.i.concat(d)),T){case 1:Sn(a,5);break;case 4:Sn(a,10);break;case 3:Sn(a,6);break;default:Sn(a,2)}}}function Yf(a,l){let d=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(d*=2),d*l}function Sn(a,l){if(a.j.info("Error code "+l),l==2){var d=_(a.fb,a),p=a.Xa;let T=!p;p=new An(p||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Bs(p,"https"),zs(p),T?Uv(p.toString(),d):qv(p.toString(),d)}else Fe(2);a.G=0,a.l&&a.l.sa(l),Xf(a),Gf(a)}r.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Fe(2)):(this.j.info("Failed to ping google.com"),Fe(1))};function Xf(a){if(a.G=0,a.ka=[],a.l){let l=Cf(a.h);(l.length!=0||a.i.length!=0)&&(b(a.ka,l),b(a.ka,a.i),a.h.i.length=0,P(a.i),a.i.length=0),a.l.ra()}}function Zf(a,l,d){var p=d instanceof An?At(d):new An(d);if(p.g!="")l&&(p.g=l+"."+p.g),js(p,p.s);else{var T=c.location;p=T.protocol,l=l?l+"."+T.hostname:T.hostname,T=+T.port;var C=new An(null);p&&Bs(C,p),l&&(C.g=l),T&&js(C,T),d&&(C.l=d),p=C}return d=a.D,l=a.ya,d&&l&&ae(p,d,l),ae(p,"VER",a.la),Pi(a,p),p}function ep(a,l,d){if(l&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Ca&&!a.pa?new de(new bi({eb:d})):new de(a.pa),l.Ha(a.J),l}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function tp(){}r=tp.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function Js(){}Js.prototype.g=function(a,l){return new ze(a,l)};function ze(a,l){De.call(this),this.g=new zf(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(a?a["X-WebChannel-Client-Profile"]=l.va:a={"X-WebChannel-Client-Profile":l.va}),this.g.S=a,(a=l&&l.Sb)&&!k(a)&&(this.g.m=a),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!k(l)&&(this.g.D=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new ur(this)}D(ze,De),ze.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},ze.prototype.close=function(){Gc(this.g)},ze.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.u&&(d={},d.__data__=Oc(a),a=d);l.i.push(new Cv(l.Ya++,a)),l.G==3&&Hs(l)},ze.prototype.N=function(){this.g.l=null,delete this.j,Gc(this.g),delete this.g,ze.aa.N.call(this)};function np(a){Vc.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(let d in l){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}D(np,Vc);function rp(){Lc.call(this),this.status=1}D(rp,Lc);function ur(a){this.g=a}D(ur,tp),ur.prototype.ua=function(){Me(this.g,"a")},ur.prototype.ta=function(a){Me(this.g,new np(a))},ur.prototype.sa=function(a){Me(this.g,new rp)},ur.prototype.ra=function(){Me(this.g,"b")},Js.prototype.createWebChannel=Js.prototype.g,ze.prototype.send=ze.prototype.o,ze.prototype.open=ze.prototype.m,ze.prototype.close=ze.prototype.close,ul=Ot.createWebChannelTransport=function(){return new Js},cl=Ot.getStatEventTarget=function(){return Fs()},al=Ot.Event=Tn,Bo=Ot.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Us.NO_ERROR=0,Us.TIMEOUT=8,Us.HTTP_ERROR=6,Ki=Ot.ErrorCode=Us,vf.COMPLETE="complete",ol=Ot.EventType=vf,pf.EventType=gi,gi.OPEN="a",gi.CLOSE="b",gi.ERROR="c",gi.MESSAGE="d",De.prototype.listen=De.prototype.K,gr=Ot.WebChannel=pf,iT=Ot.FetchXmlHttpFactory=bi,de.prototype.listenOnce=de.prototype.L,de.prototype.getLastError=de.prototype.Ka,de.prototype.getLastErrorCode=de.prototype.Ba,de.prototype.getStatus=de.prototype.Z,de.prototype.getResponseJson=de.prototype.Oa,de.prototype.getResponseText=de.prototype.oa,de.prototype.send=de.prototype.ea,de.prototype.setWithCredentials=de.prototype.Ha,sl=Ot.XhrIo=de}).apply(typeof $o<"u"?$o:typeof self<"u"?self:typeof window<"u"?window:{});var Fm="@firebase/firestore",Um="4.8.0";var Ae=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ae.UNAUTHENTICATED=new Ae(null),Ae.GOOGLE_CREDENTIALS=new Ae("google-credentials-uid"),Ae.FIRST_PARTY=new Ae("first-party-uid"),Ae.MOCK_USER=new Ae("mock-user");var ii="11.10.0";var Jn=new Gt("@firebase/firestore");function Tr(){return Jn.logLevel}function x(r,...e){if(Jn.logLevel<=X.DEBUG){let t=e.map(gd);Jn.debug(`Firestore (${ii}): ${r}`,...t)}}function me(r,...e){if(Jn.logLevel<=X.ERROR){let t=e.map(gd);Jn.error(`Firestore (${ii}): ${r}`,...t)}}function cn(r,...e){if(Jn.logLevel<=X.WARN){let t=e.map(gd);Jn.warn(`Firestore (${ii}): ${r}`,...t)}}function gd(r){if(typeof r=="string")return r;try{return function(t){return JSON.stringify(t)}(r)}catch{return r}}function q(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,Zg(r,n,t)}function Zg(r,e,t){let n=`FIRESTORE (${ii}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw me(n),new Error(n)}function z(r,e,t,n){let i="Unexpected state";typeof t=="string"?i=t:n=t,r||Zg(e,i,n)}function j(r,e){return r}var O={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},M=class extends Ge{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var wt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var _l=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},yl=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Ae.UNAUTHENTICATED))}shutdown(){}};var vl=class{constructor(e){this.t=e,this.currentUser=Ae.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){z(this.o===void 0,42304);let n=this.i,i=u=>this.i!==n?(n=this.i,t(u)):Promise.resolve(),s=new wt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new wt,e.enqueueRetryable(()=>i(this.currentUser))};let o=()=>{let u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},c=u=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new wt)}},0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(z(typeof n.accessToken=="string",31837,{l:n}),new _l(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return z(e===null||typeof e=="string",2055,{h:e}),new Ae(e)}},wl=class{constructor(e,t,n){this.P=e,this.T=t,this.I=n,this.type="FirstParty",this.user=Ae.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Il=class{constructor(e,t,n){this.P=e,this.T=t,this.I=n}getToken(){return Promise.resolve(new wl(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(Ae.FIRST_PARTY))}shutdown(){}invalidateToken(){}},na=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},El=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Be(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){z(this.o===void 0,3512);let n=s=>{s.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let o=s.token!==this.m;return this.m=s.token,x("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>n(s))};let i=s=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new na(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(z(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new na(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function sT(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}function e_(){return new TextEncoder}var us=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let i=sT(40);for(let s=0;s<i.length;++s)n.length<20&&i[s]<t&&(n+=e.charAt(i[s]%62))}return n}};function W(r,e){return r<e?-1:r>e?1:0}function Tl(r,e){let t=0;for(;t<r.length&&t<e.length;){let n=r.codePointAt(t),i=e.codePointAt(t);if(n!==i){if(n<128&&i<128)return W(n,i);{let s=e_(),o=oT(s.encode(qm(r,t)),s.encode(qm(e,t)));return o!==0?o:W(n,i)}}t+=n>65535?2:1}return W(r.length,e.length)}function qm(r,e){return r.codePointAt(e)>65535?r.substring(e,e+2):r.substring(e,e+1)}function oT(r,e){for(let t=0;t<r.length&&t<e.length;++t)if(r[t]!==e[t])return W(r[t],e[t]);return W(r.length,e.length)}function Or(r,e,t){return r.length===e.length&&r.every((n,i)=>t(n,e[i]))}function t_(r){return r+"\0"}var $m="__name__",ra=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&q(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&q(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let i=0;i<n;i++){let s=r.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return W(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),i=r.isNumericId(t);return n&&!i?-1:!n&&i?1:n&&i?r.extractNumericId(e).compare(r.extractNumericId(t)):Tl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Nt.fromString(e.substring(4,e.length-2))}},re=class r extends ra{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new M(O.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(i=>i.length>0))}return new r(t)}static emptyPath(){return new r([])}},aT=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ee=class r extends ra{construct(e,t,n){return new r(e,t,n)}static isValidIdentifier(e){return aT.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),r.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===$m}static keyField(){return new r([$m])}static fromServerFormat(e){let t=[],n="",i=0,s=()=>{if(n.length===0)throw new M(O.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},o=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new M(O.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new M(O.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,i+=2}else c==="`"?(o=!o,i++):c!=="."||o?(n+=c,i++):(s(),i++)}if(s(),o)throw new M(O.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new r(t)}static emptyPath(){return new r([])}};var U=class r{constructor(e){this.path=e}static fromPath(e){return new r(re.fromString(e))}static fromName(e){return new r(re.fromString(e).popFirst(5))}static empty(){return new r(re.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&re.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return re.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new re(e.slice()))}};function _d(r,e,t){if(!t)throw new M(O.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function cT(r,e,t,n){if(e===!0&&n===!0)throw new M(O.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Bm(r){if(!U.isDocumentKey(r))throw new M(O.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function jm(r){if(U.isDocumentKey(r))throw new M(O.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function n_(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function yd(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=function(n){return n.constructor?n.constructor.name:null}(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":q(12329,{type:typeof r})}function Vt(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new M(O.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=yd(r);throw new M(O.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function we(r,e){let t={typeString:r};return e&&(t.value=e),t}function Cs(r,e){if(!n_(r))throw new M(O.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let i=e[n].typeString,s="value"in e[n]?{value:e[n].value}:void 0;if(!(n in r)){t=`JSON missing required field: '${n}'`;break}let o=r[n];if(i&&typeof o!==i){t=`JSON field '${n}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){t=`Expected '${n}' field to equal '${s.value}'`;break}}if(t)throw new M(O.INVALID_ARGUMENT,t);return!0}var zm=-62135596800,Gm=1e6,he=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Gm);return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new M(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new M(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<zm)throw new M(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new M(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Gm}_compareTo(e){return this.seconds===e.seconds?W(this.nanoseconds,e.nanoseconds):W(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Cs(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-zm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};he._jsonSchemaVersion="firestore/timestamp/1.0",he._jsonSchema={type:we("string",he._jsonSchemaVersion),seconds:we("number"),nanoseconds:we("number")};var G=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new he(0,0))}static max(){return new r(new he(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var xr=-1,Vr=class{constructor(e,t,n,i){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=i}};function bl(r){return r.fields.find(e=>e.kind===2)}function Ln(r){return r.fields.filter(e=>e.kind!==2)}Vr.UNKNOWN_ID=-1;var Cr=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var ls=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,Ze.min())}};function r_(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,i=G.fromTimestamp(n===1e9?new he(t+1,0):new he(t,n));return new Ze(i,U.empty(),e)}function i_(r){return new Ze(r.readTime,r.key,xr)}var Ze=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(G.min(),U.empty(),xr)}static max(){return new r(G.max(),U.empty(),xr)}};function vd(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=U.comparator(r.documentKey,e.documentKey),t!==0?t:W(r.largestBatchId,e.largestBatchId))}var s_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",ia=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function vn(r){if(r.code!==O.FAILED_PRECONDITION||r.message!==s_)throw r;x("LocalStore","Unexpectedly lost primary lease")}var R=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&q(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(n,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(n,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let i=0,s=0,o=!1;e.forEach(c=>{++i,c.next(()=>{++s,o&&s===i&&t()},u=>n(u))}),o=!0,s===i&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(i=>i?r.resolve(i):n());return t}static forEach(e,t){let n=[];return e.forEach((i,s)=>{n.push(t.call(this,i,s))}),this.waitFor(n)}static mapArray(e,t){return new r((n,i)=>{let s=e.length,o=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next(f=>{o[h]=f,++c,c===s&&n(o)},f=>i(f))}})}static doWhile(e,t){return new r((n,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):n()};s()})}};var We="SimpleDb",sa=class r{static open(e,t,n,i){try{return new r(t,e.transaction(i,n))}catch(s){throw new Gn(t,s)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new wt,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new Gn(e,t.error)):this.S.resolve()},this.transaction.onerror=n=>{let i=wd(n.target.error);this.S.reject(new Gn(e,i))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(x(We,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}v(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Sl(t)}},Lr=class r{static delete(e){return x(We,"Removing database:",e),Fn(Zc().indexedDB.deleteDatabase(e)).toPromise()}static C(){if(!no())return!1;if(r.F())return!0;let e=pe(),t=r.M(e),n=0<t&&t<10,i=o_(e),s=0<i&&i<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||s)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.O)==="YES"}static N(e,t){return e.store(t)}static M(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.B=n,this.L=null,r.M(pe())===12.2&&me("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async k(e){return this.db||(x(We,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let i=indexedDB.open(this.name,this.version);i.onsuccess=s=>{let o=s.target.result;t(o)},i.onblocked=()=>{n(new Gn(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},i.onerror=s=>{let o=s.target.error;o.name==="VersionError"?n(new M(O.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?n(new M(O.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):n(new Gn(e,o))},i.onupgradeneeded=s=>{x(We,'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);let o=s.target.result;if(this.L!==null&&this.L!==s.oldVersion)throw new Error(`refusing to open IndexedDB database due to potential corruption of the IndexedDB database data; this corruption could be caused by clicking the "clear site data" button in a web browser; try reloading the web page to re-initialize the IndexedDB database: lastClosedDbVersion=${this.L}, event.oldVersion=${s.oldVersion}, event.newVersion=${s.newVersion}, db.version=${o.version}`);this.B.q(o,i.transaction,s.oldVersion,this.version).next(()=>{x(We,"Database upgrade to version "+this.version+" complete")})}}),this.db.addEventListener("close",t=>{let n=t.target;this.L=n.version},{passive:!0})),this.db.addEventListener("versionchange",t=>{var n;t.newVersion===null&&(cn('Received "versionchange" event with newVersion===null; notifying the registered DatabaseDeletedListener, if any'),(n=this.databaseDeletedListener)===null||n===void 0||n.call(this))},{passive:!0}),this.db}setDatabaseDeletedListener(e){if(this.databaseDeletedListener)throw new Error("setDatabaseDeletedListener() may only be called once, and it has already been called");this.databaseDeletedListener=e}async runTransaction(e,t,n,i){let s=t==="readonly",o=0;for(;;){++o;try{this.db=await this.k(e);let c=sa.open(this.db,e,s?"readonly":"readwrite",n),u=i(c).next(h=>(c.v(),h)).catch(h=>(c.abort(h),R.reject(h))).toPromise();return u.catch(()=>{}),await c.D,u}catch(c){let u=c,h=u.name!=="FirebaseError"&&o<3;if(x(We,"Transaction failed with error:",u.message,"Retrying:",h),this.close(),!h)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}};function o_(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Al=class{constructor(e){this.$=e,this.U=!1,this.K=null}get isDone(){return this.U}get W(){return this.K}set cursor(e){this.$=e}done(){this.U=!0}G(e){this.K=e}delete(){return Fn(this.$.delete())}},Gn=class extends M{constructor(e,t){super(O.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function wn(r){return r.name==="IndexedDbTransactionError"}var Sl=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(x(We,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(x(We,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),Fn(n)}add(e){return x(We,"ADD",this.store.name,e,e),Fn(this.store.add(e))}get(e){return Fn(this.store.get(e)).next(t=>(t===void 0&&(t=null),x(We,"GET",this.store.name,e,t),t))}delete(e){return x(We,"DELETE",this.store.name,e),Fn(this.store.delete(e))}count(){return x(We,"COUNT",this.store.name),Fn(this.store.count())}j(e,t){let n=this.options(e,t),i=n.index?this.store.index(n.index):this.store;if(typeof i.getAll=="function"){let s=i.getAll(n.range);return new R((o,c)=>{s.onerror=u=>{c(u.target.error)},s.onsuccess=u=>{o(u.target.result)}})}{let s=this.cursor(n),o=[];return this.J(s,(c,u)=>{o.push(u)}).next(()=>o)}}H(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new R((i,s)=>{n.onerror=o=>{s(o.target.error)},n.onsuccess=o=>{i(o.target.result)}})}Y(e,t){x(We,"DELETE ALL",this.store.name);let n=this.options(e,t);n.Z=!1;let i=this.cursor(n);return this.J(i,(s,o,c)=>c.delete())}X(e,t){let n;t?n=e:(n={},t=e);let i=this.cursor(n);return this.J(i,t)}ee(e){let t=this.cursor({});return new R((n,i)=>{t.onerror=s=>{let o=wd(s.target.error);i(o)},t.onsuccess=s=>{let o=s.target.result;o?e(o.primaryKey,o.value).next(c=>{c?o.continue():n()}):n()}})}J(e,t){let n=[];return new R((i,s)=>{e.onerror=o=>{s(o.target.error)},e.onsuccess=o=>{let c=o.target.result;if(!c)return void i();let u=new Al(c),h=t(c.primaryKey,c.value,u);if(h instanceof R){let f=h.catch(m=>(u.done(),R.reject(m)));n.push(f)}u.isDone?i():u.W===null?c.continue():c.continue(u.W)}}).next(()=>R.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e.Z?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function Fn(r){return new R((e,t)=>{r.onsuccess=n=>{let i=n.target.result;e(i)},r.onerror=n=>{let i=wd(n.target.error);t(i)}})}var Wm=!1;function wd(r){let e=Lr.M(pe());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new M("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Wm||(Wm=!0,setTimeout(()=>{throw n},0)),n}}return r}var es="IndexBackfiller",Rl=class{constructor(e,t){this.asyncQueue=e,this.te=t,this.task=null}start(){this.ne(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}ne(e){x(es,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.te.re();x(es,`Documents written: ${t}`)}catch(t){wn(t)?x(es,"Ignoring IndexedDB error during index backfill: ",t):await vn(t)}await this.ne(6e4)})}},Pl=class{constructor(e,t){this.localStore=e,this.persistence=t}async re(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.ie(t,e))}ie(e,t){let n=new Set,i=t,s=!0;return R.doWhile(()=>s===!0&&i>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!n.has(o))return x(es,`Processing collection: ${o}`),this.se(e,o,i).next(c=>{i-=c,n.add(o)});s=!1})).next(()=>t-i)}se(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(i=>this.localStore.localDocuments.getNextDocuments(e,t,i,n).next(s=>{let o=s.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this.oe(i,s)).next(c=>(x(es,`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c))).next(()=>o.size)}))}oe(e,t){let n=e;return t.changes.forEach((i,s)=>{let o=i_(s);vd(o,n)>0&&(n=o)}),new Ze(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};var Ve=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this._e(n),this.ae=n=>t.writeSequenceNumber(n))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};Ve.ue=-1;var Wn=-1;function nc(r){return r==null}function hs(r){return r===0&&1/r==-1/0}function a_(r){return typeof r=="number"&&Number.isInteger(r)&&!hs(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}var oa="";function Le(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Km(e)),e=uT(r.get(t),e);return Km(e)}function uT(r,e){let t=e,n=r.length;for(let i=0;i<n;i++){let s=r.charAt(i);switch(s){case"\0":t+="";break;case oa:t+="";break;default:t+=s}}return t}function Km(r){return r+oa+""}function yt(r){let e=r.length;if(z(e>=2,64408,{path:r}),e===2)return z(r.charAt(0)===oa&&r.charAt(1)==="",56145,{path:r}),re.emptyPath();let t=e-2,n=[],i="";for(let s=0;s<e;){let o=r.indexOf(oa,s);switch((o<0||o>t)&&q(50515,{path:r}),r.charAt(o+1)){case"":let c=r.substring(s,o),u;i.length===0?u=c:(i+=c,u=i,i=""),n.push(u);break;case"":i+=r.substring(s,o),i+="\0";break;case"":i+=r.substring(s,o+1);break;default:q(61167,{path:r})}s=o+2}return new re(n)}var Mn="remoteDocuments",ks="owner",_r="owner",ds="mutationQueues",lT="userId",ot="mutations",Hm="batchId",Bn="userMutationsIndex",Qm=["userId","batchId"];function Ho(r,e){return[r,Le(e)]}function c_(r,e,t){return[r,Le(e),t]}var hT={},Mr="documentMutations",aa="remoteDocumentsV14",dT=["prefixPath","collectionGroup","readTime","documentId"],Qo="documentKeyIndex",fT=["prefixPath","collectionGroup","documentId"],u_="collectionGroupIndex",pT=["collectionGroup","readTime","prefixPath","documentId"],fs="remoteDocumentGlobal",Cl="remoteDocumentGlobalKey",Fr="targets",l_="queryTargetsIndex",mT=["canonicalId","targetId"],Ur="targetDocuments",gT=["targetId","path"],Id="documentTargetsIndex",_T=["path","targetId"],ca="targetGlobalKey",Kn="targetGlobal",ps="collectionParents",yT=["collectionId","parent"],qr="clientMetadata",vT="clientId",rc="bundles",wT="bundleId",ic="namedQueries",IT="name",Ed="indexConfiguration",ET="indexId",kl="collectionGroupIndex",TT="collectionGroup",ts="indexState",bT=["indexId","uid"],h_="sequenceNumberIndex",AT=["uid","sequenceNumber"],ns="indexEntries",ST=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],d_="documentKeyIndex",RT=["indexId","uid","orderedDocumentKey"],sc="documentOverlays",PT=["userId","collectionPath","documentId"],Dl="collectionPathOverlayIndex",CT=["userId","collectionPath","largestBatchId"],f_="collectionGroupOverlayIndex",kT=["userId","collectionGroup","largestBatchId"],Td="globals",DT="name",p_=[ds,ot,Mr,Mn,Fr,ks,Kn,Ur,qr,fs,ps,rc,ic],NT=[...p_,sc],m_=[ds,ot,Mr,aa,Fr,ks,Kn,Ur,qr,fs,ps,rc,ic,sc],g_=m_,bd=[...g_,Ed,ts,ns],OT=bd,__=[...bd,Td],xT=__;var ms=class extends ia{constructor(e,t){super(),this.ce=e,this.currentSequenceNumber=t}};function Te(r,e){let t=j(r);return Lr.N(t.ce,e)}function Jm(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function In(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function y_(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}var ce=class r{constructor(e,t){this.comparator=e,this.root=t||It.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,It.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,It.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let i=this.comparator(e,n.key);if(i===0)return t+n.left.size;i<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Pr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Pr(this.root,e,this.comparator,!1)}getReverseIterator(){return new Pr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Pr(this.root,e,this.comparator,!0)}},Pr=class{constructor(e,t,n,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?n(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},It=class r{constructor(e,t,n,i,s){this.key=e,this.value=t,this.color=n??r.RED,this.left=i??r.EMPTY,this.right=s??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,i,s){return new r(e??this.key,t??this.value,n??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let i=this,s=n(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,n),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,n)),i.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return r.EMPTY;n=i.right.min(),i=i.copy(n.key,n.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw q(43730,{key:this.key,value:this.value});if(this.right.isRed())throw q(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw q(27949);return e+(this.isRed()?0:1)}};It.EMPTY=null,It.RED=!0,It.BLACK=!1;It.EMPTY=new class{constructor(){this.size=0}get key(){throw q(57766)}get value(){throw q(16141)}get color(){throw q(16727)}get left(){throw q(29726)}get right(){throw q(36894)}copy(e,t,n,i,s){return this}insert(e,t,n){return new It(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var se=class r{constructor(e){this.comparator=e,this.data=new ce(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let i=n.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new ua(this.data.getIterator())}getIteratorFrom(e){return new ua(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=n.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},ua=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function yr(r){return r.hasNext()?r.getNext():void 0}var Ke=class r{constructor(e){this.fields=e,e.sort(Ee.comparator)}static empty(){return new r([])}unionWith(e){let t=new se(Ee.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Or(this.fields,e.fields,(t,n)=>t.isEqual(n))}};var la=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Ie=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new la("Invalid base64 string: "+s):s}}(e);return new r(t)}static fromUint8Array(e){let t=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return W(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ie.EMPTY_BYTE_STRING=new Ie("");var VT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Lt(r){if(z(!!r,39018),typeof r=="string"){let e=0,t=VT.exec(r);if(z(!!t,46558,{timestamp:r}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:le(r.seconds),nanos:le(r.nanos)}}function le(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Mt(r){return typeof r=="string"?Ie.fromBase64String(r):Ie.fromUint8Array(r)}var v_="server_timestamp",w_="__type__",I_="__previous_value__",E_="__local_write_time__";function Ad(r){var e,t;return((t=(((e=r?.mapValue)===null||e===void 0?void 0:e.fields)||{})[w_])===null||t===void 0?void 0:t.stringValue)===v_}function oc(r){let e=r.mapValue.fields[I_];return Ad(e)?oc(e):e}function gs(r){let e=Lt(r.mapValue.fields[E_].timestampValue);return new he(e.seconds,e.nanos)}var Nl=class{constructor(e,t,n,i,s,o,c,u,h,f){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=f}},ha="(default)",$r=class r{constructor(e,t){this.projectId=e,this.database=t||ha}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===ha}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};var Sd="__type__",T_="__max__",nn={mapValue:{fields:{__type__:{stringValue:T_}}}},Rd="__vector__",Br="value",Jo={nullValue:"NULL_VALUE"};function un(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Ad(r)?4:b_(r)?9007199254740991:ac(r)?10:11:q(28295,{value:r})}function Et(r,e){if(r===e)return!0;let t=un(r);if(t!==un(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return gs(r).isEqual(gs(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let o=Lt(i.timestampValue),c=Lt(s.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(r,e);case 5:return r.stringValue===e.stringValue;case 6:return function(i,s){return Mt(i.bytesValue).isEqual(Mt(s.bytesValue))}(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return function(i,s){return le(i.geoPointValue.latitude)===le(s.geoPointValue.latitude)&&le(i.geoPointValue.longitude)===le(s.geoPointValue.longitude)}(r,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return le(i.integerValue)===le(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let o=le(i.doubleValue),c=le(s.doubleValue);return o===c?hs(o)===hs(c):isNaN(o)&&isNaN(c)}return!1}(r,e);case 9:return Or(r.arrayValue.values||[],e.arrayValue.values||[],Et);case 10:case 11:return function(i,s){let o=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Jm(o)!==Jm(c))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!Et(o[u],c[u])))return!1;return!0}(r,e);default:return q(52216,{left:r})}}function _s(r,e){return(r.values||[]).find(t=>Et(t,e))!==void 0}function ln(r,e){if(r===e)return 0;let t=un(r),n=un(e);if(t!==n)return W(t,n);switch(t){case 0:case 9007199254740991:return 0;case 1:return W(r.booleanValue,e.booleanValue);case 2:return function(s,o){let c=le(s.integerValue||s.doubleValue),u=le(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(r,e);case 3:return Ym(r.timestampValue,e.timestampValue);case 4:return Ym(gs(r),gs(e));case 5:return Tl(r.stringValue,e.stringValue);case 6:return function(s,o){let c=Mt(s),u=Mt(o);return c.compareTo(u)}(r.bytesValue,e.bytesValue);case 7:return function(s,o){let c=s.split("/"),u=o.split("/");for(let h=0;h<c.length&&h<u.length;h++){let f=W(c[h],u[h]);if(f!==0)return f}return W(c.length,u.length)}(r.referenceValue,e.referenceValue);case 8:return function(s,o){let c=W(le(s.latitude),le(o.latitude));return c!==0?c:W(le(s.longitude),le(o.longitude))}(r.geoPointValue,e.geoPointValue);case 9:return Xm(r.arrayValue,e.arrayValue);case 10:return function(s,o){var c,u,h,f;let m=s.fields||{},_=o.fields||{},S=(c=m[Br])===null||c===void 0?void 0:c.arrayValue,D=(u=_[Br])===null||u===void 0?void 0:u.arrayValue,P=W(((h=S?.values)===null||h===void 0?void 0:h.length)||0,((f=D?.values)===null||f===void 0?void 0:f.length)||0);return P!==0?P:Xm(S,D)}(r.mapValue,e.mapValue);case 11:return function(s,o){if(s===nn.mapValue&&o===nn.mapValue)return 0;if(s===nn.mapValue)return 1;if(o===nn.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=o.fields||{},f=Object.keys(h);u.sort(),f.sort();for(let m=0;m<u.length&&m<f.length;++m){let _=Tl(u[m],f[m]);if(_!==0)return _;let S=ln(c[u[m]],h[f[m]]);if(S!==0)return S}return W(u.length,f.length)}(r.mapValue,e.mapValue);default:throw q(23264,{le:t})}}function Ym(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return W(r,e);let t=Lt(r),n=Lt(e),i=W(t.seconds,n.seconds);return i!==0?i:W(t.nanos,n.nanos)}function Xm(r,e){let t=r.values||[],n=e.values||[];for(let i=0;i<t.length&&i<n.length;++i){let s=ln(t[i],n[i]);if(s)return s}return W(t.length,n.length)}function jr(r){return Ol(r)}function Ol(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?function(t){let n=Lt(t);return`time(${n.seconds},${n.nanos})`}(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?function(t){return Mt(t).toBase64()}(r.bytesValue):"referenceValue"in r?function(t){return U.fromName(t).toString()}(r.referenceValue):"geoPointValue"in r?function(t){return`geo(${t.latitude},${t.longitude})`}(r.geoPointValue):"arrayValue"in r?function(t){let n="[",i=!0;for(let s of t.values||[])i?i=!1:n+=",",n+=Ol(s);return n+"]"}(r.arrayValue):"mapValue"in r?function(t){let n=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let o of n)s?s=!1:i+=",",i+=`${o}:${Ol(t.fields[o])}`;return i+"}"}(r.mapValue):q(61005,{value:r})}function Yo(r){switch(un(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=oc(r);return e?16+Yo(e):16;case 5:return 2*r.stringValue.length;case 6:return Mt(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return function(n){return(n.values||[]).reduce((i,s)=>i+Yo(s),0)}(r.arrayValue);case 10:case 11:return function(n){let i=0;return In(n.fields,(s,o)=>{i+=s.length+Yo(o)}),i}(r.mapValue);default:throw q(13486,{value:r})}}function Pd(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function xl(r){return!!r&&"integerValue"in r}function ys(r){return!!r&&"arrayValue"in r}function Zm(r){return!!r&&"nullValue"in r}function eg(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function Xo(r){return!!r&&"mapValue"in r}function ac(r){var e,t;return((t=(((e=r?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Sd])===null||t===void 0?void 0:t.stringValue)===Rd}function rs(r){if(r.geoPointValue)return{geoPointValue:Object.assign({},r.geoPointValue)};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:Object.assign({},r.timestampValue)};if(r.mapValue){let e={mapValue:{fields:{}}};return In(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=rs(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=rs(r.arrayValue.values[t]);return e}return Object.assign({},r)}function b_(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===T_}var A_={mapValue:{fields:{[Sd]:{stringValue:Rd},[Br]:{arrayValue:{}}}}};function LT(r){return"nullValue"in r?Jo:"booleanValue"in r?{booleanValue:!1}:"integerValue"in r||"doubleValue"in r?{doubleValue:NaN}:"timestampValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in r?{stringValue:""}:"bytesValue"in r?{bytesValue:""}:"referenceValue"in r?Pd($r.empty(),U.empty()):"geoPointValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in r?{arrayValue:{}}:"mapValue"in r?ac(r)?A_:{mapValue:{}}:q(35942,{value:r})}function MT(r){return"nullValue"in r?{booleanValue:!1}:"booleanValue"in r?{doubleValue:NaN}:"integerValue"in r||"doubleValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in r?{stringValue:""}:"stringValue"in r?{bytesValue:""}:"bytesValue"in r?Pd($r.empty(),U.empty()):"referenceValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in r?{arrayValue:{}}:"arrayValue"in r?A_:"mapValue"in r?ac(r)?{mapValue:{}}:nn:q(61959,{value:r})}function tg(r,e){let t=ln(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function ng(r,e){let t=ln(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}var Ue=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Xo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=rs(t)}setAll(e){let t=Ee.emptyPath(),n={},i=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,n,i),n={},i=[],t=c.popLast()}o?n[c.lastSegment()]=rs(o):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,n,i)}delete(e){let t=this.field(e.popLast());Xo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Et(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let i=t.mapValue.fields[e.get(n)];Xo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,n){In(t,(i,s)=>e[i]=s);for(let i of n)delete e[i]}clone(){return new r(rs(this.value))}};function S_(r){let e=[];return In(r.fields,(t,n)=>{let i=new Ee([t]);if(Xo(n)){let s=S_(n.mapValue).fields;if(s.length===0)e.push(i);else for(let o of s)e.push(i.child(o))}else e.push(i)}),new Ke(e)}var Pe=class r{constructor(e,t,n,i,s,o,c){this.key=e,this.documentType=t,this.version=n,this.readTime=i,this.createTime=s,this.data=o,this.documentState=c}static newInvalidDocument(e){return new r(e,0,G.min(),G.min(),G.min(),Ue.empty(),0)}static newFoundDocument(e,t,n,i){return new r(e,1,t,G.min(),n,i,0)}static newNoDocument(e,t){return new r(e,2,t,G.min(),G.min(),Ue.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,G.min(),G.min(),Ue.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(G.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ue.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ue.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=G.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var hn=class{constructor(e,t){this.position=e,this.inclusive=t}};function rg(r,e,t){let n=0;for(let i=0;i<r.position.length;i++){let s=e[i],o=r.position[i];if(s.field.isKeyField()?n=U.comparator(U.fromName(o.referenceValue),t.key):n=ln(o,t.data.field(s.field)),s.dir==="desc"&&(n*=-1),n!==0)break}return n}function ig(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Et(r.position[t],e.position[t]))return!1;return!0}var zr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function FT(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}var da=class{},Z=class r extends da{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new Ml(e,t,n):t==="array-contains"?new ql(e,n):t==="in"?new fa(e,n):t==="not-in"?new $l(e,n):t==="array-contains-any"?new Bl(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Fl(e,n):new Ul(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(ln(t,this.value)):t!==null&&un(this.value)===un(t)&&this.matchesComparison(ln(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return q(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},ie=class r extends da{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new r(e,t)}matches(e){return Gr(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function Gr(r){return r.op==="and"}function Vl(r){return r.op==="or"}function Cd(r){return R_(r)&&Gr(r)}function R_(r){for(let e of r.filters)if(e instanceof ie)return!1;return!0}function Ll(r){if(r instanceof Z)return r.field.canonicalString()+r.op.toString()+jr(r.value);if(Cd(r))return r.filters.map(e=>Ll(e)).join(",");{let e=r.filters.map(t=>Ll(t)).join(",");return`${r.op}(${e})`}}function P_(r,e){return r instanceof Z?function(n,i){return i instanceof Z&&n.op===i.op&&n.field.isEqual(i.field)&&Et(n.value,i.value)}(r,e):r instanceof ie?function(n,i){return i instanceof ie&&n.op===i.op&&n.filters.length===i.filters.length?n.filters.reduce((s,o,c)=>s&&P_(o,i.filters[c]),!0):!1}(r,e):void q(19439)}function C_(r,e){let t=r.filters.concat(e);return ie.create(t,r.op)}function k_(r){return r instanceof Z?function(t){return`${t.field.canonicalString()} ${t.op} ${jr(t.value)}`}(r):r instanceof ie?function(t){return t.op.toString()+" {"+t.getFilters().map(k_).join(" ,")+"}"}(r):"Filter"}var Ml=class extends Z{constructor(e,t,n){super(e,t,n),this.key=U.fromName(n.referenceValue)}matches(e){let t=U.comparator(e.key,this.key);return this.matchesComparison(t)}},Fl=class extends Z{constructor(e,t){super(e,"in",t),this.keys=D_("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Ul=class extends Z{constructor(e,t){super(e,"not-in",t),this.keys=D_("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function D_(r,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(n=>U.fromName(n.referenceValue))}var ql=class extends Z{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return ys(t)&&_s(t.arrayValue,this.value)}},fa=class extends Z{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&_s(this.value.arrayValue,t)}},$l=class extends Z{constructor(e,t){super(e,"not-in",t)}matches(e){if(_s(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!_s(this.value.arrayValue,t)}},Bl=class extends Z{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!ys(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>_s(this.value.arrayValue,n))}};var jl=class{constructor(e,t=null,n=[],i=[],s=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=i,this.limit=s,this.startAt=o,this.endAt=c,this.Pe=null}};function zl(r,e=null,t=[],n=[],i=null,s=null,o=null){return new jl(r,e,t,n,i,s,o)}function Yn(r){let e=j(r);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>Ll(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>function(s){return s.field.canonicalString()+s.dir}(n)).join(","),nc(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>jr(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>jr(n)).join(",")),e.Pe=t}return e.Pe}function Ds(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!FT(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!P_(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!ig(r.startAt,e.startAt)&&ig(r.endAt,e.endAt)}function pa(r){return U.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function ma(r,e){return r.filters.filter(t=>t instanceof Z&&t.field.isEqual(e))}function sg(r,e,t){let n=Jo,i=!0;for(let s of ma(r,e)){let o=Jo,c=!0;switch(s.op){case"<":case"<=":o=LT(s.value);break;case"==":case"in":case">=":o=s.value;break;case">":o=s.value,c=!1;break;case"!=":case"not-in":o=Jo}tg({value:n,inclusive:i},{value:o,inclusive:c})<0&&(n=o,i=c)}if(t!==null){for(let s=0;s<r.orderBy.length;++s)if(r.orderBy[s].field.isEqual(e)){let o=t.position[s];tg({value:n,inclusive:i},{value:o,inclusive:t.inclusive})<0&&(n=o,i=t.inclusive);break}}return{value:n,inclusive:i}}function og(r,e,t){let n=nn,i=!0;for(let s of ma(r,e)){let o=nn,c=!0;switch(s.op){case">=":case">":o=MT(s.value),c=!1;break;case"==":case"in":case"<=":o=s.value;break;case"<":o=s.value,c=!1;break;case"!=":case"not-in":o=nn}ng({value:n,inclusive:i},{value:o,inclusive:c})>0&&(n=o,i=c)}if(t!==null){for(let s=0;s<r.orderBy.length;++s)if(r.orderBy[s].field.isEqual(e)){let o=t.position[s];ng({value:n,inclusive:i},{value:o,inclusive:t.inclusive})>0&&(n=o,i=t.inclusive);break}}return{value:n,inclusive:i}}var Xn=class{constructor(e,t=null,n=[],i=[],s=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=i,this.limit=s,this.limitType=o,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function N_(r,e,t,n,i,s,o,c){return new Xn(r,e,t,n,i,s,o,c)}function cc(r){return new Xn(r)}function ag(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function UT(r){return r.collectionGroup!==null}function is(r){let e=j(r);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new se(Ee.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new zr(s,n))}),t.has(Ee.keyField().canonicalString())||e.Te.push(new zr(Ee.keyField(),n))}return e.Te}function Je(r){let e=j(r);return e.Ie||(e.Ie=qT(e,is(r))),e.Ie}function qT(r,e){if(r.limitType==="F")return zl(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new zr(i.field,s)});let t=r.endAt?new hn(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new hn(r.startAt.position,r.startAt.inclusive):null;return zl(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function Gl(r,e,t){return new Xn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function uc(r,e){return Ds(Je(r),Je(e))&&r.limitType===e.limitType}function O_(r){return`${Yn(Je(r))}|lt:${r.limitType}`}function br(r){return`Query(target=${function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(i=>k_(i)).join(", ")}]`),nc(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(i=>jr(i)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(i=>jr(i)).join(",")),`Target(${n})`}(Je(r))}; limitType=${r.limitType})`}function Ns(r,e){return e.isFoundDocument()&&function(n,i){let s=i.key.path;return n.collectionGroup!==null?i.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(s):U.isDocumentKey(n.path)?n.path.isEqual(s):n.path.isImmediateParentOf(s)}(r,e)&&function(n,i){for(let s of is(n))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(r,e)&&function(n,i){for(let s of n.filters)if(!s.matches(i))return!1;return!0}(r,e)&&function(n,i){return!(n.startAt&&!function(o,c,u){let h=rg(o,c,u);return o.inclusive?h<=0:h<0}(n.startAt,is(n),i)||n.endAt&&!function(o,c,u){let h=rg(o,c,u);return o.inclusive?h>=0:h>0}(n.endAt,is(n),i))}(r,e)}function x_(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function V_(r){return(e,t)=>{let n=!1;for(let i of is(r)){let s=$T(i,e,t);if(s!==0)return s;n=n||i.field.isKeyField()}return 0}}function $T(r,e,t){let n=r.field.isKeyField()?U.comparator(e.key,t.key):function(s,o,c){let u=o.data.field(s),h=c.data.field(s);return u!==null&&h!==null?ln(u,h):q(42886)}(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return q(19790,{direction:r.dir})}}var at=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[i,s]of n)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),i=this.inner[n];if(i===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let i=0;i<n.length;i++)if(this.equalsFn(n[i][0],e))return n.length===1?delete this.inner[t]:n.splice(i,1),this.innerSize--,!0;return!1}forEach(e){In(this.inner,(t,n)=>{for(let[i,s]of n)e(i,s)})}isEmpty(){return y_(this.inner)}size(){return this.innerSize}};var BT=new ce(U.comparator);function He(){return BT}var L_=new ce(U.comparator);function Xi(...r){let e=L_;for(let t of r)e=e.insert(t.key,t);return e}function M_(r){let e=L_;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function vt(){return ss()}function F_(){return ss()}function ss(){return new at(r=>r.toString(),(r,e)=>r.isEqual(e))}var jT=new ce(U.comparator),zT=new se(U.comparator);function Y(...r){let e=zT;for(let t of r)e=e.add(t);return e}var GT=new se(W);function kd(){return GT}function Dd(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:hs(e)?"-0":e}}function U_(r){return{integerValue:""+r}}function WT(r,e){return a_(e)?U_(e):Dd(r,e)}var Wr=class{constructor(){this._=void 0}};function KT(r,e,t){return r instanceof dn?function(i,s){let o={fields:{[w_]:{stringValue:v_},[E_]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Ad(s)&&(s=oc(s)),s&&(o.fields[I_]=s),{mapValue:o}}(t,e):r instanceof fn?$_(r,e):r instanceof pn?B_(r,e):function(i,s){let o=q_(i,s),c=cg(o)+cg(i.Ee);return xl(o)&&xl(i.Ee)?U_(c):Dd(i.serializer,c)}(r,e)}function HT(r,e,t){return r instanceof fn?$_(r,e):r instanceof pn?B_(r,e):t}function q_(r,e){return r instanceof Zn?function(n){return xl(n)||function(s){return!!s&&"doubleValue"in s}(n)}(e)?e:{integerValue:0}:null}var dn=class extends Wr{},fn=class extends Wr{constructor(e){super(),this.elements=e}};function $_(r,e){let t=j_(e);for(let n of r.elements)t.some(i=>Et(i,n))||t.push(n);return{arrayValue:{values:t}}}var pn=class extends Wr{constructor(e){super(),this.elements=e}};function B_(r,e){let t=j_(e);for(let n of r.elements)t=t.filter(i=>!Et(i,n));return{arrayValue:{values:t}}}var Zn=class extends Wr{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function cg(r){return le(r.integerValue||r.doubleValue)}function j_(r){return ys(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}var ga=class{constructor(e,t){this.field=e,this.transform=t}};function QT(r,e){return r.field.isEqual(e.field)&&function(n,i){return n instanceof fn&&i instanceof fn||n instanceof pn&&i instanceof pn?Or(n.elements,i.elements,Et):n instanceof Zn&&i instanceof Zn?Et(n.Ee,i.Ee):n instanceof dn&&i instanceof dn}(r.transform,e.transform)}var Wl=class{constructor(e,t){this.version=e,this.transformResults=t}},Qe=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Zo(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var Kr=class{};function z_(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new vs(r.key,Qe.none()):new mn(r.key,r.data,Qe.none());{let t=r.data,n=Ue.empty(),i=new se(Ee.comparator);for(let s of e.fields)if(!i.has(s)){let o=t.field(s);o===null&&s.length>1&&(s=s.popLast(),o=t.field(s)),o===null?n.delete(s):n.set(s,o),i=i.add(s)}return new ct(r.key,n,new Ke(i.toArray()),Qe.none())}}function JT(r,e,t){r instanceof mn?function(i,s,o){let c=i.value.clone(),u=lg(i.fieldTransforms,s,o.transformResults);c.setAll(u),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(r,e,t):r instanceof ct?function(i,s,o){if(!Zo(i.precondition,s))return void s.convertToUnknownDocument(o.version);let c=lg(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(G_(i)),u.setAll(c),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(r,e,t):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function os(r,e,t,n){return r instanceof mn?function(s,o,c,u){if(!Zo(s.precondition,o))return c;let h=s.value.clone(),f=hg(s.fieldTransforms,u,o);return h.setAll(f),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(r,e,t,n):r instanceof ct?function(s,o,c,u){if(!Zo(s.precondition,o))return c;let h=hg(s.fieldTransforms,u,o),f=o.data;return f.setAll(G_(s)),f.setAll(h),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(m=>m.field))}(r,e,t,n):function(s,o,c){return Zo(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(r,e,t)}function YT(r,e){let t=null;for(let n of r.fieldTransforms){let i=e.data.field(n.field),s=q_(n.transform,i||null);s!=null&&(t===null&&(t=Ue.empty()),t.set(n.field,s))}return t||null}function ug(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!function(n,i){return n===void 0&&i===void 0||!(!n||!i)&&Or(n,i,(s,o)=>QT(s,o))}(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var mn=class extends Kr{constructor(e,t,n,i=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},ct=class extends Kr{constructor(e,t,n,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function G_(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function lg(r,e,t){let n=new Map;z(r.length===t.length,32656,{Ae:t.length,Re:r.length});for(let i=0;i<t.length;i++){let s=r[i],o=s.transform,c=e.data.field(s.field);n.set(s.field,HT(o,c,t[i]))}return n}function hg(r,e,t){let n=new Map;for(let i of r){let s=i.transform,o=t.data.field(i.field);n.set(i.field,KT(s,o,e))}return n}var vs=class extends Kr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},_a=class extends Kr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var ws=class{constructor(e,t,n,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=i}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&JT(s,e,n[i])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=os(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=os(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=F_();return this.mutations.forEach(i=>{let s=e.get(i.key),o=s.overlayedDocument,c=this.applyToLocalView(o,s.mutatedFields);c=t.has(i.key)?null:c;let u=z_(o,c);u!==null&&n.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(G.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Y())}isEqual(e){return this.batchId===e.batchId&&Or(this.mutations,e.mutations,(t,n)=>ug(t,n))&&Or(this.baseMutations,e.baseMutations,(t,n)=>ug(t,n))}},Kl=class r{constructor(e,t,n,i){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=i}static from(e,t,n){z(e.mutations.length===n.length,58842,{Ve:e.mutations.length,me:n.length});let i=function(){return jT}(),s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,n[o].version);return new r(e,t,n,i)}};var Is=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Hl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var ye,ee;function XT(r){switch(r){case O.OK:return q(64938);case O.CANCELLED:case O.UNKNOWN:case O.DEADLINE_EXCEEDED:case O.RESOURCE_EXHAUSTED:case O.INTERNAL:case O.UNAVAILABLE:case O.UNAUTHENTICATED:return!1;case O.INVALID_ARGUMENT:case O.NOT_FOUND:case O.ALREADY_EXISTS:case O.PERMISSION_DENIED:case O.FAILED_PRECONDITION:case O.ABORTED:case O.OUT_OF_RANGE:case O.UNIMPLEMENTED:case O.DATA_LOSS:return!0;default:return q(15467,{code:r})}}function W_(r){if(r===void 0)return me("GRPC error has no .code"),O.UNKNOWN;switch(r){case ye.OK:return O.OK;case ye.CANCELLED:return O.CANCELLED;case ye.UNKNOWN:return O.UNKNOWN;case ye.DEADLINE_EXCEEDED:return O.DEADLINE_EXCEEDED;case ye.RESOURCE_EXHAUSTED:return O.RESOURCE_EXHAUSTED;case ye.INTERNAL:return O.INTERNAL;case ye.UNAVAILABLE:return O.UNAVAILABLE;case ye.UNAUTHENTICATED:return O.UNAUTHENTICATED;case ye.INVALID_ARGUMENT:return O.INVALID_ARGUMENT;case ye.NOT_FOUND:return O.NOT_FOUND;case ye.ALREADY_EXISTS:return O.ALREADY_EXISTS;case ye.PERMISSION_DENIED:return O.PERMISSION_DENIED;case ye.FAILED_PRECONDITION:return O.FAILED_PRECONDITION;case ye.ABORTED:return O.ABORTED;case ye.OUT_OF_RANGE:return O.OUT_OF_RANGE;case ye.UNIMPLEMENTED:return O.UNIMPLEMENTED;case ye.DATA_LOSS:return O.DATA_LOSS;default:return q(39323,{code:r})}}(ee=ye||(ye={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";var dg=null;var ZT=new Nt([4294967295,4294967295],0);function fg(r){let e=e_().encode(r),t=new il;return t.update(e),new Uint8Array(t.digest())}function pg(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Nt([t,n],0),new Nt([i,s],0)]}var Ql=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new jn(`Invalid padding: ${t}`);if(n<0)throw new jn(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new jn(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new jn(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Nt.fromNumber(this.fe)}pe(e,t,n){let i=e.add(t.multiply(Nt.fromNumber(n)));return i.compare(ZT)===1&&(i=new Nt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=fg(e),[n,i]=pg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(n,i,s);if(!this.ye(o))return!1}return!0}static create(e,t,n){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new r(s,i,t);return n.forEach(c=>o.insert(c)),o}insert(e){if(this.fe===0)return;let t=fg(e),[n,i]=pg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(n,i,s);this.we(o)}}we(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},jn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Es=class r{constructor(e,t,n,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let i=new Map;return i.set(e,Ts.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(G.min(),i,new ce(W),He(),Y())}},Ts=class r{constructor(e,t,n,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,Y(),Y(),Y())}};var kr=class{constructor(e,t,n,i){this.Se=e,this.removedTargetIds=t,this.key=n,this.be=i}},ya=class{constructor(e,t){this.targetId=e,this.De=t}},va=class{constructor(e,t,n=Ie.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=i}},wa=class{constructor(){this.ve=0,this.Ce=mg(),this.Fe=Ie.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Y(),t=Y(),n=Y();return this.Ce.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:n=n.add(i);break;default:q(38017,{changeType:s})}}),new Ts(this.Fe,this.Me,e,t,n)}ke(){this.xe=!1,this.Ce=mg()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,z(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},Jl=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=He(),this.je=jo(),this.Je=jo(),this.He=new ce(W)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,t=>{let n=this.tt(t);switch(e.state){case 0:this.nt(t)&&n.Be(e.resumeToken);break;case 1:n.Ue(),n.Oe||n.ke(),n.Be(e.resumeToken);break;case 2:n.Ue(),n.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(n.Ke(),n.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),n.Be(e.resumeToken));break;default:q(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach((n,i)=>{this.nt(i)&&t(i)})}it(e){let t=e.targetId,n=e.De.count,i=this.st(t);if(i){let s=i.target;if(pa(s))if(n===0){let o=new U(s.path);this.Xe(t,o,Pe.newNoDocument(o,G.min()))}else z(n===1,20013,{expectedCount:n});else{let o=this.ot(t);if(o!==n){let c=this._t(e),u=c?this.ut(c,e,o):1;if(u!==0){this.rt(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}dg?.ct(function(f,m,_,S,D){var P,b,V,k,N,B;let H={localCacheCount:f,existenceFilterCount:m.count,databaseId:_.database,projectId:_.projectId},F=m.unchangedNames;return F&&(H.bloomFilter={applied:D===0,hashCount:(P=F?.hashCount)!==null&&P!==void 0?P:0,bitmapLength:(k=(V=(b=F?.bits)===null||b===void 0?void 0:b.bitmap)===null||V===void 0?void 0:V.length)!==null&&k!==void 0?k:0,padding:(B=(N=F?.bits)===null||N===void 0?void 0:N.padding)!==null&&B!==void 0?B:0,mightContain:w=>{var y;return(y=S?.mightContain(w))!==null&&y!==void 0&&y}}),H}(o,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:i=0},hashCount:s=0}=t,o,c;try{o=Mt(n).toUint8Array()}catch(u){if(u instanceof la)return cn("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Ql(o,i,s)}catch(u){return cn(u instanceof jn?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,n){return t.De.count===n-this.ht(e,t.targetId)?0:2}ht(e,t){let n=this.We.getRemoteKeysForTarget(t),i=0;return n.forEach(s=>{let o=this.We.lt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)}),i}Pt(e){let t=new Map;this.Ge.forEach((s,o)=>{let c=this.st(o);if(c){if(s.current&&pa(c.target)){let u=new U(c.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,Pe.newNoDocument(u,e))}s.Ne&&(t.set(o,s.Le()),s.ke())}});let n=Y();this.Je.forEach((s,o)=>{let c=!0;o.forEachWhile(u=>{let h=this.st(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(n=n.add(s))}),this.ze.forEach((s,o)=>o.setReadTime(e));let i=new Es(e,t,this.He,this.ze,n);return this.ze=He(),this.je=jo(),this.Je=jo(),this.He=new ce(W),i}Ze(e,t){if(!this.nt(e))return;let n=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,n),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,n){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),n&&(this.ze=this.ze.insert(t,n))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new wa,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new se(W),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new se(W),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||x("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new wa),this.We.getRemoteKeysForTarget(e).forEach(t=>{this.Xe(e,t,null)})}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function jo(){return new ce(U.comparator)}function mg(){return new ce(U.comparator)}var eb={asc:"ASCENDING",desc:"DESCENDING"},tb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},nb={and:"AND",or:"OR"},Yl=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Xl(r,e){return r.useProto3Json||nc(e)?e:{value:e}}function Hr(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function K_(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function rb(r,e){return Hr(r,e.toTimestamp())}function qe(r){return z(!!r,49232),G.fromTimestamp(function(t){let n=Lt(t);return new he(n.seconds,n.nanos)}(r))}function Nd(r,e){return Zl(r,e).canonicalString()}function Zl(r,e){let t=function(i){return new re(["projects",i.projectId,"databases",i.database])}(r).child("documents");return e===void 0?t:t.child(e)}function H_(r){let e=re.fromString(r);return z(ry(e),10190,{key:e.toString()}),e}function Ia(r,e){return Nd(r.databaseId,e.path)}function Hn(r,e){let t=H_(e);if(t.get(1)!==r.databaseId.projectId)throw new M(O.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new M(O.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new U(Y_(t))}function Q_(r,e){return Nd(r.databaseId,e)}function J_(r){let e=H_(r);return e.length===4?re.emptyPath():Y_(e)}function eh(r){return new re(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function Y_(r){return z(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function gg(r,e,t){return{name:Ia(r,e),fields:t.value.mapValue.fields}}function ib(r,e,t){let n=Hn(r,e.name),i=qe(e.updateTime),s=e.createTime?qe(e.createTime):G.min(),o=new Ue({mapValue:{fields:e.fields}}),c=Pe.newFoundDocument(n,i,s,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function sb(r,e){let t;if("targetChange"in e){e.targetChange;let n=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:q(39313,{state:h})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(h,f){return h.useProto3Json?(z(f===void 0||typeof f=="string",58123),Ie.fromBase64String(f||"")):(z(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Ie.fromUint8Array(f||new Uint8Array))}(r,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){let f=h.code===void 0?O.UNKNOWN:W_(h.code);return new M(f,h.message||"")}(o);t=new va(n,i,s,c||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let i=Hn(r,n.document.name),s=qe(n.document.updateTime),o=n.document.createTime?qe(n.document.createTime):G.min(),c=new Ue({mapValue:{fields:n.document.fields}}),u=Pe.newFoundDocument(i,s,o,c),h=n.targetIds||[],f=n.removedTargetIds||[];t=new kr(h,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let i=Hn(r,n.document),s=n.readTime?qe(n.readTime):G.min(),o=Pe.newNoDocument(i,s),c=n.removedTargetIds||[];t=new kr([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let i=Hn(r,n.document),s=n.removedTargetIds||[];t=new kr([],s,i,null)}else{if(!("filter"in e))return q(11601,{At:e});{e.filter;let n=e.filter;n.targetId;let{count:i=0,unchangedNames:s}=n,o=new Hl(i,s),c=n.targetId;t=new ya(c,o)}}return t}function Ea(r,e){let t;if(e instanceof mn)t={update:gg(r,e.key,e.value)};else if(e instanceof vs)t={delete:Ia(r,e.key)};else if(e instanceof ct)t={update:gg(r,e.key,e.data),updateMask:hb(e.fieldMask)};else{if(!(e instanceof _a))return q(16599,{Rt:e.type});t={verify:Ia(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>function(s,o){let c=o.transform;if(c instanceof dn)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof fn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof pn)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Zn)return{fieldPath:o.field.canonicalString(),increment:c.Ee};throw q(20930,{transform:o.transform})}(0,n))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:rb(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:q(27497)}(r,e.precondition)),t}function th(r,e){let t=e.currentDocument?function(s){return s.updateTime!==void 0?Qe.updateTime(qe(s.updateTime)):s.exists!==void 0?Qe.exists(s.exists):Qe.none()}(e.currentDocument):Qe.none(),n=e.updateTransforms?e.updateTransforms.map(i=>function(o,c){let u=null;if("setToServerValue"in c)z(c.setToServerValue==="REQUEST_TIME",16630,{proto:c}),u=new dn;else if("appendMissingElements"in c){let f=c.appendMissingElements.values||[];u=new fn(f)}else if("removeAllFromArray"in c){let f=c.removeAllFromArray.values||[];u=new pn(f)}else"increment"in c?u=new Zn(o,c.increment):q(16584,{proto:c});let h=Ee.fromServerFormat(c.fieldPath);return new ga(h,u)}(r,i)):[];if(e.update){e.update.name;let i=Hn(r,e.update.name),s=new Ue({mapValue:{fields:e.update.fields}});if(e.updateMask){let o=function(u){let h=u.fieldPaths||[];return new Ke(h.map(f=>Ee.fromServerFormat(f)))}(e.updateMask);return new ct(i,s,o,t,n)}return new mn(i,s,t,n)}if(e.delete){let i=Hn(r,e.delete);return new vs(i,t)}if(e.verify){let i=Hn(r,e.verify);return new _a(i,t)}return q(1463,{proto:e})}function ob(r,e){return r&&r.length>0?(z(e!==void 0,14353),r.map(t=>function(i,s){let o=i.updateTime?qe(i.updateTime):qe(s);return o.isEqual(G.min())&&(o=qe(s)),new Wl(o,i.transformResults||[])}(t,e))):[]}function X_(r,e){return{documents:[Q_(r,e.path)]}}function Z_(r,e){let t={structuredQuery:{}},n=e.path,i;e.collectionGroup!==null?(i=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=Q_(r,i);let s=function(h){if(h.length!==0)return ny(ie.create(h,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let o=function(h){if(h.length!==0)return h.map(f=>function(_){return{field:Ar(_.field),direction:cb(_.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=Xl(r,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{Vt:t,parent:i}}function ey(r){let e=J_(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,i=null;if(n>0){z(n===1,65062);let f=t.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];t.where&&(s=function(m){let _=ty(m);return _ instanceof ie&&Cd(_)?_.getFilters():[_]}(t.where));let o=[];t.orderBy&&(o=function(m){return m.map(_=>function(D){return new zr(Sr(D.field),function(b){switch(b){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(D.direction))}(_))}(t.orderBy));let c=null;t.limit&&(c=function(m){let _;return _=typeof m=="object"?m.value:m,nc(_)?null:_}(t.limit));let u=null;t.startAt&&(u=function(m){let _=!!m.before,S=m.values||[];return new hn(S,_)}(t.startAt));let h=null;return t.endAt&&(h=function(m){let _=!m.before,S=m.values||[];return new hn(S,_)}(t.endAt)),N_(e,i,o,s,c,"F",u,h)}function ab(r,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return q(28987,{purpose:i})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function ty(r){return r.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Sr(t.unaryFilter.field);return Z.create(n,"==",{doubleValue:NaN});case"IS_NULL":let i=Sr(t.unaryFilter.field);return Z.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=Sr(t.unaryFilter.field);return Z.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=Sr(t.unaryFilter.field);return Z.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return q(61313);default:return q(60726)}}(r):r.fieldFilter!==void 0?function(t){return Z.create(Sr(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return q(58110);default:return q(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(r):r.compositeFilter!==void 0?function(t){return ie.create(t.compositeFilter.filters.map(n=>ty(n)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return q(1026)}}(t.compositeFilter.op))}(r):q(30097,{filter:r})}function cb(r){return eb[r]}function ub(r){return tb[r]}function lb(r){return nb[r]}function Ar(r){return{fieldPath:r.canonicalString()}}function Sr(r){return Ee.fromServerFormat(r.fieldPath)}function ny(r){return r instanceof Z?function(t){if(t.op==="=="){if(eg(t.value))return{unaryFilter:{field:Ar(t.field),op:"IS_NAN"}};if(Zm(t.value))return{unaryFilter:{field:Ar(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(eg(t.value))return{unaryFilter:{field:Ar(t.field),op:"IS_NOT_NAN"}};if(Zm(t.value))return{unaryFilter:{field:Ar(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ar(t.field),op:ub(t.op),value:t.value}}}(r):r instanceof ie?function(t){let n=t.getFilters().map(i=>ny(i));return n.length===1?n[0]:{compositeFilter:{op:lb(t.op),filters:n}}}(r):q(54877,{filter:r})}function hb(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function ry(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}var Qr=class r{constructor(e,t,n,i,s=G.min(),o=G.min(),c=Ie.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var Ta=class{constructor(e){this.gt=e}};function db(r,e){let t;if(e.document)t=ib(r.gt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=U.fromSegments(e.noDocument.path),i=tr(e.noDocument.readTime);t=Pe.newNoDocument(n,i),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return q(56709);{let n=U.fromSegments(e.unknownDocument.path),i=tr(e.unknownDocument.version);t=Pe.newUnknownDocument(n,i)}}return e.readTime&&t.setReadTime(function(i){let s=new he(i[0],i[1]);return G.fromTimestamp(s)}(e.readTime)),t}function _g(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:ba(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=function(s,o){return{name:Ia(s,o.key),fields:o.data.value.mapValue.fields,updateTime:Hr(s,o.version.toTimestamp()),createTime:Hr(s,o.createTime.toTimestamp())}}(r.gt,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:er(e.version)};else{if(!e.isUnknownDocument())return q(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:er(e.version)}}return n}function ba(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function er(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function tr(r){let e=new he(r.seconds,r.nanoseconds);return G.fromTimestamp(e)}function Un(r,e){let t=(e.baseMutations||[]).map(s=>th(r.gt,s));for(let s=0;s<e.mutations.length-1;++s){let o=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){let c=e.mutations[s+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}let n=e.mutations.map(s=>th(r.gt,s)),i=he.fromMillis(e.localWriteTimeMs);return new ws(e.batchId,i,t,n)}function Zi(r){let e=tr(r.readTime),t=r.lastLimboFreeSnapshotVersion!==void 0?tr(r.lastLimboFreeSnapshotVersion):G.min(),n;return n=function(s){return s.documents!==void 0}(r.query)?function(s){let o=s.documents.length;return z(o===1,1966,{count:o}),Je(cc(J_(s.documents[0])))}(r.query):function(s){return Je(ey(s))}(r.query),new Qr(n,r.targetId,"TargetPurposeListen",r.lastListenSequenceNumber,e,t,Ie.fromBase64String(r.resumeToken))}function iy(r,e){let t=er(e.snapshotVersion),n=er(e.lastLimboFreeSnapshotVersion),i;i=pa(e.target)?X_(r.gt,e.target):Z_(r.gt,e.target).Vt;let s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Yn(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:i}}function sy(r){let e=ey({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Gl(e,e.limit,"L"):e}function ll(r,e){return new Is(e.largestBatchId,th(r.gt,e.overlayMutation))}function yg(r,e){let t=e.path.lastSegment();return[r,Le(e.path.popLast()),t]}function vg(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:er(n.readTime),documentKey:Le(n.documentKey.path),largestBatchId:n.largestBatchId}}var nh=class{getBundleMetadata(e,t){return wg(e).get(t).next(n=>{if(n)return function(s){return{id:s.bundleId,createTime:tr(s.createTime),version:s.version}}(n)})}saveBundleMetadata(e,t){return wg(e).put(function(i){return{bundleId:i.id,createTime:er(qe(i.createTime)),version:i.version}}(t))}getNamedQuery(e,t){return Ig(e).get(t).next(n=>{if(n)return function(s){return{name:s.name,query:sy(s.bundledQuery),readTime:tr(s.readTime)}}(n)})}saveNamedQuery(e,t){return Ig(e).put(function(i){return{name:i.name,readTime:er(qe(i.readTime)),bundledQuery:i.bundledQuery}}(t))}};function wg(r){return Te(r,rc)}function Ig(r){return Te(r,ic)}var Aa=class r{constructor(e,t){this.serializer=e,this.userId=t}static yt(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return Hi(e).get(yg(this.userId,t)).next(n=>n?ll(this.serializer,n):null)}getOverlays(e,t){let n=vt();return R.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&n.set(i,s)})).next(()=>n)}saveOverlays(e,t,n){let i=[];return n.forEach((s,o)=>{let c=new Is(t,o);i.push(this.wt(e,c))}),R.waitFor(i)}removeOverlaysForBatchId(e,t,n){let i=new Set;t.forEach(o=>i.add(Le(o.getCollectionPath())));let s=[];return i.forEach(o=>{let c=IDBKeyRange.bound([this.userId,o,n],[this.userId,o,n+1],!1,!0);s.push(Hi(e).Y(Dl,c))}),R.waitFor(s)}getOverlaysForCollection(e,t,n){let i=vt(),s=Le(t),o=IDBKeyRange.bound([this.userId,s,n],[this.userId,s,Number.POSITIVE_INFINITY],!0);return Hi(e).j(Dl,o).next(c=>{for(let u of c){let h=ll(this.serializer,u);i.set(h.getKey(),h)}return i})}getOverlaysForCollectionGroup(e,t,n,i){let s=vt(),o,c=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Hi(e).X({index:f_,range:c},(u,h,f)=>{let m=ll(this.serializer,h);s.size()<i||m.largestBatchId===o?(s.set(m.getKey(),m),o=m.largestBatchId):f.done()}).next(()=>s)}wt(e,t){return Hi(e).put(function(i,s,o){let[c,u,h]=yg(s,o.mutation.key);return{userId:s,collectionPath:u,documentId:h,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:Ea(i.gt,o.mutation)}}(this.serializer,this.userId,t))}};function Hi(r){return Te(r,sc)}var rh=class{St(e){return Te(e,Td)}getSessionToken(e){return this.St(e).get("sessionToken").next(t=>{let n=t?.value;return n?Ie.fromUint8Array(n):Ie.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.St(e).put({name:"sessionToken",value:t.toUint8Array()})}};var xt=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(le(e.integerValue));else if("doubleValue"in e){let n=le(e.doubleValue);isNaN(n)?this.Ct(t,13):(this.Ct(t,15),hs(n)?t.Ft(0):t.Ft(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ct(t,20),typeof n=="string"&&(n=Lt(n)),t.Mt(`${n.seconds||""}`),t.Ft(n.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Mt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let n=e.geoPointValue;this.Ct(t,45),t.Ft(n.latitude||0),t.Ft(n.longitude||0)}else"mapValue"in e?b_(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):ac(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):q(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let n=e.fields||{};this.Ct(t,55);for(let i of Object.keys(n))this.xt(i,t),this.Dt(n[i],t)}Lt(e,t){var n,i;let s=e.fields||{};this.Ct(t,53);let o=Br,c=((i=(n=s[o].arrayValue)===null||n===void 0?void 0:n.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(le(c)),this.xt(o,t),this.Dt(s[o],t)}qt(e,t){let n=e.values||[];this.Ct(t,50);for(let i of n)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),U.fromName(e).path.forEach(n=>{this.Ct(t,60),this.$t(n,t)})}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};xt.Ut=new xt;var vr=255;function fb(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function Eg(r){let e=64-function(n){let i=0;for(let s=0;s<8;++s){let o=fb(255&n[s]);if(i+=o,o!==8)break}return i}(r);return Math.ceil(e/8)}var ih=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Kt(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Wt(n.value),n=t.next();this.Gt()}zt(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.jt(n.value),n=t.next();this.Jt()}Ht(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Wt(n);else if(n<2048)this.Wt(960|n>>>6),this.Wt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Wt(480|n>>>12),this.Wt(128|63&n>>>6),this.Wt(128|63&n);else{let i=t.codePointAt(0);this.Wt(240|i>>>18),this.Wt(128|63&i>>>12),this.Wt(128|63&i>>>6),this.Wt(128|63&i)}}this.Gt()}Yt(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.jt(n);else if(n<2048)this.jt(960|n>>>6),this.jt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.jt(480|n>>>12),this.jt(128|63&n>>>6),this.jt(128|63&n);else{let i=t.codePointAt(0);this.jt(240|i>>>18),this.jt(128|63&i>>>12),this.jt(128|63&i>>>6),this.jt(128|63&i)}}this.Jt()}Zt(e){let t=this.Xt(e),n=Eg(t);this.en(1+n),this.buffer[this.position++]=255&n;for(let i=t.length-n;i<t.length;++i)this.buffer[this.position++]=255&t[i]}tn(e){let t=this.Xt(e),n=Eg(t);this.en(1+n),this.buffer[this.position++]=~(255&n);for(let i=t.length-n;i<t.length;++i)this.buffer[this.position++]=~(255&t[i])}nn(){this.rn(vr),this.rn(255)}sn(){this._n(vr),this._n(255)}reset(){this.position=0}seed(e){this.en(e.length),this.buffer.set(e,this.position),this.position+=e.length}an(){return this.buffer.slice(0,this.position)}Xt(e){let t=function(s){let o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,s,!1),new Uint8Array(o.buffer)}(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let i=1;i<t.length;++i)t[i]^=n?255:0;return t}Wt(e){let t=255&e;t===0?(this.rn(0),this.rn(255)):t===vr?(this.rn(vr),this.rn(0)):this.rn(t)}jt(e){let t=255&e;t===0?(this._n(0),this._n(255)):t===vr?(this._n(vr),this._n(0)):this._n(e)}Gt(){this.rn(0),this.rn(1)}Jt(){this._n(0),this._n(1)}rn(e){this.en(1),this.buffer[this.position++]=e}_n(e){this.en(1),this.buffer[this.position++]=~e}en(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let i=new Uint8Array(n);i.set(this.buffer),this.buffer=i}},sh=class{constructor(e){this.un=e}Nt(e){this.un.Kt(e)}Mt(e){this.un.Ht(e)}Ft(e){this.un.Zt(e)}vt(){this.un.nn()}},oh=class{constructor(e){this.un=e}Nt(e){this.un.zt(e)}Mt(e){this.un.Yt(e)}Ft(e){this.un.tn(e)}vt(){this.un.sn()}},qn=class{constructor(){this.un=new ih,this.cn=new sh(this.un),this.ln=new oh(this.un)}seed(e){this.un.seed(e)}hn(e){return e===0?this.cn:this.ln}an(){return this.un.an()}reset(){this.un.reset()}};var $n=class r{constructor(e,t,n,i){this.Pn=e,this.Tn=t,this.In=n,this.dn=i}En(){let e=this.dn.length,t=e===0||this.dn[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.dn,0),t!==e?n.set([0],this.dn.length):++n[n.length-1],new r(this.Pn,this.Tn,this.In,n)}An(e,t,n){return{indexId:this.Pn,uid:e,arrayValue:ea(this.In),directionalValue:ea(this.dn),orderedDocumentKey:ea(t),documentKey:n.path.toArray()}}Rn(e,t,n){let i=this.An(e,t,n);return[i.indexId,i.uid,i.arrayValue,i.directionalValue,i.orderedDocumentKey,i.documentKey]}};function Xt(r,e){let t=r.Pn-e.Pn;return t!==0?t:(t=Tg(r.In,e.In),t!==0?t:(t=Tg(r.dn,e.dn),t!==0?t:U.comparator(r.Tn,e.Tn)))}function Tg(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function ea(r){return iu()?function(t){let n="";for(let i=0;i<t.length;i++)n+=String.fromCharCode(t[i]);return n}(r):r}function bg(r){return typeof r!="string"?r:function(t){let n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}(r)}var Sa=class{constructor(e){this.Vn=new se((t,n)=>Ee.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.mn=e.orderBy,this.fn=[];for(let t of e.filters){let n=t;n.isInequality()?this.Vn=this.Vn.add(n):this.fn.push(n)}}get gn(){return this.Vn.size>1}pn(e){if(z(e.collectionGroup===this.collectionId,49279),this.gn)return!1;let t=bl(e);if(t!==void 0&&!this.yn(t))return!1;let n=Ln(e),i=new Set,s=0,o=0;for(;s<n.length&&this.yn(n[s]);++s)i=i.add(n[s].fieldPath.canonicalString());if(s===n.length)return!0;if(this.Vn.size>0){let c=this.Vn.getIterator().getNext();if(!i.has(c.field.canonicalString())){let u=n[s];if(!this.wn(c,u)||!this.Sn(this.mn[o++],u))return!1}++s}for(;s<n.length;++s){let c=n[s];if(o>=this.mn.length||!this.Sn(this.mn[o++],c))return!1}return!0}bn(){if(this.gn)return null;let e=new se(Ee.comparator),t=[];for(let n of this.fn)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new Cr(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new Cr(n.field,0))}for(let n of this.mn)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new Cr(n.field,n.dir==="asc"?0:1)));return new Vr(Vr.UNKNOWN_ID,this.collectionId,t,ls.empty())}yn(e){for(let t of this.fn)if(this.wn(t,e))return!0;return!1}wn(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}Sn(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function oy(r){var e,t;if(z(r instanceof Z||r instanceof ie,20012),r instanceof Z){if(r instanceof fa){let i=((t=(e=r.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>Z.create(r.field,"==",s)))||[];return ie.create(i,"or")}return r}let n=r.filters.map(i=>oy(i));return ie.create(n,r.op)}function pb(r){if(r.getFilters().length===0)return[];let e=uh(oy(r));return z(ay(e),7391),ah(e)||ch(e)?[e]:e.getFilters()}function ah(r){return r instanceof Z}function ch(r){return r instanceof ie&&Cd(r)}function ay(r){return ah(r)||ch(r)||function(t){if(t instanceof ie&&Vl(t)){for(let n of t.getFilters())if(!ah(n)&&!ch(n))return!1;return!0}return!1}(r)}function uh(r){if(z(r instanceof Z||r instanceof ie,34018),r instanceof Z)return r;if(r.filters.length===1)return uh(r.filters[0]);let e=r.filters.map(n=>uh(n)),t=ie.create(e,r.op);return t=Ra(t),ay(t)?t:(z(t instanceof ie,64498),z(Gr(t),40251),z(t.filters.length>1,57927),t.filters.reduce((n,i)=>Od(n,i)))}function Od(r,e){let t;return z(r instanceof Z||r instanceof ie,38388),z(e instanceof Z||e instanceof ie,25473),t=r instanceof Z?e instanceof Z?function(i,s){return ie.create([i,s],"and")}(r,e):Ag(r,e):e instanceof Z?Ag(e,r):function(i,s){if(z(i.filters.length>0&&s.filters.length>0,48005),Gr(i)&&Gr(s))return C_(i,s.getFilters());let o=Vl(i)?i:s,c=Vl(i)?s:i,u=o.filters.map(h=>Od(h,c));return ie.create(u,"or")}(r,e),Ra(t)}function Ag(r,e){if(Gr(e))return C_(e,r.getFilters());{let t=e.filters.map(n=>Od(r,n));return ie.create(t,"or")}}function Ra(r){if(z(r instanceof Z||r instanceof ie,11850),r instanceof Z)return r;let e=r.getFilters();if(e.length===1)return Ra(e[0]);if(R_(r))return r;let t=e.map(i=>Ra(i)),n=[];return t.forEach(i=>{i instanceof Z?n.push(i):i instanceof ie&&(i.op===r.op?n.push(...i.filters):n.push(i))}),n.length===1?n[0]:ie.create(n,r.op)}var lh=class{constructor(){this.Dn=new bs}addToCollectionParentIndex(e,t){return this.Dn.add(t),R.resolve()}getCollectionParents(e,t){return R.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return R.resolve()}deleteFieldIndex(e,t){return R.resolve()}deleteAllFieldIndexes(e){return R.resolve()}createTargetIndexes(e,t){return R.resolve()}getDocumentsMatchingTarget(e,t){return R.resolve(null)}getIndexType(e,t){return R.resolve(0)}getFieldIndexes(e,t){return R.resolve([])}getNextCollectionGroupToUpdate(e){return R.resolve(null)}getMinOffset(e,t){return R.resolve(Ze.min())}getMinOffsetFromCollectionGroup(e,t){return R.resolve(Ze.min())}updateCollectionGroup(e,t,n){return R.resolve()}updateIndexEntries(e,t){return R.resolve()}},bs=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),i=this.index[t]||new se(re.comparator),s=!i.has(n);return this.index[t]=i.add(n),s}has(e){let t=e.lastSegment(),n=e.popLast(),i=this.index[t];return i&&i.has(n)}getEntries(e){return(this.index[e]||new se(re.comparator)).toArray()}};var Sg="IndexedDbIndexManager",zo=new Uint8Array(0),hh=class{constructor(e,t){this.databaseId=t,this.vn=new bs,this.Cn=new at(n=>Yn(n),(n,i)=>Ds(n,i)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){let n=t.lastSegment(),i=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});let s={collectionId:n,parent:Le(i)};return Rg(e).put(s)}return R.resolve()}getCollectionParents(e,t){let n=[],i=IDBKeyRange.bound([t,""],[t_(t),""],!1,!0);return Rg(e).j(i).next(s=>{for(let o of s){if(o.collectionId!==t)break;n.push(yt(o.parent))}return n})}addFieldIndex(e,t){let n=Qi(e),i=function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete i.indexId;let s=n.add(i);if(t.indexState){let o=Ir(e);return s.next(c=>{o.put(vg(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){let n=Qi(e),i=Ir(e),s=wr(e);return n.delete(t.indexId).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=Qi(e),n=wr(e),i=Ir(e);return t.Y().next(()=>n.Y()).next(()=>i.Y())}createTargetIndexes(e,t){return R.forEach(this.Fn(t),n=>this.getIndexType(e,n).next(i=>{if(i===0||i===1){let s=new Sa(n).bn();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){let n=wr(e),i=!0,s=new Map;return R.forEach(this.Fn(t),o=>this.Mn(e,o).next(c=>{i&&(i=!!c),s.set(o,c)})).next(()=>{if(i){let o=Y(),c=[];return R.forEach(s,(u,h)=>{x(Sg,`Using index ${function(N){return`id=${N.indexId}|cg=${N.collectionGroup}|f=${N.fields.map(B=>`${B.fieldPath}:${B.kind}`).join(",")}`}(u)} to execute ${Yn(t)}`);let f=function(N,B){let H=bl(B);if(H===void 0)return null;for(let F of ma(N,H.fieldPath))switch(F.op){case"array-contains-any":return F.value.arrayValue.values||[];case"array-contains":return[F.value]}return null}(h,u),m=function(N,B){let H=new Map;for(let F of Ln(B))for(let w of ma(N,F.fieldPath))switch(w.op){case"==":case"in":H.set(F.fieldPath.canonicalString(),w.value);break;case"not-in":case"!=":return H.set(F.fieldPath.canonicalString(),w.value),Array.from(H.values())}return null}(h,u),_=function(N,B){let H=[],F=!0;for(let w of Ln(B)){let y=w.kind===0?sg(N,w.fieldPath,N.startAt):og(N,w.fieldPath,N.startAt);H.push(y.value),F&&(F=y.inclusive)}return new hn(H,F)}(h,u),S=function(N,B){let H=[],F=!0;for(let w of Ln(B)){let y=w.kind===0?og(N,w.fieldPath,N.endAt):sg(N,w.fieldPath,N.endAt);H.push(y.value),F&&(F=y.inclusive)}return new hn(H,F)}(h,u),D=this.xn(u,h,_),P=this.xn(u,h,S),b=this.On(u,h,m),V=this.Nn(u.indexId,f,D,_.inclusive,P,S.inclusive,b);return R.forEach(V,k=>n.H(k,t.limit).next(N=>{N.forEach(B=>{let H=U.fromSegments(B.documentKey);o.has(H)||(o=o.add(H),c.push(H))})}))}).next(()=>c)}return R.resolve(null)})}Fn(e){let t=this.Cn.get(e);return t||(e.filters.length===0?t=[e]:t=pb(ie.create(e.filters,"and")).map(n=>zl(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.Cn.set(e,t),t)}Nn(e,t,n,i,s,o,c){let u=(t!=null?t.length:1)*Math.max(n.length,s.length),h=u/(t!=null?t.length:1),f=[];for(let m=0;m<u;++m){let _=t?this.Bn(t[m/h]):zo,S=this.Ln(e,_,n[m%h],i),D=this.kn(e,_,s[m%h],o),P=c.map(b=>this.Ln(e,_,b,!0));f.push(...this.createRange(S,D,P))}return f}Ln(e,t,n,i){let s=new $n(e,U.empty(),t,n);return i?s:s.En()}kn(e,t,n,i){let s=new $n(e,U.empty(),t,n);return i?s.En():s}Mn(e,t){let n=new Sa(t),i=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,i).next(s=>{let o=null;for(let c of s)n.pn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o})}getIndexType(e,t){let n=2,i=this.Fn(t);return R.forEach(i,s=>this.Mn(e,s).next(o=>{o?n!==0&&o.fields.length<function(u){let h=new se(Ee.comparator),f=!1;for(let m of u.filters)for(let _ of m.getFlattenedFilters())_.field.isKeyField()||(_.op==="array-contains"||_.op==="array-contains-any"?f=!0:h=h.add(_.field));for(let m of u.orderBy)m.field.isKeyField()||(h=h.add(m.field));return h.size+(f?1:0)}(s)&&(n=1):n=0})).next(()=>function(o){return o.limit!==null}(t)&&i.length>1&&n===2?1:n)}qn(e,t){let n=new qn;for(let i of Ln(e)){let s=t.data.field(i.fieldPath);if(s==null)return null;let o=n.hn(i.kind);xt.Ut.bt(s,o)}return n.an()}Bn(e){let t=new qn;return xt.Ut.bt(e,t.hn(0)),t.an()}Qn(e,t){let n=new qn;return xt.Ut.bt(Pd(this.databaseId,t),n.hn(function(s){let o=Ln(s);return o.length===0?0:o[o.length-1].kind}(e))),n.an()}On(e,t,n){if(n===null)return[];let i=[];i.push(new qn);let s=0;for(let o of Ln(e)){let c=n[s++];for(let u of i)if(this.$n(t,o.fieldPath)&&ys(c))i=this.Un(i,o,c);else{let h=u.hn(o.kind);xt.Ut.bt(c,h)}}return this.Kn(i)}xn(e,t,n){return this.On(e,t,n.position)}Kn(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].an();return t}Un(e,t,n){let i=[...e],s=[];for(let o of n.arrayValue.values||[])for(let c of i){let u=new qn;u.seed(c.an()),xt.Ut.bt(o,u.hn(t.kind)),s.push(u)}return s}$n(e,t){return!!e.filters.find(n=>n instanceof Z&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=Qi(e),i=Ir(e);return(t?n.j(kl,IDBKeyRange.bound(t,t)):n.j()).next(s=>{let o=[];return R.forEach(s,c=>i.get([c.indexId,this.uid]).next(u=>{o.push(function(f,m){let _=m?new ls(m.sequenceNumber,new Ze(tr(m.readTime),new U(yt(m.documentKey)),m.largestBatchId)):ls.empty(),S=f.fields.map(([D,P])=>new Cr(Ee.fromServerFormat(D),P));return new Vr(f.indexId,f.collectionGroup,S,_)}(c,u))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,i)=>{let s=n.indexState.sequenceNumber-i.indexState.sequenceNumber;return s!==0?s:W(n.collectionGroup,i.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let i=Qi(e),s=Ir(e);return this.Wn(e).next(o=>i.j(kl,IDBKeyRange.bound(t,t)).next(c=>R.forEach(c,u=>s.put(vg(u.indexId,this.uid,o,n)))))}updateIndexEntries(e,t){let n=new Map;return R.forEach(t,(i,s)=>{let o=n.get(i.collectionGroup);return(o?R.resolve(o):this.getFieldIndexes(e,i.collectionGroup)).next(c=>(n.set(i.collectionGroup,c),R.forEach(c,u=>this.Gn(e,i,u).next(h=>{let f=this.zn(s,u);return h.isEqual(f)?R.resolve():this.jn(e,s,u,h,f)}))))})}Jn(e,t,n,i){return wr(e).put(i.An(this.uid,this.Qn(n,t.key),t.key))}Hn(e,t,n,i){return wr(e).delete(i.Rn(this.uid,this.Qn(n,t.key),t.key))}Gn(e,t,n){let i=wr(e),s=new se(Xt);return i.X({index:d_,range:IDBKeyRange.only([n.indexId,this.uid,ea(this.Qn(n,t))])},(o,c)=>{s=s.add(new $n(n.indexId,t,bg(c.arrayValue),bg(c.directionalValue)))}).next(()=>s)}zn(e,t){let n=new se(Xt),i=this.qn(t,e);if(i==null)return n;let s=bl(t);if(s!=null){let o=e.data.field(s.fieldPath);if(ys(o))for(let c of o.arrayValue.values||[])n=n.add(new $n(t.indexId,e.key,this.Bn(c),i))}else n=n.add(new $n(t.indexId,e.key,zo,i));return n}jn(e,t,n,i,s){x(Sg,"Updating index entries for document '%s'",t.key);let o=[];return function(u,h,f,m,_){let S=u.getIterator(),D=h.getIterator(),P=yr(S),b=yr(D);for(;P||b;){let V=!1,k=!1;if(P&&b){let N=f(P,b);N<0?k=!0:N>0&&(V=!0)}else P!=null?k=!0:V=!0;V?(m(b),b=yr(D)):k?(_(P),P=yr(S)):(P=yr(S),b=yr(D))}}(i,s,Xt,c=>{o.push(this.Jn(e,t,n,c))},c=>{o.push(this.Hn(e,t,n,c))}),R.waitFor(o)}Wn(e){let t=1;return Ir(e).X({index:h_,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,i,s)=>{s.done(),t=i.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((o,c)=>Xt(o,c)).filter((o,c,u)=>!c||Xt(o,u[c-1])!==0);let i=[];i.push(e);for(let o of n){let c=Xt(o,e),u=Xt(o,t);if(c===0)i[0]=e.En();else if(c>0&&u<0)i.push(o),i.push(o.En());else if(u>0)break}i.push(t);let s=[];for(let o=0;o<i.length;o+=2){if(this.Yn(i[o],i[o+1]))return[];let c=i[o].Rn(this.uid,zo,U.empty()),u=i[o+1].Rn(this.uid,zo,U.empty());s.push(IDBKeyRange.bound(c,u))}return s}Yn(e,t){return Xt(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Pg)}getMinOffset(e,t){return R.mapArray(this.Fn(t),n=>this.Mn(e,n).next(i=>i||q(44426))).next(Pg)}};function Rg(r){return Te(r,ps)}function wr(r){return Te(r,ns)}function Qi(r){return Te(r,Ed)}function Ir(r){return Te(r,ts)}function Pg(r){z(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let i=r[n].indexState.offset;vd(i,e)<0&&(e=i),t<i.largestBatchId&&(t=i.largestBatchId)}return new Ze(e.readTime,e.documentKey,t)}var Cg={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},cy=41943040,je=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};function uy(r,e,t){let n=r.store(ot),i=r.store(Mr),s=[],o=IDBKeyRange.only(t.batchId),c=0,u=n.X({range:o},(f,m,_)=>(c++,_.delete()));s.push(u.next(()=>{z(c===1,47070,{batchId:t.batchId})}));let h=[];for(let f of t.mutations){let m=c_(e,f.key.path,t.batchId);s.push(i.delete(m)),h.push(f.key)}return R.waitFor(s).next(()=>h)}function Pa(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw q(14731);e=r.noDocument}return JSON.stringify(e).length}je.DEFAULT_COLLECTION_PERCENTILE=10,je.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,je.DEFAULT=new je(cy,je.DEFAULT_COLLECTION_PERCENTILE,je.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),je.DISABLED=new je(-1,0,0);var Ca=class r{constructor(e,t,n,i){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=i,this.Zn={}}static yt(e,t,n,i){z(e.uid!=="",64387);let s=e.isAuthenticated()?e.uid:"";return new r(s,t,n,i)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Zt(e).X({index:Bn,range:n},(i,s,o)=>{t=!1,o.done()}).next(()=>t)}addMutationBatch(e,t,n,i){let s=Rr(e),o=Zt(e);return o.add({}).next(c=>{z(typeof c=="number",49019);let u=new ws(c,t,n,i),h=function(S,D,P){let b=P.baseMutations.map(k=>Ea(S.gt,k)),V=P.mutations.map(k=>Ea(S.gt,k));return{userId:D,batchId:P.batchId,localWriteTimeMs:P.localWriteTime.toMillis(),baseMutations:b,mutations:V}}(this.serializer,this.userId,u),f=[],m=new se((_,S)=>W(_.canonicalString(),S.canonicalString()));for(let _ of i){let S=c_(this.userId,_.key.path,c);m=m.add(_.key.path.popLast()),f.push(o.put(h)),f.push(s.put(S,hT))}return m.forEach(_=>{f.push(this.indexManager.addToCollectionParentIndex(e,_))}),e.addOnCommittedListener(()=>{this.Zn[c]=u.keys()}),R.waitFor(f).next(()=>u)})}lookupMutationBatch(e,t){return Zt(e).get(t).next(n=>n?(z(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),Un(this.serializer,n)):null)}Xn(e,t){return this.Zn[t]?R.resolve(this.Zn[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let i=n.keys();return this.Zn[t]=i,i}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,i=IDBKeyRange.lowerBound([this.userId,n]),s=null;return Zt(e).X({index:Bn,range:i},(o,c,u)=>{c.userId===this.userId&&(z(c.batchId>=n,47524,{er:n}),s=Un(this.serializer,c)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),n=Wn;return Zt(e).X({index:Bn,range:t,reverse:!0},(i,s,o)=>{n=s.batchId,o.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,Wn],[this.userId,Number.POSITIVE_INFINITY]);return Zt(e).j(Bn,t).next(n=>n.map(i=>Un(this.serializer,i)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Ho(this.userId,t.path),i=IDBKeyRange.lowerBound(n),s=[];return Rr(e).X({range:i},(o,c,u)=>{let[h,f,m]=o,_=yt(f);if(h===this.userId&&t.path.isEqual(_))return Zt(e).get(m).next(S=>{if(!S)throw q(61480,{tr:o,batchId:m});z(S.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:S.userId,batchId:m}),s.push(Un(this.serializer,S))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new se(W),i=[];return t.forEach(s=>{let o=Ho(this.userId,s.path),c=IDBKeyRange.lowerBound(o),u=Rr(e).X({range:c},(h,f,m)=>{let[_,S,D]=h,P=yt(S);_===this.userId&&s.path.isEqual(P)?n=n.add(D):m.done()});i.push(u)}),R.waitFor(i).next(()=>this.nr(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,i=n.length+1,s=Ho(this.userId,n),o=IDBKeyRange.lowerBound(s),c=new se(W);return Rr(e).X({range:o},(u,h,f)=>{let[m,_,S]=u,D=yt(_);m===this.userId&&n.isPrefixOf(D)?D.length===i&&(c=c.add(S)):f.done()}).next(()=>this.nr(e,c))}nr(e,t){let n=[],i=[];return t.forEach(s=>{i.push(Zt(e).get(s).next(o=>{if(o===null)throw q(35274,{batchId:s});z(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:s}),n.push(Un(this.serializer,o))}))}),R.waitFor(i).next(()=>n)}removeMutationBatch(e,t){return uy(e.ce,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.rr(t.batchId)}),R.forEach(n,i=>this.referenceDelegate.markPotentiallyOrphaned(e,i))))}rr(e){delete this.Zn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return R.resolve();let n=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),i=[];return Rr(e).X({range:n},(s,o,c)=>{if(s[0]===this.userId){let u=yt(s[1]);i.push(u)}else c.done()}).next(()=>{z(i.length===0,56720,{ir:i.map(s=>s.canonicalString())})})})}containsKey(e,t){return ly(e,this.userId,t)}sr(e){return hy(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:Wn,lastStreamToken:""})}};function ly(r,e,t){let n=Ho(e,t.path),i=n[1],s=IDBKeyRange.lowerBound(n),o=!1;return Rr(r).X({range:s,Z:!0},(c,u,h)=>{let[f,m,_]=c;f===e&&m===i&&(o=!0),h.done()}).next(()=>o)}function Zt(r){return Te(r,ot)}function Rr(r){return Te(r,Mr)}function hy(r){return Te(r,ds)}var Jr=class r{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new r(0)}static ur(){return new r(-1)}};var dh=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.cr(e).next(t=>{let n=new Jr(t.highestTargetId);return t.highestTargetId=n.next(),this.lr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.cr(e).next(t=>G.fromTimestamp(new he(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.cr(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.cr(e).next(i=>(i.highestListenSequenceNumber=t,n&&(i.lastRemoteSnapshotVersion=n.toTimestamp()),t>i.highestListenSequenceNumber&&(i.highestListenSequenceNumber=t),this.lr(e,i)))}addTargetData(e,t){return this.hr(e,t).next(()=>this.cr(e).next(n=>(n.targetCount+=1,this.Pr(t,n),this.lr(e,n))))}updateTargetData(e,t){return this.hr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>Er(e).delete(t.targetId)).next(()=>this.cr(e)).next(n=>(z(n.targetCount>0,8065),n.targetCount-=1,this.lr(e,n)))}removeTargets(e,t,n){let i=0,s=[];return Er(e).X((o,c)=>{let u=Zi(c);u.sequenceNumber<=t&&n.get(u.targetId)===null&&(i++,s.push(this.removeTargetData(e,u)))}).next(()=>R.waitFor(s)).next(()=>i)}forEachTarget(e,t){return Er(e).X((n,i)=>{let s=Zi(i);t(s)})}cr(e){return kg(e).get(ca).next(t=>(z(t!==null,2888),t))}lr(e,t){return kg(e).put(ca,t)}hr(e,t){return Er(e).put(iy(this.serializer,t))}Pr(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.cr(e).next(t=>t.targetCount)}getTargetData(e,t){let n=Yn(t),i=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),s=null;return Er(e).X({range:i,index:l_},(o,c,u)=>{let h=Zi(c);Ds(t,h.target)&&(s=h,u.done())}).next(()=>s)}addMatchingKeys(e,t,n){let i=[],s=tn(e);return t.forEach(o=>{let c=Le(o.path);i.push(s.put({targetId:n,path:c})),i.push(this.referenceDelegate.addReference(e,n,o))}),R.waitFor(i)}removeMatchingKeys(e,t,n){let i=tn(e);return R.forEach(t,s=>{let o=Le(s.path);return R.waitFor([i.delete([n,o]),this.referenceDelegate.removeReference(e,n,s)])})}removeMatchingKeysForTargetId(e,t){let n=tn(e),i=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(i)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),i=tn(e),s=Y();return i.X({range:n,Z:!0},(o,c,u)=>{let h=yt(o[1]),f=new U(h);s=s.add(f)}).next(()=>s)}containsKey(e,t){let n=Le(t.path),i=IDBKeyRange.bound([n],[t_(n)],!1,!0),s=0;return tn(e).X({index:Id,Z:!0,range:i},([o,c],u,h)=>{o!==0&&(s++,h.done())}).next(()=>s>0)}Et(e,t){return Er(e).get(t).next(n=>n?Zi(n):null)}};function Er(r){return Te(r,Fr)}function kg(r){return Te(r,Kn)}function tn(r){return Te(r,Ur)}var Dg="LruGarbageCollector",dy=1048576;function Ng([r,e],[t,n]){let i=W(r,t);return i===0?W(e,n):i}var fh=class{constructor(e){this.Tr=e,this.buffer=new se(Ng),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();Ng(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},ka=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){x(Dg,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){wn(t)?x(Dg,"Ignoring IndexedDB error during garbage collection: ",t):await vn(t)}await this.Rr(3e5)})}},ph=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return R.resolve(Ve.ue);let n=new fh(t);return this.Vr.forEachTarget(e,i=>n.Er(i.sequenceNumber)).next(()=>this.Vr.gr(e,i=>n.Er(i))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Vr.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(x("LruGarbageCollector","Garbage collection skipped; disabled"),R.resolve(Cg)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(x("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Cg):this.pr(e,t))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let n,i,s,o,c,u,h,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(m=>(m>this.params.maximumSequenceNumbersToCollect?(x("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,o=Date.now(),this.nthSequenceNumber(e,i))).next(m=>(n=m,c=Date.now(),this.removeTargets(e,n,t))).next(m=>(s=m,u=Date.now(),this.removeOrphanedDocuments(e,n))).next(m=>(h=Date.now(),Tr()<=X.DEBUG&&x("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${i} in `+(c-o)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${m} documents in `+(h-u)+`ms
Total Duration: ${h-f}ms`),R.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m})))}};function fy(r,e){return new ph(r,e)}var mh=class{constructor(e,t){this.db=e,this.garbageCollector=fy(this,t)}mr(e){let t=this.yr(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(i=>n+i))}yr(e){let t=0;return this.gr(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}gr(e,t){return this.wr(e,(n,i)=>t(i))}addReference(e,t,n){return Go(e,n)}removeReference(e,t,n){return Go(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Go(e,t)}Sr(e,t){return function(i,s){let o=!1;return hy(i).ee(c=>ly(i,c,s).next(u=>(u&&(o=!0),R.resolve(!u)))).next(()=>o)}(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),i=[],s=0;return this.wr(e,(o,c)=>{if(c<=t){let u=this.Sr(e,o).next(h=>{if(!h)return s++,n.getEntry(e,o).next(()=>(n.removeEntry(o,G.min()),tn(e).delete(function(m){return[0,Le(m.path)]}(o))))});i.push(u)}}).next(()=>R.waitFor(i)).next(()=>n.apply(e)).next(()=>s)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Go(e,t)}wr(e,t){let n=tn(e),i,s=Ve.ue;return n.X({index:Id},([o,c],{path:u,sequenceNumber:h})=>{o===0?(s!==Ve.ue&&t(new U(yt(i)),s),s=h,i=u):s=Ve.ue}).next(()=>{s!==Ve.ue&&t(new U(yt(i)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Go(r,e){return tn(r).put(function(n,i){return{targetId:0,path:Le(n.path),sequenceNumber:i}}(e,r.currentSequenceNumber))}var Da=class{constructor(){this.changes=new at(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Pe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?R.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var gh=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return Vn(e).put(n)}removeEntry(e,t,n){return Vn(e).delete(function(s,o){let c=s.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],ba(o),c[c.length-1]]}(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.br(e,n)))}getEntry(e,t){let n=Pe.newInvalidDocument(t);return Vn(e).X({index:Qo,range:IDBKeyRange.only(Ji(t))},(i,s)=>{n=this.Dr(t,s)}).next(()=>n)}vr(e,t){let n={size:0,document:Pe.newInvalidDocument(t)};return Vn(e).X({index:Qo,range:IDBKeyRange.only(Ji(t))},(i,s)=>{n={document:this.Dr(t,s),size:Pa(s)}}).next(()=>n)}getEntries(e,t){let n=He();return this.Cr(e,t,(i,s)=>{let o=this.Dr(i,s);n=n.insert(i,o)}).next(()=>n)}Fr(e,t){let n=He(),i=new ce(U.comparator);return this.Cr(e,t,(s,o)=>{let c=this.Dr(s,o);n=n.insert(s,c),i=i.insert(s,Pa(o))}).next(()=>({documents:n,Mr:i}))}Cr(e,t,n){if(t.isEmpty())return R.resolve();let i=new se(Vg);t.forEach(u=>i=i.add(u));let s=IDBKeyRange.bound(Ji(i.first()),Ji(i.last())),o=i.getIterator(),c=o.getNext();return Vn(e).X({index:Qo,range:s},(u,h,f)=>{let m=U.fromSegments([...h.prefixPath,h.collectionGroup,h.documentId]);for(;c&&Vg(c,m)<0;)n(c,null),c=o.getNext();c&&c.isEqual(m)&&(n(c,h),c=o.hasNext()?o.getNext():null),c?f.G(Ji(c)):f.done()}).next(()=>{for(;c;)n(c,null),c=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,t,n,i,s){let o=t.path,c=[o.popLast().toArray(),o.lastSegment(),ba(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],u=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Vn(e).j(IDBKeyRange.bound(c,u,!0)).next(h=>{s?.incrementDocumentReadCount(h.length);let f=He();for(let m of h){let _=this.Dr(U.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);_.isFoundDocument()&&(Ns(t,_)||i.has(_.key))&&(f=f.insert(_.key,_))}return f})}getAllFromCollectionGroup(e,t,n,i){let s=He(),o=xg(t,n),c=xg(t,Ze.max());return Vn(e).X({index:u_,range:IDBKeyRange.bound(o,c,!0)},(u,h,f)=>{let m=this.Dr(U.fromSegments(h.prefixPath.concat(h.collectionGroup,h.documentId)),h);s=s.insert(m.key,m),s.size===i&&f.done()}).next(()=>s)}newChangeBuffer(e){return new _h(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Og(e).get(Cl).next(t=>(z(!!t,20021),t))}br(e,t){return Og(e).put(Cl,t)}Dr(e,t){if(t){let n=db(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(G.min())))return n}return Pe.newInvalidDocument(e)}};function py(r){return new gh(r)}var _h=class extends Da{constructor(e,t){super(),this.Or=e,this.trackRemovals=t,this.Nr=new at(n=>n.toString(),(n,i)=>n.isEqual(i))}applyChanges(e){let t=[],n=0,i=new se((s,o)=>W(s.canonicalString(),o.canonicalString()));return this.changes.forEach((s,o)=>{let c=this.Nr.get(s);if(t.push(this.Or.removeEntry(e,s,c.readTime)),o.isValidDocument()){let u=_g(this.Or.serializer,o);i=i.add(s.path.popLast());let h=Pa(u);n+=h-c.size,t.push(this.Or.addEntry(e,s,u))}else if(n-=c.size,this.trackRemovals){let u=_g(this.Or.serializer,o.convertToNoDocument(G.min()));t.push(this.Or.addEntry(e,s,u))}}),i.forEach(s=>{t.push(this.Or.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.Or.updateMetadata(e,n)),R.waitFor(t)}getFromCache(e,t){return this.Or.vr(e,t).next(n=>(this.Nr.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.Or.Fr(e,t).next(({documents:n,Mr:i})=>(i.forEach((s,o)=>{this.Nr.set(s,{size:o,readTime:n.get(s).readTime})}),n))}};function Og(r){return Te(r,fs)}function Vn(r){return Te(r,aa)}function Ji(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function xg(r,e){let t=e.documentKey.path.toArray();return[r,ba(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Vg(r,e){let t=r.path.toArray(),n=e.path.toArray(),i=0;for(let s=0;s<t.length-2&&s<n.length-2;++s)if(i=W(t[s],n[s]),i)return i;return i=W(t.length,n.length),i||(i=W(t[t.length-2],n[n.length-2]),i||W(t[t.length-1],n[n.length-1]))}var yh=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Na=class{constructor(e,t,n,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=i}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(n=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(n!==null&&os(n.mutation,i,Ke.empty(),he.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Y()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Y()){let i=vt();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,n).next(s=>{let o=Xi();return s.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let n=vt();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Y()))}populateOverlays(e,t,n){let i=[];return n.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,n,i){let s=He(),o=ss(),c=function(){return ss()}();return t.forEach((u,h)=>{let f=n.get(h.key);i.has(h.key)&&(f===void 0||f.mutation instanceof ct)?s=s.insert(h.key,h):f!==void 0?(o.set(h.key,f.mutation.getFieldMask()),os(f.mutation,h,f.mutation.getFieldMask(),he.now())):o.set(h.key,Ke.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((h,f)=>o.set(h,f)),t.forEach((h,f)=>{var m;return c.set(h,new yh(f,(m=o.get(h))!==null&&m!==void 0?m:null))}),c))}recalculateAndSaveOverlays(e,t){let n=ss(),i=new ce((o,c)=>o-c),s=Y();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let h=t.get(u);if(h===null)return;let f=n.get(u)||Ke.empty();f=c.applyToLocalView(h,f),n.set(u,f);let m=(i.get(c.batchId)||Y()).add(u);i=i.insert(c.batchId,m)})}).next(()=>{let o=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,f=u.value,m=F_();f.forEach(_=>{if(!s.has(_)){let S=z_(t.get(_),n.get(_));S!==null&&m.set(_,S),s=s.add(_)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,m))}return R.waitFor(o)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,i){return function(o){return U.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):UT(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,i):this.getDocumentsMatchingCollectionQuery(e,t,n,i)}getNextDocuments(e,t,n,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,i).next(s=>{let o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,i-s.size):R.resolve(vt()),c=xr,u=s;return o.next(h=>R.forEach(h,(f,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),s.get(f)?R.resolve():this.remoteDocumentCache.getEntry(e,f).next(_=>{u=u.insert(f,_)}))).next(()=>this.populateOverlays(e,h,s)).next(()=>this.computeViews(e,u,h,Y())).next(f=>({batchId:c,changes:M_(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new U(t)).next(n=>{let i=Xi();return n.isFoundDocument()&&(i=i.insert(n.key,n)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,n,i){let s=t.collectionGroup,o=Xi();return this.indexManager.getCollectionParents(e,s).next(c=>R.forEach(c,u=>{let h=function(m,_){return new Xn(_,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,n,i).next(f=>{f.forEach((m,_)=>{o=o.insert(m,_)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,n,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,s,i))).next(o=>{s.forEach((u,h)=>{let f=h.getKey();o.get(f)===null&&(o=o.insert(f,Pe.newInvalidDocument(f)))});let c=Xi();return o.forEach((u,h)=>{let f=s.get(u);f!==void 0&&os(f.mutation,h,Ke.empty(),he.now()),Ns(t,h)&&(c=c.insert(u,h))}),c})}};var vh=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return R.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,function(i){return{id:i.id,version:i.version,createTime:qe(i.createTime)}}(t)),R.resolve()}getNamedQuery(e,t){return R.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,function(i){return{name:i.name,query:sy(i.bundledQuery),readTime:qe(i.readTime)}}(t)),R.resolve()}};var wh=class{constructor(){this.overlays=new ce(U.comparator),this.kr=new Map}getOverlay(e,t){return R.resolve(this.overlays.get(t))}getOverlays(e,t){let n=vt();return R.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&n.set(i,s)})).next(()=>n)}saveOverlays(e,t,n){return n.forEach((i,s)=>{this.wt(e,t,s)}),R.resolve()}removeOverlaysForBatchId(e,t,n){let i=this.kr.get(n);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(n)),R.resolve()}getOverlaysForCollection(e,t,n){let i=vt(),s=t.length+1,o=new U(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>n&&i.set(u.getKey(),u)}return R.resolve(i)}getOverlaysForCollectionGroup(e,t,n,i){let s=new ce((h,f)=>h-f),o=this.overlays.getIterator();for(;o.hasNext();){let h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>n){let f=s.get(h.largestBatchId);f===null&&(f=vt(),s=s.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}let c=vt(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((h,f)=>c.set(h,f)),!(c.size()>=i)););return R.resolve(c)}wt(e,t,n){let i=this.overlays.get(n.key);if(i!==null){let o=this.kr.get(i.largestBatchId).delete(n.key);this.kr.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new Is(t,n));let s=this.kr.get(t);s===void 0&&(s=Y(),this.kr.set(t,s)),this.kr.set(t,s.add(n.key))}};var Ih=class{constructor(){this.sessionToken=Ie.EMPTY_BYTE_STRING}getSessionToken(e){return R.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,R.resolve()}};var As=class{constructor(){this.qr=new se(ve.Qr),this.$r=new se(ve.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let n=new ve(e,t);this.qr=this.qr.add(n),this.$r=this.$r.add(n)}Kr(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Wr(new ve(e,t))}Gr(e,t){e.forEach(n=>this.removeReference(n,t))}zr(e){let t=new U(new re([])),n=new ve(t,e),i=new ve(t,e+1),s=[];return this.$r.forEachInRange([n,i],o=>{this.Wr(o),s.push(o.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new U(new re([])),n=new ve(t,e),i=new ve(t,e+1),s=Y();return this.$r.forEachInRange([n,i],o=>{s=s.add(o.key)}),s}containsKey(e){let t=new ve(e,0),n=this.qr.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},ve=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return U.comparator(e.key,t.key)||W(e.Hr,t.Hr)}static Ur(e,t){return W(e.Hr,t.Hr)||U.comparator(e.key,t.key)}};var Eh=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new se(ve.Qr)}checkEmpty(e){return R.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new ws(s,t,n,i);this.mutationQueue.push(o);for(let c of i)this.Yr=this.Yr.add(new ve(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return R.resolve(o)}lookupMutationBatch(e,t){return R.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,i=this.Xr(n),s=i<0?0:i;return R.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return R.resolve(this.mutationQueue.length===0?Wn:this.er-1)}getAllMutationBatches(e){return R.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new ve(t,0),i=new ve(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([n,i],o=>{let c=this.Zr(o.Hr);s.push(c)}),R.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new se(W);return t.forEach(i=>{let s=new ve(i,0),o=new ve(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,o],c=>{n=n.add(c.Hr)})}),R.resolve(this.ei(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,i=n.length+1,s=n;U.isDocumentKey(s)||(s=s.child(""));let o=new ve(new U(s),0),c=new se(W);return this.Yr.forEachWhile(u=>{let h=u.key.path;return!!n.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Hr)),!0)},o),R.resolve(this.ei(c))}ei(e){let t=[];return e.forEach(n=>{let i=this.Zr(n);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){z(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Yr;return R.forEach(t.mutations,i=>{let s=new ve(i.key,t.batchId);return n=n.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.Yr=n})}rr(e){}containsKey(e,t){let n=new ve(t,0),i=this.Yr.firstAfterOrEqual(n);return R.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,R.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Th=class{constructor(e){this.ni=e,this.docs=function(){return new ce(U.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,i=this.docs.get(n),s=i?i.size:0,o=this.ni(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return R.resolve(n?n.document.mutableCopy():Pe.newInvalidDocument(t))}getEntries(e,t){let n=He();return t.forEach(i=>{let s=this.docs.get(i);n=n.insert(i,s?s.document.mutableCopy():Pe.newInvalidDocument(i))}),R.resolve(n)}getDocumentsMatchingQuery(e,t,n,i){let s=He(),o=t.path,c=new U(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:f}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||vd(i_(f),n)<=0||(i.has(f.key)||Ns(t,f))&&(s=s.insert(f.key,f.mutableCopy()))}return R.resolve(s)}getAllFromCollectionGroup(e,t,n,i){q(9500)}ri(e,t){return R.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new bh(this)}getSize(e){return R.resolve(this.size)}},bh=class extends Da{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach((n,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(n)}),R.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Ah=class{constructor(e){this.persistence=e,this.ii=new at(t=>Yn(t),Ds),this.lastRemoteSnapshotVersion=G.min(),this.highestTargetId=0,this.si=0,this.oi=new As,this.targetCount=0,this._i=Jr.ar()}forEachTarget(e,t){return this.ii.forEach((n,i)=>t(i)),R.resolve()}getLastRemoteSnapshotVersion(e){return R.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return R.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),R.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.si&&(this.si=t),R.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new Jr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,R.resolve()}updateTargetData(e,t){return this.hr(t),R.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,R.resolve()}removeTargets(e,t,n){let i=0,s=[];return this.ii.forEach((o,c)=>{c.sequenceNumber<=t&&n.get(c.targetId)===null&&(this.ii.delete(o),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),R.waitFor(s).next(()=>i)}getTargetCount(e){return R.resolve(this.targetCount)}getTargetData(e,t){let n=this.ii.get(t)||null;return R.resolve(n)}addMatchingKeys(e,t,n){return this.oi.Kr(t,n),R.resolve()}removeMatchingKeys(e,t,n){this.oi.Gr(t,n);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),R.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),R.resolve()}getMatchingKeysForTargetId(e,t){let n=this.oi.Jr(t);return R.resolve(n)}containsKey(e,t){return R.resolve(this.oi.containsKey(t))}};var Ss=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new Ve(0),this.ci=!1,this.ci=!0,this.li=new Ih,this.referenceDelegate=e(this),this.hi=new Ah(this),this.indexManager=new lh,this.remoteDocumentCache=function(i){return new Th(i)}(n=>this.referenceDelegate.Pi(n)),this.serializer=new Ta(t),this.Ti=new vh(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new wh,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.ai[e.toKey()];return n||(n=new Eh(t,this.referenceDelegate),this.ai[e.toKey()]=n),n}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,n){x("MemoryPersistence","Starting transaction:",e);let i=new Sh(this.ui.next());return this.referenceDelegate.Ii(),n(i).next(s=>this.referenceDelegate.di(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Ei(e,t){return R.or(Object.values(this.ai).map(n=>()=>n.containsKey(e,t)))}},Sh=class extends ia{constructor(e){super(),this.currentSequenceNumber=e}},Oa=class r{constructor(e){this.persistence=e,this.Ai=new As,this.Ri=null}static Vi(e){return new r(e)}get mi(){if(this.Ri)return this.Ri;throw q(60996)}addReference(e,t,n){return this.Ai.addReference(n,t),this.mi.delete(n.toString()),R.resolve()}removeReference(e,t,n){return this.Ai.removeReference(n,t),this.mi.add(n.toString()),R.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),R.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach(i=>this.mi.add(i.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.mi.add(s.toString()))}).next(()=>n.removeTargetData(e,t))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return R.forEach(this.mi,n=>{let i=U.fromPath(n);return this.fi(e,i).next(s=>{s||t.removeEntry(i,G.min())})}).next(()=>(this.Ri=null,t.apply(e)))}updateLimboDocument(e,t){return this.fi(e,t).next(n=>{n?this.mi.delete(t.toString()):this.mi.add(t.toString())})}Pi(e){return 0}fi(e,t){return R.or([()=>R.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},xa=class r{constructor(e,t){this.persistence=e,this.gi=new at(n=>Le(n.path),(n,i)=>n.isEqual(i)),this.garbageCollector=fy(this,t)}static Vi(e,t){return new r(e,t)}Ii(){}di(e){return R.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(i=>n+i))}yr(e){let t=0;return this.gr(e,n=>{t++}).next(()=>t)}gr(e,t){return R.forEach(this.gi,(n,i)=>this.Sr(e,n,i).next(s=>s?R.resolve():t(i)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,o=>this.Sr(e,o,t).next(c=>{c||(n++,s.removeEntry(o,G.min()))})).next(()=>s.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),R.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.gi.set(n,e.currentSequenceNumber),R.resolve()}removeReference(e,t,n){return this.gi.set(n,e.currentSequenceNumber),R.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),R.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Yo(e.data.value)),t}Sr(e,t,n){return R.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return R.resolve(i!==void 0&&i>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Rh=class{constructor(e){this.serializer=e}q(e,t,n,i){let s=new sa("createOrUpgrade",t);n<1&&i>=1&&(function(u){u.createObjectStore(ks)}(e),function(u){u.createObjectStore(ds,{keyPath:lT}),u.createObjectStore(ot,{keyPath:Hm,autoIncrement:!0}).createIndex(Bn,Qm,{unique:!0}),u.createObjectStore(Mr)}(e),Lg(e),function(u){u.createObjectStore(Mn)}(e));let o=R.resolve();return n<3&&i>=3&&(n!==0&&(function(u){u.deleteObjectStore(Ur),u.deleteObjectStore(Fr),u.deleteObjectStore(Kn)}(e),Lg(e)),o=o.next(()=>function(u){let h=u.store(Kn),f={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:G.min().toTimestamp(),targetCount:0};return h.put(ca,f)}(s))),n<4&&i>=4&&(n!==0&&(o=o.next(()=>function(u,h){return h.store(ot).j().next(m=>{u.deleteObjectStore(ot),u.createObjectStore(ot,{keyPath:Hm,autoIncrement:!0}).createIndex(Bn,Qm,{unique:!0});let _=h.store(ot),S=m.map(D=>_.put(D));return R.waitFor(S)})}(e,s))),o=o.next(()=>{(function(u){u.createObjectStore(qr,{keyPath:vT})})(e)})),n<5&&i>=5&&(o=o.next(()=>this.pi(s))),n<6&&i>=6&&(o=o.next(()=>(function(u){u.createObjectStore(fs)}(e),this.yi(s)))),n<7&&i>=7&&(o=o.next(()=>this.wi(s))),n<8&&i>=8&&(o=o.next(()=>this.Si(e,s))),n<9&&i>=9&&(o=o.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&i>=10&&(o=o.next(()=>this.bi(s))),n<11&&i>=11&&(o=o.next(()=>{(function(u){u.createObjectStore(rc,{keyPath:wT})})(e),function(u){u.createObjectStore(ic,{keyPath:IT})}(e)})),n<12&&i>=12&&(o=o.next(()=>{(function(u){let h=u.createObjectStore(sc,{keyPath:PT});h.createIndex(Dl,CT,{unique:!1}),h.createIndex(f_,kT,{unique:!1})})(e)})),n<13&&i>=13&&(o=o.next(()=>function(u){let h=u.createObjectStore(aa,{keyPath:dT});h.createIndex(Qo,fT),h.createIndex(u_,pT)}(e)).next(()=>this.Di(e,s)).next(()=>e.deleteObjectStore(Mn))),n<14&&i>=14&&(o=o.next(()=>this.Ci(e,s))),n<15&&i>=15&&(o=o.next(()=>function(u){u.createObjectStore(Ed,{keyPath:ET,autoIncrement:!0}).createIndex(kl,TT,{unique:!1}),u.createObjectStore(ts,{keyPath:bT}).createIndex(h_,AT,{unique:!1}),u.createObjectStore(ns,{keyPath:ST}).createIndex(d_,RT,{unique:!1})}(e))),n<16&&i>=16&&(o=o.next(()=>{t.objectStore(ts).clear()}).next(()=>{t.objectStore(ns).clear()})),n<17&&i>=17&&(o=o.next(()=>{(function(u){u.createObjectStore(Td,{keyPath:DT})})(e)})),n<18&&i>=18&&iu()&&(o=o.next(()=>{t.objectStore(ts).clear()}).next(()=>{t.objectStore(ns).clear()})),o}yi(e){let t=0;return e.store(Mn).X((n,i)=>{t+=Pa(i)}).next(()=>{let n={byteSize:t};return e.store(fs).put(Cl,n)})}pi(e){let t=e.store(ds),n=e.store(ot);return t.j().next(i=>R.forEach(i,s=>{let o=IDBKeyRange.bound([s.userId,Wn],[s.userId,s.lastAcknowledgedBatchId]);return n.j(Bn,o).next(c=>R.forEach(c,u=>{z(u.userId===s.userId,18650,"Cannot process batch from unexpected user",{batchId:u.batchId});let h=Un(this.serializer,u);return uy(e,s.userId,h).next(()=>{})}))}))}wi(e){let t=e.store(Ur),n=e.store(Mn);return e.store(Kn).get(ca).next(i=>{let s=[];return n.X((o,c)=>{let u=new re(o),h=function(m){return[0,Le(m)]}(u);s.push(t.get(h).next(f=>f?R.resolve():(m=>t.put({targetId:0,path:Le(m),sequenceNumber:i.highestListenSequenceNumber}))(u)))}).next(()=>R.waitFor(s))})}Si(e,t){e.createObjectStore(ps,{keyPath:yT});let n=t.store(ps),i=new bs,s=o=>{if(i.add(o)){let c=o.lastSegment(),u=o.popLast();return n.put({collectionId:c,parent:Le(u)})}};return t.store(Mn).X({Z:!0},(o,c)=>{let u=new re(o);return s(u.popLast())}).next(()=>t.store(Mr).X({Z:!0},([o,c,u],h)=>{let f=yt(c);return s(f.popLast())}))}bi(e){let t=e.store(Fr);return t.X((n,i)=>{let s=Zi(i),o=iy(this.serializer,s);return t.put(o)})}Di(e,t){let n=t.store(Mn),i=[];return n.X((s,o)=>{let c=t.store(aa),u=function(m){return m.document?new U(re.fromString(m.document.name).popFirst(5)):m.noDocument?U.fromSegments(m.noDocument.path):m.unknownDocument?U.fromSegments(m.unknownDocument.path):q(36783)}(o).path.toArray(),h={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};i.push(c.put(h))}).next(()=>R.waitFor(i))}Ci(e,t){let n=t.store(ot),i=py(this.serializer),s=new Ss(Oa.Vi,this.serializer.gt);return n.j().next(o=>{let c=new Map;return o.forEach(u=>{var h;let f=(h=c.get(u.userId))!==null&&h!==void 0?h:Y();Un(this.serializer,u).keys().forEach(m=>f=f.add(m)),c.set(u.userId,f)}),R.forEach(c,(u,h)=>{let f=new Ae(h),m=Aa.yt(this.serializer,f),_=s.getIndexManager(f),S=Ca.yt(f,this.serializer,_,s.referenceDelegate);return new Na(i,S,m,_).recalculateAndSaveOverlaysForDocumentKeys(new ms(t,Ve.ue),u).next()})})}};function Lg(r){r.createObjectStore(Ur,{keyPath:gT}).createIndex(Id,_T,{unique:!0}),r.createObjectStore(Fr,{keyPath:"targetId"}).createIndex(l_,mT,{unique:!0}),r.createObjectStore(Kn)}var en="IndexedDbPersistence",hl=18e5,dl=5e3,fl="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",mb="main",Ph=class r{constructor(e,t,n,i,s,o,c,u,h,f,m=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Fi=s,this.window=o,this.document=c,this.Mi=h,this.xi=f,this.Oi=m,this.ui=null,this.ci=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Ni=null,this.inForeground=!1,this.Bi=null,this.Li=null,this.ki=Number.NEGATIVE_INFINITY,this.qi=_=>Promise.resolve(),!r.C())throw new M(O.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new mh(this,i),this.Qi=t+mb,this.serializer=new Ta(u),this.$i=new Lr(this.Qi,this.Oi,new Rh(this.serializer)),this.li=new rh,this.hi=new dh(this.referenceDelegate,this.serializer),this.remoteDocumentCache=py(this.serializer),this.Ti=new nh,this.window&&this.window.localStorage?this.Ui=this.window.localStorage:(this.Ui=null,f===!1&&me(en,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Ki().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new M(O.FAILED_PRECONDITION,fl);return this.Wi(),this.Gi(),this.zi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.hi.getHighestSequenceNumber(e))}).then(e=>{this.ui=new Ve(e,this.Mi)}).then(()=>{this.ci=!0}).catch(e=>(this.$i&&this.$i.close(),Promise.reject(e)))}ji(e){return this.qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.$i.setDatabaseDeletedListener(e)}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Fi.enqueueAndForget(async()=>{this.started&&await this.Ki()}))}Ki(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Wo(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Ji(e).next(t=>{t||(this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)))})}).next(()=>this.Hi(e)).next(t=>this.isPrimary&&!t?this.Yi(e).next(()=>!1):!!t&&this.Zi(e).next(()=>!0))).catch(e=>{if(wn(e))return x(en,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return x(en,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Fi.enqueueRetryable(()=>this.qi(e)),this.isPrimary=e})}Ji(e){return Yi(e).get(_r).next(t=>R.resolve(this.Xi(t)))}es(e){return Wo(e).delete(this.clientId)}async ts(){if(this.isPrimary&&!this.ns(this.ki,hl)){this.ki=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=Te(t,qr);return n.j().next(i=>{let s=this.rs(i,hl),o=i.filter(c=>s.indexOf(c)===-1);return R.forEach(o,c=>n.delete(c.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ui)for(let t of e)this.Ui.removeItem(this.ss(t.clientId))}}zi(){this.Li=this.Fi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Ki().then(()=>this.ts()).then(()=>this.zi()))}Xi(e){return!!e&&e.ownerId===this.clientId}Hi(e){return this.xi?R.resolve(!0):Yi(e).get(_r).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,dl)&&!this._s(t.ownerId)){if(this.Xi(t)&&this.networkEnabled)return!0;if(!this.Xi(t)){if(!t.allowTabSynchronization)throw new M(O.FAILED_PRECONDITION,fl);return!1}}return!(!this.networkEnabled||!this.inForeground)||Wo(e).j().next(n=>this.rs(n,dl).find(i=>{if(this.clientId!==i.clientId){let s=!this.networkEnabled&&i.networkEnabled,o=!this.inForeground&&i.inForeground,c=this.networkEnabled===i.networkEnabled;if(s||o&&c)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&x(en,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.ci=!1,this.us(),this.Li&&(this.Li.cancel(),this.Li=null),this.cs(),this.ls(),await this.$i.runTransaction("shutdown","readwrite",[ks,qr],e=>{let t=new ms(e,Ve.ue);return this.Yi(t).next(()=>this.es(t))}),this.$i.close(),this.hs()}rs(e,t){return e.filter(n=>this.ns(n.updateTimeMs,t)&&!this._s(n.clientId))}Ps(){return this.runTransaction("getActiveClients","readonly",e=>Wo(e).j().next(t=>this.rs(t,hl).map(n=>n.clientId)))}get started(){return this.ci}getGlobalsCache(){return this.li}getMutationQueue(e,t){return Ca.yt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new hh(e,this.serializer.gt.databaseId)}getDocumentOverlayCache(e){return Aa.yt(this.serializer,e)}getBundleCache(){return this.Ti}runTransaction(e,t,n){x(en,"Starting transaction:",e);let i=t==="readonly"?"readonly":"readwrite",s=function(u){return u===18?xT:u===17?__:u===16?OT:u===15?bd:u===14?g_:u===13?m_:u===12?NT:u===11?p_:void q(60245)}(this.Oi),o;return this.$i.runTransaction(e,i,s,c=>(o=new ms(c,this.ui?this.ui.next():Ve.ue),t==="readwrite-primary"?this.Ji(o).next(u=>!!u||this.Hi(o)).next(u=>{if(!u)throw me(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)),new M(O.FAILED_PRECONDITION,s_);return n(o)}).next(u=>this.Zi(o).next(()=>u)):this.Ts(o).next(()=>n(o)))).then(c=>(o.raiseOnCommittedEvent(),c))}Ts(e){return Yi(e).get(_r).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,dl)&&!this._s(t.ownerId)&&!this.Xi(t)&&!(this.xi||this.allowTabSynchronization&&t.allowTabSynchronization))throw new M(O.FAILED_PRECONDITION,fl)})}Zi(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Yi(e).put(_r,t)}static C(){return Lr.C()}Yi(e){let t=Yi(e);return t.get(_r).next(n=>this.Xi(n)?(x(en,"Releasing primary lease."),t.delete(_r)):R.resolve())}ns(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(me(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Wi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Bi=()=>{this.Fi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Ki()))},this.document.addEventListener("visibilitychange",this.Bi),this.inForeground=this.document.visibilityState==="visible")}cs(){this.Bi&&(this.document.removeEventListener("visibilitychange",this.Bi),this.Bi=null)}Gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Ni=()=>{this.us();let t=/(?:Version|Mobile)\/1[456]/;ru()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.Fi.enterRestrictedMode(!0),this.Fi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Ni))}ls(){this.Ni&&(this.window.removeEventListener("pagehide",this.Ni),this.Ni=null)}_s(e){var t;try{let n=((t=this.Ui)===null||t===void 0?void 0:t.getItem(this.ss(e)))!==null;return x(en,`Client '${e}' ${n?"is":"is not"} zombied in LocalStorage`),n}catch(n){return me(en,"Failed to get zombied client id.",n),!1}}us(){if(this.Ui)try{this.Ui.setItem(this.ss(this.clientId),String(Date.now()))}catch(e){me("Failed to set zombie client id.",e)}}hs(){if(this.Ui)try{this.Ui.removeItem(this.ss(this.clientId))}catch{}}ss(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function Yi(r){return Te(r,ks)}function Wo(r){return Te(r,qr)}function my(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}var Ch=class r{constructor(e,t,n,i){this.targetId=e,this.fromCache=t,this.Is=n,this.ds=i}static Es(e,t){let n=Y(),i=Y();for(let s of t.docChanges)switch(s.type){case 0:n=n.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new r(e,t.fromCache,n,i)}};var kh=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Va=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return ru()?8:o_(pe())>0?6:4}()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,n,i){let s={result:null};return this.ps(e,t).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.ys(e,t,i,n).next(o=>{s.result=o})}).next(()=>{if(s.result)return;let o=new kh;return this.ws(e,t,o).next(c=>{if(s.result=c,this.Rs)return this.Ss(e,t,o,c.size)})}).next(()=>s.result)}Ss(e,t,n,i){return n.documentReadCount<this.Vs?(Tr()<=X.DEBUG&&x("QueryEngine","SDK will not create cache indexes for query:",br(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),R.resolve()):(Tr()<=X.DEBUG&&x("QueryEngine","Query:",br(t),"scans",n.documentReadCount,"local documents and returns",i,"documents as results."),n.documentReadCount>this.fs*i?(Tr()<=X.DEBUG&&x("QueryEngine","The SDK decides to create cache indexes for query:",br(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Je(t))):R.resolve())}ps(e,t){if(ag(t))return R.resolve(null);let n=Je(t);return this.indexManager.getIndexType(e,n).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=Gl(t,null,"F"),n=Je(t)),this.indexManager.getDocumentsMatchingTarget(e,n).next(s=>{let o=Y(...s);return this.gs.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,n).next(u=>{let h=this.bs(t,c);return this.Ds(t,h,o,u.readTime)?this.ps(e,Gl(t,null,"F")):this.vs(e,h,t,u)}))})))}ys(e,t,n,i){return ag(t)||i.isEqual(G.min())?R.resolve(null):this.gs.getDocuments(e,n).next(s=>{let o=this.bs(t,s);return this.Ds(t,o,n,i)?R.resolve(null):(Tr()<=X.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),br(t)),this.vs(e,o,t,r_(i,xr)).next(c=>c))})}bs(e,t){let n=new se(V_(e));return t.forEach((i,s)=>{Ns(e,s)&&(n=n.add(s))}),n}Ds(e,t,n,i){if(e.limit===null)return!1;if(n.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,n){return Tr()<=X.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",br(t)),this.gs.getDocumentsMatchingQuery(e,t,Ze.min(),n)}vs(e,t,n,i){return this.gs.getDocumentsMatchingQuery(e,n,i).next(s=>(t.forEach(o=>{s=s.insert(o.key,o)}),s))}};var xd="LocalStore",gb=3e8,Dh=class{constructor(e,t,n,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new ce(W),this.Ms=new at(s=>Yn(s),Ds),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(n)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Na(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Fs))}};function gy(r,e,t,n){return new Dh(r,e,t,n)}async function _y(r,e){let t=j(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let i;return t.mutationQueue.getAllMutationBatches(n).next(s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(n))).next(s=>{let o=[],c=[],u=Y();for(let h of i){o.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}for(let h of s){c.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(n,u).next(h=>({Bs:h,removedBatchIds:o,addedBatchIds:c}))})})}function _b(r,e){let t=j(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return function(c,u,h,f){let m=h.batch,_=m.keys(),S=R.resolve();return _.forEach(D=>{S=S.next(()=>f.getEntry(u,D)).next(P=>{let b=h.docVersions.get(D);z(b!==null,48541),P.version.compareTo(b)<0&&(m.applyToRemoteDocument(P,h),P.isValidDocument()&&(P.setReadTime(h.commitVersion),f.addEntry(P)))})}),S.next(()=>c.mutationQueue.removeMutationBatch(u,m))}(t,n,e,s).next(()=>s.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,function(c){let u=Y();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u}(e))).next(()=>t.localDocuments.getDocuments(n,i))})}function yy(r){let e=j(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.hi.getLastRemoteSnapshotVersion(t))}function yb(r,e){let t=j(r),n=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let o=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach((f,m)=>{let _=i.get(m);if(!_)return;c.push(t.hi.removeMatchingKeys(s,f.removedDocuments,m).next(()=>t.hi.addMatchingKeys(s,f.addedDocuments,m)));let S=_.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?S=S.withResumeToken(Ie.EMPTY_BYTE_STRING,G.min()).withLastLimboFreeSnapshotVersion(G.min()):f.resumeToken.approximateByteSize()>0&&(S=S.withResumeToken(f.resumeToken,n)),i=i.insert(m,S),function(P,b,V){return P.resumeToken.approximateByteSize()===0||b.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=gb?!0:V.addedDocuments.size+V.modifiedDocuments.size+V.removedDocuments.size>0}(_,S,f)&&c.push(t.hi.updateTargetData(s,S))});let u=He(),h=Y();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,f))}),c.push(vb(s,o,e.documentUpdates).next(f=>{u=f.Ls,h=f.ks})),!n.isEqual(G.min())){let f=t.hi.getLastRemoteSnapshotVersion(s).next(m=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,n));c.push(f)}return R.waitFor(c).next(()=>o.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,h)).next(()=>u)}).then(s=>(t.Fs=i,s))}function vb(r,e,t){let n=Y(),i=Y();return t.forEach(s=>n=n.add(s)),e.getEntries(r,n).next(s=>{let o=He();return t.forEach((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(G.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):x(xd,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)}),{Ls:o,ks:i}})}function wb(r,e){let t=j(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=Wn),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function La(r,e){let t=j(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let i;return t.hi.getTargetData(n,e).next(s=>s?(i=s,R.resolve(i)):t.hi.allocateTargetId(n).next(o=>(i=new Qr(e,o,"TargetPurposeListen",n.currentSequenceNumber),t.hi.addTargetData(n,i).next(()=>i))))}).then(n=>{let i=t.Fs.get(n.targetId);return(i===null||n.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(n.targetId,n),t.Ms.set(e,n.targetId)),n})}async function Yr(r,e,t){let n=j(r),i=n.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",s,o=>n.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!wn(o))throw o;x(xd,`Failed to update sequence numbers for target ${e}: ${o}`)}n.Fs=n.Fs.remove(e),n.Ms.delete(i.target)}function Nh(r,e,t){let n=j(r),i=G.min(),s=Y();return n.persistence.runTransaction("Execute query","readwrite",o=>function(u,h,f){let m=j(u),_=m.Ms.get(f);return _!==void 0?R.resolve(m.Fs.get(_)):m.hi.getTargetData(h,f)}(n,o,Je(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,n.hi.getMatchingKeysForTargetId(o,c.targetId).next(u=>{s=u})}).next(()=>n.Cs.getDocumentsMatchingQuery(o,e,t?i:G.min(),t?s:Y())).next(c=>(Iy(n,x_(e),c),{documents:c,qs:s})))}function vy(r,e){let t=j(r),n=j(t.hi),i=t.Fs.get(e);return i?Promise.resolve(i.target):t.persistence.runTransaction("Get target data","readonly",s=>n.Et(s,e).next(o=>o?o.target:null))}function wy(r,e){let t=j(r),n=t.xs.get(e)||G.min();return t.persistence.runTransaction("Get new document changes","readonly",i=>t.Os.getAllFromCollectionGroup(i,e,r_(n,xr),Number.MAX_SAFE_INTEGER)).then(i=>(Iy(t,e,i),i))}function Iy(r,e,t){let n=r.xs.get(e)||G.min();t.forEach((i,s)=>{s.readTime.compareTo(n)>0&&(n=s.readTime)}),r.xs.set(e,n)}var Ey="firestore_clients";function Mg(r,e){return`${Ey}_${r}_${e}`}var Ty="firestore_mutations";function Fg(r,e,t){let n=`${Ty}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var by="firestore_targets";function pl(r,e){return`${by}_${r}_${e}`}var _t="SharedClientState",Ma=class r{constructor(e,t,n,i){this.user=e,this.batchId=t,this.state=n,this.error=i}static Ks(e,t,n){let i=JSON.parse(n),s,o=typeof i=="object"&&["pending","acknowledged","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return o&&i.error&&(o=typeof i.error.message=="string"&&typeof i.error.code=="string",o&&(s=new M(i.error.code,i.error.message))),o?new r(e,t,i.state,s):(me(_t,`Failed to parse mutation state for ID '${t}': ${n}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},as=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static Ks(e,t){let n=JSON.parse(t),i,s=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return s&&n.error&&(s=typeof n.error.message=="string"&&typeof n.error.code=="string",s&&(i=new M(n.error.code,n.error.message))),s?new r(e,n.state,i):(me(_t,`Failed to parse target state for ID '${e}': ${t}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Fa=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ks(e,t){let n=JSON.parse(t),i=typeof n=="object"&&n.activeTargetIds instanceof Array,s=kd();for(let o=0;i&&o<n.activeTargetIds.length;++o)i=a_(n.activeTargetIds[o]),s=s.add(n.activeTargetIds[o]);return i?new r(e,s):(me(_t,`Failed to parse client data for instance '${e}': ${t}`),null)}},Oh=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static Ks(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(me(_t,`Failed to parse online state: ${e}`),null)}},Rs=class{constructor(){this.activeTargetIds=kd()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},cs=class{constructor(e,t,n,i,s){this.window=e,this.Fi=t,this.persistenceKey=n,this.js=i,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Js=this.Hs.bind(this),this.Ys=new ce(W),this.started=!1,this.Zs=[];let o=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Xs=Mg(this.persistenceKey,this.js),this.eo=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ys=this.Ys.insert(this.js,new Rs),this.no=new RegExp(`^${Ey}_${o}_([^_]*)$`),this.ro=new RegExp(`^${Ty}_${o}_(\\d+)(?:_(.*))?$`),this.io=new RegExp(`^${by}_${o}_(\\d+)$`),this.so=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.oo=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.Js)}static C(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Ps();for(let n of e){if(n===this.js)continue;let i=this.getItem(Mg(this.persistenceKey,n));if(i){let s=Fa.Ks(n,i);s&&(this.Ys=this.Ys.insert(s.clientId,s))}}this._o();let t=this.storage.getItem(this.so);if(t){let n=this.ao(t);n&&this.uo(n)}for(let n of this.Zs)this.Hs(n);this.Zs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.eo,JSON.stringify(e))}getAllActiveQueryTargets(){return this.co(this.Ys)}isActiveQueryTarget(e){let t=!1;return this.Ys.forEach((n,i)=>{i.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.lo(e,"pending")}updateMutationState(e,t,n){this.lo(e,t,n),this.ho(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let i=this.storage.getItem(pl(this.persistenceKey,e));if(i){let s=as.Ks(e,i);s&&(n=s.state)}}return t&&this.Po.Gs(e),this._o(),n}removeLocalQueryTarget(e){this.Po.zs(e),this._o()}isLocalQueryTarget(e){return this.Po.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(pl(this.persistenceKey,e))}updateQueryState(e,t,n){this.To(e,t,n)}handleUserChange(e,t,n){t.forEach(i=>{this.ho(i)}),this.currentUser=e,n.forEach(i=>{this.addPendingMutation(i)})}setOnlineState(e){this.Io(e)}notifyBundleLoaded(e){this.Eo(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Js),this.removeItem(this.Xs),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return x(_t,"READ",e,t),t}setItem(e,t){x(_t,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){x(_t,"REMOVE",e),this.storage.removeItem(e)}Hs(e){let t=e;if(t.storageArea===this.storage){if(x(_t,"EVENT",t.key,t.newValue),t.key===this.Xs)return void me("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Fi.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.no.test(t.key)){if(t.newValue==null){let n=this.Ao(t.key);return this.Ro(n,null)}{let n=this.Vo(t.key,t.newValue);if(n)return this.Ro(n.clientId,n)}}else if(this.ro.test(t.key)){if(t.newValue!==null){let n=this.mo(t.key,t.newValue);if(n)return this.fo(n)}}else if(this.io.test(t.key)){if(t.newValue!==null){let n=this.po(t.key,t.newValue);if(n)return this.yo(n)}}else if(t.key===this.so){if(t.newValue!==null){let n=this.ao(t.newValue);if(n)return this.uo(n)}}else if(t.key===this.eo){let n=function(s){let o=Ve.ue;if(s!=null)try{let c=JSON.parse(s);z(typeof c=="number",30636,{wo:s}),o=c}catch(c){me(_t,"Failed to read sequence number from WebStorage",c)}return o}(t.newValue);n!==Ve.ue&&this.sequenceNumberHandler(n)}else if(t.key===this.oo){let n=this.So(t.newValue);await Promise.all(n.map(i=>this.syncEngine.bo(i)))}}}else this.Zs.push(t)})}}get Po(){return this.Ys.get(this.js)}_o(){this.setItem(this.Xs,this.Po.Ws())}lo(e,t,n){let i=new Ma(this.currentUser,e,t,n),s=Fg(this.persistenceKey,this.currentUser,e);this.setItem(s,i.Ws())}ho(e){let t=Fg(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Io(e){let t={clientId:this.js,onlineState:e};this.storage.setItem(this.so,JSON.stringify(t))}To(e,t,n){let i=pl(this.persistenceKey,e),s=new as(e,t,n);this.setItem(i,s.Ws())}Eo(e){let t=JSON.stringify(Array.from(e));this.setItem(this.oo,t)}Ao(e){let t=this.no.exec(e);return t?t[1]:null}Vo(e,t){let n=this.Ao(e);return Fa.Ks(n,t)}mo(e,t){let n=this.ro.exec(e),i=Number(n[1]),s=n[2]!==void 0?n[2]:null;return Ma.Ks(new Ae(s),i,t)}po(e,t){let n=this.io.exec(e),i=Number(n[1]);return as.Ks(i,t)}ao(e){return Oh.Ks(e)}So(e){return JSON.parse(e)}async fo(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Do(e.batchId,e.state,e.error);x(_t,`Ignoring mutation for non-active user ${e.user.uid}`)}yo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Ro(e,t){let n=t?this.Ys.insert(e,t):this.Ys.remove(e),i=this.co(this.Ys),s=this.co(n),o=[],c=[];return s.forEach(u=>{i.has(u)||o.push(u)}),i.forEach(u=>{s.has(u)||c.push(u)}),this.syncEngine.Co(o,c).then(()=>{this.Ys=n})}uo(e){this.Ys.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}co(e){let t=kd();return e.forEach((n,i)=>{t=t.unionWith(i.activeTargetIds)}),t}},Ua=class{constructor(){this.Fo=new Rs,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,n){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Rs,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var xh=class{xo(e){}shutdown(){}};var Ug="ConnectivityMonitor",qa=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){x(Ug,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){x(Ug,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Ko=null;function Vh(){return Ko===null?Ko=function(){return 268435456+Math.round(2147483648*Math.random())}():Ko++,"0x"+Ko.toString(16)}var ml="RestConnection",Ib={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Lh=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${n}/databases/${i}`,this.Ko=this.databaseId.database===ha?`project_id=${n}`:`project_id=${n}&database_id=${i}`}Wo(e,t,n,i,s){let o=Vh(),c=this.Go(e,t.toUriEncodedString());x(ml,`Sending RPC '${e}' ${o}:`,c,n);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,i,s);let{host:h}=new URL(c),f=zt(h);return this.jo(e,c,u,n,f).then(m=>(x(ml,`Received RPC '${e}' ${o}: `,m),m),m=>{throw cn(ml,`RPC '${e}' ${o} failed with error: `,m,"url: ",c,"request:",n),m})}Jo(e,t,n,i,s,o){return this.Wo(e,t,n,i,s)}zo(e,t,n){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+ii}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((i,s)=>e[s]=i),n&&n.headers.forEach((i,s)=>e[s]=i)}Go(e,t){let n=Ib[e];return`${this.$o}/v1/${t}:${n}`}terminate(){}};var Mh=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var xe="WebChannelConnection",Fh=class extends Lh{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,n,i,s){let o=Vh();return new Promise((c,u)=>{let h=new sl;h.setWithCredentials(!0),h.listenOnce(ol.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case Ki.NO_ERROR:let m=h.getResponseJson();x(xe,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(m)),c(m);break;case Ki.TIMEOUT:x(xe,`RPC '${e}' ${o} timed out`),u(new M(O.DEADLINE_EXCEEDED,"Request time out"));break;case Ki.HTTP_ERROR:let _=h.getStatus();if(x(xe,`RPC '${e}' ${o} failed with status:`,_,"response text:",h.getResponseText()),_>0){let S=h.getResponseJson();Array.isArray(S)&&(S=S[0]);let D=S?.error;if(D&&D.status&&D.message){let P=function(V){let k=V.toLowerCase().replace(/_/g,"-");return Object.values(O).indexOf(k)>=0?k:O.UNKNOWN}(D.status);u(new M(P,D.message))}else u(new M(O.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new M(O.UNAVAILABLE,"Connection failed."));break;default:q(9055,{c_:e,streamId:o,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{x(xe,`RPC '${e}' ${o} completed.`)}});let f=JSON.stringify(i);x(xe,`RPC '${e}' ${o} sending request:`,i),h.send(t,"POST",f,n,15)})}P_(e,t,n){let i=Vh(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=ul(),c=cl(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,n),u.encodeInitMessageHeaders=!0;let f=s.join("");x(xe,`Creating RPC '${e}' stream ${i}: ${f}`,u);let m=o.createWebChannel(f,u);this.T_(m);let _=!1,S=!1,D=new Mh({Ho:b=>{S?x(xe,`Not sending because RPC '${e}' stream ${i} is closed:`,b):(_||(x(xe,`Opening RPC '${e}' stream ${i} transport.`),m.open(),_=!0),x(xe,`RPC '${e}' stream ${i} sending:`,b),m.send(b))},Yo:()=>m.close()}),P=(b,V,k)=>{b.listen(V,N=>{try{k(N)}catch(B){setTimeout(()=>{throw B},0)}})};return P(m,gr.EventType.OPEN,()=>{S||(x(xe,`RPC '${e}' stream ${i} transport opened.`),D.s_())}),P(m,gr.EventType.CLOSE,()=>{S||(S=!0,x(xe,`RPC '${e}' stream ${i} transport closed`),D.__(),this.I_(m))}),P(m,gr.EventType.ERROR,b=>{S||(S=!0,cn(xe,`RPC '${e}' stream ${i} transport errored. Name:`,b.name,"Message:",b.message),D.__(new M(O.UNAVAILABLE,"The operation could not be completed")))}),P(m,gr.EventType.MESSAGE,b=>{var V;if(!S){let k=b.data[0];z(!!k,16349);let N=k,B=N?.error||((V=N[0])===null||V===void 0?void 0:V.error);if(B){x(xe,`RPC '${e}' stream ${i} received error:`,B);let H=B.status,F=function(v){let I=ye[v];if(I!==void 0)return W_(I)}(H),w=B.message;F===void 0&&(F=O.INTERNAL,w="Unknown error status: "+H+" with message "+B.message),S=!0,D.__(new M(F,w)),m.close()}else x(xe,`RPC '${e}' stream ${i} received:`,k),D.a_(k)}}),P(c,al.STAT_EVENT,b=>{b.stat===Bo.PROXY?x(xe,`RPC '${e}' stream ${i} detected buffering proxy`):b.stat===Bo.NOPROXY&&x(xe,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{D.o_()},0),D}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(t=>t===e)}};function Ay(){return typeof window<"u"?window:null}function ta(){return typeof document<"u"?document:null}function lc(r){return new Yl(r,!0)}var $a=class{constructor(e,t,n=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=n,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),n=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-n);i>0&&x("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var qg="PersistentStream",Ba=class{constructor(e,t,n,i,s,o,c,u){this.Fi=e,this.w_=n,this.S_=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new $a(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===O.RESOURCE_EXHAUSTED?(me(t.toString()),me("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===O.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,i])=>{this.b_===t&&this.W_(n,i)},n=>{e(()=>{let i=new M(O.UNKNOWN,"Fetching auth token failed: "+n.message);return this.G_(i)})})}W_(e,t){let n=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo(()=>{n(()=>this.listener.Zo())}),this.stream.e_(()=>{n(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{n(()=>this.G_(i))}),this.stream.onMessage(i=>{n(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return x(qg,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget(()=>this.b_===e?t():(x(qg,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Uh=class extends Ba{constructor(e,t,n,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,i,o),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=sb(this.serializer,e),n=function(s){if(!("targetChange"in s))return G.min();let o=s.targetChange;return o.targetIds&&o.targetIds.length?G.min():o.readTime?qe(o.readTime):G.min()}(e);return this.listener.J_(t,n)}H_(e){let t={};t.database=eh(this.serializer),t.addTarget=function(s,o){let c,u=o.target;if(c=pa(u)?{documents:X_(s,u)}:{query:Z_(s,u).Vt},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=K_(s,o.resumeToken);let h=Xl(s,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(G.min())>0){c.readTime=Hr(s,o.snapshotVersion.toTimestamp());let h=Xl(s,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);let n=ab(this.serializer,e);n&&(t.labels=n),this.k_(t)}Y_(e){let t={};t.database=eh(this.serializer),t.removeTarget=e,this.k_(t)}},qh=class extends Ba{constructor(e,t,n,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,i,o),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return z(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,z(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){z(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=ob(e.writeResults,e.commitTime),n=qe(e.commitTime);return this.listener.ta(n,t)}na(){let e={};e.database=eh(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>Ea(this.serializer,n))};this.k_(t)}};var $h=class{},Bh=class extends $h{constructor(e,t,n,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new M(O.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,n,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Wo(e,Zl(t,n),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new M(O.UNKNOWN,s.toString())})}Jo(e,t,n,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Jo(e,Zl(t,n),i,o,c,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new M(O.UNKNOWN,o.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},jh=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(me(t),this._a=!1):x("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var nr="RemoteStore",zh=class{constructor(e,t,n,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(o=>{n.enqueueAndForget(async()=>{sr(this)&&(x(nr,"Restarting streams for network reachability change."),await async function(u){let h=j(u);h.Ia.add(4),await Os(h),h.Aa.set("Unknown"),h.Ia.delete(4),await hc(h)}(this))})}),this.Aa=new jh(n,i)}};async function hc(r){if(sr(r))for(let e of r.da)await e(!0)}async function Os(r){for(let e of r.da)await e(!1)}function dc(r,e){let t=j(r);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Md(t)?Ld(t):oi(t).x_()&&Vd(t,e))}function Xr(r,e){let t=j(r),n=oi(t);t.Ta.delete(e),n.x_()&&Sy(t,e),t.Ta.size===0&&(n.x_()?n.B_():sr(t)&&t.Aa.set("Unknown"))}function Vd(r,e){if(r.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(G.min())>0){let t=r.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}oi(r).H_(e)}function Sy(r,e){r.Ra.$e(e),oi(r).Y_(e)}function Ld(r){r.Ra=new Jl({getRemoteKeysForTarget:e=>r.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>r.Ta.get(e)||null,lt:()=>r.datastore.serializer.databaseId}),oi(r).start(),r.Aa.aa()}function Md(r){return sr(r)&&!oi(r).M_()&&r.Ta.size>0}function sr(r){return j(r).Ia.size===0}function Ry(r){r.Ra=void 0}async function Eb(r){r.Aa.set("Online")}async function Tb(r){r.Ta.forEach((e,t)=>{Vd(r,e)})}async function bb(r,e){Ry(r),Md(r)?(r.Aa.la(e),Ld(r)):r.Aa.set("Unknown")}async function Ab(r,e,t){if(r.Aa.set("Online"),e instanceof va&&e.state===2&&e.cause)try{await async function(i,s){let o=s.cause;for(let c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,o),i.Ta.delete(c),i.Ra.removeTarget(c))}(r,e)}catch(n){x(nr,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await ja(r,n)}else if(e instanceof kr?r.Ra.Ye(e):e instanceof ya?r.Ra.it(e):r.Ra.et(e),!t.isEqual(G.min()))try{let n=await yy(r.localStore);t.compareTo(n)>=0&&await function(s,o){let c=s.Ra.Pt(o);return c.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let f=s.Ta.get(h);f&&s.Ta.set(h,f.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,h)=>{let f=s.Ta.get(u);if(!f)return;s.Ta.set(u,f.withResumeToken(Ie.EMPTY_BYTE_STRING,f.snapshotVersion)),Sy(s,u);let m=new Qr(f.target,u,h,f.sequenceNumber);Vd(s,m)}),s.remoteSyncer.applyRemoteEvent(c)}(r,t)}catch(n){x(nr,"Failed to raise snapshot:",n),await ja(r,n)}}async function ja(r,e,t){if(!wn(e))throw e;r.Ia.add(1),await Os(r),r.Aa.set("Offline"),t||(t=()=>yy(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{x(nr,"Retrying IndexedDB access"),await t(),r.Ia.delete(1),await hc(r)})}function Py(r,e){return e().catch(t=>ja(r,t,e))}async function si(r){let e=j(r),t=gn(e),n=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Wn;for(;Sb(e);)try{let i=await wb(e.localStore,n);if(i===null){e.Pa.length===0&&t.B_();break}n=i.batchId,Rb(e,i)}catch(i){await ja(e,i)}Cy(e)&&ky(e)}function Sb(r){return sr(r)&&r.Pa.length<10}function Rb(r,e){r.Pa.push(e);let t=gn(r);t.x_()&&t.Z_&&t.X_(e.mutations)}function Cy(r){return sr(r)&&!gn(r).M_()&&r.Pa.length>0}function ky(r){gn(r).start()}async function Pb(r){gn(r).na()}async function Cb(r){let e=gn(r);for(let t of r.Pa)e.X_(t.mutations)}async function kb(r,e,t){let n=r.Pa.shift(),i=Kl.from(n,e,t);await Py(r,()=>r.remoteSyncer.applySuccessfulWrite(i)),await si(r)}async function Db(r,e){e&&gn(r).Z_&&await async function(n,i){if(function(o){return XT(o)&&o!==O.ABORTED}(i.code)){let s=n.Pa.shift();gn(n).N_(),await Py(n,()=>n.remoteSyncer.rejectFailedWrite(s.batchId,i)),await si(n)}}(r,e),Cy(r)&&ky(r)}async function $g(r,e){let t=j(r);t.asyncQueue.verifyOperationInProgress(),x(nr,"RemoteStore received new credentials");let n=sr(t);t.Ia.add(3),await Os(t),n&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await hc(t)}async function Gh(r,e){let t=j(r);e?(t.Ia.delete(2),await hc(t)):e||(t.Ia.add(2),await Os(t),t.Aa.set("Unknown"))}function oi(r){return r.Va||(r.Va=function(t,n,i){let s=j(t);return s.ia(),new Uh(n,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(r.datastore,r.asyncQueue,{Zo:Eb.bind(null,r),e_:Tb.bind(null,r),n_:bb.bind(null,r),J_:Ab.bind(null,r)}),r.da.push(async e=>{e?(r.Va.N_(),Md(r)?Ld(r):r.Aa.set("Unknown")):(await r.Va.stop(),Ry(r))})),r.Va}function gn(r){return r.ma||(r.ma=function(t,n,i){let s=j(t);return s.ia(),new qh(n,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(r.datastore,r.asyncQueue,{Zo:()=>Promise.resolve(),e_:Pb.bind(null,r),n_:Db.bind(null,r),ea:Cb.bind(null,r),ta:kb.bind(null,r)}),r.da.push(async e=>{e?(r.ma.N_(),await si(r)):(await r.ma.stop(),r.Pa.length>0&&(x(nr,`Stopping write stream with ${r.Pa.length} pending writes`),r.Pa=[]))})),r.ma}var Wh=class r{constructor(e,t,n,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=i,this.removalCallback=s,this.deferred=new wt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,i,s){let o=Date.now()+n,c=new r(e,t,o,i,s);return c.start(n),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new M(O.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Fd(r,e){if(me("AsyncQueue",`${e}: ${r}`),wn(r))return new M(O.UNAVAILABLE,`${e}: ${r}`);throw r}var za=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||U.comparator(t.key,n.key):(t,n)=>U.comparator(t.key,n.key),this.keyedMap=Xi(),this.sortedSet=new ce(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=n.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};var Ga=class{constructor(){this.fa=new ce(U.comparator)}track(e){let t=e.doc.key,n=this.fa.get(t);n?e.type!==0&&n.type===3?this.fa=this.fa.insert(t,e):e.type===3&&n.type!==1?this.fa=this.fa.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.fa=this.fa.remove(t):e.type===1&&n.type===2?this.fa=this.fa.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):q(63341,{At:e,ga:n}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal((t,n)=>{e.push(n)}),e}},Zr=class r{constructor(e,t,n,i,s,o,c,u,h){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,n,i,s){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new r(e,t,za.emptySet(t),o,n,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&uc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==n[i].type||!t[i].doc.isEqual(n[i].doc))return!1;return!0}};var Kh=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}},Hh=class{constructor(){this.queries=Bg(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,n){let i=j(t),s=i.queries;i.queries=Bg(),s.forEach((o,c)=>{for(let u of c.wa)u.onError(n)})})(this,new M(O.ABORTED,"Firestore shutting down"))}};function Bg(){return new at(r=>O_(r),uc)}async function Nb(r,e){let t=j(r),n=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(n=2):(s=new Kh,n=e.ba()?0:1);try{switch(n){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(o){let c=Fd(o,`Initialization of query '${br(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&Ud(t)}async function Ob(r,e){let t=j(r),n=e.query,i=3,s=t.queries.get(n);if(s){let o=s.wa.indexOf(e);o>=0&&(s.wa.splice(o,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function xb(r,e){let t=j(r),n=!1;for(let i of e){let s=i.query,o=t.queries.get(s);if(o){for(let c of o.wa)c.Ca(i)&&(n=!0);o.ya=i}}n&&Ud(t)}function Vb(r,e,t){let n=j(r),i=n.queries.get(e);if(i)for(let s of i.wa)s.onError(t);n.queries.delete(e)}function Ud(r){r.Da.forEach(e=>{e.next()})}var Qh,jg;(jg=Qh||(Qh={})).Fa="default",jg.Cache="cache";var Jh=class{constructor(e,t,n){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=n||{}}Ca(e){if(!this.options.includeMetadataChanges){let n=[];for(let i of e.docChanges)i.type!==3&&n.push(i);e=new Zr(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let n=t!=="Offline";return(!this.options.ka||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Zr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Qh.Cache}};var Wa=class{constructor(e){this.key=e}},Ka=class{constructor(e){this.key=e}},Yh=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Y(),this.mutatedKeys=Y(),this.Xa=V_(e),this.eu=new za(this.Xa)}get tu(){return this.Ha}nu(e,t){let n=t?t.ru:new Ga,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,o=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((f,m)=>{let _=i.get(f),S=Ns(this.query,m)?m:null,D=!!_&&this.mutatedKeys.has(_.key),P=!!S&&(S.hasLocalMutations||this.mutatedKeys.has(S.key)&&S.hasCommittedMutations),b=!1;_&&S?_.data.isEqual(S.data)?D!==P&&(n.track({type:3,doc:S}),b=!0):this.iu(_,S)||(n.track({type:2,doc:S}),b=!0,(u&&this.Xa(S,u)>0||h&&this.Xa(S,h)<0)&&(c=!0)):!_&&S?(n.track({type:0,doc:S}),b=!0):_&&!S&&(n.track({type:1,doc:_}),b=!0,(u||h)&&(c=!0)),b&&(S?(o=o.add(S),s=P?s.add(f):s.delete(f)):(o=o.delete(f),s=s.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){let f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),s=s.delete(f.key),n.track({type:1,doc:f})}return{eu:o,ru:n,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let o=e.ru.pa();o.sort((f,m)=>function(S,D){let P=b=>{switch(b){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return q(20277,{At:b})}};return P(S)-P(D)}(f.type,m.type)||this.Xa(f.doc,m.doc)),this.su(n),i=i!=null&&i;let c=t&&!i?this.ou():[],u=this.Za.size===0&&this.current&&!i?1:0,h=u!==this.Ya;return this.Ya=u,o.length!==0||h?{snapshot:new Zr(this.query,e.eu,s,o,e.mutatedKeys,u===0,h,!1,!!n&&n.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Ga,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(t=>this.Ha=this.Ha.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ha=this.Ha.delete(t)),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=Y(),this.eu.forEach(n=>{this.au(n.key)&&(this.Za=this.Za.add(n.key))});let t=[];return e.forEach(n=>{this.Za.has(n)||t.push(new Ka(n))}),this.Za.forEach(n=>{e.has(n)||t.push(new Wa(n))}),t}uu(e){this.Ha=e.qs,this.Za=Y();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Zr.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},ai="SyncEngine",Xh=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Zh=class{constructor(e){this.key=e,this.lu=!1}},ed=class{constructor(e,t,n,i,s,o){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new at(c=>O_(c),uc),this.Tu=new Map,this.Iu=new Set,this.du=new ce(U.comparator),this.Eu=new Map,this.Au=new As,this.Ru={},this.Vu=new Map,this.mu=Jr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function Lb(r,e,t=!0){let n=fc(r),i,s=n.Pu.get(e);return s?(n.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Dy(n,e,t,!0),i}async function Mb(r,e){let t=fc(r);await Dy(t,e,!0,!1)}async function Dy(r,e,t,n){let i=await La(r.localStore,Je(e)),s=i.targetId,o=r.sharedClientState.addLocalQueryTarget(s,t),c;return n&&(c=await qd(r,e,s,o==="current",i.resumeToken)),r.isPrimaryClient&&t&&dc(r.remoteStore,i),c}async function qd(r,e,t,n,i){r.gu=(m,_,S)=>async function(P,b,V,k){let N=b.view.nu(V);N.Ds&&(N=await Nh(P.localStore,b.query,!1).then(({documents:w})=>b.view.nu(w,N)));let B=k&&k.targetChanges.get(b.targetId),H=k&&k.targetMismatches.get(b.targetId)!=null,F=b.view.applyChanges(N,P.isPrimaryClient,B,H);return td(P,b.targetId,F._u),F.snapshot}(r,m,_,S);let s=await Nh(r.localStore,e,!0),o=new Yh(e,s.qs),c=o.nu(s.documents),u=Ts.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",i),h=o.applyChanges(c,r.isPrimaryClient,u);td(r,t,h._u);let f=new Xh(e,t,o);return r.Pu.set(e,f),r.Tu.has(t)?r.Tu.get(t).push(e):r.Tu.set(t,[e]),h.snapshot}async function Fb(r,e,t){let n=j(r),i=n.Pu.get(e),s=n.Tu.get(i.targetId);if(s.length>1)return n.Tu.set(i.targetId,s.filter(o=>!uc(o,e))),void n.Pu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(i.targetId),n.sharedClientState.isActiveQueryTarget(i.targetId)||await Yr(n.localStore,i.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(i.targetId),t&&Xr(n.remoteStore,i.targetId),ei(n,i.targetId)}).catch(vn)):(ei(n,i.targetId),await Yr(n.localStore,i.targetId,!0))}async function Ub(r,e){let t=j(r),n=t.Pu.get(e),i=t.Tu.get(n.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Xr(t.remoteStore,n.targetId))}async function qb(r,e,t){let n=zd(r);try{let i=await function(o,c){let u=j(o),h=he.now(),f=c.reduce((S,D)=>S.add(D.key),Y()),m,_;return u.persistence.runTransaction("Locally write mutations","readwrite",S=>{let D=He(),P=Y();return u.Os.getEntries(S,f).next(b=>{D=b,D.forEach((V,k)=>{k.isValidDocument()||(P=P.add(V))})}).next(()=>u.localDocuments.getOverlayedDocuments(S,D)).next(b=>{m=b;let V=[];for(let k of c){let N=YT(k,m.get(k.key).overlayedDocument);N!=null&&V.push(new ct(k.key,N,S_(N.value.mapValue),Qe.exists(!0)))}return u.mutationQueue.addMutationBatch(S,h,V,c)}).next(b=>{_=b;let V=b.applyToLocalDocumentSet(m,P);return u.documentOverlayCache.saveOverlays(S,b.batchId,V)})}).then(()=>({batchId:_.batchId,changes:M_(m)}))}(n.localStore,e);n.sharedClientState.addPendingMutation(i.batchId),function(o,c,u){let h=o.Ru[o.currentUser.toKey()];h||(h=new ce(W)),h=h.insert(c,u),o.Ru[o.currentUser.toKey()]=h}(n,i.batchId,t),await En(n,i.changes),await si(n.remoteStore)}catch(i){let s=Fd(i,"Failed to persist write");t.reject(s)}}async function Ny(r,e){let t=j(r);try{let n=await yb(t.localStore,e);e.targetChanges.forEach((i,s)=>{let o=t.Eu.get(s);o&&(z(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.lu=!0:i.modifiedDocuments.size>0?z(o.lu,14607):i.removedDocuments.size>0&&(z(o.lu,42227),o.lu=!1))}),await En(t,n,e)}catch(n){await vn(n)}}function zg(r,e,t){let n=j(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let i=[];n.Pu.forEach((s,o)=>{let c=o.view.va(e);c.snapshot&&i.push(c.snapshot)}),function(o,c){let u=j(o);u.onlineState=c;let h=!1;u.queries.forEach((f,m)=>{for(let _ of m.wa)_.va(c)&&(h=!0)}),h&&Ud(u)}(n.eventManager,e),i.length&&n.hu.J_(i),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function $b(r,e,t){let n=j(r);n.sharedClientState.updateQueryState(e,"rejected",t);let i=n.Eu.get(e),s=i&&i.key;if(s){let o=new ce(U.comparator);o=o.insert(s,Pe.newNoDocument(s,G.min()));let c=Y().add(s),u=new Es(G.min(),new Map,new ce(W),o,c);await Ny(n,u),n.du=n.du.remove(s),n.Eu.delete(e),jd(n)}else await Yr(n.localStore,e,!1).then(()=>ei(n,e,t)).catch(vn)}async function Bb(r,e){let t=j(r),n=e.batch.batchId;try{let i=await _b(t.localStore,e);Bd(t,n,null),$d(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await En(t,i)}catch(i){await vn(i)}}async function jb(r,e,t){let n=j(r);try{let i=await function(o,c){let u=j(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let f;return u.mutationQueue.lookupMutationBatch(h,c).next(m=>(z(m!==null,37113),f=m.keys(),u.mutationQueue.removeMutationBatch(h,m))).next(()=>u.mutationQueue.performConsistencyCheck(h)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(h,f,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f)).next(()=>u.localDocuments.getDocuments(h,f))})}(n.localStore,e);Bd(n,e,t),$d(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await En(n,i)}catch(i){await vn(i)}}function $d(r,e){(r.Vu.get(e)||[]).forEach(t=>{t.resolve()}),r.Vu.delete(e)}function Bd(r,e,t){let n=j(r),i=n.Ru[n.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),n.Ru[n.currentUser.toKey()]=i}}function ei(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Tu.get(e))r.Pu.delete(n),t&&r.hu.pu(n,t);r.Tu.delete(e),r.isPrimaryClient&&r.Au.zr(e).forEach(n=>{r.Au.containsKey(n)||Oy(r,n)})}function Oy(r,e){r.Iu.delete(e.path.canonicalString());let t=r.du.get(e);t!==null&&(Xr(r.remoteStore,t),r.du=r.du.remove(e),r.Eu.delete(t),jd(r))}function td(r,e,t){for(let n of t)n instanceof Wa?(r.Au.addReference(n.key,e),zb(r,n)):n instanceof Ka?(x(ai,"Document no longer in limbo: "+n.key),r.Au.removeReference(n.key,e),r.Au.containsKey(n.key)||Oy(r,n.key)):q(19791,{yu:n})}function zb(r,e){let t=e.key,n=t.path.canonicalString();r.du.get(t)||r.Iu.has(n)||(x(ai,"New document in limbo: "+t),r.Iu.add(n),jd(r))}function jd(r){for(;r.Iu.size>0&&r.du.size<r.maxConcurrentLimboResolutions;){let e=r.Iu.values().next().value;r.Iu.delete(e);let t=new U(re.fromString(e)),n=r.mu.next();r.Eu.set(n,new Zh(t)),r.du=r.du.insert(t,n),dc(r.remoteStore,new Qr(Je(cc(t.path)),n,"TargetPurposeLimboResolution",Ve.ue))}}async function En(r,e,t){let n=j(r),i=[],s=[],o=[];n.Pu.isEmpty()||(n.Pu.forEach((c,u)=>{o.push(n.gu(u,e,t).then(h=>{var f;if((h||t)&&n.isPrimaryClient){let m=h?!h.fromCache:(f=t?.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;n.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(h){i.push(h);let m=Ch.Es(u.targetId,h);s.push(m)}}))}),await Promise.all(o),n.hu.J_(i),await async function(u,h){let f=j(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",m=>R.forEach(h,_=>R.forEach(_.Is,S=>f.persistence.referenceDelegate.addReference(m,_.targetId,S)).next(()=>R.forEach(_.ds,S=>f.persistence.referenceDelegate.removeReference(m,_.targetId,S)))))}catch(m){if(!wn(m))throw m;x(xd,"Failed to update sequence numbers: "+m)}for(let m of h){let _=m.targetId;if(!m.fromCache){let S=f.Fs.get(_),D=S.snapshotVersion,P=S.withLastLimboFreeSnapshotVersion(D);f.Fs=f.Fs.insert(_,P)}}}(n.localStore,s))}async function Gb(r,e){let t=j(r);if(!t.currentUser.isEqual(e)){x(ai,"User change. New user:",e.toKey());let n=await _y(t.localStore,e);t.currentUser=e,function(s,o){s.Vu.forEach(c=>{c.forEach(u=>{u.reject(new M(O.CANCELLED,o))})}),s.Vu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await En(t,n.Bs)}}function Wb(r,e){let t=j(r),n=t.Eu.get(e);if(n&&n.lu)return Y().add(n.key);{let i=Y(),s=t.Tu.get(e);if(!s)return i;for(let o of s){let c=t.Pu.get(o);i=i.unionWith(c.view.tu)}return i}}async function Kb(r,e){let t=j(r),n=await Nh(t.localStore,e.query,!0),i=e.view.uu(n);return t.isPrimaryClient&&td(t,e.targetId,i._u),i}async function Hb(r,e){let t=j(r);return wy(t.localStore,e).then(n=>En(t,n))}async function Qb(r,e,t,n){let i=j(r),s=await function(c,u){let h=j(c),f=j(h.mutationQueue);return h.persistence.runTransaction("Lookup mutation documents","readonly",m=>f.Xn(m,u).next(_=>_?h.localDocuments.getDocuments(m,_):R.resolve(null)))}(i.localStore,e);s!==null?(t==="pending"?await si(i.remoteStore):t==="acknowledged"||t==="rejected"?(Bd(i,e,n||null),$d(i,e),function(c,u){j(j(c).mutationQueue).rr(u)}(i.localStore,e)):q(6720,"Unknown batchState",{wu:t}),await En(i,s)):x(ai,"Cannot apply mutation batch with id: "+e)}async function Jb(r,e){let t=j(r);if(fc(t),zd(t),e===!0&&t.fu!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),i=await Gg(t,n.toArray());t.fu=!0,await Gh(t.remoteStore,!0);for(let s of i)dc(t.remoteStore,s)}else if(e===!1&&t.fu!==!1){let n=[],i=Promise.resolve();t.Tu.forEach((s,o)=>{t.sharedClientState.isLocalQueryTarget(o)?n.push(o):i=i.then(()=>(ei(t,o),Yr(t.localStore,o,!0))),Xr(t.remoteStore,o)}),await i,await Gg(t,n),function(o){let c=j(o);c.Eu.forEach((u,h)=>{Xr(c.remoteStore,h)}),c.Au.jr(),c.Eu=new Map,c.du=new ce(U.comparator)}(t),t.fu=!1,await Gh(t.remoteStore,!1)}}async function Gg(r,e,t){let n=j(r),i=[],s=[];for(let o of e){let c,u=n.Tu.get(o);if(u&&u.length!==0){c=await La(n.localStore,Je(u[0]));for(let h of u){let f=n.Pu.get(h),m=await Kb(n,f);m.snapshot&&s.push(m.snapshot)}}else{let h=await vy(n.localStore,o);c=await La(n.localStore,h),await qd(n,xy(h),o,!1,c.resumeToken)}i.push(c)}return n.hu.J_(s),i}function xy(r){return N_(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function Yb(r){return function(t){return j(j(t).persistence).Ps()}(j(r).localStore)}async function Xb(r,e,t,n){let i=j(r);if(i.fu)return void x(ai,"Ignoring unexpected query state notification.");let s=i.Tu.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{let o=await wy(i.localStore,x_(s[0])),c=Es.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ie.EMPTY_BYTE_STRING);await En(i,o,c);break}case"rejected":await Yr(i.localStore,e,!0),ei(i,e,n);break;default:q(64155,t)}}async function Zb(r,e,t){let n=fc(r);if(n.fu){for(let i of e){if(n.Tu.has(i)&&n.sharedClientState.isActiveQueryTarget(i)){x(ai,"Adding an already active target "+i);continue}let s=await vy(n.localStore,i),o=await La(n.localStore,s);await qd(n,xy(s),o.targetId,!1,o.resumeToken),dc(n.remoteStore,o)}for(let i of t)n.Tu.has(i)&&await Yr(n.localStore,i,!1).then(()=>{Xr(n.remoteStore,i),ei(n,i)}).catch(vn)}}function fc(r){let e=j(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=Ny.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Wb.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=$b.bind(null,e),e.hu.J_=xb.bind(null,e.eventManager),e.hu.pu=Vb.bind(null,e.eventManager),e}function zd(r){let e=j(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Bb.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=jb.bind(null,e),e}var rr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=lc(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return gy(this.persistence,new Va,e.initialUser,this.serializer)}Du(e){return new Ss(Oa.Vi,this.serializer)}bu(e){return new Ua}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};rr.provider={build:()=>new rr};var nd=class extends rr{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){z(this.persistence.referenceDelegate instanceof xa,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new ka(n,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?je.withCacheSize(this.cacheSizeBytes):je.DEFAULT;return new Ss(n=>xa.Vi(n,t),this.serializer)}},Ha=class extends rr{constructor(e,t,n){super(),this.Mu=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Mu.initialize(this,e),await zd(this.Mu.syncEngine),await si(this.Mu.remoteStore),await this.persistence.ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return gy(this.persistence,new Va,e.initialUser,this.serializer)}Cu(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new ka(n,e.asyncQueue,t)}Fu(e,t){let n=new Pl(t,this.persistence);return new Rl(e.asyncQueue,n)}Du(e){let t=my(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?je.withCacheSize(this.cacheSizeBytes):je.DEFAULT;return new Ph(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,Ay(),ta(),this.serializer,this.sharedClientState,!!this.forceOwnership)}bu(e){return new Ua}},rd=class extends Ha{constructor(e,t){super(e,t,!1),this.Mu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Mu.syncEngine;this.sharedClientState instanceof cs&&(this.sharedClientState.syncEngine={Do:Qb.bind(null,t),vo:Xb.bind(null,t),Co:Zb.bind(null,t),Ps:Yb.bind(null,t),bo:Hb.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ji(async n=>{await Jb(this.Mu.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}bu(e){let t=Ay();if(!cs.C(t))throw new M(O.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=my(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new cs(t,e.asyncQueue,n,e.clientId,e.initialUser)}},ir=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>zg(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=Gb.bind(null,this.syncEngine),await Gh(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Hh}()}createDatastore(e){let t=lc(e.databaseInfo.databaseId),n=function(s){return new Fh(s)}(e.databaseInfo);return function(s,o,c,u){return new Bh(s,o,c,u)}(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return function(n,i,s,o,c){return new zh(n,i,s,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>zg(this.syncEngine,t,0),function(){return qa.C()?new qa:new xh}())}createSyncEngine(e,t){return function(i,s,o,c,u,h,f){let m=new ed(i,s,o,c,u,h);return f&&(m.fu=!0),m}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=j(i);x(nr,"RemoteStore shutting down."),s.Ia.add(5),await Os(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};ir.provider={build:()=>new ir};var id=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):me("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var _n="FirestoreClient",sd=class{constructor(e,t,n,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this.databaseInfo=i,this.user=Ae.UNAUTHENTICATED,this.clientId=us.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(n,async o=>{x(_n,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(n,o=>(x(_n,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new wt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=Fd(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function gl(r,e){r.asyncQueue.verifyOperationInProgress(),x(_n,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async i=>{n.isEqual(i)||(await _y(e.localStore,i),n=i)}),e.persistence.setDatabaseDeletedListener(()=>{cn("Terminating Firestore due to IndexedDb database deletion"),r.terminate().then(()=>{x("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{cn("Terminating Firestore due to IndexedDb database deletion failed",i)})}),r._offlineComponents=e}async function Wg(r,e){r.asyncQueue.verifyOperationInProgress();let t=await eA(r);x(_n,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>$g(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,i)=>$g(e.remoteStore,i)),r._onlineComponents=e}async function eA(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){x(_n,"Using user provided OfflineComponentProvider");try{await gl(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===O.FAILED_PRECONDITION||i.code===O.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;cn("Error using user provided cache. Falling back to memory cache: "+t),await gl(r,new rr)}}else x(_n,"Using default OfflineComponentProvider"),await gl(r,new nd(void 0));return r._offlineComponents}async function Vy(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(x(_n,"Using user provided OnlineComponentProvider"),await Wg(r,r._uninitializedComponentsProvider._online)):(x(_n,"Using default OnlineComponentProvider"),await Wg(r,new ir))),r._onlineComponents}function tA(r){return Vy(r).then(e=>e.syncEngine)}async function Kg(r){let e=await Vy(r),t=e.eventManager;return t.onListen=Lb.bind(null,e.syncEngine),t.onUnlisten=Fb.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Mb.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Ub.bind(null,e.syncEngine),t}function Ly(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}var Hg=new Map;var nA="firestore.googleapis.com",Qg=!0,Qa=class{constructor(e){var t,n;if(e.host===void 0){if(e.ssl!==void 0)throw new M(O.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=nA,this.ssl=Qg}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Qg;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=cy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<dy)throw new M(O.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}cT("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ly((n=e.experimentalLongPollingOptions)!==null&&n!==void 0?n:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new M(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new M(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new M(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(n,i){return n.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},ti=class{constructor(e,t,n,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Qa({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new M(O.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new M(O.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Qa(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new yl;switch(n.type){case"firstParty":return new Il(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new M(O.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let n=Hg.get(t);n&&(x("ComponentProvider","Removing Datastore"),Hg.delete(t),n.terminate())}(this),Promise.resolve()}};var Ps=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},Ce=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new rn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(Cs(t,r._jsonSchema))return new r(e,n||null,new U(re.fromString(t.referencePath)))}};Ce._jsonSchemaVersion="firestore/documentReference/1.0",Ce._jsonSchema={type:we("string",Ce._jsonSchemaVersion),referencePath:we("string")};var rn=class r extends Ps{constructor(e,t,n){super(e,t,cc(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ce(this.firestore,null,new U(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function ci(r,e,...t){if(r=fe(r),_d("collection","path",e),r instanceof ti){let n=re.fromString(e,...t);return jm(n),new rn(r,null,n)}{if(!(r instanceof Ce||r instanceof rn))throw new M(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(re.fromString(e,...t));return jm(n),new rn(r.firestore,null,n)}}function My(r,e){if(r=Vt(r,ti),_d("collectionGroup","collection id",e),e.indexOf("/")>=0)throw new M(O.INVALID_ARGUMENT,`Invalid collection ID '${e}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new Ps(r,null,function(n){return new Xn(re.emptyPath(),n)}(e))}function et(r,e,...t){if(r=fe(r),arguments.length===1&&(e=us.newId()),_d("doc","path",e),r instanceof ti){let n=re.fromString(e,...t);return Bm(n),new Ce(r,null,new U(n))}{if(!(r instanceof Ce||r instanceof rn))throw new M(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(re.fromString(e,...t));return Bm(n),new Ce(r.firestore,r instanceof rn?r.converter:null,new U(n))}}var Jg="AsyncQueue",Ja=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new $a(this,"async_queue_retry"),this.oc=()=>{let n=ta();n&&x(Jg,"Visibility state changed to "+n.visibilityState),this.F_.y_()},this._c=e;let t=ta();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=ta();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});let t=new wt;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!wn(e))throw e;x(Jg,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){let t=this._c.then(()=>(this.nc=!0,e().catch(n=>{throw this.tc=n,this.nc=!1,me("INTERNAL UNHANDLED ERROR: ",Yg(n)),n}).then(n=>(this.nc=!1,n))));return this._c=t,t}enqueueAfterDelay(e,t,n){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=Wh.createAndSchedule(this,e,t,n,s=>this.lc(s));return this.ec.push(i),i}ac(){this.tc&&q(47125,{hc:Yg(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function Yg(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}function Xg(r){return function(t,n){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of n)if(s in i&&typeof i[s]=="function")return!0;return!1}(r,["next","error","complete"])}var yn=class extends ti{constructor(e,t,n,i){super(e,t,n,i),this.type="firestore",this._queue=new Ja,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Ja(e),this._firestoreClient=void 0,await e}}};function Fy(r,e,t){t||(t=ha);let n=Di(r,"firestore");if(n.isInitialized(t)){let i=n.getImmediate({identifier:t}),s=n.getOptions(t);if(ht(s,e))return i;throw new M(O.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new M(O.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<dy)throw new M(O.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&zt(e.host)&&to(e.host),n.initialize({options:e,instanceIdentifier:t})}function Uy(r){if(r._terminated)throw new M(O.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||rA(r),r._firestoreClient}function rA(r){var e,t,n;let i=r._freezeSettings(),s=function(c,u,h,f){return new Nl(c,u,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Ly(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)}(r._databaseId,((e=r._app)===null||e===void 0?void 0:e.options.appId)||"",r._persistenceKey,i);r._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((n=i.localCache)===null||n===void 0)&&n._onlineComponentProvider)&&(r._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),r._firestoreClient=new sd(r._authCredentials,r._appCheckCredentials,r._queue,s,r._componentsProvider&&function(c){let u=c?._online.build();return{_offline:c?._offline.build(u),_online:u}}(r._componentsProvider))}var sn=class r{constructor(e){this._byteString=e}static fromBase64String(e){try{return new r(Ie.fromBase64String(e))}catch(t){throw new M(O.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new r(Ie.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:r._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Cs(e,r._jsonSchema))return r.fromBase64String(e.bytes)}};sn._jsonSchemaVersion="firestore/bytes/1.0",sn._jsonSchema={type:we("string",sn._jsonSchemaVersion),bytes:we("string")};var ni=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new M(O.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ee(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var ri=class{constructor(e){this._methodName=e}};var on=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new M(O.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new M(O.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return W(this._lat,e._lat)||W(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(Cs(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};on._jsonSchemaVersion="firestore/geoPoint/1.0",on._jsonSchema={type:we("string",on._jsonSchemaVersion),latitude:we("number"),longitude:we("number")};var an=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(n,i){if(n.length!==i.length)return!1;for(let s=0;s<n.length;++s)if(n[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Cs(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new M(O.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};an._jsonSchemaVersion="firestore/vectorValue/1.0",an._jsonSchema={type:we("string",an._jsonSchemaVersion),vectorValues:we("object")};var iA=/^__.*__$/,od=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new ct(e,this.data,this.fieldMask,t,this.fieldTransforms):new mn(e,this.data,t,this.fieldTransforms)}},Ya=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new ct(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function qy(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw q(40011,{Ec:r})}}var ad=class r{constructor(e,t,n,i,s,o){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new r(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let n=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:n,mc:!1});return i.fc(e),i}gc(e){var t;let n=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:n,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Za(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(qy(this.Ec)&&iA.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},cd=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||lc(e)}Dc(e,t,n,i=!1){return new ad({Ec:e,methodName:t,bc:n,path:Ee.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Gd(r){let e=r._freezeSettings(),t=lc(r._databaseId);return new cd(r._databaseId,!!e.ignoreUndefinedProperties,t)}function $y(r,e,t,n,i,s={}){let o=r.Dc(s.merge||s.mergeFields?2:0,e,t,i);Wd("Data must be an object, but it was:",o,n);let c=By(n,o),u,h;if(s.merge)u=new Ke(o.fieldMask),h=o.fieldTransforms;else if(s.mergeFields){let f=[];for(let m of s.mergeFields){let _=ld(e,m,t);if(!o.contains(_))throw new M(O.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);zy(f,_)||f.push(_)}u=new Ke(f),h=o.fieldTransforms.filter(m=>u.covers(m.field))}else u=null,h=o.fieldTransforms;return new od(new Ue(c),u,h)}var Xa=class r extends ri{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};var ud=class r extends ri{_toFieldTransform(e){return new ga(e.path,new dn)}isEqual(e){return e instanceof r}};function sA(r,e,t,n){let i=r.Dc(1,e,t);Wd("Data must be an object, but it was:",i,n);let s=[],o=Ue.empty();In(n,(u,h)=>{let f=Kd(e,u,t);h=fe(h);let m=i.gc(f);if(h instanceof Xa)s.push(f);else{let _=pc(h,m);_!=null&&(s.push(f),o.set(f,_))}});let c=new Ke(s);return new Ya(o,c,i.fieldTransforms)}function oA(r,e,t,n,i,s){let o=r.Dc(1,e,t),c=[ld(e,n,t)],u=[i];if(s.length%2!=0)throw new M(O.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<s.length;_+=2)c.push(ld(e,s[_])),u.push(s[_+1]);let h=[],f=Ue.empty();for(let _=c.length-1;_>=0;--_)if(!zy(h,c[_])){let S=c[_],D=u[_];D=fe(D);let P=o.gc(S);if(D instanceof Xa)h.push(S);else{let b=pc(D,P);b!=null&&(h.push(S),f.set(S,b))}}let m=new Ke(h);return new Ya(f,m,o.fieldTransforms)}function pc(r,e){if(jy(r=fe(r)))return Wd("Unsupported field value:",e,r),By(r,e);if(r instanceof ri)return function(n,i){if(!qy(i.Ec))throw i.wc(`${n._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${n._methodName}() is not currently supported inside arrays`);let s=n._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(n,i){let s=[],o=0;for(let c of n){let u=pc(c,i.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(r,e)}return function(n,i){if((n=fe(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return WT(i.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){let s=he.fromDate(n);return{timestampValue:Hr(i.serializer,s)}}if(n instanceof he){let s=new he(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Hr(i.serializer,s)}}if(n instanceof on)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof sn)return{bytesValue:K_(i.serializer,n._byteString)};if(n instanceof Ce){let s=i.databaseId,o=n.firestore._databaseId;if(!o.isEqual(s))throw i.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Nd(n.firestore._databaseId||i.databaseId,n._key.path)}}if(n instanceof an)return function(o,c){return{mapValue:{fields:{[Sd]:{stringValue:Rd},[Br]:{arrayValue:{values:o.toArray().map(h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return Dd(c.serializer,h)})}}}}}}(n,i);throw i.wc(`Unsupported field value: ${yd(n)}`)}(r,e)}function By(r,e){let t={};return y_(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):In(r,(n,i)=>{let s=pc(i,e.Vc(n));s!=null&&(t[n]=s)}),{mapValue:{fields:t}}}function jy(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof he||r instanceof on||r instanceof sn||r instanceof Ce||r instanceof ri||r instanceof an)}function Wd(r,e,t){if(!jy(t)||!n_(t)){let n=yd(t);throw n==="an object"?e.wc(r+" a custom object"):e.wc(r+" "+n)}}function ld(r,e,t){if((e=fe(e))instanceof ni)return e._internalPath;if(typeof e=="string")return Kd(r,e);throw Za("Field path arguments must be of type string or ",r,!1,void 0,t)}var aA=new RegExp("[~\\*/\\[\\]]");function Kd(r,e,t){if(e.search(aA)>=0)throw Za(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new ni(...e.split("."))._internalPath}catch{throw Za(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Za(r,e,t,n,i){let s=n&&!n.isEmpty(),o=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${n}`),o&&(u+=` in document ${i}`),u+=")"),new M(O.INVALID_ARGUMENT,c+r+u)}function zy(r,e){return r.some(t=>t.isEqual(e))}var ec=class{constructor(e,t,n,i,s){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Ce(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new hd(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Gy("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},hd=class extends ec{data(){return super.data()}};function Gy(r,e){return typeof e=="string"?Kd(r,e):e instanceof ni?e._internalPath:e._delegate._internalPath}function cA(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new M(O.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var dd=class{convertValue(e,t="none"){switch(un(e)){case 0:return null;case 1:return e.booleanValue;case 2:return le(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Mt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw q(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return In(e,(i,s)=>{n[i]=this.convertValue(s,t)}),n}convertVectorValue(e){var t,n,i;let s=(i=(n=(t=e.fields)===null||t===void 0?void 0:t[Br].arrayValue)===null||n===void 0?void 0:n.values)===null||i===void 0?void 0:i.map(o=>le(o.doubleValue));return new an(s)}convertGeoPoint(e){return new on(le(e.latitude),le(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=oc(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(gs(e));default:return null}}convertTimestamp(e){let t=Lt(e);return new he(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=re.fromString(e);z(ry(n),9688,{name:e});let i=new $r(n.get(1),n.get(3)),s=new U(n.popFirst(5));return i.isEqual(t)||me(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function Wy(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}var zn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Qn=class r extends ec{constructor(e,t,n,i,s,o){super(e,t,n,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Dr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Gy("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new M(O.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Qn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Qn._jsonSchema={type:we("string",Qn._jsonSchemaVersion),bundleSource:we("string","DocumentSnapshot"),bundleName:we("string"),bundle:we("string")};var Dr=class extends Qn{data(e={}){return super.data(e)}},Nr=class r{constructor(e,t,n,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new zn(i.hasPendingWrites,i.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new Dr(this._firestore,this._userDataWriter,n.key,n,new zn(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new M(O.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(c=>{let u=new Dr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new zn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let u=new Dr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new zn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,f=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:uA(c.type),doc:u,oldIndex:h,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new M(O.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=us.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(t.push(s._document),n.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function uA(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return q(61501,{type:r})}}Nr._jsonSchemaVersion="firestore/querySnapshot/1.0",Nr._jsonSchema={type:we("string",Nr._jsonSchemaVersion),bundleSource:we("string","QuerySnapshot"),bundleName:we("string"),bundle:we("string")};var tc=class extends dd{constructor(e){super(),this.firestore=e}convertBytes(e){return new sn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ce(this.firestore,null,t)}};function ui(r,e,t){r=Vt(r,Ce);let n=Vt(r.firestore,yn),i=Wy(r.converter,e,t);return Qd(n,[$y(Gd(n),"setDoc",r._key,i,r.converter!==null,t).toMutation(r._key,Qe.none())])}function Hd(r,e,t,...n){r=Vt(r,Ce);let i=Vt(r.firestore,yn),s=Gd(i),o;return o=typeof(e=fe(e))=="string"||e instanceof ni?oA(s,"updateDoc",r._key,e,t,n):sA(s,"updateDoc",r._key,e),Qd(i,[o.toMutation(r._key,Qe.exists(!0))])}function Ky(r,e){let t=Vt(r.firestore,yn),n=et(r),i=Wy(r.converter,e);return Qd(t,[$y(Gd(r.firestore),"addDoc",n._key,i,r.converter!==null,{}).toMutation(n._key,Qe.exists(!1))]).then(()=>n)}function Ft(r,...e){var t,n,i;r=fe(r);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||Xg(e[o])||(s=e[o++]);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(Xg(e[o])){let m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(n=m.error)===null||n===void 0?void 0:n.bind(m),e[o+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let u,h,f;if(r instanceof Ce)h=Vt(r.firestore,yn),f=cc(r._key.path),u={next:m=>{e[o]&&e[o](lA(h,r,m))},error:e[o+1],complete:e[o+2]};else{let m=Vt(r,Ps);h=Vt(m.firestore,yn),f=m._query;let _=new tc(h);u={next:S=>{e[o]&&e[o](new Nr(h,_,m,S))},error:e[o+1],complete:e[o+2]},cA(r._query)}return function(_,S,D,P){let b=new id(P),V=new Jh(S,b,D);return _.asyncQueue.enqueueAndForget(async()=>Nb(await Kg(_),V)),()=>{b.Ou(),_.asyncQueue.enqueueAndForget(async()=>Ob(await Kg(_),V))}}(Uy(h),f,c,u)}function Qd(r,e){return function(n,i){let s=new wt;return n.asyncQueue.enqueueAndForget(async()=>qb(await tA(n),i,s)),s.promise}(Uy(r),e)}function lA(r,e,t){let n=t.docs.get(e._key),i=new tc(r);return new Qn(r,i,e._key,n,new zn(t.hasPendingWrites,t.fromCache),e.converter)}var fd=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=hA(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function Hy(r){return new fd(r)}var pd=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=ir.provider,this._offlineComponentProvider={build:t=>new Ha(t,e?.cacheSizeBytes,this.forceOwnership)}}},md=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=ir.provider,this._offlineComponentProvider={build:t=>new rd(t,e?.cacheSizeBytes)}}};function hA(r){return new pd(r?.forceOwnership)}function Qy(){return new md}function mc(){return new ud("serverTimestamp")}(function(e,t=!0){(function(i){ii=i})(Ht),Kt(new Xe("firestore",(n,{instanceIdentifier:i,options:s})=>{let o=n.getProvider("app").getImmediate(),c=new yn(new vl(n.getProvider("auth-internal")),new El(o,n.getProvider("app-check-internal")),function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new M(O.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new $r(h.options.projectId,f)}(o,i),o);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),it(Fm,Um,e),it(Fm,Um,"esm2017")})();var Jy=r=>{let e=r.data({serverTimestamps:"estimate"});return{id:r.id,type:e.type,date:e.date,v:e.v||{},ts:e.ts?e.ts.toMillis():Date.now()}};function Yy(r){let e=vu(r),t=rl(e);t.languageCode="ar";let n=Fy(e,{localCache:Hy({tabManager:Qy()})}),i=s=>o=>{console.warn(o),s&&s(o)};return{kind:"firebase",onAuth:s=>Zu(t,o=>s(o&&{uid:o.uid,email:o.email,emailVerified:o.emailVerified})),signIn:(s,o)=>Yu(t,s,o),async signUp(s,o,c){let u=await Ju(t,s,o);await ui(et(n,"users",u.user.uid),{name:c,email:s,createdAt:mc()})},signOut:()=>el(t),sendVerify:()=>t.currentUser&&Xu(t.currentUser),async reloadUser(){return t.currentUser&&(await t.currentUser.reload(),await t.currentUser.getIdToken(!0)),t.currentUser&&{uid:t.currentUser.uid,email:t.currentUser.email,emailVerified:t.currentUser.emailVerified}},resetPw:s=>Qu(t,s),watchConfig:(s,o)=>Ft(et(n,"config","main"),c=>s(c.exists()?c.data():null),i(o)),saveConfig:s=>ui(et(n,"config","main"),s),watchResults:(s,o)=>Ft(ci(n,"results"),c=>s(c.docs.map(u=>u.data())),i(o)),publishResult:(s,o)=>ui(et(n,"results",s),o),watchMe:(s,o,c)=>Ft(et(n,"users",s),u=>o(u.exists()?u.data():null),i(c)),createMe:(s,o,c)=>ui(et(n,"users",s),{name:o,email:c,createdAt:mc()}),renameMe:(s,o)=>Hd(et(n,"users",s),{name:o}),watchMyEvents:(s,o,c)=>Ft(ci(n,"users",s,"events"),u=>o(u.docs.map(Jy)),i(c)),addLog:(s,o,c)=>Ky(ci(n,"users",s,"events"),{type:"log",date:o,v:c,ts:mc()}),watchMyExcuses:(s,o,c)=>Ft(et(n,"excuses",s),u=>o(u.exists()?u.data().d||{}:{}),i(c)),watchUsers:(s,o)=>Ft(ci(n,"users"),c=>s(c.docs.map(u=>Object.assign({id:u.id},u.data()))),i(o)),watchAllEvents:(s,o)=>Ft(My(n,"events"),c=>s(c.docs.map(u=>Object.assign(Jy(u),{uid:u.ref.parent.parent.id}))),i(o)),watchExcuses:(s,o)=>Ft(ci(n,"excuses"),c=>{let u={};for(let h of c.docs)u[h.id]=h.data().d||{};s(u)},i(o)),setExcuses:(s,o)=>ui(et(n,"excuses",s),{d:o}),setUserFlag:(s,o)=>Hd(et(n,"users",s),o)}}function Xy(r){let e={config:null,results:{},users:{p1:{name:"\u0645\u062A\u0633\u0627\u0628\u0642 \u062A\u062C\u0631\u064A\u0628\u064A",email:"p@x.com"}},events:[],excuses:{}},t=new Set,n=()=>setTimeout(()=>t.forEach(o=>o()),0),i=o=>(t.add(o),setTimeout(o,0),()=>t.delete(o)),s=r?{uid:"adm",email:"forworck56@gmail.com",emailVerified:!0}:{uid:"p1",email:"p@x.com",emailVerified:!0};return{kind:"mock",_S:e,onAuth:o=>(setTimeout(()=>o(s),0),()=>{}),signIn:async()=>{},signUp:async()=>{},signOut:async()=>{},sendVerify:async()=>{},reloadUser:async()=>s,resetPw:async()=>{},watchConfig:o=>i(()=>o(e.config)),saveConfig:async o=>{e.config=JSON.parse(JSON.stringify(o)),n()},watchResults:o=>i(()=>o(Object.values(e.results))),publishResult:async(o,c)=>{e.results[o]=c,n()},watchMe:(o,c)=>i(()=>c(e.users[o]||null)),createMe:async(o,c,u)=>{e.users[o]={name:c,email:u},n()},renameMe:async(o,c)=>{e.users[o].name=c,n()},watchMyEvents:(o,c)=>i(()=>c(e.events.filter(u=>u.uid===o))),addLog:async(o,c,u)=>{e.events.push({id:"e"+e.events.length,uid:o,type:"log",date:c,v:u,ts:Date.now()}),n()},watchMyExcuses:(o,c)=>i(()=>c(e.excuses[o]||{})),watchUsers:o=>i(()=>o(Object.entries(e.users).map(([c,u])=>Object.assign({id:c},u)))),watchAllEvents:o=>i(()=>o(e.events.slice())),watchExcuses:o=>i(()=>o(Object.assign({},e.excuses))),setExcuses:async(o,c)=>{e.excuses[o]=c,n()},setUserFlag:async(o,c)=>{Object.assign(e.users[o],c),n()}}}var _c="America/Los_Angeles",ev="forworck56@gmail.com",K=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Q=r=>`<span class="n">${K(r)}</span>`,dA=new Intl.DateTimeFormat("en-CA",{timeZone:_c,year:"numeric",month:"2-digit",day:"2-digit"}),Zy=47.6062,fA=-122.3321,pA=15,tt=r=>r*Math.PI/180,Jd=r=>r*180/Math.PI,gc=(r,e)=>(r%e+e)%e;function tv(r){let[e,t,n]=String(r).split("-").map(Number),i=Date.UTC(e,t-1,n),s=(i+20*36e5)/864e5+24405875e-1-2451545,o=gc(357.529+.98560028*s,360),c=gc(280.459+.98564736*s,360),u=gc(c+1.915*Math.sin(tt(o))+.02*Math.sin(tt(2*o)),360),h=23.439-36e-8*s,f=gc(Jd(Math.atan2(Math.cos(tt(h))*Math.sin(tt(u)),Math.cos(tt(u))))/15,24),m=c/15-f;m-=24*Math.round(m/24);let _=Jd(Math.asin(Math.sin(tt(h))*Math.sin(tt(u)))),S=12-fA/15-m,D=Jd(Math.acos((-Math.sin(tt(pA))-Math.sin(tt(Zy))*Math.sin(tt(_)))/(Math.cos(tt(Zy))*Math.cos(tt(_)))))/15;return i+(S-D)*36e5}var li=(r=Date.now())=>{let e=dA.format(new Date(r));return r<tv(e)?ut(e,-1):e},Yd=r=>{let[e,t,n]=String(r).split("-").map(Number);return new Date(Date.UTC(e,t-1,n))},ut=(r,e)=>{let t=Yd(r);return t.setUTCDate(t.getUTCDate()+e),t.toISOString().slice(0,10)},lt=r=>{let e=Yd(r);return e.getUTCDate()+"/"+(e.getUTCMonth()+1)},mA=["\u0627\u0644\u0623\u062D\u062F","\u0627\u0644\u0627\u062B\u0646\u064A\u0646","\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062E\u0645\u064A\u0633","\u0627\u0644\u062C\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062A"],Ye=r=>mA[Yd(r).getUTCDay()],RS=new Intl.DateTimeFormat("en-US",{timeZone:_c,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"});var hi=r=>tv(ut(r,2)),nv=r=>new Intl.DateTimeFormat("ar",{timeZone:_c,numberingSystem:"latn",hour:"numeric",minute:"2-digit"}).format(new Date(r)),rv=r=>new Intl.DateTimeFormat("ar",{timeZone:_c,numberingSystem:"latn",weekday:"short",hour:"numeric",minute:"2-digit"}).format(new Date(r));var xs=["\u062F\u0648\u0646 \u0627\u0644\u0623\u062F\u0646\u0649","\u0627\u0644\u0623\u062F\u0646\u0649","\u0627\u0644\u0645\u062A\u0648\u0633\u0637","\u0627\u0644\u0643\u0627\u0645\u0644"],iv={title:"\u062A\u062D\u062F\u064A \u0627\u0644\u0627\u0644\u062A\u0632\u0627\u0645",weekStart:"2026-11-29",bet:30,penMin:5e3,penLate:2500,bonusMid:15,bonusFull:30,tasks:[{id:"en",name:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",unit:"\u062F\u0642\u064A\u0642\u0629",min:6,mid:15,full:30,per:1,pts:1},{id:"dh",name:"\u0627\u0644\u0630\u0643\u0631",unit:"\u062F\u0642\u064A\u0642\u0629",min:6,mid:20,full:40,per:2,pts:1},{id:"qi",name:"\u0627\u0644\u0642\u064A\u0627\u0645",unit:"\u062B\u0645\u0646",min:1,mid:4,full:8,per:1,pts:2},{id:"rd",name:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0628\u0642\u0631\u0629",unit:"\u062B\u0645\u0646",min:4,mid:20,full:40,per:1,pts:1}]};function or(r){let e=Object.assign({},iv,r||{});return Array.isArray(e.tasks)||(e.tasks=iv.tasks),e.weekStart||(e.weekStart=li()),e}var yc=r=>[...Array(7)].map((e,t)=>ut(r.weekStart,t));function vc(r,e){let t=0,n=3;for(let s of e.tasks){let o=Math.max(0,+(r||{})[s.id]||0);t+=Math.floor(o/(+s.per||1))*(+s.pts||0),n=Math.min(n,o>=+s.full?3:o>=+s.mid?2:o>=+s.min?1:0)}e.tasks.length||(n=0);let i=n===3?+e.bonusFull:n===2?+e.bonusMid:0;return{pts:t,bonus:i,total:t+i,l:n}}function gA(r,e,t,n,i=Date.now(),s=li(i)){let o=hi(r),c=(e||[]).slice().sort((k,N)=>k.ts-N.ts),u=c.filter(k=>k.ts<=o),h=u.length?u[u.length-1]:c[c.length-1],f=!!h,m=h?vc(h.v,n):{pts:0,bonus:0,total:0,l:0},_=Math.max(0,c.length-1),S=u.length?c.length-u.length:0;if(t)return{d:r,s:m,logged:f,used:h,edits:_,ignored:S,ex:!0,late:!1,below:!1,fines:0,pending:!1};let D=i>=o,P=f?!u.length:D,b=r<s&&m.l===0&&(f||D),V=(b?+n.penMin:0)+(P?+n.penLate:0);return{d:r,s:m,logged:f,used:h,edits:_,ignored:S,ex:!1,late:P,below:b,fines:V,pending:!f&&!D}}function wc(r,e,t,n=Date.now()){var u;let i=li(n),s={};for(let h of r||[])(s[u=h.date]||(s[u]=[])).push(h);let o=yc(t).filter(h=>h<=i).map(h=>gA(h,s[h],(e||{})[h],t,n,i)),c={rows:o,total:0,lv:[0,0,0,0],fines:0,lateN:0,belowN:0};for(let h of o)c.total+=h.s.total,h.logged&&c.lv[h.s.l]++,c.fines+=h.fines,h.late&&c.lateN++,h.below&&c.belowN++;return c}var te=(r,e=document)=>e.querySelector(r),Tt=(r,e=document)=>[...e.querySelectorAll(r)];function ue(r){let e=te("#toast");e||(e=document.createElement("div"),e.id="toast",e.setAttribute("role","status"),document.body.appendChild(e)),e.textContent=r,e.className="show",clearTimeout(ue._t),ue._t=setTimeout(()=>e.className="",2600)}var $e=r=>{let e=r&&r.code||"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"\u0627\u0644\u0628\u0631\u064A\u062F \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629":e.includes("email-already-in-use")?"\u0647\u0630\u0627 \u0627\u0644\u0628\u0631\u064A\u062F \u0645\u0633\u062C\u0651\u0644 \u0645\u0646 \u0642\u0628\u0644\u060C \u0627\u062F\u062E\u0644 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628":e.includes("weak-password")?"\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0642\u0635\u064A\u0631\u0629\u060C \u0627\u062C\u0639\u0644\u0647\u0627 6 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644":e.includes("invalid-email")?"\u0627\u0644\u0628\u0631\u064A\u062F \u063A\u064A\u0631 \u0635\u062D\u064A\u062D":e.includes("too-many-requests")?"\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062B\u064A\u0631\u0629\u060C \u0627\u0646\u062A\u0638\u0631 \u0642\u0644\u064A\u0644\u064B\u0627":e.includes("network")?"\u0644\u0627 \u064A\u0648\u062C\u062F \u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A":e.includes("permission-denied")?"\u0644\u0627 \u062A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u0644\u0647\u0630\u0627":"\u062D\u062F\u062B \u062E\u0637\u0623\u060C \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649"};function sv(r,e){return`<div class="slide" id="${r}"><input type="range" min="0" max="100" value="0" aria-label="${K(e)}"><span>${K(e)} \u27F5</span></div>`}function ov(r,e){if(!r)return;let t=r.querySelector("input"),n=()=>{t.value=0,r.style.setProperty("--p","0%")};t.addEventListener("input",()=>{r.style.setProperty("--p",t.value+"%"),+t.value>=96&&!r.classList.contains("busy")&&(r.classList.add("busy"),t.disabled=!0,Promise.resolve(e()).finally(()=>{r.classList.remove("busy"),t.disabled=!1,n()}))}),t.addEventListener("change",()=>{+t.value<96&&n()})}function _A(r){return r.ex?'<span class="pill">\u0639\u0630\u0631</span>':r.logged?`<span class="pill l${r.s.l}">${xs[r.s.l]}</span>`:r.pending?'<span class="pill">\u0644\u0645 \u064A\u064F\u0633\u062C\u064E\u0651\u0644</span>':'<span class="pill l0">\u0644\u0645 \u064A\u064F\u0633\u062C\u064E\u0651\u0644</span>'}function av(r,e={}){let t=r.rows.slice().reverse();return t.length?`<table><thead><tr><th>\u0627\u0644\u064A\u0648\u0645</th><th>\u0627\u0644\u0645\u0633\u062A\u0648\u0649</th><th class="num">\u0627\u0644\u0646\u0642\u0627\u0637</th><th>\u0645\u0644\u0627\u062D\u0638\u0629</th>${e.admin?"<th></th>":""}</tr></thead><tbody>${t.map(n=>`<tr>
    <td>${K(Ye(n.d))} ${Q(lt(n.d))}</td><td>${_A(n)}</td><td class="num">${Q(n.s.total)}</td>
    <td>${n.late?'<span class="fine">\u0645\u062A\u0623\u062E\u0631</span> ':""}${n.below?'<span class="fine">\u062F\u0648\u0646 \u0627\u0644\u0623\u062F\u0646\u0649</span> ':""}${n.fines?`<span class="fine">\u063A\u0631\u0627\u0645\u0629 ${Q(n.fines)}</span> `:""}${e.admin&&n.edits?`<span class="note">\u0639\u064F\u062F\u0651\u0644 ${Q(n.edits)} \u0645\u0631\u0629${n.ignored?"\u060C \u0648\u062A\u0639\u062F\u064A\u0644 \u0628\u0639\u062F \u0627\u0644\u0645\u0647\u0644\u0629 \u0644\u0645 \u064A\u064F\u062D\u062A\u0633\u0628":""}</span>`:""}${e.admin&&n.used?`<br><span class="note">${K(rv(n.used.ts))}</span>`:""}</td>
    ${e.admin?`<td><button class="ghost sm" data-exc="${K(e.uid)}" data-d="${K(n.d)}">${n.ex?"\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0639\u0630\u0631":"\u0639\u0630\u0631"}</button></td>`:""}</tr>`).join("")}</tbody></table>`:'<p class="note">\u0644\u0645 \u064A\u0628\u062F\u0623 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0628\u0639\u062F.</p>'}function Ic(r){return`<section class="card"><h2>\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0648\u0627\u0644\u0646\u0642\u0627\u0637</h2><table><thead><tr><th>\u0627\u0644\u0645\u0647\u0645\u0629</th><th class="num">\u0627\u0644\u0623\u062F\u0646\u0649</th><th class="num">\u0627\u0644\u0645\u062A\u0648\u0633\u0637</th><th class="num">\u0627\u0644\u0643\u0627\u0645\u0644</th></tr></thead><tbody>${r.tasks.map(e=>`<tr><td>${K(e.name)}<br><span class="note">${Q(e.pts)} \u0646\u0642\u0637\u0629 \u0644\u0643\u0644 ${Q(e.per)} ${K(e.unit)}</span></td><td class="num">${Q(e.min)}</td><td class="num">${Q(e.mid)}</td><td class="num">${Q(e.full)}</td></tr>`).join("")}</tbody></table>
  <ul class="rules">
    <li>\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0645\u062A\u0648\u0633\u0637 ${Q(r.bonusMid)} \u0646\u0642\u0637\u0629\u060C \u0648\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0643\u0627\u0645\u0644 ${Q(r.bonusFull)} \u0646\u0642\u0637\u0629\u060C \u0625\u0630\u0627 \u0628\u0644\u063A\u062A \u0643\u0644 \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0646\u0641\u0633\u0647.</li>
    <li>\u0627\u0644\u064A\u0648\u0645 \u064A\u0628\u062F\u0623 \u0645\u0646 \u0635\u0644\u0627\u0629 \u0627\u0644\u0641\u062C\u0631 \u0625\u0644\u0649 \u0635\u0644\u0627\u0629 \u0627\u0644\u0641\u062C\u0631 \u0627\u0644\u062A\u0627\u0644\u064A\u0629\u060C \u0628\u062A\u0648\u0642\u064A\u062A \u0633\u064A\u0627\u062A\u0644.</li>
    <li>\u063A\u0631\u0627\u0645\u0629 \u0627\u0644\u0646\u0642\u0635 \u0639\u0646 \u0627\u0644\u0623\u062F\u0646\u0649: ${Q(r.penMin)} \u0639\u0646 \u0643\u0644 \u064A\u0648\u0645.</li>
    <li>\u063A\u0631\u0627\u0645\u0629 \u0627\u0644\u062A\u0623\u062E\u0631: ${Q(r.penLate)}\u060C \u0625\u0630\u0627 \u0644\u0645 \u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0627\u0644\u064A\u0648\u0645 \u0642\u0628\u0644 \u0641\u062C\u0631 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0630\u064A \u0628\u0639\u062F \u0627\u0644\u062A\u0627\u0644\u064A.</li>
    <li>\u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0628\u0639\u062F \u0627\u0644\u0645\u0647\u0644\u0629 \u0644\u0627 \u064A\u064F\u062D\u062A\u0633\u0628\u060C \u0648\u0627\u0644\u0645\u0634\u0631\u0641 \u064A\u0631\u0649 \u0643\u0644 \u062A\u0639\u062F\u064A\u0644.</li>
    <li>\u0627\u0644\u0646\u062A\u0627\u0626\u062C \u064A\u0639\u0644\u0646\u0647\u0627 \u0627\u0644\u0645\u0634\u0631\u0641 \u0641\u064A \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639.</li>
  </ul></section>`}function Ec(r){let e=(r||[]).slice().sort((t,n)=>String(n.week).localeCompare(String(t.week)));return e.length?`<section class="card"><h2>\u0627\u0644\u0646\u062A\u0627\u0626\u062C</h2>${e.map((t,n)=>`<details ${n?"":"open"}><summary>\u0623\u0633\u0628\u0648\u0639 ${Q(lt(t.week))} \u2014 \u0627\u0644\u0641\u0627\u0626\u0632: ${K(t.winner)}</summary>
  <table><thead><tr><th>\u0627\u0644\u0627\u0633\u0645</th><th class="num">\u0627\u0644\u0646\u0642\u0627\u0637</th><th class="num">\u0643\u0627\u0645\u0644</th><th class="num">\u0645\u062A\u0648\u0633\u0637</th><th class="num">\u063A\u0631\u0627\u0645\u0627\u062A</th></tr></thead><tbody>${(t.rows||[]).map(i=>`<tr><td>${K(i.name)}</td><td class="num">${Q(i.total)}</td><td class="num">${Q(i.full)}</td><td class="num">${Q(i.mid)}</td><td class="num">${Q(i.fines)}</td></tr>`).join("")}</tbody></table>
  <p class="note">\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0631\u0647\u0627\u0646 \u0648\u0627\u0644\u063A\u0631\u0627\u0645\u0627\u062A: ${Q(t.pot)}</p></details>`).join("")}</section>`:'<section class="card"><h2>\u0627\u0644\u0646\u062A\u0627\u0626\u062C</h2><p class="note">\u062A\u0638\u0647\u0631 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0647\u0646\u0627 \u0639\u0646\u062F\u0645\u0627 \u064A\u0639\u0644\u0646\u0647\u0627 \u0627\u0644\u0645\u0634\u0631\u0641 \u0641\u064A \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639.</p></section>'}var cv=(r,e)=>Math.floor(Math.max(0,+e||0)/(+r.per||1))*(+r.pts||0),yA=(r,e)=>e>=+r.full?3:e>=+r.mid?2:e>=+r.min?1:0,vA=r=>{if(r=Math.max(0,Math.floor(+r||0)),!r)return"";let e=Math.floor(r/8),t=r%8,n={2:"\u0631\u0628\u0639",4:"\u0646\u0635\u0641",6:"\u062B\u0644\u0627\u062B\u0629 \u0623\u0631\u0628\u0627\u0639"}[t]||(t===1?"\u062B\u0645\u0646":t?`${t} \u0623\u062B\u0645\u0627\u0646`:"");return"\u064A\u0633\u0627\u0648\u064A "+[e?`${e} \u062D\u0632\u0628`:"",e?n:n?n+" \u062D\u0632\u0628":""].filter(Boolean).join(" \u0648")};function uv(r,e,t){let n={cfg:null,me:void 0,events:[],exc:{},results:[],selD:null,draft:null,loaded:0,saved:null},i=[],s=()=>{n.loaded>=4&&u()},o=P=>{let b=!1;return V=>{P(V),b||(b=!0,n.loaded++),s()}},c=P=>{t.innerHTML=`<section class="card"><p>${K($e(P))}</p></section>`};i.push(r.watchConfig(o(P=>n.cfg=P),c)),i.push(r.watchMe(e.uid,o(P=>n.me=P),c)),i.push(r.watchMyEvents(e.uid,o(P=>n.events=P),c)),i.push(r.watchMyExcuses(e.uid,o(P=>n.exc=P),c)),i.push(r.watchResults(P=>{n.results=P,s()},()=>{}));function u(){let P=or(n.cfg);if(!n.me)return S();let b=Date.now(),V=li(b),k=yc(P).filter(g=>g<=V),N=wc(n.events,n.exc,P,b);if(!k.length)return t.innerHTML=`<section class="card"><h2>\u0623\u0647\u0644\u064B\u0627 ${K(n.me.name)}</h2><p>\u064A\u0628\u062F\u0623 \u0627\u0644\u062A\u062D\u062F\u064A ${K(Ye(P.weekStart))} ${Q(lt(P.weekStart))}.</p></section>${m(P)}`,void 0;let B={};for(let g of N.rows)B[g.d]=g;let H=ut(V,-1);(!n.selD||!k.includes(n.selD))&&(n.selD=k.includes(H)&&!B[H].logged?H:V,n.draft=null);let F=B[n.selD],w=F.logged&&!F.late&&b>hi(n.selD);n.draft||(n.draft=Object.assign({},F.used&&F.used.v||{}));let y=b>hi(n.selD),v=k.filter(g=>g!==V&&g!==H).reverse(),I=(g,J)=>`<button class="${g===n.selD?"on":""}" data-day="${g}"><b>${J}</b><span>${K(Ye(g))} ${Q(lt(g))}</span>${B[g].logged?"<i>\u2713</i>":""}</button>`;t.innerHTML=`
    <section class="card hero">
      <p class="hello">\u0623\u0647\u0644\u064B\u0627 <b>${K(n.me.name)}</b>\u060C \u0633\u062C\u0651\u0644 \u064A\u0648\u0645\u0643:</p>
      <div class="days">${I(V,"\u0627\u0644\u064A\u0648\u0645")}${k.includes(H)?I(H,"\u0623\u0645\u0633"):""}</div>
      ${v.length?`<select id="od" aria-label="\u064A\u0648\u0645 \u0633\u0627\u0628\u0642"><option value="">\u064A\u0648\u0645 \u0633\u0627\u0628\u0642 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u2026</option>${v.map(g=>`<option value="${g}" ${g===n.selD?"selected":""}>${Ye(g)} ${lt(g)}${B[g].logged?" \u2713":""}</option>`).join("")}</select>`:""}
      ${w?'<p class="lock">\u{1F512} \u0627\u0646\u062A\u0647\u062A \u0645\u0647\u0644\u0629 \u0647\u0630\u0627 \u0627\u0644\u064A\u0648\u0645\u060C \u0641\u0644\u0627 \u064A\u0645\u0643\u0646 \u062A\u0639\u062F\u064A\u0644\u0647.</p>':y?'<p class="warn">\u26A0 \u0645\u0631\u0651\u062A \u0645\u0647\u0644\u0629 \u0647\u0630\u0627 \u0627\u0644\u064A\u0648\u0645\u060C \u0641\u0633\u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0645\u062A\u0623\u062E\u0631\u064B\u0627.</p>':""}
      <div id="tasks">${P.tasks.map(g=>h(g,n.draft[g.id],w)).join("")}</div>
      <div class="total" id="tot"></div>
      ${w?"":sv("sv",F.logged?"\u0627\u0633\u062D\u0628 \u0644\u062D\u0641\u0638 \u0627\u0644\u062A\u0639\u062F\u064A\u0644":"\u0627\u0633\u062D\u0628 \u0644\u0644\u062D\u0641\u0638")}
      <p class="note center">${w?"":"\u0627\u0644\u0645\u0647\u0644\u0629: \u0642\u0628\u0644 \u0641\u062C\u0631 "+K(Ye(ut(n.selD,2)))+" "+Q(nv(hi(n.selD)))}</p>
    </section>
    ${n.saved?f(P):""}
    <section class="card"><h2>\u0623\u0633\u0628\u0648\u0639\u064A</h2>
      <div class="wk"><div><b class="n">${N.total}</b><span>\u0646\u0642\u0637\u0629 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639</span></div><div class="${N.fines?"bad":""}"><b class="n">${N.fines}</b><span>\u063A\u0631\u0627\u0645\u0627\u062A</span></div></div>
      <div class="strip">${yc(P).map(g=>{let J=B[g];return`<div class="${J?J.ex?"ex":J.logged?"l"+J.s.l:J.pending?"pend":"miss":"fut"}" title="${K(Ye(g))}"><span>${K(Ye(g).replace(/^ال/,""))}</span><b class="n">${J&&J.logged?J.s.total:"\u2013"}</b></div>`}).join("")}</div>
      <div class="legend"><span class="l3">\u0643\u0627\u0645\u0644</span><span class="l2">\u0645\u062A\u0648\u0633\u0637</span><span class="l1">\u0623\u062F\u0646\u0649</span><span class="miss">\u0646\u0627\u0642\u0635</span></div>
      <p class="note">\u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u062A\u0633\u0627\u0628\u0642 \u0627\u0644\u0622\u062E\u0631 \u0645\u062E\u0641\u064A\u0629 \u062D\u062A\u0649 \u062A\u064F\u0639\u0644\u0646 \u0627\u0644\u0646\u062A\u0627\u0626\u062C.</p>
    </section>
    ${m(P)}`;let E=()=>{for(let J of P.tasks){let ge=t.querySelector(`[data-box="${String(J.id).replace(/["\\]/g,"")}"]`);if(!ge)continue;let bt=Math.max(0,Math.floor(+n.draft[J.id]||0)),nt=yA(J,bt);ge.querySelector(".tp").innerHTML=`${Q(cv(J,bt))} \u0646\u0642\u0637\u0629`,ge.querySelector(".bar i").style.width=Math.min(100,bt/(+J.full||1)*100)+"%",ge.querySelector(".bar").className="bar b"+nt,ge.querySelector(".hz").textContent=J.unit==="\u062B\u0645\u0646"?vA(bt):"";for(let be of ge.querySelectorAll("[data-set]"))be.classList.toggle("on",+be.dataset.v===bt)}let g=vc(n.draft,P);te("#tot").innerHTML=`<div><span class="pill l${g.l}">${xs[g.l]}</span><span class="note">${g.bonus?"\u0645\u0639 \u0645\u0643\u0627\u0641\u0623\u0629 "+Q(g.bonus):g.l===0?"\u0644\u0645 \u062A\u0628\u0644\u063A \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0628\u0639\u062F":"\u0628\u0644\u0627 \u0645\u0643\u0627\u0641\u0623\u0629"}</span></div><div><b class="n">${g.total}</b> \u0646\u0642\u0637\u0629</div>`};E();for(let g of Tt("[data-day]",t))g.onclick=()=>{n.selD=g.dataset.day,n.draft=null,n.saved=null,u()};let A=te("#od");A&&(A.onchange=()=>{A.value&&(n.selD=A.value,n.draft=null,n.saved=null,u())});for(let g of Tt("[data-box]",t)){let J=g.dataset.box,ge=g.querySelector("input"),bt=P.tasks.find(be=>be.id===J),nt=be=>{be=Math.max(0,Math.min(9999,Math.floor(+be||0))),n.draft[J]=be,ge.value=be,E()};g.querySelector(".minus").onclick=()=>nt((+n.draft[J]||0)-1),g.querySelector(".plus").onclick=()=>nt((+n.draft[J]||0)+1);for(let be of g.querySelectorAll("[data-set]"))be.onclick=()=>nt(bt[be.dataset.set]);ge.oninput=()=>{n.draft[J]=ge.value===""?"":Math.max(0,Math.floor(+ge.value||0)),E()},ge.onfocus=()=>ge.select()}ov(te("#sv"),async()=>{let g={};for(let J of P.tasks)g[J.id]=Math.max(0,Math.floor(+n.draft[J.id]||0));if(F.used&&P.tasks.every(J=>(+F.used.v[J.id]||0)===g[J.id])){ue("\u0644\u0645 \u064A\u062A\u063A\u064A\u0631 \u0634\u064A\u0621");return}try{await r.addLog(e.uid,n.selD,g),n.saved={d:n.selD,v:g},ue("\u2705 \u062A\u0645 \u0627\u0644\u062D\u0641\u0638"),u(),window.scrollTo({top:0,behavior:"smooth"})}catch(J){ue($e(J))}})}function h(P,b,V){let k=b??"";return`<div class="tk" data-box="${K(P.id)}">
      <div class="tk-h"><b>${K(P.name)}</b><span class="tp"></span></div>
      <div class="stp"><button class="minus" ${V?"disabled":""} aria-label="\u0625\u0646\u0642\u0627\u0635">\u2212</button>
        <label><input type="number" inputmode="numeric" min="0" step="1" value="${K(k)}" placeholder="0" ${V?"disabled":""} aria-label="${K(P.name)}"><span>${K(P.unit)}</span><small class="hz"></small></label>
        <button class="plus" ${V?"disabled":""} aria-label="\u0632\u064A\u0627\u062F\u0629">+</button></div>
      <div class="bar"><i></i></div>
      <div class="chips">${[["min","\u0627\u0644\u0623\u062F\u0646\u0649"],["mid","\u0627\u0644\u0645\u062A\u0648\u0633\u0637"],["full","\u0627\u0644\u0643\u0627\u0645\u0644"]].map(([N,B])=>`<button data-set="${N}" data-v="${+P[N]}" ${V?"disabled":""}>${B} ${Q(P[N])}</button>`).join("")}</div>
      <p class="note">${Q(P.pts)} ${+P.pts==1?"\u0646\u0642\u0637\u0629":"\u0646\u0642\u0627\u0637"} \u0644\u0643\u0644 ${+P.per==1?"":Q(P.per)+" "}${K(P.unit)}</p>
    </div>`}function f(P){let b=n.saved,V=vc(b.v,P);return`<section class="card done"><h2>\u2705 \u062D\u064F\u0641\u0638 \u064A\u0648\u0645 ${K(Ye(b.d))} ${Q(lt(b.d))}</h2>
      <table><tbody>${P.tasks.map(k=>`<tr><td>${K(k.name)}</td><td class="num">${Q(b.v[k.id])} ${K(k.unit)}</td><td class="num">${Q(cv(k,b.v[k.id]))} \u0646\u0642\u0637\u0629</td></tr>`).join("")}
      <tr><td>\u0645\u0643\u0627\u0641\u0623\u0629 ${K(xs[V.l])}</td><td></td><td class="num">${Q(V.bonus)} \u0646\u0642\u0637\u0629</td></tr>
      <tr class="sum"><td>\u0627\u0644\u0645\u062C\u0645\u0648\u0639</td><td></td><td class="num">${Q(V.total)} \u0646\u0642\u0637\u0629</td></tr></tbody></table></section>`}function m(P){return`<details class="card"><summary><h2>\u0627\u0644\u0646\u062A\u0627\u0626\u062C</h2></summary>${Ec(n.results).replace(/^<section class="card"><h2>النتائج<\/h2>/,"").replace(/<\/section>$/,"")}</details>
    <details class="card"><summary><h2>\u0627\u0644\u0642\u0648\u0627\u0639\u062F</h2></summary>${Ic(P).replace(/^<section class="card"><h2>[^<]*<\/h2>/,"").replace(/<\/section>$/,"")}</details>`}function _(){}function S(){t.innerHTML='<section class="card"><h2>\u0627\u0633\u0645\u0643 \u0641\u064A \u0627\u0644\u062A\u062D\u062F\u064A</h2><label for="nm">\u0627\u0644\u0627\u0633\u0645</label><input id="nm" maxlength="40" autocomplete="nickname"><div class="row" style="margin-top:12px"><button id="nb">\u062D\u0641\u0638</button></div></section>',te("#nb").onclick=async()=>{let P=te("#nm").value.trim();if(!P)return ue("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643");try{await r.createMe(e.uid,P,e.email)}catch(b){ue($e(b))}}}let D=setInterval(()=>{(!document.activeElement||!document.activeElement.matches("input,select"))&&s()},6e4);return()=>{i.forEach(P=>P&&P()),clearInterval(D)}}var Xd=`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() { return request.auth != null; }
    function isAdmin() {
      return signedIn()
        && request.auth.token.email == 'forworck56@gmail.com'
        && request.auth.token.email_verified == true;
    }
    function isSelf(uid) { return signedIn() && request.auth.uid == uid; }

    // \u0627\u0644\u0645\u0634\u0631\u0641: \u062A\u062D\u0643\u0645 \u0643\u0627\u0645\u0644
    match /{document=**} {
      allow read, write: if isAdmin();
    }

    // \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u062D\u062F\u064A \u0648\u0646\u062A\u0627\u0626\u062C\u0647: \u064A\u0642\u0631\u0624\u0647\u0627 \u0643\u0644 \u0645\u0646 \u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644
    match /config/{id} { allow read: if signedIn(); }
    match /results/{id} { allow read: if signedIn(); }

    // \u0623\u064A\u0627\u0645 \u0627\u0644\u0639\u0630\u0631: \u064A\u0642\u0631\u0623 \u0627\u0644\u0645\u062A\u0633\u0627\u0628\u0642 \u0623\u064A\u0627\u0645\u0647 \u0641\u0642\u0637\u060C \u0648\u0644\u0627 \u064A\u0643\u062A\u0628\u0647\u0627
    match /excuses/{uid} { allow read: if isSelf(uid); }

    // \u0627\u0644\u0645\u062A\u0633\u0627\u0628\u0642: \u064A\u0631\u0649 \u0645\u0644\u0641\u0647 \u0641\u0642\u0637\u060C \u0648\u0644\u0627 \u064A\u0631\u0649 \u063A\u064A\u0631\u0647
    match /users/{uid} {
      allow read: if isSelf(uid);
      allow create: if isSelf(uid)
        && request.resource.data.keys().hasOnly(['name', 'email', 'createdAt'])
        && request.resource.data.name is string
        && request.resource.data.name.size() > 0
        && request.resource.data.name.size() <= 40
        && request.resource.data.createdAt == request.time;
      allow update: if isSelf(uid)
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['name'])
        && request.resource.data.name is string
        && request.resource.data.name.size() > 0
        && request.resource.data.name.size() <= 40;

      // \u0633\u062C\u0644 \xAB\u0625\u0636\u0627\u0641\u0629 \u0641\u0642\u0637\xBB: \u0644\u0627 \u062A\u0639\u062F\u064A\u0644 \u0648\u0644\u0627 \u062D\u0630\u0641\u060C \u0648\u0627\u0644\u0648\u0642\u062A \u0648\u0642\u062A \u0627\u0644\u062E\u0627\u062F\u0645
      match /events/{eventId} {
        allow read: if isSelf(uid);
        allow create: if isSelf(uid)
          && request.resource.data.keys().hasOnly(['type', 'date', 'v', 'ts'])
          && request.resource.data.type == 'log'
          && request.resource.data.date is string
          && request.resource.data.date.size() == 10
          && request.resource.data.v is map
          && request.resource.data.v.size() <= 20
          && request.resource.data.ts == request.time;
      }
    }
  }
}
`;function lv(r,e,t,n,i){let s={cfg:null,users:[],events:[],excs:{},results:[],tab:"panel",edit:null,loaded:0},o=[],c=()=>{s.loaded>=4&&_()},u=b=>{let V=!1;return k=>{b(k),V||(V=!0,s.loaded++),c()}},h=b=>{t.innerHTML=`<section class="card"><p>${K($e(b))}</p><p class="note">\u0625\u0630\u0627 \u0643\u0627\u0646\u062A \u0647\u0630\u0647 \u0623\u0648\u0644 \u0645\u0631\u0629\u060C \u0641\u0627\u0646\u0634\u0631 \u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0623\u0645\u0627\u0646 \u0645\u0646 \u062A\u0628\u0648\u064A\u0628 \xAB\u0627\u0644\u0625\u0639\u062F\u0627\u062F\xBB.</p></section>`,s.tab="setup",m()};o.push(r.watchConfig(u(b=>s.cfg=b),h)),o.push(r.watchUsers(u(b=>s.users=b),h)),o.push(r.watchAllEvents(u(b=>s.events=b),h)),o.push(r.watchResults(u(b=>s.results=b),h)),o.push(r.watchExcuses(b=>{s.excs=b,c()},()=>{}));function f(){let b=or(s.cfg);return s.users.filter(V=>V.email!==e.email).map(V=>({id:V.id,name:V.name||V.email||"\u0628\u0644\u0627 \u0627\u0633\u0645",out:!!V.out,r:wc(s.events.filter(k=>k.uid===V.id),s.excs[V.id],b)}))}function m(){let b=[["panel","\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645"],["set","\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A"],["rules","\u0627\u0644\u0642\u0648\u0627\u0639\u062F"],["setup","\u0627\u0644\u0625\u0639\u062F\u0627\u062F"]];n.hidden=!1,n.innerHTML=b.map(([V,k])=>`<button class="${s.tab===V?"on":""}" data-tab="${V}">${k}</button>`).join("");for(let V of Tt("[data-tab]",n))V.onclick=()=>{s.tab=V.dataset.tab,s.edit=null,m(),_(!0)}}m();function _(b){if(s.tab==="set"){(b||!te("#ss"))&&D();return}if(s.tab==="rules"){t.innerHTML=Ic(or(s.cfg));return}if(s.tab==="setup")return P();S()}function S(){let b=or(s.cfg),V=f(),k=V.filter(N=>!N.out);t.innerHTML=`<section class="card hero"><h2>\u0627\u0644\u0645\u062A\u0633\u0627\u0628\u0642\u0648\u0646 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639</h2>
      ${V.length?`<table><thead><tr><th>\u0627\u0644\u0627\u0633\u0645</th><th class="num">\u0627\u0644\u0646\u0642\u0627\u0637</th><th class="num">\u0643\u0627\u0645\u0644</th><th class="num">\u0645\u062A\u0648\u0633\u0637</th><th class="num">\u063A\u0631\u0627\u0645\u0627\u062A</th></tr></thead><tbody>${V.map(N=>`<tr class="${N.out?"out":""}"><td>${K(N.name)}</td><td class="num">${Q(N.r.total)}</td><td class="num">${Q(N.r.lv[3])}</td><td class="num">${Q(N.r.lv[2])}</td><td class="num fine">${Q(N.r.fines)}</td></tr>`).join("")}</tbody></table>`:'<p class="note">\u0644\u0645 \u064A\u0633\u062C\u0651\u0644 \u0623\u062D\u062F \u0628\u0639\u062F. \u0623\u0631\u0633\u0644 \u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0644\u0644\u0645\u062A\u0633\u0627\u0628\u0642\u064E\u064A\u0646 \u0644\u064A\u064F\u0646\u0634\u0626\u0627 \u062D\u0633\u0627\u0628\u064A\u0647\u0645\u0627.</p>'}
      ${V.map(N=>`<details><summary>\u062A\u0641\u0627\u0635\u064A\u0644 ${K(N.name)}${N.out?" (\u0645\u0633\u062A\u0628\u0639\u062F)":""}</summary>${av(N.r,{admin:!0,uid:N.id})}
        <button class="ghost sm" data-out="${K(N.id)}" data-v="${N.out?"0":"1"}">${N.out?"\u0625\u0639\u0627\u062F\u062A\u0647 \u0625\u0644\u0649 \u0627\u0644\u062A\u062D\u062F\u064A":"\u0627\u0633\u062A\u0628\u0639\u0627\u062F\u0647 \u0645\u0646 \u0627\u0644\u0646\u062A\u0627\u0626\u062C"}</button></details>`).join("")}
      <div class="row" style="margin-top:14px"><button id="pub" ${k.length?"":"disabled"}>\u0625\u0639\u0644\u0627\u0646 \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0623\u0633\u0628\u0648\u0639</button><button class="ghost" id="nx">\u0628\u062F\u0621 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A</button></div>
      <p class="note">\u0627\u0644\u0623\u0633\u0628\u0648\u0639: ${K(Ye(b.weekStart))} ${Q(lt(b.weekStart))} \u0625\u0644\u0649 ${K(Ye(ut(b.weekStart,6)))} ${Q(lt(ut(b.weekStart,6)))}. \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u064A\u064F\u0638\u0647\u0631 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0644\u0644\u0645\u062A\u0633\u0627\u0628\u0642\u064E\u064A\u0646\u060C \u0648\u064A\u0645\u0643\u0646 \u0625\u0639\u0627\u062F\u062A\u0647 \u0628\u0639\u062F \u0623\u064A \u062A\u0639\u062F\u064A\u0644.</p>
    </section>${Ec(s.results)}`;for(let N of Tt("[data-exc]",t))N.onclick=async()=>{let B=N.dataset.exc,H=N.dataset.d,F=Object.assign({},s.excs[B]||{});F[H]?delete F[H]:F[H]=!0,N.disabled=!0;try{await r.setExcuses(B,F)}catch(w){ue($e(w)),N.disabled=!1}};for(let N of Tt("[data-out]",t))N.onclick=async()=>{try{await r.setUserFlag(N.dataset.out,{out:N.dataset.v==="1"})}catch(B){ue($e(B))}};te("#pub").onclick=async()=>{let N=k.map(F=>({name:F.name,total:F.r.total,full:F.r.lv[3],mid:F.r.lv[2],min:F.r.lv[1],fines:F.r.fines,late:F.r.lateN,below:F.r.belowN})).sort((F,w)=>w.total-F.total),B=N.length>1&&N[0].total===N[1].total?"\u062A\u0639\u0627\u062F\u0644":N[0].name,H=N.reduce((F,w)=>F+(+b.bet||0)+w.fines,0);try{await r.publishResult(b.weekStart,{week:b.weekStart,rows:N,winner:B,pot:H,at:Date.now()}),ue("\u2705 \u0623\u064F\u0639\u0644\u0646\u062A \u0627\u0644\u0646\u062A\u0627\u0626\u062C")}catch(F){ue($e(F))}},te("#nx").onclick=async()=>{if(te("#nx").dataset.sure!=="1"){te("#nx").dataset.sure="1",te("#nx").textContent="\u0627\u0636\u063A\u0637 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0644\u0644\u062A\u0623\u0643\u064A\u062F";return}try{await r.saveConfig(Object.assign({},b,{weekStart:ut(b.weekStart,7)})),ue("\u2705 \u0628\u062F\u0623 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A")}catch(N){ue($e(N))}}}function D(){s.edit||(s.edit=JSON.parse(JSON.stringify(or(s.cfg))));let b=s.edit,V=(k,N,B="number")=>`<div><label for="s_${k}">${N}</label><input id="s_${k}" data-k="${k}" type="${B}" value="${K(b[k])}"></div>`;t.innerHTML=`<section class="card"><h2>\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A</h2>${V("title","\u0627\u0633\u0645 \u0627\u0644\u062A\u062D\u062F\u064A","text")}${V("weekStart","\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639","date")}
      <div class="grid3">${V("bonusMid","\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0645\u062A\u0648\u0633\u0637")}${V("bonusFull","\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0643\u0627\u0645\u0644")}${V("bet","\u0627\u0644\u0631\u0647\u0627\u0646 \u0644\u0643\u0644 \u0648\u0627\u062D\u062F")}${V("penMin","\u063A\u0631\u0627\u0645\u0629 \u0627\u0644\u0623\u062F\u0646\u0649")}${V("penLate","\u063A\u0631\u0627\u0645\u0629 \u0627\u0644\u062A\u0623\u062E\u0631")}</div>
      <h2 class="mt">\u0627\u0644\u0645\u0647\u0627\u0645</h2>
      ${b.tasks.map((k,N)=>`<div class="tasked"><div class="row"><input data-i="${N}" data-f="name" value="${K(k.name)}" aria-label="\u0627\u0633\u0645 \u0627\u0644\u0645\u0647\u0645\u0629" class="grow">
        <select data-i="${N}" data-f="unit" aria-label="\u0627\u0644\u0648\u062D\u062F\u0629" class="unit">${["\u062F\u0642\u064A\u0642\u0629","\u062B\u0645\u0646","\u0635\u0641\u062D\u0629","\u0645\u0631\u0629"].map(B=>`<option ${B===k.unit?"selected":""}>${B}</option>`).join("")}</select>
        <button class="ghost sm" data-del="${N}">\u062D\u0630\u0641</button></div>
        <div class="grid3">${[["min","\u0627\u0644\u0623\u062F\u0646\u0649"],["mid","\u0627\u0644\u0645\u062A\u0648\u0633\u0637"],["full","\u0627\u0644\u0643\u0627\u0645\u0644"],["per","\u0644\u0643\u0644 \u0643\u0645"],["pts","\u0646\u0642\u0627\u0637"]].map(([B,H])=>`<div><label>${H}</label><input type="number" min="0" data-i="${N}" data-f="${B}" value="${K(k[B])}"></div>`).join("")}</div></div>`).join("")}
      <div class="row"><button class="ghost" id="at">\u0625\u0636\u0627\u0641\u0629 \u0645\u0647\u0645\u0629</button><button id="ss">\u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A</button><button class="ghost" id="sr">\u062A\u0631\u0627\u062C\u0639</button></div>
      <p class="note">\u0645\u062B\u0627\u0644: \xAB\u0644\u0643\u0644 \u0643\u0645\xBB ${Q(2)} \u0648\xAB\u0646\u0642\u0627\u0637\xBB ${Q(1)} \u062A\u0639\u0646\u064A \u0646\u0642\u0637\u0629 \u0644\u0643\u0644 \u062F\u0642\u064A\u0642\u062A\u064A\u0646.</p></section>`;for(let k of Tt("[data-k]",t))k.oninput=()=>{b[k.dataset.k]=k.type==="number"?+k.value:k.value};for(let k of Tt("[data-f]",t))k.oninput=k.onchange=()=>{b.tasks[+k.dataset.i][k.dataset.f]=k.type==="number"?+k.value:k.value};for(let k of Tt("[data-del]",t))k.onclick=()=>{b.tasks.splice(+k.dataset.del,1),D()};te("#at").onclick=()=>{b.tasks.push({id:"t"+Date.now().toString(36),name:"\u0645\u0647\u0645\u0629 \u062C\u062F\u064A\u062F\u0629",unit:"\u062F\u0642\u064A\u0642\u0629",min:1,mid:5,full:10,per:1,pts:1}),D()},te("#sr").onclick=()=>{s.edit=null,D()},te("#ss").onclick=async()=>{if(!b.weekStart)return ue("\u0627\u062E\u062A\u0631 \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639");if(!b.tasks.every(k=>k.name&&+k.per>0&&+k.min<=+k.mid&&+k.mid<=+k.full))return ue("\u062A\u0623\u0643\u062F \u0623\u0646 \u0627\u0644\u0623\u062F\u0646\u0649 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0643\u0627\u0645\u0644");try{await r.saveConfig(JSON.parse(JSON.stringify(b))),ue("\u2705 \u062D\u064F\u0641\u0638\u062A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A")}catch(k){ue($e(k))}}}function P(){let b=`https://console.firebase.google.com/project/${encodeURIComponent(i||"")}/firestore/databases/-default-/rules`;t.innerHTML=`<section class="card"><h2>\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0623\u0645\u0627\u0646</h2>
      <p>\u0627\u0646\u0633\u062E \u0627\u0644\u0642\u0648\u0627\u0639\u062F\u060C \u062B\u0645 \u0627\u0644\u0635\u0642\u0647\u0627 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0641\u064A Firebase \u0648\u0627\u0636\u063A\u0637 <b>Publish</b>.</p>
      <div class="row"><button id="cp">\u0646\u0633\u062E \u0627\u0644\u0642\u0648\u0627\u0639\u062F</button><a class="btn ghost" href="${K(b)}" target="_blank" rel="noopener">\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u0642\u0648\u0627\u0639\u062F</a></div>
      <pre class="code">${K(Xd)}</pre></section>
      <section class="card"><h2>\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u062A\u0633\u0627\u0628\u0642\u064A\u0646</h2><p>\u0623\u0631\u0633\u0644 \u0644\u0647\u0645\u0627 \u0647\u0630\u0627 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u064A\u064F\u0646\u0634\u0626 \u0643\u0644 \u0648\u0627\u062D\u062F \u062D\u0633\u0627\u0628\u0647:</p><p><a href="${K(location.href.split("#")[0])}">${K(location.href.split("#")[0])}</a></p>
      <p class="note">\u0639\u0644\u0649 \u0627\u0644\u0622\u064A\u0641\u0648\u0646: \u0627\u0641\u062A\u062D\u0647 \u0641\u064A Safari\u060C \u062B\u0645 \xAB\u0645\u0634\u0627\u0631\u0643\u0629\xBB \u2190 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB.</p></section>`,te("#cp").onclick=async()=>{try{await navigator.clipboard.writeText(Xd),ue("\u2705 \u0646\u064F\u0633\u062E\u062A \u0627\u0644\u0642\u0648\u0627\u0639\u062F")}catch{ue("\u0627\u0646\u0633\u062E\u0647\u0627 \u064A\u062F\u0648\u064A\u064B\u0627 \u0645\u0646 \u0627\u0644\u0645\u0631\u0628\u0639")}}}return()=>o.forEach(b=>b&&b())}var dv=new URLSearchParams(location.search),ef=window.FIREBASE_CONFIG||{},tf=dv.has("mock")||!ef.apiKey,Ut=tf?Xy(dv.get("mock")==="admin"):Yy(ef),di=te("#main"),Zd=te("#tabs"),hv=te("#who"),Tc=null;tf&&document.body.insertAdjacentHTML("afterbegin",'<div class="mockbar">\u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629: \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0627 \u062A\u064F\u062D\u0641\u0638</div>');Ut.onAuth(r=>{if(Tc&&(Tc(),Tc=null),Zd.hidden=!0,Zd.innerHTML="",!r)return hv.innerHTML="",fv();hv.innerHTML=`<span>${K(r.email)}</span><button class="ghost sm" id="out">\u062E\u0631\u0648\u062C</button>`,te("#out").onclick=()=>Ut.signOut();let e=(r.email||"").toLowerCase()===ev;if(e&&!r.emailVerified)return IA(r);di.innerHTML='<section class="card"><p>\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u2026</p></section>',Tc=e?lv(Ut,r,di,Zd,ef.projectId):uv(Ut,r,di)});function fv(r="in"){di.innerHTML=`<section class="card hero auth">
    <div class="seg"><button class="${r==="in"?"on":""}" data-m="in">\u062F\u062E\u0648\u0644</button><button class="${r==="up"?"on":""}" data-m="up">\u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F</button></div>
    <form id="af" novalidate>
      ${r==="up"?'<label for="an">\u0627\u0633\u0645\u0643 \u0641\u064A \u0627\u0644\u062A\u062D\u062F\u064A</label><input id="an" maxlength="40" autocomplete="nickname" required>':""}
      <label for="ae">\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A</label><input id="ae" type="email" dir="ltr" autocomplete="email" required>
      <label for="ap">\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631</label><input id="ap" type="password" dir="ltr" autocomplete="${r==="up"?"new-password":"current-password"}" minlength="6" required>
      <div class="msg" id="am" role="alert"></div>
      <button type="submit" class="wide">${r==="up"?"\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628":"\u062F\u062E\u0648\u0644"}</button>
      ${r==="in"?'<button type="button" class="link" id="fp">\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F</button>':""}
    </form></section>`;for(let n of di.querySelectorAll("[data-m]"))n.onclick=()=>fv(n.dataset.m);let e=n=>te("#am").textContent=n;te("#af").onsubmit=async n=>{n.preventDefault();let i=te("#ae").value.trim(),s=te("#ap").value,o=r==="up"?te("#an").value.trim():"";if(r==="up"&&!o)return e("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643");if(!i||!s)return e("\u0627\u0643\u062A\u0628 \u0627\u0644\u0628\u0631\u064A\u062F \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631");let c=n.submitter||te("#af button[type=submit]");c.disabled=!0,e("");try{r==="up"?await Ut.signUp(i,s,o):await Ut.signIn(i,s)}catch(u){e($e(u)),c.disabled=!1}};let t=te("#fp");t&&(t.onclick=async()=>{let n=te("#ae").value.trim();if(!n)return e("\u0627\u0643\u062A\u0628 \u0628\u0631\u064A\u062F\u0643 \u0623\u0648\u0644\u064B\u0627");try{await Ut.resetPw(n),e("\u0623\u0631\u0633\u0644\u0646\u0627 \u0631\u0627\u0628\u0637 \u062A\u063A\u064A\u064A\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0625\u0644\u0649 \u0628\u0631\u064A\u062F\u0643")}catch(i){e($e(i))}})}function IA(r){di.innerHTML=`<section class="card"><h2>\u0623\u0643\u0651\u062F \u0628\u0631\u064A\u062F\u0643</h2><p>\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645 \u062A\u062D\u062A\u0627\u062C \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0628\u0631\u064A\u062F <b dir="ltr">${K(r.email)}</b>. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062A\u064A \u062A\u0635\u0644\u0643\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \xAB\u0623\u0643\u0651\u062F\u062A \u0628\u0631\u064A\u062F\u064A\xBB.</p>
    <div class="row"><button id="sv">\u0625\u0631\u0633\u0627\u0644 \u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0623\u0643\u064A\u062F</button><button class="ghost" id="rv">\u0623\u0643\u0651\u062F\u062A \u0628\u0631\u064A\u062F\u064A</button></div></section>`,te("#sv").onclick=async()=>{try{await Ut.sendVerify(),ue("\u0623\u064F\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637\u060C \u0648\u0642\u062F \u064A\u0635\u0644 \u0625\u0644\u0649 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0645\u0632\u0639\u062C")}catch(e){ue($e(e))}},te("#rv").onclick=async()=>{let e=await Ut.reloadUser();e&&e.emailVerified?location.reload():ue("\u0644\u0645 \u064A\u064F\u0624\u0643\u064E\u0651\u062F \u0627\u0644\u0628\u0631\u064A\u062F \u0628\u0639\u062F")}}"serviceWorker"in navigator&&!tf&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});})();
/*! Bundled license information:

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/logger/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
  * @license
  * Copyright 2020 Google LLC
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *   http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
