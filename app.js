(()=>{var tp=()=>{};var ip=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let i=r.charCodeAt(n);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(i=65536+((i&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Bv=function(r){let e=[],t=0,n=0;for(;t<r.length;){let i=r[t++];if(i<128)e[n++]=String.fromCharCode(i);else if(i>191&&i<224){let s=r[t++];e[n++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=r[t++],o=r[t++],c=r[t++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|c&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let s=r[t++],o=r[t++];e[n++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},sp={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let i=0;i<r.length;i+=3){let s=r[i],o=i+1<r.length,c=o?r[i+1]:0,u=i+2<r.length,h=u?r[i+2]:0,f=s>>2,p=(s&3)<<4|c>>4,g=(c&15)<<2|h>>6,b=h&63;u||(b=64,o||(g=64)),n.push(t[f],t[p],t[g],t[b])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(ip(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):Bv(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let i=0;i<r.length;){let s=t[r.charAt(i++)],c=i<r.length?t[r.charAt(i)]:0;++i;let h=i<r.length?t[r.charAt(i)]:64;++i;let p=i<r.length?t[r.charAt(i)]:64;if(++i,s==null||c==null||h==null||p==null)throw new Kc;let g=s<<2|c>>4;if(n.push(g),h!==64){let b=c<<4&240|h>>2;if(n.push(b),p!==64){let C=h<<6&192|p;n.push(C)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},Kc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},jv=function(r){let e=ip(r);return sp.encodeByteArray(e,!0)},Qc=function(r){return jv(r).replace(/\./g,"")},Zs=function(r){try{return sp.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Jc(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var $v=()=>Jc().__FIREBASE_DEFAULTS__,zv=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},Gv=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Zs(r[1]);return e&&JSON.parse(e)},eo=()=>{try{return tp()||$v()||zv()||Gv()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},op=r=>{var e,t;return(t=(e=eo())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[r]};var Yc=()=>{var r;return(r=eo())===null||r===void 0?void 0:r.config},Xc=r=>{var e;return(e=eo())===null||e===void 0?void 0:e[`_${r}`]};var Xs=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};function Ut(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function to(r){return(await fetch(r,{credentials:"include"})).ok}var Ri={};function Wv(){let r={prod:[],emulator:[]};for(let e of Object.keys(Ri))Ri[e]?r.emulator.push(e):r.prod.push(e);return r}function Kv(r){let e=document.getElementById(r),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",r),t=!0),{created:t,element:e}}var np=!1;function Zc(r,e){if(typeof window>"u"||typeof document>"u"||!Ut(window.location.host)||Ri[r]===e||Ri[r]||np)return;Ri[r]=e;function t(g){return`__firebase__banner__${g}`}let n="__firebase__banner",s=Wv().prod.length>0;function o(){let g=document.getElementById(n);g&&g.remove()}function c(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function u(g,b){g.setAttribute("width","24"),g.setAttribute("id",b),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function h(){let g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{np=!0,o()},g}function f(g,b){g.setAttribute("id",b),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function p(){let g=Kv(n),b=t("text"),C=document.getElementById(b)||document.createElement("span"),V=t("learnmore"),R=document.getElementById(V)||document.createElement("a"),x=t("preprendIcon"),N=document.getElementById(x)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){let D=g.element;c(D),f(R,V);let G=h();u(N,x),D.append(N,C,R,G),document.body.appendChild(D)}s?(C.innerText="Preview backend disconnected.",N.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(N.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,C.innerText="Preview backend running in this workspace."),C.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",p):p()}function fe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function ap(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(fe())}function cp(){var r;let e=(r=eo())===null||r===void 0?void 0:r.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function up(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function lp(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function hp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function dp(){let r=fe();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function eu(){return!cp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function tu(){return!cp()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function no(){try{return typeof indexedDB=="object"}catch{return!1}}function fp(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(n);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var Hv="FirebaseError",je=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=Hv,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,vt.prototype.create)}},vt=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?Qv(s,n):"Error",c=`${this.serviceName}: ${o} (${i}).`;return new je(i,c,n)}};function Qv(r,e){return r.replace(Jv,(t,n)=>{let i=e[n];return i!=null?String(i):`<${n}?>`})}var Jv=/\{\$([^}]+)}/g;function pp(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function rt(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let i of t){if(!n.includes(i))return!1;let s=r[i],o=e[i];if(rp(s)&&rp(o)){if(!rt(s,o))return!1}else if(s!==o)return!1}for(let i of n)if(!t.includes(i))return!1;return!0}function rp(r){return r!==null&&typeof r=="object"}function or(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function ar(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[i,s]=n.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function cr(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function mp(r,e){let t=new Hc(r,e);return t.subscribe.bind(t)}var Hc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let i;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");Yv(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:n},i.next===void 0&&(i.next=Wc),i.error===void 0&&(i.error=Wc),i.complete===void 0&&(i.complete=Wc);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Yv(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function Wc(){}var gA=4*60*60*1e3;function de(r){return r&&r._delegate?r._delegate:r}var He=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var En="[DEFAULT]";var nu=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Xs;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&n.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let n=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Zv(e))try{this.getOrInitializeService({instanceIdentifier:En})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});n.resolve(s)}catch{}}}}clearInstance(e=En){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=En){return this.instances.has(e)}getOptions(e=En){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[s,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);n===c&&o.resolve(i)}return i}onInit(e,t){var n;let i=this.normalizeInstanceIdentifier(t),s=(n=this.onInitCallbacks.get(i))!==null&&n!==void 0?n:new Set;s.add(e),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let i of n)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Xv(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=En){return this.component?this.component.multipleInstances?e:En:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Xv(r){return r===En?void 0:r}function Zv(r){return r.instantiationMode==="EAGER"}var ro=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new nu(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var ew=[],J;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(J||(J={}));var tw={debug:J.DEBUG,verbose:J.VERBOSE,info:J.INFO,warn:J.WARN,error:J.ERROR,silent:J.SILENT},nw=J.INFO,rw={[J.DEBUG]:"log",[J.VERBOSE]:"log",[J.INFO]:"info",[J.WARN]:"warn",[J.ERROR]:"error"},iw=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),i=rw[e];if(i)console[i](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},qt=class{constructor(e){this.name=e,this._logLevel=nw,this._logHandler=iw,this._userLogHandler=null,ew.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in J))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?tw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,J.DEBUG,...e),this._logHandler(this,J.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,J.VERBOSE,...e),this._logHandler(this,J.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,J.INFO,...e),this._logHandler(this,J.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,J.WARN,...e),this._logHandler(this,J.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,J.ERROR,...e),this._logHandler(this,J.ERROR,...e)}};var sw=(r,e)=>e.some(t=>r instanceof t),gp,_p;function ow(){return gp||(gp=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function aw(){return _p||(_p=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var yp=new WeakMap,iu=new WeakMap,vp=new WeakMap,ru=new WeakMap,ou=new WeakMap;function cw(r){let e=new Promise((t,n)=>{let i=()=>{r.removeEventListener("success",s),r.removeEventListener("error",o)},s=()=>{t(it(r.result)),i()},o=()=>{n(r.error),i()};r.addEventListener("success",s),r.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&yp.set(t,r)}).catch(()=>{}),ou.set(e,r),e}function uw(r){if(iu.has(r))return;let e=new Promise((t,n)=>{let i=()=>{r.removeEventListener("complete",s),r.removeEventListener("error",o),r.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{n(r.error||new DOMException("AbortError","AbortError")),i()};r.addEventListener("complete",s),r.addEventListener("error",o),r.addEventListener("abort",o)});iu.set(r,e)}var su={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return iu.get(r);if(e==="objectStoreNames")return r.objectStoreNames||vp.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return it(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function wp(r){su=r(su)}function lw(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(io(this),e,...t);return vp.set(n,e.sort?e.sort():[e]),it(n)}:aw().includes(r)?function(...e){return r.apply(io(this),e),it(yp.get(this))}:function(...e){return it(r.apply(io(this),e))}}function hw(r){return typeof r=="function"?lw(r):(r instanceof IDBTransaction&&uw(r),sw(r,ow())?new Proxy(r,su):r)}function it(r){if(r instanceof IDBRequest)return cw(r);if(ru.has(r))return ru.get(r);let e=hw(r);return e!==r&&(ru.set(r,e),ou.set(e,r)),e}var io=r=>ou.get(r);function Ep(r,e,{blocked:t,upgrade:n,blocking:i,terminated:s}={}){let o=indexedDB.open(r,e),c=it(o);return n&&o.addEventListener("upgradeneeded",u=>{n(it(o.result),u.oldVersion,u.newVersion,it(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var dw=["get","getKey","getAll","getAllKeys","count"],fw=["put","add","delete","clear"],au=new Map;function Ip(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(au.get(e))return au.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,i=fw.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(i||dw.includes(t)))return;let s=async function(o,...c){let u=this.transaction(o,i?"readwrite":"readonly"),h=u.store;return n&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return au.set(e,s),s}wp(r=>({...r,get:(e,t,n)=>Ip(e,t)||r.get(e,t,n),has:(e,t)=>!!Ip(e,t)||r.has(e,t)}));var uu=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(pw(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function pw(r){let e=r.getComponent();return e?.type==="VERSION"}var lu="@firebase/app",Tp="0.13.2";var wt=new qt("@firebase/app"),mw="@firebase/app-compat",gw="@firebase/analytics-compat",_w="@firebase/analytics",yw="@firebase/app-check-compat",vw="@firebase/app-check",ww="@firebase/auth",Iw="@firebase/auth-compat",Ew="@firebase/database",Tw="@firebase/data-connect",bw="@firebase/database-compat",Aw="@firebase/functions",Sw="@firebase/functions-compat",Rw="@firebase/installations",Pw="@firebase/installations-compat",Cw="@firebase/messaging",kw="@firebase/messaging-compat",Dw="@firebase/performance",Nw="@firebase/performance-compat",Ow="@firebase/remote-config",Vw="@firebase/remote-config-compat",xw="@firebase/storage",Lw="@firebase/storage-compat",Mw="@firebase/firestore",Fw="@firebase/ai",Uw="@firebase/firestore-compat",qw="firebase",Bw="11.10.0";var hu="[DEFAULT]",jw={[lu]:"fire-core",[mw]:"fire-core-compat",[_w]:"fire-analytics",[gw]:"fire-analytics-compat",[vw]:"fire-app-check",[yw]:"fire-app-check-compat",[ww]:"fire-auth",[Iw]:"fire-auth-compat",[Ew]:"fire-rtdb",[Tw]:"fire-data-connect",[bw]:"fire-rtdb-compat",[Aw]:"fire-fn",[Sw]:"fire-fn-compat",[Rw]:"fire-iid",[Pw]:"fire-iid-compat",[Cw]:"fire-fcm",[kw]:"fire-fcm-compat",[Dw]:"fire-perf",[Nw]:"fire-perf-compat",[Ow]:"fire-rc",[Vw]:"fire-rc-compat",[xw]:"fire-gcs",[Lw]:"fire-gcs-compat",[Mw]:"fire-fst",[Uw]:"fire-fst-compat",[Fw]:"fire-vertex","fire-js":"fire-js",[qw]:"fire-js-all"};var so=new Map,$w=new Map,du=new Map;function bp(r,e){try{r.container.addComponent(e)}catch(t){wt.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function jt(r){let e=r.name;if(du.has(e))return wt.debug(`There were multiple attempts to register component ${e}.`),!1;du.set(e,r);for(let t of so.values())bp(t,r);for(let t of $w.values())bp(t,r);return!0}function Ci(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Ue(r){return r==null?!1:r.settings!==void 0}var zw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Bt=new vt("app","Firebase",zw);var fu=class{constructor(e,t,n){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new He("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Bt.create("app-deleted",{appName:this._name})}};var $t=Bw;function gu(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n=Object.assign({name:hu,automaticDataCollectionEnabled:!0},e),i=n.name;if(typeof i!="string"||!i)throw Bt.create("bad-app-name",{appName:String(i)});if(t||(t=Yc()),!t)throw Bt.create("no-options");let s=so.get(i);if(s){if(rt(t,s.options)&&rt(n,s.config))return s;throw Bt.create("duplicate-app",{appName:i})}let o=new ro(i);for(let u of du.values())o.addComponent(u);let c=new fu(t,n,o);return so.set(i,c),c}function _u(r=hu){let e=so.get(r);if(!e&&r===hu&&Yc())return gu();if(!e)throw Bt.create("no-app",{appName:r});return e}function Xe(r,e,t){var n;let i=(n=jw[r])!==null&&n!==void 0?n:r;t&&(i+=`-${t}`);let s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),wt.warn(c.join(" "));return}jt(new He(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var Gw="firebase-heartbeat-database",Ww=1,Pi="firebase-heartbeat-store",cu=null;function Pp(){return cu||(cu=Ep(Gw,Ww,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Pi)}catch(t){console.warn(t)}}}}).catch(r=>{throw Bt.create("idb-open",{originalErrorMessage:r.message})})),cu}async function Kw(r){try{let t=(await Pp()).transaction(Pi),n=await t.objectStore(Pi).get(Cp(r));return await t.done,n}catch(e){if(e instanceof je)wt.warn(e.message);else{let t=Bt.create("idb-get",{originalErrorMessage:e?.message});wt.warn(t.message)}}}async function Ap(r,e){try{let n=(await Pp()).transaction(Pi,"readwrite");await n.objectStore(Pi).put(e,Cp(r)),await n.done}catch(t){if(t instanceof je)wt.warn(t.message);else{let n=Bt.create("idb-set",{originalErrorMessage:t?.message});wt.warn(n.message)}}}function Cp(r){return`${r.name}!${r.options.appId}`}var Hw=1024,Qw=30,pu=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new mu(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Sp();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>Qw){let o=Yw(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(n){wt.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Sp(),{heartbeatsToSend:n,unsentEntries:i}=Jw(this._heartbeatsCache.heartbeats),s=Qc(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return wt.warn(t),""}}};function Sp(){return new Date().toISOString().substring(0,10)}function Jw(r,e=Hw){let t=[],n=r.slice();for(let i of r){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Rp(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Rp(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var mu=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return no()?fp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Kw(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Ap(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Ap(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Rp(r){return Qc(JSON.stringify({version:2,heartbeats:r})).length}function Yw(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}function Xw(r){jt(new He("platform-logger",e=>new uu(e),"PRIVATE")),jt(new He("heartbeat",e=>new pu(e),"PRIVATE")),Xe(lu,Tp,r),Xe(lu,Tp,"esm2017"),Xe("fire-js","")}Xw("");var Zw="firebase",eI="11.10.0";Xe(Zw,eI,"app");function oo(r,e){var t={};for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&e.indexOf(n)<0&&(t[n]=r[n]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,n=Object.getOwnPropertySymbols(r);i<n.length;i++)e.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(r,n[i])&&(t[n[i]]=r[n[i]]);return t}function Hp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Qp=Hp,Jp=new vt("auth","Firebase",Hp());var po=new qt("@firebase/auth");function tI(r,...e){po.logLevel<=J.WARN&&po.warn(`Auth (${$t}): ${r}`,...e)}function co(r,...e){po.logLevel<=J.ERROR&&po.error(`Auth (${$t}): ${r}`,...e)}function Ze(r,...e){throw ju(r,...e)}function ot(r,...e){return ju(r,...e)}function Yp(r,e,t){let n=Object.assign(Object.assign({},Qp()),{[e]:t});return new vt("auth","Firebase",n).create(e,{appName:r.name})}function Et(r){return Yp(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ju(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return Jp.create(r,...e)}function j(r,e,...t){if(!r)throw ju(e,...t)}function st(r){let e="INTERNAL ASSERTION FAILED: "+r;throw co(e),new Error(e)}function Tt(r,e){r||st(e)}function Tu(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.href)||""}function nI(){return kp()==="http:"||kp()==="https:"}function kp(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.protocol)||null}function rI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(nI()||lp()||"connection"in navigator)?navigator.onLine:!0}function iI(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}var bn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Tt(t>e,"Short delay should be less than long delay!"),this.isMobile=ap()||hp()}get(){return rI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function $u(r,e){Tt(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var mo=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;st("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;st("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;st("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var sI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var oI=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],aI=new bn(3e4,6e4);function me(r,e){return r.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:r.tenantId}):e}async function be(r,e,t,n,i={}){return Xp(r,i,async()=>{let s={},o={};n&&(e==="GET"?o=n:s={body:JSON.stringify(n)});let c=or(Object.assign({key:r.config.apiKey},o)).slice(1),u=await r._getAdditionalHeaders();u["Content-Type"]="application/json",r.languageCode&&(u["X-Firebase-Locale"]=r.languageCode);let h=Object.assign({method:e,headers:u},s);return up()||(h.referrerPolicy="no-referrer"),r.emulatorConfig&&Ut(r.emulatorConfig.host)&&(h.credentials="include"),mo.fetch()(await Zp(r,r.config.apiHost,t,c),h)})}async function Xp(r,e,t){r._canInitEmulator=!1;let n=Object.assign(Object.assign({},sI),e);try{let i=new bu(r),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw Di(r,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let c=s.ok?o.errorMessage:o.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Di(r,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw Di(r,"email-already-in-use",o);if(u==="USER_DISABLED")throw Di(r,"user-disabled",o);let f=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw Yp(r,f,h);Ze(r,f)}}catch(i){if(i instanceof je)throw i;Ze(r,"network-request-failed",{message:String(i)})}}async function Wt(r,e,t,n,i={}){let s=await be(r,e,t,n,i);return"mfaPendingCredential"in s&&Ze(r,"multi-factor-auth-required",{_serverResponse:s}),s}async function Zp(r,e,t,n){let i=`${e}${t}?${n}`,s=r,o=s.config.emulator?$u(r.config,i):`${r.config.apiScheme}://${i}`;return oI.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function cI(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var bu=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(ot(this.auth,"network-request-failed")),aI.get())})}};function Di(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let i=ot(r,e,n);return i.customData._tokenResponse=t,i}function Dp(r){return r!==void 0&&r.enterprise!==void 0}var go=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return cI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function em(r,e){return be(r,"GET","/v2/recaptchaConfig",me(r,e))}async function uI(r,e){return be(r,"POST","/v1/accounts:delete",e)}async function _o(r,e){return be(r,"POST","/v1/accounts:lookup",e)}function Ni(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function tm(r,e=!1){let t=de(r),n=await t.getIdToken(e),i=zu(n);j(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s?.sign_in_provider;return{claims:i,token:n,authTime:Ni(yu(i.auth_time)),issuedAtTime:Ni(yu(i.iat)),expirationTime:Ni(yu(i.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function yu(r){return Number(r)*1e3}function zu(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return co("JWT malformed, contained fewer than 3 sections"),null;try{let i=Zs(t);return i?JSON.parse(i):(co("Failed to decode base64 JWT payload"),null)}catch(i){return co("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Np(r){let e=zu(r);return j(e,"internal-error"),j(typeof e.exp<"u","internal-error"),j(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function xi(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof je&&lI(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function lI({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}var Au=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Li=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ni(this.lastLoginAt),this.creationTime=Ni(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function yo(r){var e;let t=r.auth,n=await r.getIdToken(),i=await xi(r,_o(t,{idToken:n}));j(i?.users.length,t,"internal-error");let s=i.users[0];r._notifyReloadListener(s);let o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?rm(s.providerUserInfo):[],c=hI(r.providerData,o),u=r.isAnonymous,h=!(r.email&&s.passwordHash)&&!c?.length,f=u?h:!1,p={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new Li(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(r,p)}async function nm(r){let e=de(r);await yo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function hI(r,e){return[...r.filter(n=>!e.some(i=>i.providerId===n.providerId)),...e]}function rm(r){return r.map(e=>{var{providerId:t}=e,n=oo(e,["providerId"]);return{providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}})}async function dI(r,e){let t=await Xp(r,{},async()=>{let n=or({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=r.config,o=await Zp(r,i,"/v1/token",`key=${s}`),c=await r._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:n};return r.emulatorConfig&&Ut(r.emulatorConfig.host)&&(u.credentials="include"),mo.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function fI(r,e){return be(r,"POST","/v2/accounts:revokeToken",me(r,e))}var Oi=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){j(e.idToken,"internal-error"),j(typeof e.idToken<"u","internal-error"),j(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Np(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){j(e.length!==0,"internal-error");let t=Np(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(j(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:i,expiresIn:s}=await dI(e,t);this.updateTokensAndExpiration(n,i,Number(s))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:i,expirationTime:s}=t,o=new r;return n&&(j(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),i&&(j(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(j(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return st("not implemented")}};function zt(r,e){j(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var Gt=class r{constructor(e){var{uid:t,auth:n,stsTokenManager:i}=e,s=oo(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Au(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Li(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await xi(this,this.stsTokenManager.getToken(this.auth,e));return j(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return tm(this,e)}reload(){return nm(this)}_assign(e){this!==e&&(j(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new r(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){j(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await yo(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ue(this.auth.app))return Promise.reject(Et(this.auth));let e=await this.getIdToken();return await xi(this,uI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var n,i,s,o,c,u,h,f;let p=(n=t.displayName)!==null&&n!==void 0?n:void 0,g=(i=t.email)!==null&&i!==void 0?i:void 0,b=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,C=(o=t.photoURL)!==null&&o!==void 0?o:void 0,V=(c=t.tenantId)!==null&&c!==void 0?c:void 0,R=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,x=(h=t.createdAt)!==null&&h!==void 0?h:void 0,N=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:D,emailVerified:G,isAnonymous:M,providerData:q,stsTokenManager:w}=t;j(D&&w,e,"internal-error");let _=Oi.fromJSON(this.name,w);j(typeof D=="string",e,"internal-error"),zt(p,e.name),zt(g,e.name),j(typeof G=="boolean",e,"internal-error"),j(typeof M=="boolean",e,"internal-error"),zt(b,e.name),zt(C,e.name),zt(V,e.name),zt(R,e.name),zt(x,e.name),zt(N,e.name);let v=new r({uid:D,auth:e,email:g,emailVerified:G,displayName:p,isAnonymous:M,photoURL:C,phoneNumber:b,tenantId:V,stsTokenManager:_,createdAt:x,lastLoginAt:N});return q&&Array.isArray(q)&&(v.providerData=q.map(I=>Object.assign({},I))),R&&(v._redirectEventId=R),v}static async _fromIdTokenResponse(e,t,n=!1){let i=new Oi;i.updateFromServerResponse(t);let s=new r({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:n});return await yo(s),s}static async _fromGetAccountInfoResponse(e,t,n){let i=t.users[0];j(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?rm(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!s?.length,c=new Oi;c.updateFromIdToken(n);let u=new r({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Li(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,h),u}};var Op=new Map;function It(r){Tt(r instanceof Function,"Expected a class definition");let e=Op.get(r);return e?(Tt(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,Op.set(r,e),e)}var vo=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};vo.type="NONE";var Su=vo;function uo(r,e,t){return`firebase:${r}:${e}:${t}`}var wo=class r{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:s}=this.auth;this.fullUserKey=uo(this.userKey,i.apiKey,s),this.fullPersistenceKey=uo("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await _o(this.auth,{idToken:e}).catch(()=>{});return t?Gt._fromGetAccountInfoResponse(this.auth,t,e):null}return Gt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new r(It(Su),e,n);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||It(Su),o=uo(n,e.config.apiKey,e.name),c=null;for(let h of t)try{let f=await h._get(o);if(f){let p;if(typeof f=="string"){let g=await _o(e,{idToken:f}).catch(()=>{});if(!g)break;p=await Gt._fromGetAccountInfoResponse(e,g,f)}else p=Gt._fromJSON(e,f);h!==s&&(c=p),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new r(s,e,n):(s=u[0],c&&await s._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(o)}catch{}})),new r(s,e,n))}};function Vp(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(am(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(im(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(um(e))return"Blackberry";if(lm(e))return"Webos";if(sm(e))return"Safari";if((e.includes("chrome/")||om(e))&&!e.includes("edge/"))return"Chrome";if(cm(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function im(r=fe()){return/firefox\//i.test(r)}function sm(r=fe()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function om(r=fe()){return/crios\//i.test(r)}function am(r=fe()){return/iemobile/i.test(r)}function cm(r=fe()){return/android/i.test(r)}function um(r=fe()){return/blackberry/i.test(r)}function lm(r=fe()){return/webos/i.test(r)}function Gu(r=fe()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function pI(r=fe()){var e;return Gu(r)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function mI(){return dp()&&document.documentMode===10}function hm(r=fe()){return Gu(r)||cm(r)||lm(r)||um(r)||/windows phone/i.test(r)||am(r)}function dm(r,e=[]){let t;switch(r){case"Browser":t=Vp(fe());break;case"Worker":t=`${Vp(fe())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${$t}/${n}`}var Ru=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=s=>new Promise((o,c)=>{try{let u=e(s);o(u)}catch(u){c(u)}});n.onAbort=t,this.queue.push(n);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};async function gI(r,e={}){return be(r,"GET","/v2/passwordPolicy",me(r,e))}var _I=6,Pu=class{constructor(e){var t,n,i,s;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:_I,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(n=e.allowedNonAlphanumericCharacters)===null||n===void 0?void 0:n.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,n,i,s,o,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(n=u.meetsMaxPasswordLength)!==null&&n!==void 0?n:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let i=0;i<e.length;i++)n=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var Cu=class{constructor(e,t,n,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Io(this),this.idTokenSubscription=new Io(this),this.beforeStateQueue=new Ru(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Jp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=It(t)),this._initializationPromise=this.queue(async()=>{var n,i,s;if(!this._deleted&&(this.persistenceManager=await wo.create(this,e),(n=this._resolvePersistenceManagerAvailable)===null||n===void 0||n.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await _o(this,{idToken:e}),n=await Gt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ue(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let n=await this.assertedPersistence.getCurrentUser(),i=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i?._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&u?.user&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return j(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await yo(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=iI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ue(this.app))return Promise.reject(Et(this));let t=e?de(e):null;return t&&j(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&j(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ue(this.app)?Promise.reject(Et(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ue(this.app)?Promise.reject(Et(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(It(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await gI(this),t=new Pu(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new vt("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await fI(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&It(e)||this._popupRedirectResolver;j(t,this,"argument-error"),this.redirectPersistenceManager=await wo.create(this,[It(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let n=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==n&&(this.lastNotifiedUid=n,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(j(c,this,"internal-error"),c.then(()=>{o||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,n,i);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return j(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=dm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let n=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());n&&(t["X-Firebase-Client"]=n);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Ue(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&tI(`Error while retrieving App Check token: ${t.error}`),t?.token}};function ct(r){return de(r)}var Io=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=mp(t=>this.observer=t)}get next(){return j(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Uo={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function yI(r){Uo=r}function fm(r){return Uo.loadJS(r)}function vI(){return Uo.recaptchaEnterpriseScript}function wI(){return Uo.gapiScript}function pm(r){return`__${r}${Math.floor(Math.random()*1e6)}`}var ku=class{constructor(){this.enterprise=new Du}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Du=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var II="recaptcha-enterprise",Vi="NO_RECAPTCHA",Eo=class{constructor(e){this.type=II,this.auth=ct(e)}async verify(e="verify",t=!1){async function n(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,c)=>{em(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new go(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,o(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,o,c){let u=window.grecaptcha;Dp(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{o(h)}).catch(()=>{o(Vi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new ku().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{n(this.auth).then(c=>{if(!t&&Dp(window.grecaptcha))i(c,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=vI();u.length!==0&&(u+=c),fm(u).then(()=>{i(c,s,o)}).catch(h=>{o(h)})}}).catch(c=>{o(c)})})}};async function ki(r,e,t,n=!1,i=!1){let s=new Eo(r),o;if(i)o=Vi;else try{o=await s.verify(t)}catch{o=await s.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return n?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Tn(r,e,t,n,i){var s,o;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=r._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await ki(r,e,t,t==="getOobCode");return n(r,c)}else return n(r,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await ki(r,e,t,t==="getOobCode");return n(r,u)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((o=r._getRecaptchaConfig())===null||o===void 0)&&o.isProviderEnabled("PHONE_PROVIDER")){let c=await ki(r,e,t);return n(r,c).catch(async u=>{var h;if(((h=r._getRecaptchaConfig())===null||h===void 0?void 0:h.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let f=await ki(r,e,t,!1,!0);return n(r,f)}return Promise.reject(u)})}else{let c=await ki(r,e,t,!1,!0);return n(r,c)}else return Promise.reject(i+" provider is not supported.")}async function EI(r){let e=ct(r),t=await em(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new go(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Eo(e).verify()}function mm(r,e){let t=Ci(r,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(rt(s,e??{}))return i;Ze(i,"already-initialized")}return t.initialize({options:e})}function TI(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(It);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function gm(r,e,t){let n=ct(r);j(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let i=!!t?.disableWarnings,s=_m(e),{host:o,port:c}=bI(e),u=c===null?"":`:${c}`,h={url:`${s}//${o}${u}/`},f=Object.freeze({host:o,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!n._canInitEmulator){j(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),j(rt(h,n.config.emulator)&&rt(f,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=h,n.emulatorConfig=f,n.settings.appVerificationDisabledForTesting=!0,Ut(o)?(to(`${s}//${o}${u}`),Zc("Auth",!0)):i||AI()}function _m(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function bI(r){let e=_m(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(n);if(i){let s=i[1];return{host:s,port:xp(n.substr(s.length+1))}}else{let[s,o]=n.split(":");return{host:s,port:xp(o)}}}function xp(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function AI(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}var An=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return st("not implemented")}_getIdTokenResponse(e){return st("not implemented")}_linkToIdToken(e,t){return st("not implemented")}_getReauthenticationResolver(e){return st("not implemented")}};async function SI(r,e){return be(r,"POST","/v1/accounts:signUp",e)}async function RI(r,e){return Wt(r,"POST","/v1/accounts:signInWithPassword",me(r,e))}async function ym(r,e){return be(r,"POST","/v1/accounts:sendOobCode",me(r,e))}async function PI(r,e){return ym(r,e)}async function CI(r,e){return ym(r,e)}async function kI(r,e){return Wt(r,"POST","/v1/accounts:signInWithEmailLink",me(r,e))}async function DI(r,e){return Wt(r,"POST","/v1/accounts:signInWithEmailLink",me(r,e))}var Mi=class r extends An{constructor(e,t,n,i=null){super("password",n),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Tn(e,t,"signInWithPassword",RI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return kI(e,{email:this._email,oobCode:this._password});default:Ze(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Tn(e,n,"signUpPassword",SI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return DI(e,{idToken:t,email:this._email,oobCode:this._password});default:Ze(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function ur(r,e){return Wt(r,"POST","/v1/accounts:signInWithIdp",me(r,e))}var NI="http://localhost",Sn=class r extends An{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ze("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:i}=t,s=oo(t,["providerId","signInMethod"]);if(!n||!i)return null;let o=new r(n,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return ur(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,ur(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,ur(e,t)}buildRequest(){let e={requestUri:NI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=or(t)}return e}};async function Lp(r,e){return be(r,"POST","/v1/accounts:sendVerificationCode",me(r,e))}async function OI(r,e){return Wt(r,"POST","/v1/accounts:signInWithPhoneNumber",me(r,e))}async function VI(r,e){let t=await Wt(r,"POST","/v1/accounts:signInWithPhoneNumber",me(r,e));if(t.temporaryProof)throw Di(r,"account-exists-with-different-credential",t);return t}var xI={USER_NOT_FOUND:"user-not-found"};async function LI(r,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return Wt(r,"POST","/v1/accounts:signInWithPhoneNumber",me(r,t),xI)}var Fi=class r extends An{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return OI(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return VI(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return LI(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:i,temporaryProof:s}=e;return!n&&!t&&!i&&!s?null:new r({verificationId:t,verificationCode:n,phoneNumber:i,temporaryProof:s})}};function MI(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function FI(r){let e=ar(cr(r)).link,t=e?ar(cr(e)).deep_link_id:null,n=ar(cr(r)).deep_link_id;return(n?ar(cr(n)).link:null)||n||t||e||r}var To=class r{constructor(e){var t,n,i,s,o,c;let u=ar(cr(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(n=u.oobCode)!==null&&n!==void 0?n:null,p=MI((i=u.mode)!==null&&i!==void 0?i:null);j(h&&f&&p,"argument-error"),this.apiKey=h,this.operation=p,this.code=f,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=FI(e);try{return new r(t)}catch{return null}}};var Rn=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Mi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=To.parseLink(t);return j(n,"argument-error"),Mi._fromEmailAndCode(e,n.code,n.tenantId)}};Rn.PROVIDER_ID="password";Rn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Rn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var bo=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Pn=class extends bo{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Ui=class r extends Pn{constructor(){super("facebook.com")}static credential(e){return Sn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Ui.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ui.PROVIDER_ID="facebook.com";var qi=class r extends Pn{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Sn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};qi.GOOGLE_SIGN_IN_METHOD="google.com";qi.PROVIDER_ID="google.com";var Bi=class r extends Pn{constructor(){super("github.com")}static credential(e){return Sn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Bi.GITHUB_SIGN_IN_METHOD="github.com";Bi.PROVIDER_ID="github.com";var ji=class r extends Pn{constructor(){super("twitter.com")}static credential(e,t){return Sn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};ji.TWITTER_SIGN_IN_METHOD="twitter.com";ji.PROVIDER_ID="twitter.com";async function UI(r,e){return Wt(r,"POST","/v1/accounts:signUp",me(r,e))}var lr=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,i=!1){let s=await Gt._fromIdTokenResponse(e,n,i),o=Mp(n);return new r({user:s,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let i=Mp(n);return new r({user:e,providerId:i,_tokenResponse:n,operationType:t})}};function Mp(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}var Nu=class r extends je{constructor(e,t,n,i){var s;super(t.code,t.message),this.operationType=n,this.user=i,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,i){return new r(e,t,n,i)}};function vm(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Nu._fromErrorAndOperation(r,s,e,n):s})}async function qI(r,e,t=!1){let n=await xi(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return lr._forOperation(r,"link",n)}async function BI(r,e,t=!1){let{auth:n}=r;if(Ue(n.app))return Promise.reject(Et(n));let i="reauthenticate";try{let s=await xi(r,vm(n,i,e,r),t);j(s.idToken,n,"internal-error");let o=zu(s.idToken);j(o,n,"internal-error");let{sub:c}=o;return j(r.uid===c,n,"user-mismatch"),lr._forOperation(r,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&Ze(n,"user-mismatch"),s}}async function wm(r,e,t=!1){if(Ue(r.app))return Promise.reject(Et(r));let n="signIn",i=await vm(r,n,e),s=await lr._fromIdTokenResponse(r,n,i);return t||await r._updateCurrentUser(s.user),s}async function Im(r,e){return wm(ct(r),e)}function Em(r,e,t){var n;j(((n=t.url)===null||n===void 0?void 0:n.length)>0,r,"invalid-continue-uri"),j(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,r,"invalid-dynamic-link-domain"),j(typeof t.linkDomain>"u"||t.linkDomain.length>0,r,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(j(t.iOS.bundleId.length>0,r,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(j(t.android.packageName.length>0,r,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}async function Tm(r){let e=ct(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Wu(r,e,t){let n=ct(r),i={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&Em(n,i,t),await Tn(n,i,"getOobCode",CI,"EMAIL_PASSWORD_PROVIDER")}async function Ku(r,e,t){if(Ue(r.app))return Promise.reject(Et(r));let n=ct(r),o=await Tn(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",UI,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&Tm(r),u}),c=await lr._fromIdTokenResponse(n,"signIn",o);return await n._updateCurrentUser(c.user),c}function Hu(r,e,t){return Ue(r.app)?Promise.reject(Et(r)):Im(de(r),Rn.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&Tm(r),n})}async function Qu(r,e){let t=de(r),i={requestType:"VERIFY_EMAIL",idToken:await r.getIdToken()};e&&Em(t.auth,i,e);let{email:s}=await PI(t.auth,i);s!==r.email&&await r.reload()}function bm(r,e,t,n){return de(r).onIdTokenChanged(e,t,n)}function Am(r,e,t){return de(r).beforeAuthStateChanged(e,t)}function Ju(r,e,t,n){return de(r).onAuthStateChanged(e,t,n)}function Yu(r){return de(r).signOut()}function Fp(r,e){return be(r,"POST","/v2/accounts/mfaEnrollment:start",me(r,e))}function jI(r,e){return be(r,"POST","/v2/accounts/mfaEnrollment:finalize",me(r,e))}function $I(r,e){return be(r,"POST","/v2/accounts/mfaEnrollment:start",me(r,e))}function zI(r,e){return be(r,"POST","/v2/accounts/mfaEnrollment:finalize",me(r,e))}var Ao="__sak";var So=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Ao,"1"),this.storage.removeItem(Ao),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var GI=1e3,WI=10,Ro=class extends So{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=hm(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),i=this.localCache[t];n!==i&&e(t,i,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let n=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},s=this.storage.getItem(n);mI()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,WI):i()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let i of Array.from(n))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},GI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ro.type="LOCAL";var Sm=Ro;var KI=1e3;function vu(r){var e,t;let n=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${n}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function wu(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var Ou=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=wu(e);if(window.cookieStore){let n=await window.cookieStore.get(t);return n?.value}return vu(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=wu(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=wu(e);if(window.cookieStore){let c=h=>{let f=h.changed.find(g=>g.name===n);f&&t(f.value),h.deleted.find(g=>g.name===n)&&t(null)},u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=vu(n),s=setInterval(()=>{let c=vu(n);c!==i&&(t(c),i=c)},KI),o=()=>clearInterval(s);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};Ou.type="COOKIE";var Po=class extends So{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Po.type="SESSION";var Xu=Po;function HI(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Co=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:i});let c=Array.from(o).map(async h=>h(t.origin,s)),u=await HI(c);t.ports[0].postMessage({status:"done",eventId:n,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Co.receivers=[];function Zu(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}var Vu=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((c,u)=>{let h=Zu("",20);i.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},n);o={messageChannel:i,onMessage(p){let g=p;if(g.data.eventId===h)switch(g.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(g.data.response);break;default:clearTimeout(f),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function at(){return window}function QI(r){at().location.href=r}function Rm(){return typeof at().WorkerGlobalScope<"u"&&typeof at().importScripts=="function"}async function JI(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function YI(){var r;return((r=navigator?.serviceWorker)===null||r===void 0?void 0:r.controller)||null}function XI(){return Rm()?self:null}var Pm="firebaseLocalStorageDb",ZI=1,ko="firebaseLocalStorage",Cm="fbase_key",Cn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function qo(r,e){return r.transaction([ko],e?"readwrite":"readonly").objectStore(ko)}function eE(){let r=indexedDB.deleteDatabase(Pm);return new Cn(r).toPromise()}function xu(){let r=indexedDB.open(Pm,ZI);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{let n=r.result;try{n.createObjectStore(ko,{keyPath:Cm})}catch(i){t(i)}}),r.addEventListener("success",async()=>{let n=r.result;n.objectStoreNames.contains(ko)?e(n):(n.close(),await eE(),e(await xu()))})})}async function Up(r,e,t){let n=qo(r,!0).put({[Cm]:e,value:t});return new Cn(n).toPromise()}async function tE(r,e){let t=qo(r,!1).get(e),n=await new Cn(t).toPromise();return n===void 0?null:n.value}function qp(r,e){let t=qo(r,!0).delete(e);return new Cn(t).toPromise()}var nE=800,rE=3,Do=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await xu(),this.db)}async _withRetries(e){let t=0;for(;;)try{let n=await this._openDb();return await e(n)}catch(n){if(t++>rE)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Rm()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Co._getInstance(XI()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await JI(),!this.activeServiceWorker)return;this.sender=new Vu(this.activeServiceWorker);let n=await this.sender._send("ping",{},800);n&&!((e=n[0])===null||e===void 0)&&e.fulfilled&&!((t=n[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||YI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await xu();return await Up(e,Ao,"1"),await qp(e,Ao),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>Up(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(n=>tE(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>qp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=qo(i,!1).getAll();return new Cn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],n=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)n.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!n.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let i of Array.from(n))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),nE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Do.type="LOCAL";var km=Do;function Bp(r,e){return be(r,"POST","/v2/accounts/mfaSignIn:start",me(r,e))}function iE(r,e){return be(r,"POST","/v2/accounts/mfaSignIn:finalize",me(r,e))}function sE(r,e){return be(r,"POST","/v2/accounts/mfaSignIn:finalize",me(r,e))}var zA=pm("rcb"),GA=new bn(3e4,6e4);var lo="recaptcha";async function oE(r,e,t){var n;if(!r._getRecaptchaConfig())try{await EI(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){j(s.type==="enroll",r,"internal-error");let o={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Tn(r,o,"mfaSmsEnrollment",async(f,p)=>{if(p.phoneEnrollmentInfo.captchaResponse===Vi){j(t?.type===lo,f,"argument-error");let g=await Iu(f,p,t);return Fp(f,g)}return Fp(f,p)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneSessionInfo.sessionInfo}else{j(s.type==="signin",r,"internal-error");let o=((n=i.multiFactorHint)===null||n===void 0?void 0:n.uid)||i.multiFactorUid;j(o,r,"missing-multi-factor-info");let c={mfaPendingCredential:s.credential,mfaEnrollmentId:o,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Tn(r,c,"mfaSmsSignIn",async(p,g)=>{if(g.phoneSignInInfo.captchaResponse===Vi){j(t?.type===lo,p,"argument-error");let b=await Iu(p,g,t);return Bp(p,b)}return Bp(p,g)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Tn(r,s,"sendVerificationCode",async(h,f)=>{if(f.captchaResponse===Vi){j(t?.type===lo,h,"argument-error");let p=await Iu(h,f,t);return Lp(h,p)}return Lp(h,f)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).sessionInfo}}finally{t?._reset()}}async function Iu(r,e,t){j(t.type===lo,r,"argument-error");let n=await t.verify();j(typeof n=="string",r,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,o=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:n,captchaResponse:o,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,o=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:s,clientType:o,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:n}),i}var $i=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=ct(e)}verifyPhoneNumber(e,t){return oE(this.auth,e,de(t))}static credential(e,t){return Fi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?Fi._fromTokenResponse(t,n):null}};$i.PROVIDER_ID="phone";$i.PHONE_SIGN_IN_METHOD="phone";function aE(r,e){return e?It(e):(j(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}var zi=class extends An{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ur(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ur(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ur(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function cE(r){return wm(r.auth,new zi(r),r.bypassAuthState)}function uE(r){let{auth:e,user:t}=r;return j(t,e,"internal-error"),BI(t,new zi(r),r.bypassAuthState)}async function lE(r){let{auth:e,user:t}=r;return j(t,e,"internal-error"),qI(t,new zi(r),r.bypassAuthState)}var No=class{constructor(e,t,n,i,s=!1){this.auth=e,this.resolver=n,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:n,postBody:i,tenantId:s,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:n,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return cE;case"linkViaPopup":case"linkViaRedirect":return lE;case"reauthViaPopup":case"reauthViaRedirect":return uE;default:Ze(this.auth,"internal-error")}}resolve(e){Tt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Tt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var hE=new bn(2e3,1e4);var Lu=class r extends No{constructor(e,t,n,i,s){super(e,t,i,s),this.provider=n,this.authWindow=null,this.pollId=null,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return j(e,this.auth,"internal-error"),e}async onExecution(){Tt(this.filter.length===1,"Popup operations only handle one event");let e=Zu();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ot(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ot(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,r.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,n;if(!((n=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||n===void 0)&&n.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ot(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,hE.get())};e()}};Lu.currentPopupAction=null;var dE="pendingRedirect",ho=new Map,Mu=class extends No{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=ho.get(this.auth._key());if(!e){try{let n=await fE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}ho.set(this.auth._key(),e)}return this.bypassAuthState||ho.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function fE(r,e){let t=gE(e),n=mE(r);if(!await n._isAvailable())return!1;let i=await n._get(t)==="true";return await n._remove(t),i}function pE(r,e){ho.set(r._key(),e)}function mE(r){return It(r._redirectPersistence)}function gE(r){return uo(dE,r.config.apiKey,r.name)}async function _E(r,e,t=!1){if(Ue(r.app))return Promise.reject(Et(r));let n=ct(r),i=aE(n,e),o=await new Mu(n,i,t).execute();return o&&!t&&(delete o.user._redirectEventId,await n._persistUserIfCurrent(o.user),await n._setRedirectUser(null,e)),o}var yE=10*60*1e3,Fu=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!vE(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var n;if(e.error&&!Dm(e)){let i=((n=e.error.code)===null||n===void 0?void 0:n.split("auth/")[1])||"internal-error";t.onError(ot(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=yE&&this.cachedEventUids.clear(),this.cachedEventUids.has(jp(e))}saveEventToCache(e){this.cachedEventUids.add(jp(e)),this.lastProcessedEventTime=Date.now()}};function jp(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function Dm({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function vE(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Dm(r);default:return!1}}async function wE(r,e={}){return be(r,"GET","/v1/projects",e)}var IE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,EE=/^https?/;async function TE(r){if(r.config.emulator)return;let{authorizedDomains:e}=await wE(r);for(let t of e)try{if(bE(t))return}catch{}Ze(r,"unauthorized-domain")}function bE(r){let e=Tu(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let o=new URL(r);return o.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===n}if(!EE.test(t))return!1;if(IE.test(r))return n===r;let i=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(n)}var AE=new bn(3e4,6e4);function $p(){let r=at().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function SE(r){return new Promise((e,t)=>{var n,i,s;function o(){$p(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{$p(),t(ot(r,"network-request-failed"))},timeout:AE.get()})}if(!((i=(n=at().gapi)===null||n===void 0?void 0:n.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=at().gapi)===null||s===void 0)&&s.load)o();else{let c=pm("iframefcb");return at()[c]=()=>{gapi.load?o():t(ot(r,"network-request-failed"))},fm(`${wI()}?onload=${c}`).catch(u=>t(u))}}).catch(e=>{throw fo=null,e})}var fo=null;function RE(r){return fo=fo||SE(r),fo}var PE=new bn(5e3,15e3),CE="__/auth/iframe",kE="emulator/auth/iframe",DE={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},NE=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function OE(r){let e=r.config;j(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?$u(e,kE):`https://${r.config.authDomain}/${CE}`,n={apiKey:e.apiKey,appName:r.name,v:$t},i=NE.get(r.config.apiHost);i&&(n.eid=i);let s=r._getFrameworks();return s.length&&(n.fw=s.join(",")),`${t}?${or(n).slice(1)}`}async function VE(r){let e=await RE(r),t=at().gapi;return j(t,r,"internal-error"),e.open({where:document.body,url:OE(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:DE,dontclear:!0},n=>new Promise(async(i,s)=>{await n.restyle({setHideOnLeave:!1});let o=ot(r,"network-request-failed"),c=at().setTimeout(()=>{s(o)},PE.get());function u(){at().clearTimeout(c),i(n)}n.ping(u).then(u,()=>{s(o)})}))}var xE={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},LE=500,ME=600,FE="_blank",UE="http://localhost",Oo=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function qE(r,e,t,n=LE,i=ME){let s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-n)/2,0).toString(),c="",u=Object.assign(Object.assign({},xE),{width:n.toString(),height:i.toString(),top:s,left:o}),h=fe().toLowerCase();t&&(c=om(h)?FE:t),im(h)&&(e=e||UE,u.scrollbars="yes");let f=Object.entries(u).reduce((g,[b,C])=>`${g}${b}=${C},`,"");if(pI(h)&&c!=="_self")return BE(e||"",c),new Oo(null);let p=window.open(e||"",c,f);j(p,r,"popup-blocked");try{p.focus()}catch{}return new Oo(p)}function BE(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}var jE="__/auth/handler",$E="emulator/auth/handler",zE=encodeURIComponent("fac");async function zp(r,e,t,n,i,s){j(r.config.authDomain,r,"auth-domain-config-required"),j(r.config.apiKey,r,"invalid-api-key");let o={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:$t,eventId:i};if(e instanceof bo){e.setDefaultLanguage(r.languageCode),o.providerId=e.providerId||"",pp(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(let[f,p]of Object.entries(s||{}))o[f]=p}if(e instanceof Pn){let f=e.getScopes().filter(p=>p!=="");f.length>0&&(o.scopes=f.join(","))}r.tenantId&&(o.tid=r.tenantId);let c=o;for(let f of Object.keys(c))c[f]===void 0&&delete c[f];let u=await r._getAppCheckToken(),h=u?`#${zE}=${encodeURIComponent(u)}`:"";return`${GE(r)}?${or(c).slice(1)}${h}`}function GE({config:r}){return r.emulator?$u(r,$E):`https://${r.authDomain}/${jE}`}var Eu="webStorageSupport",Uu=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Xu,this._completeRedirectFn=_E,this._overrideRedirectResult=pE}async _openPopup(e,t,n,i){var s;Tt((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");let o=await zp(e,t,n,Tu(),i);return qE(e,o,Zu())}async _openRedirect(e,t,n,i){await this._originValidation(e);let s=await zp(e,t,n,Tu(),i);return QI(s),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(Tt(s,"If manager is not set, promise should be"),s)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await VE(e),n=new Fu(e);return t.register("authEvent",i=>(j(i?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Eu,{type:Eu},i=>{var s;let o=(s=i?.[0])===null||s===void 0?void 0:s[Eu];o!==void 0&&t(!!o),Ze(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=TE(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return hm()||sm()||Gu()}},Nm=Uu,Vo=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return st("unexpected MultiFactorSessionType")}}},qu=class r extends Vo{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return jI(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return iE(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},xo=class{constructor(){}static assertion(e){return qu._fromCredential(e)}};xo.FACTOR_ID="phone";var Lo=class{static assertionForEnrollment(e,t){return Mo._fromSecret(e,t)}static assertionForSignIn(e,t){return Mo._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let n=e;j(typeof((t=n.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await $I(n.user.auth,{idToken:n.credential,totpEnrollmentInfo:{}});return Fo._fromStartTotpMfaEnrollmentResponse(i,n.user.auth)}};Lo.FACTOR_ID="totp";var Mo=class r extends Vo{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return j(typeof this.secret<"u",e,"argument-error"),zI(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){j(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return sE(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Fo=class r{constructor(e,t,n,i,s,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var n;let i=!1;return(ao(e)||ao(t))&&(i=!0),i&&(ao(e)&&(e=((n=this.auth.currentUser)===null||n===void 0?void 0:n.email)||"unknownuser"),ao(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ao(r){return typeof r>"u"||r?.length===0}var Gp="@firebase/auth",Wp="1.10.8";var Bu=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){j(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function WE(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function KE(r){jt(new He("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=n.options;j(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:o,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:dm(r)},h=new Cu(n,i,s,u);return TI(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),jt(new He("auth-internal",e=>{let t=ct(e.getProvider("auth").getImmediate());return(n=>new Bu(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Xe(Gp,Wp,WE(r)),Xe(Gp,Wp,"esm2017")}var HE=5*60,QE=Xc("authIdTokenMaxAge")||HE,Kp=null,JE=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>QE)return;let i=t?.token;Kp!==i&&(Kp=i,await fetch(r,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function el(r=_u()){let e=Ci(r,"auth");if(e.isInitialized())return e.getImmediate();let t=mm(r,{popupRedirectResolver:Nm,persistence:[km,Sm,Xu]}),n=Xc("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let s=new URL(n,location.origin);if(location.origin===s.origin){let o=JE(s.toString());Am(t,o,()=>o(t.currentUser)),bm(t,c=>o(c))}}let i=op("auth");return i&&gm(t,`http://${i}`),t}function YE(){var r,e;return(e=(r=document.getElementsByTagName("head"))===null||r===void 0?void 0:r[0])!==null&&e!==void 0?e:document}yI({loadJS(r){return new Promise((e,t)=>{let n=document.createElement("script");n.setAttribute("src",r),n.onload=e,n.onerror=i=>{let s=ot("internal-error");s.customData=i,t(s)},n.type="text/javascript",n.charset="UTF-8",YE().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});KE("Browser");var Om=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Vm={};var bt,tl;(function(){var r;function e(w,_){function v(){}v.prototype=_.prototype,w.D=_.prototype,w.prototype=new v,w.prototype.constructor=w,w.C=function(I,E,A){for(var y=Array(arguments.length-2),gt=2;gt<arguments.length;gt++)y[gt-2]=arguments[gt];return _.prototype[E].apply(I,y)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(n,t),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(w,_,v){v||(v=0);var I=Array(16);if(typeof _=="string")for(var E=0;16>E;++E)I[E]=_.charCodeAt(v++)|_.charCodeAt(v++)<<8|_.charCodeAt(v++)<<16|_.charCodeAt(v++)<<24;else for(E=0;16>E;++E)I[E]=_[v++]|_[v++]<<8|_[v++]<<16|_[v++]<<24;_=w.g[0],v=w.g[1],E=w.g[2];var A=w.g[3],y=_+(A^v&(E^A))+I[0]+3614090360&4294967295;_=v+(y<<7&4294967295|y>>>25),y=A+(E^_&(v^E))+I[1]+3905402710&4294967295,A=_+(y<<12&4294967295|y>>>20),y=E+(v^A&(_^v))+I[2]+606105819&4294967295,E=A+(y<<17&4294967295|y>>>15),y=v+(_^E&(A^_))+I[3]+3250441966&4294967295,v=E+(y<<22&4294967295|y>>>10),y=_+(A^v&(E^A))+I[4]+4118548399&4294967295,_=v+(y<<7&4294967295|y>>>25),y=A+(E^_&(v^E))+I[5]+1200080426&4294967295,A=_+(y<<12&4294967295|y>>>20),y=E+(v^A&(_^v))+I[6]+2821735955&4294967295,E=A+(y<<17&4294967295|y>>>15),y=v+(_^E&(A^_))+I[7]+4249261313&4294967295,v=E+(y<<22&4294967295|y>>>10),y=_+(A^v&(E^A))+I[8]+1770035416&4294967295,_=v+(y<<7&4294967295|y>>>25),y=A+(E^_&(v^E))+I[9]+2336552879&4294967295,A=_+(y<<12&4294967295|y>>>20),y=E+(v^A&(_^v))+I[10]+4294925233&4294967295,E=A+(y<<17&4294967295|y>>>15),y=v+(_^E&(A^_))+I[11]+2304563134&4294967295,v=E+(y<<22&4294967295|y>>>10),y=_+(A^v&(E^A))+I[12]+1804603682&4294967295,_=v+(y<<7&4294967295|y>>>25),y=A+(E^_&(v^E))+I[13]+4254626195&4294967295,A=_+(y<<12&4294967295|y>>>20),y=E+(v^A&(_^v))+I[14]+2792965006&4294967295,E=A+(y<<17&4294967295|y>>>15),y=v+(_^E&(A^_))+I[15]+1236535329&4294967295,v=E+(y<<22&4294967295|y>>>10),y=_+(E^A&(v^E))+I[1]+4129170786&4294967295,_=v+(y<<5&4294967295|y>>>27),y=A+(v^E&(_^v))+I[6]+3225465664&4294967295,A=_+(y<<9&4294967295|y>>>23),y=E+(_^v&(A^_))+I[11]+643717713&4294967295,E=A+(y<<14&4294967295|y>>>18),y=v+(A^_&(E^A))+I[0]+3921069994&4294967295,v=E+(y<<20&4294967295|y>>>12),y=_+(E^A&(v^E))+I[5]+3593408605&4294967295,_=v+(y<<5&4294967295|y>>>27),y=A+(v^E&(_^v))+I[10]+38016083&4294967295,A=_+(y<<9&4294967295|y>>>23),y=E+(_^v&(A^_))+I[15]+3634488961&4294967295,E=A+(y<<14&4294967295|y>>>18),y=v+(A^_&(E^A))+I[4]+3889429448&4294967295,v=E+(y<<20&4294967295|y>>>12),y=_+(E^A&(v^E))+I[9]+568446438&4294967295,_=v+(y<<5&4294967295|y>>>27),y=A+(v^E&(_^v))+I[14]+3275163606&4294967295,A=_+(y<<9&4294967295|y>>>23),y=E+(_^v&(A^_))+I[3]+4107603335&4294967295,E=A+(y<<14&4294967295|y>>>18),y=v+(A^_&(E^A))+I[8]+1163531501&4294967295,v=E+(y<<20&4294967295|y>>>12),y=_+(E^A&(v^E))+I[13]+2850285829&4294967295,_=v+(y<<5&4294967295|y>>>27),y=A+(v^E&(_^v))+I[2]+4243563512&4294967295,A=_+(y<<9&4294967295|y>>>23),y=E+(_^v&(A^_))+I[7]+1735328473&4294967295,E=A+(y<<14&4294967295|y>>>18),y=v+(A^_&(E^A))+I[12]+2368359562&4294967295,v=E+(y<<20&4294967295|y>>>12),y=_+(v^E^A)+I[5]+4294588738&4294967295,_=v+(y<<4&4294967295|y>>>28),y=A+(_^v^E)+I[8]+2272392833&4294967295,A=_+(y<<11&4294967295|y>>>21),y=E+(A^_^v)+I[11]+1839030562&4294967295,E=A+(y<<16&4294967295|y>>>16),y=v+(E^A^_)+I[14]+4259657740&4294967295,v=E+(y<<23&4294967295|y>>>9),y=_+(v^E^A)+I[1]+2763975236&4294967295,_=v+(y<<4&4294967295|y>>>28),y=A+(_^v^E)+I[4]+1272893353&4294967295,A=_+(y<<11&4294967295|y>>>21),y=E+(A^_^v)+I[7]+4139469664&4294967295,E=A+(y<<16&4294967295|y>>>16),y=v+(E^A^_)+I[10]+3200236656&4294967295,v=E+(y<<23&4294967295|y>>>9),y=_+(v^E^A)+I[13]+681279174&4294967295,_=v+(y<<4&4294967295|y>>>28),y=A+(_^v^E)+I[0]+3936430074&4294967295,A=_+(y<<11&4294967295|y>>>21),y=E+(A^_^v)+I[3]+3572445317&4294967295,E=A+(y<<16&4294967295|y>>>16),y=v+(E^A^_)+I[6]+76029189&4294967295,v=E+(y<<23&4294967295|y>>>9),y=_+(v^E^A)+I[9]+3654602809&4294967295,_=v+(y<<4&4294967295|y>>>28),y=A+(_^v^E)+I[12]+3873151461&4294967295,A=_+(y<<11&4294967295|y>>>21),y=E+(A^_^v)+I[15]+530742520&4294967295,E=A+(y<<16&4294967295|y>>>16),y=v+(E^A^_)+I[2]+3299628645&4294967295,v=E+(y<<23&4294967295|y>>>9),y=_+(E^(v|~A))+I[0]+4096336452&4294967295,_=v+(y<<6&4294967295|y>>>26),y=A+(v^(_|~E))+I[7]+1126891415&4294967295,A=_+(y<<10&4294967295|y>>>22),y=E+(_^(A|~v))+I[14]+2878612391&4294967295,E=A+(y<<15&4294967295|y>>>17),y=v+(A^(E|~_))+I[5]+4237533241&4294967295,v=E+(y<<21&4294967295|y>>>11),y=_+(E^(v|~A))+I[12]+1700485571&4294967295,_=v+(y<<6&4294967295|y>>>26),y=A+(v^(_|~E))+I[3]+2399980690&4294967295,A=_+(y<<10&4294967295|y>>>22),y=E+(_^(A|~v))+I[10]+4293915773&4294967295,E=A+(y<<15&4294967295|y>>>17),y=v+(A^(E|~_))+I[1]+2240044497&4294967295,v=E+(y<<21&4294967295|y>>>11),y=_+(E^(v|~A))+I[8]+1873313359&4294967295,_=v+(y<<6&4294967295|y>>>26),y=A+(v^(_|~E))+I[15]+4264355552&4294967295,A=_+(y<<10&4294967295|y>>>22),y=E+(_^(A|~v))+I[6]+2734768916&4294967295,E=A+(y<<15&4294967295|y>>>17),y=v+(A^(E|~_))+I[13]+1309151649&4294967295,v=E+(y<<21&4294967295|y>>>11),y=_+(E^(v|~A))+I[4]+4149444226&4294967295,_=v+(y<<6&4294967295|y>>>26),y=A+(v^(_|~E))+I[11]+3174756917&4294967295,A=_+(y<<10&4294967295|y>>>22),y=E+(_^(A|~v))+I[2]+718787259&4294967295,E=A+(y<<15&4294967295|y>>>17),y=v+(A^(E|~_))+I[9]+3951481745&4294967295,w.g[0]=w.g[0]+_&4294967295,w.g[1]=w.g[1]+(E+(y<<21&4294967295|y>>>11))&4294967295,w.g[2]=w.g[2]+E&4294967295,w.g[3]=w.g[3]+A&4294967295}n.prototype.u=function(w,_){_===void 0&&(_=w.length);for(var v=_-this.blockSize,I=this.B,E=this.h,A=0;A<_;){if(E==0)for(;A<=v;)i(this,w,A),A+=this.blockSize;if(typeof w=="string"){for(;A<_;)if(I[E++]=w.charCodeAt(A++),E==this.blockSize){i(this,I),E=0;break}}else for(;A<_;)if(I[E++]=w[A++],E==this.blockSize){i(this,I),E=0;break}}this.h=E,this.o+=_},n.prototype.v=function(){var w=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);w[0]=128;for(var _=1;_<w.length-8;++_)w[_]=0;var v=8*this.o;for(_=w.length-8;_<w.length;++_)w[_]=v&255,v/=256;for(this.u(w),w=Array(16),_=v=0;4>_;++_)for(var I=0;32>I;I+=8)w[v++]=this.g[_]>>>I&255;return w};function s(w,_){var v=c;return Object.prototype.hasOwnProperty.call(v,w)?v[w]:v[w]=_(w)}function o(w,_){this.h=_;for(var v=[],I=!0,E=w.length-1;0<=E;E--){var A=w[E]|0;I&&A==_||(v[E]=A,I=!1)}this.g=v}var c={};function u(w){return-128<=w&&128>w?s(w,function(_){return new o([_|0],0>_?-1:0)}):new o([w|0],0>w?-1:0)}function h(w){if(isNaN(w)||!isFinite(w))return p;if(0>w)return R(h(-w));for(var _=[],v=1,I=0;w>=v;I++)_[I]=w/v|0,v*=4294967296;return new o(_,0)}function f(w,_){if(w.length==0)throw Error("number format error: empty string");if(_=_||10,2>_||36<_)throw Error("radix out of range: "+_);if(w.charAt(0)=="-")return R(f(w.substring(1),_));if(0<=w.indexOf("-"))throw Error('number format error: interior "-" character');for(var v=h(Math.pow(_,8)),I=p,E=0;E<w.length;E+=8){var A=Math.min(8,w.length-E),y=parseInt(w.substring(E,E+A),_);8>A?(A=h(Math.pow(_,A)),I=I.j(A).add(h(y))):(I=I.j(v),I=I.add(h(y)))}return I}var p=u(0),g=u(1),b=u(16777216);r=o.prototype,r.m=function(){if(V(this))return-R(this).m();for(var w=0,_=1,v=0;v<this.g.length;v++){var I=this.i(v);w+=(0<=I?I:4294967296+I)*_,_*=4294967296}return w},r.toString=function(w){if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(C(this))return"0";if(V(this))return"-"+R(this).toString(w);for(var _=h(Math.pow(w,6)),v=this,I="";;){var E=G(v,_).g;v=x(v,E.j(_));var A=((0<v.g.length?v.g[0]:v.h)>>>0).toString(w);if(v=E,C(v))return A+I;for(;6>A.length;)A="0"+A;I=A+I}},r.i=function(w){return 0>w?0:w<this.g.length?this.g[w]:this.h};function C(w){if(w.h!=0)return!1;for(var _=0;_<w.g.length;_++)if(w.g[_]!=0)return!1;return!0}function V(w){return w.h==-1}r.l=function(w){return w=x(this,w),V(w)?-1:C(w)?0:1};function R(w){for(var _=w.g.length,v=[],I=0;I<_;I++)v[I]=~w.g[I];return new o(v,~w.h).add(g)}r.abs=function(){return V(this)?R(this):this},r.add=function(w){for(var _=Math.max(this.g.length,w.g.length),v=[],I=0,E=0;E<=_;E++){var A=I+(this.i(E)&65535)+(w.i(E)&65535),y=(A>>>16)+(this.i(E)>>>16)+(w.i(E)>>>16);I=y>>>16,A&=65535,y&=65535,v[E]=y<<16|A}return new o(v,v[v.length-1]&-2147483648?-1:0)};function x(w,_){return w.add(R(_))}r.j=function(w){if(C(this)||C(w))return p;if(V(this))return V(w)?R(this).j(R(w)):R(R(this).j(w));if(V(w))return R(this.j(R(w)));if(0>this.l(b)&&0>w.l(b))return h(this.m()*w.m());for(var _=this.g.length+w.g.length,v=[],I=0;I<2*_;I++)v[I]=0;for(I=0;I<this.g.length;I++)for(var E=0;E<w.g.length;E++){var A=this.i(I)>>>16,y=this.i(I)&65535,gt=w.i(E)>>>16,ci=w.i(E)&65535;v[2*I+2*E]+=y*ci,N(v,2*I+2*E),v[2*I+2*E+1]+=A*ci,N(v,2*I+2*E+1),v[2*I+2*E+1]+=y*gt,N(v,2*I+2*E+1),v[2*I+2*E+2]+=A*gt,N(v,2*I+2*E+2)}for(I=0;I<_;I++)v[I]=v[2*I+1]<<16|v[2*I];for(I=_;I<2*_;I++)v[I]=0;return new o(v,0)};function N(w,_){for(;(w[_]&65535)!=w[_];)w[_+1]+=w[_]>>>16,w[_]&=65535,_++}function D(w,_){this.g=w,this.h=_}function G(w,_){if(C(_))throw Error("division by zero");if(C(w))return new D(p,p);if(V(w))return _=G(R(w),_),new D(R(_.g),R(_.h));if(V(_))return _=G(w,R(_)),new D(R(_.g),_.h);if(30<w.g.length){if(V(w)||V(_))throw Error("slowDivide_ only works with positive integers.");for(var v=g,I=_;0>=I.l(w);)v=M(v),I=M(I);var E=q(v,1),A=q(I,1);for(I=q(I,2),v=q(v,2);!C(I);){var y=A.add(I);0>=y.l(w)&&(E=E.add(v),A=y),I=q(I,1),v=q(v,1)}return _=x(w,E.j(_)),new D(E,_)}for(E=p;0<=w.l(_);){for(v=Math.max(1,Math.floor(w.m()/_.m())),I=Math.ceil(Math.log(v)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),A=h(v),y=A.j(_);V(y)||0<y.l(w);)v-=I,A=h(v),y=A.j(_);C(A)&&(A=g),E=E.add(A),w=x(w,y)}return new D(E,w)}r.A=function(w){return G(this,w).h},r.and=function(w){for(var _=Math.max(this.g.length,w.g.length),v=[],I=0;I<_;I++)v[I]=this.i(I)&w.i(I);return new o(v,this.h&w.h)},r.or=function(w){for(var _=Math.max(this.g.length,w.g.length),v=[],I=0;I<_;I++)v[I]=this.i(I)|w.i(I);return new o(v,this.h|w.h)},r.xor=function(w){for(var _=Math.max(this.g.length,w.g.length),v=[],I=0;I<_;I++)v[I]=this.i(I)^w.i(I);return new o(v,this.h^w.h)};function M(w){for(var _=w.g.length+1,v=[],I=0;I<_;I++)v[I]=w.i(I)<<1|w.i(I-1)>>>31;return new o(v,w.h)}function q(w,_){var v=_>>5;_%=32;for(var I=w.g.length-v,E=[],A=0;A<I;A++)E[A]=0<_?w.i(A+v)>>>_|w.i(A+v+1)<<32-_:w.i(A+v);return new o(E,w.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,tl=Vm.Md5=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=f,bt=Vm.Integer=o}).apply(typeof Om<"u"?Om:typeof self<"u"?self:typeof window<"u"?window:{});var Bo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},At={};var nl,XE,hr,rl,Gi,jo,il,sl,ol;(function(){var r,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,l,d){return a==Array.prototype||a==Object.prototype||(a[l]=d.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Bo=="object"&&Bo];for(var l=0;l<a.length;++l){var d=a[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var n=t(this);function i(a,l){if(l)e:{var d=n;a=a.split(".");for(var m=0;m<a.length-1;m++){var T=a[m];if(!(T in d))break e;d=d[T]}a=a[a.length-1],m=d[a],l=l(m),l!=m&&l!=null&&e(d,a,{configurable:!0,writable:!0,value:l})}}function s(a,l){a instanceof String&&(a+="");var d=0,m=!1,T={next:function(){if(!m&&d<a.length){var P=d++;return{value:l(P,a[P]),done:!1}}return m=!0,{done:!0,value:void 0}}};return T[Symbol.iterator]=function(){return T},T}i("Array.prototype.values",function(a){return a||function(){return s(this,function(l,d){return d})}});var o=o||{},c=this||self;function u(a){var l=typeof a;return l=l!="object"?l:a?Array.isArray(a)?"array":l:"null",l=="array"||l=="object"&&typeof a.length=="number"}function h(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function f(a,l,d){return a.call.apply(a.bind,arguments)}function p(a,l,d){if(!a)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var T=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(T,m),a.apply(l,T)}}return function(){return a.apply(l,arguments)}}function g(a,l,d){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:p,g.apply(null,arguments)}function b(a,l){var d=Array.prototype.slice.call(arguments,1);return function(){var m=d.slice();return m.push.apply(m,arguments),a.apply(this,m)}}function C(a,l){function d(){}d.prototype=l.prototype,a.aa=l.prototype,a.prototype=new d,a.prototype.constructor=a,a.Qb=function(m,T,P){for(var L=Array(arguments.length-2),se=2;se<arguments.length;se++)L[se-2]=arguments[se];return l.prototype[T].apply(m,L)}}function V(a){let l=a.length;if(0<l){let d=Array(l);for(let m=0;m<l;m++)d[m]=a[m];return d}return[]}function R(a,l){for(let d=1;d<arguments.length;d++){let m=arguments[d];if(u(m)){let T=a.length||0,P=m.length||0;a.length=T+P;for(let L=0;L<P;L++)a[T+L]=m[L]}else a.push(m)}}class x{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function N(a){return/^[\s\xa0]*$/.test(a)}function D(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function G(a){return G[" "](a),a}G[" "]=function(){};var M=D().indexOf("Gecko")!=-1&&!(D().toLowerCase().indexOf("webkit")!=-1&&D().indexOf("Edge")==-1)&&!(D().indexOf("Trident")!=-1||D().indexOf("MSIE")!=-1)&&D().indexOf("Edge")==-1;function q(a,l,d){for(let m in a)l.call(d,a[m],m,a)}function w(a,l){for(let d in a)l.call(void 0,a[d],d,a)}function _(a){let l={};for(let d in a)l[d]=a[d];return l}let v="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(a,l){let d,m;for(let T=1;T<arguments.length;T++){m=arguments[T];for(d in m)a[d]=m[d];for(let P=0;P<v.length;P++)d=v[P],Object.prototype.hasOwnProperty.call(m,d)&&(a[d]=m[d])}}function E(a){var l=1;a=a.split(":");let d=[];for(;0<l&&a.length;)d.push(a.shift()),l--;return a.length&&d.push(a.join(":")),d}function A(a){c.setTimeout(()=>{throw a},0)}function y(){var a=Ic;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class gt{constructor(){this.h=this.g=null}add(l,d){let m=ci.get();m.set(l,d),this.h?this.h.next=m:this.g=m,this.h=m}}var ci=new x(()=>new av,a=>a.reset());class av{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let ui,li=!1,Ic=new gt,Zd=()=>{let a=c.Promise.resolve(void 0);ui=()=>{a.then(cv)}};var cv=()=>{for(var a;a=y();){try{a.h.call(a.g)}catch(d){A(d)}var l=ci;l.j(a),100>l.h&&(l.h++,a.next=l.g,l.g=a)}li=!1};function xt(){this.s=this.s,this.C=this.C}xt.prototype.s=!1,xt.prototype.ma=function(){this.s||(this.s=!0,this.N())},xt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Re(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}Re.prototype.h=function(){this.defaultPrevented=!0};var uv=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return a}();function hi(a,l){if(Re.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var d=this.type=a.type,m=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget){if(M){e:{try{G(l.nodeName);var T=!0;break e}catch{}T=!1}T||(l=null)}}else d=="mouseover"?l=a.fromElement:d=="mouseout"&&(l=a.toElement);this.relatedTarget=l,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:lv[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&hi.aa.h.call(this)}}C(hi,Re);var lv={2:"touch",3:"pen",4:"mouse"};hi.prototype.h=function(){hi.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var di="closure_listenable_"+(1e6*Math.random()|0),hv=0;function dv(a,l,d,m,T){this.listener=a,this.proxy=null,this.src=l,this.type=d,this.capture=!!m,this.ha=T,this.key=++hv,this.da=this.fa=!1}function xs(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Ls(a){this.src=a,this.g={},this.h=0}Ls.prototype.add=function(a,l,d,m,T){var P=a.toString();a=this.g[P],a||(a=this.g[P]=[],this.h++);var L=Tc(a,l,m,T);return-1<L?(l=a[L],d||(l.fa=!1)):(l=new dv(l,this.src,P,!!m,T),l.fa=d,a.push(l)),l};function Ec(a,l){var d=l.type;if(d in a.g){var m=a.g[d],T=Array.prototype.indexOf.call(m,l,void 0),P;(P=0<=T)&&Array.prototype.splice.call(m,T,1),P&&(xs(l),a.g[d].length==0&&(delete a.g[d],a.h--))}}function Tc(a,l,d,m){for(var T=0;T<a.length;++T){var P=a[T];if(!P.da&&P.listener==l&&P.capture==!!d&&P.ha==m)return T}return-1}var bc="closure_lm_"+(1e6*Math.random()|0),Ac={};function ef(a,l,d,m,T){if(m&&m.once)return nf(a,l,d,m,T);if(Array.isArray(l)){for(var P=0;P<l.length;P++)ef(a,l[P],d,m,T);return null}return d=Cc(d),a&&a[di]?a.K(l,d,h(m)?!!m.capture:!!m,T):tf(a,l,d,!1,m,T)}function tf(a,l,d,m,T,P){if(!l)throw Error("Invalid event type");var L=h(T)?!!T.capture:!!T,se=Rc(a);if(se||(a[bc]=se=new Ls(a)),d=se.add(l,d,m,L,P),d.proxy)return d;if(m=fv(),d.proxy=m,m.src=a,m.listener=d,a.addEventListener)uv||(T=L),T===void 0&&(T=!1),a.addEventListener(l.toString(),m,T);else if(a.attachEvent)a.attachEvent(sf(l.toString()),m);else if(a.addListener&&a.removeListener)a.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return d}function fv(){function a(d){return l.call(a.src,a.listener,d)}let l=pv;return a}function nf(a,l,d,m,T){if(Array.isArray(l)){for(var P=0;P<l.length;P++)nf(a,l[P],d,m,T);return null}return d=Cc(d),a&&a[di]?a.L(l,d,h(m)?!!m.capture:!!m,T):tf(a,l,d,!0,m,T)}function rf(a,l,d,m,T){if(Array.isArray(l))for(var P=0;P<l.length;P++)rf(a,l[P],d,m,T);else m=h(m)?!!m.capture:!!m,d=Cc(d),a&&a[di]?(a=a.i,l=String(l).toString(),l in a.g&&(P=a.g[l],d=Tc(P,d,m,T),-1<d&&(xs(P[d]),Array.prototype.splice.call(P,d,1),P.length==0&&(delete a.g[l],a.h--)))):a&&(a=Rc(a))&&(l=a.g[l.toString()],a=-1,l&&(a=Tc(l,d,m,T)),(d=-1<a?l[a]:null)&&Sc(d))}function Sc(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[di])Ec(l.i,a);else{var d=a.type,m=a.proxy;l.removeEventListener?l.removeEventListener(d,m,a.capture):l.detachEvent?l.detachEvent(sf(d),m):l.addListener&&l.removeListener&&l.removeListener(m),(d=Rc(l))?(Ec(d,a),d.h==0&&(d.src=null,l[bc]=null)):xs(a)}}}function sf(a){return a in Ac?Ac[a]:Ac[a]="on"+a}function pv(a,l){if(a.da)a=!0;else{l=new hi(l,this);var d=a.listener,m=a.ha||a.src;a.fa&&Sc(a),a=d.call(m,l)}return a}function Rc(a){return a=a[bc],a instanceof Ls?a:null}var Pc="__closure_events_fn_"+(1e9*Math.random()>>>0);function Cc(a){return typeof a=="function"?a:(a[Pc]||(a[Pc]=function(l){return a.handleEvent(l)}),a[Pc])}function Pe(){xt.call(this),this.i=new Ls(this),this.M=this,this.F=null}C(Pe,xt),Pe.prototype[di]=!0,Pe.prototype.removeEventListener=function(a,l,d,m){rf(this,a,l,d,m)};function Ve(a,l){var d,m=a.F;if(m)for(d=[];m;m=m.F)d.push(m);if(a=a.M,m=l.type||l,typeof l=="string")l=new Re(l,a);else if(l instanceof Re)l.target=l.target||a;else{var T=l;l=new Re(m,a),I(l,T)}if(T=!0,d)for(var P=d.length-1;0<=P;P--){var L=l.g=d[P];T=Ms(L,m,!0,l)&&T}if(L=l.g=a,T=Ms(L,m,!0,l)&&T,T=Ms(L,m,!1,l)&&T,d)for(P=0;P<d.length;P++)L=l.g=d[P],T=Ms(L,m,!1,l)&&T}Pe.prototype.N=function(){if(Pe.aa.N.call(this),this.i){var a=this.i,l;for(l in a.g){for(var d=a.g[l],m=0;m<d.length;m++)xs(d[m]);delete a.g[l],a.h--}}this.F=null},Pe.prototype.K=function(a,l,d,m){return this.i.add(String(a),l,!1,d,m)},Pe.prototype.L=function(a,l,d,m){return this.i.add(String(a),l,!0,d,m)};function Ms(a,l,d,m){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();for(var T=!0,P=0;P<l.length;++P){var L=l[P];if(L&&!L.da&&L.capture==d){var se=L.listener,Te=L.ha||L.src;L.fa&&Ec(a.i,L),T=se.call(Te,m)!==!1&&T}}return T&&!m.defaultPrevented}function of(a,l,d){if(typeof a=="function")d&&(a=g(a,d));else if(a&&typeof a.handleEvent=="function")a=g(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(a,l||0)}function af(a){a.g=of(()=>{a.g=null,a.i&&(a.i=!1,af(a))},a.l);let l=a.h;a.h=null,a.m.apply(null,l)}class mv extends xt{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:af(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function fi(a){xt.call(this),this.h=a,this.g={}}C(fi,xt);var cf=[];function uf(a){q(a.g,function(l,d){this.g.hasOwnProperty(d)&&Sc(l)},a),a.g={}}fi.prototype.N=function(){fi.aa.N.call(this),uf(this)},fi.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var kc=c.JSON.stringify,gv=c.JSON.parse,_v=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function Dc(){}Dc.prototype.h=null;function lf(a){return a.h||(a.h=a.i())}function hf(){}var pi={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Nc(){Re.call(this,"d")}C(Nc,Re);function Oc(){Re.call(this,"c")}C(Oc,Re);var yn={},df=null;function Fs(){return df=df||new Pe}yn.La="serverreachability";function ff(a){Re.call(this,yn.La,a)}C(ff,Re);function mi(a){let l=Fs();Ve(l,new ff(l))}yn.STAT_EVENT="statevent";function pf(a,l){Re.call(this,yn.STAT_EVENT,a),this.stat=l}C(pf,Re);function xe(a){let l=Fs();Ve(l,new pf(l,a))}yn.Ma="timingevent";function mf(a,l){Re.call(this,yn.Ma,a),this.size=l}C(mf,Re);function gi(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},l)}function _i(){this.g=!0}_i.prototype.xa=function(){this.g=!1};function yv(a,l,d,m,T,P){a.info(function(){if(a.g)if(P)for(var L="",se=P.split("&"),Te=0;Te<se.length;Te++){var te=se[Te].split("=");if(1<te.length){var Ce=te[0];te=te[1];var ke=Ce.split("_");L=2<=ke.length&&ke[1]=="type"?L+(Ce+"="+te+"&"):L+(Ce+"=redacted&")}}else L=null;else L=P;return"XMLHTTP REQ ("+m+") [attempt "+T+"]: "+l+`
`+d+`
`+L})}function vv(a,l,d,m,T,P,L){a.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+T+"]: "+l+`
`+d+`
`+P+" "+L})}function nr(a,l,d,m){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+Iv(a,d)+(m?" "+m:"")})}function wv(a,l){a.info(function(){return"TIMEOUT: "+l})}_i.prototype.info=function(){};function Iv(a,l){if(!a.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(a=0;a<d.length;a++)if(Array.isArray(d[a])){var m=d[a];if(!(2>m.length)){var T=m[1];if(Array.isArray(T)&&!(1>T.length)){var P=T[0];if(P!="noop"&&P!="stop"&&P!="close")for(var L=1;L<T.length;L++)T[L]=""}}}}return kc(d)}catch{return l}}var Us={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},gf={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Vc;function qs(){}C(qs,Dc),qs.prototype.g=function(){return new XMLHttpRequest},qs.prototype.i=function(){return{}},Vc=new qs;function Lt(a,l,d,m){this.j=a,this.i=l,this.l=d,this.R=m||1,this.U=new fi(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new _f}function _f(){this.i=null,this.g="",this.h=!1}var yf={},xc={};function Lc(a,l,d){a.L=1,a.v=zs(_t(l)),a.m=d,a.P=!0,vf(a,null)}function vf(a,l){a.F=Date.now(),Bs(a),a.A=_t(a.v);var d=a.A,m=a.R;Array.isArray(m)||(m=[String(m)]),Of(d.i,"t",m),a.C=0,d=a.j.J,a.h=new _f,a.g=Yf(a.j,d?l:null,!a.m),0<a.O&&(a.M=new mv(g(a.Y,a,a.g),a.O)),l=a.U,d=a.g,m=a.ca;var T="readystatechange";Array.isArray(T)||(T&&(cf[0]=T.toString()),T=cf);for(var P=0;P<T.length;P++){var L=ef(d,T[P],m||l.handleEvent,!1,l.h||l);if(!L)break;l.g[L.key]=L}l=a.H?_(a.H):{},a.m?(a.u||(a.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,l)):(a.u="GET",a.g.ea(a.A,a.u,null,l)),mi(),yv(a.i,a.u,a.A,a.l,a.R,a.m)}Lt.prototype.ca=function(a){a=a.target;let l=this.M;l&&yt(a)==3?l.j():this.Y(a)},Lt.prototype.Y=function(a){try{if(a==this.g)e:{let ke=yt(this.g);var l=this.g.Ba();let sr=this.g.Z();if(!(3>ke)&&(ke!=3||this.g&&(this.h.h||this.g.oa()||qf(this.g)))){this.J||ke!=4||l==7||(l==8||0>=sr?mi(3):mi(2)),Mc(this);var d=this.g.Z();this.X=d;t:if(wf(this)){var m=qf(this.g);a="";var T=m.length,P=yt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){vn(this),yi(this);var L="";break t}this.h.i=new c.TextDecoder}for(l=0;l<T;l++)this.h.h=!0,a+=this.h.i.decode(m[l],{stream:!(P&&l==T-1)});m.length=0,this.h.g+=a,this.C=0,L=this.h.g}else L=this.g.oa();if(this.o=d==200,vv(this.i,this.u,this.A,this.l,this.R,ke,d),this.o){if(this.T&&!this.K){t:{if(this.g){var se,Te=this.g;if((se=Te.g?Te.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!N(se)){var te=se;break t}}te=null}if(d=te)nr(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Fc(this,d);else{this.o=!1,this.s=3,xe(12),vn(this),yi(this);break e}}if(this.P){d=!0;let Ye;for(;!this.J&&this.C<L.length;)if(Ye=Ev(this,L),Ye==xc){ke==4&&(this.s=4,xe(14),d=!1),nr(this.i,this.l,null,"[Incomplete Response]");break}else if(Ye==yf){this.s=4,xe(15),nr(this.i,this.l,L,"[Invalid Chunk]"),d=!1;break}else nr(this.i,this.l,Ye,null),Fc(this,Ye);if(wf(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ke!=4||L.length!=0||this.h.h||(this.s=1,xe(16),d=!1),this.o=this.o&&d,!d)nr(this.i,this.l,L,"[Invalid Chunked Response]"),vn(this),yi(this);else if(0<L.length&&!this.W){this.W=!0;var Ce=this.j;Ce.g==this&&Ce.ba&&!Ce.M&&(Ce.j.info("Great, no buffering proxy detected. Bytes received: "+L.length),zc(Ce),Ce.M=!0,xe(11))}}else nr(this.i,this.l,L,null),Fc(this,L);ke==4&&vn(this),this.o&&!this.J&&(ke==4?Kf(this.j,this):(this.o=!1,Bs(this)))}else Uv(this.g),d==400&&0<L.indexOf("Unknown SID")?(this.s=3,xe(12)):(this.s=0,xe(13)),vn(this),yi(this)}}}catch{}finally{}};function wf(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Ev(a,l){var d=a.C,m=l.indexOf(`
`,d);return m==-1?xc:(d=Number(l.substring(d,m)),isNaN(d)?yf:(m+=1,m+d>l.length?xc:(l=l.slice(m,m+d),a.C=m+d,l)))}Lt.prototype.cancel=function(){this.J=!0,vn(this)};function Bs(a){a.S=Date.now()+a.I,If(a,a.I)}function If(a,l){if(a.B!=null)throw Error("WatchDog timer not null");a.B=gi(g(a.ba,a),l)}function Mc(a){a.B&&(c.clearTimeout(a.B),a.B=null)}Lt.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(wv(this.i,this.A),this.L!=2&&(mi(),xe(17)),vn(this),this.s=2,yi(this)):If(this,this.S-a)};function yi(a){a.j.G==0||a.J||Kf(a.j,a)}function vn(a){Mc(a);var l=a.M;l&&typeof l.ma=="function"&&l.ma(),a.M=null,uf(a.U),a.g&&(l=a.g,a.g=null,l.abort(),l.ma())}function Fc(a,l){try{var d=a.j;if(d.G!=0&&(d.g==a||Uc(d.h,a))){if(!a.K&&Uc(d.h,a)&&d.G==3){try{var m=d.Da.g.parse(l)}catch{m=null}if(Array.isArray(m)&&m.length==3){var T=m;if(T[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<a.F)Qs(d),Ks(d);else break e;$c(d),xe(18)}}else d.za=T[1],0<d.za-d.T&&37500>T[2]&&d.F&&d.v==0&&!d.C&&(d.C=gi(g(d.Za,d),6e3));if(1>=bf(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else In(d,11)}else if((a.K||d.g==a)&&Qs(d),!N(l))for(T=d.Da.g.parse(l),l=0;l<T.length;l++){let te=T[l];if(d.T=te[0],te=te[1],d.G==2)if(te[0]=="c"){d.K=te[1],d.ia=te[2];let Ce=te[3];Ce!=null&&(d.la=Ce,d.j.info("VER="+d.la));let ke=te[4];ke!=null&&(d.Aa=ke,d.j.info("SVER="+d.Aa));let sr=te[5];sr!=null&&typeof sr=="number"&&0<sr&&(m=1.5*sr,d.L=m,d.j.info("backChannelRequestTimeoutMs_="+m)),m=d;let Ye=a.g;if(Ye){let Ys=Ye.g?Ye.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ys){var P=m.h;P.g||Ys.indexOf("spdy")==-1&&Ys.indexOf("quic")==-1&&Ys.indexOf("h2")==-1||(P.j=P.l,P.g=new Set,P.h&&(qc(P,P.h),P.h=null))}if(m.D){let Gc=Ye.g?Ye.g.getResponseHeader("X-HTTP-Session-Id"):null;Gc&&(m.ya=Gc,oe(m.I,m.D,Gc))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-a.F,d.j.info("Handshake RTT: "+d.R+"ms")),m=d;var L=a;if(m.qa=Jf(m,m.J?m.ia:null,m.W),L.K){Af(m.h,L);var se=L,Te=m.L;Te&&(se.I=Te),se.B&&(Mc(se),Bs(se)),m.g=L}else Gf(m);0<d.i.length&&Hs(d)}else te[0]!="stop"&&te[0]!="close"||In(d,7);else d.G==3&&(te[0]=="stop"||te[0]=="close"?te[0]=="stop"?In(d,7):jc(d):te[0]!="noop"&&d.l&&d.l.ta(te),d.v=0)}}mi(4)}catch{}}var Tv=class{constructor(a,l){this.g=a,this.map=l}};function Ef(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Tf(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function bf(a){return a.h?1:a.g?a.g.size:0}function Uc(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function qc(a,l){a.g?a.g.add(l):a.h=l}function Af(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}Ef.prototype.cancel=function(){if(this.i=Sf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Sf(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let l=a.i;for(let d of a.g.values())l=l.concat(d.D);return l}return V(a.i)}function bv(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var l=[],d=a.length,m=0;m<d;m++)l.push(a[m]);return l}l=[],d=0;for(m in a)l[d++]=a[m];return l}function Av(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var l=[];a=a.length;for(var d=0;d<a;d++)l.push(d);return l}l=[],d=0;for(let m in a)l[d++]=m;return l}}}function Rf(a,l){if(a.forEach&&typeof a.forEach=="function")a.forEach(l,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,l,void 0);else for(var d=Av(a),m=bv(a),T=m.length,P=0;P<T;P++)l.call(void 0,m[P],d&&d[P],a)}var Pf=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Sv(a,l){if(a){a=a.split("&");for(var d=0;d<a.length;d++){var m=a[d].indexOf("="),T=null;if(0<=m){var P=a[d].substring(0,m);T=a[d].substring(m+1)}else P=a[d];l(P,T?decodeURIComponent(T.replace(/\+/g," ")):"")}}}function wn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof wn){this.h=a.h,js(this,a.j),this.o=a.o,this.g=a.g,$s(this,a.s),this.l=a.l;var l=a.i,d=new Ii;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),Cf(this,d),this.m=a.m}else a&&(l=String(a).match(Pf))?(this.h=!1,js(this,l[1]||"",!0),this.o=vi(l[2]||""),this.g=vi(l[3]||"",!0),$s(this,l[4]),this.l=vi(l[5]||"",!0),Cf(this,l[6]||"",!0),this.m=vi(l[7]||"")):(this.h=!1,this.i=new Ii(null,this.h))}wn.prototype.toString=function(){var a=[],l=this.j;l&&a.push(wi(l,kf,!0),":");var d=this.g;return(d||l=="file")&&(a.push("//"),(l=this.o)&&a.push(wi(l,kf,!0),"@"),a.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&a.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(wi(d,d.charAt(0)=="/"?Cv:Pv,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",wi(d,Dv)),a.join("")};function _t(a){return new wn(a)}function js(a,l,d){a.j=d?vi(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function $s(a,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);a.s=l}else a.s=null}function Cf(a,l,d){l instanceof Ii?(a.i=l,Nv(a.i,a.h)):(d||(l=wi(l,kv)),a.i=new Ii(l,a.h))}function oe(a,l,d){a.i.set(l,d)}function zs(a){return oe(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function vi(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function wi(a,l,d){return typeof a=="string"?(a=encodeURI(a).replace(l,Rv),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Rv(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var kf=/[#\/\?@]/g,Pv=/[#\?:]/g,Cv=/[#\?]/g,kv=/[#\?@]/g,Dv=/#/g;function Ii(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function Mt(a){a.g||(a.g=new Map,a.h=0,a.i&&Sv(a.i,function(l,d){a.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}r=Ii.prototype,r.add=function(a,l){Mt(this),this.i=null,a=rr(this,a);var d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(l),this.h+=1,this};function Df(a,l){Mt(a),l=rr(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function Nf(a,l){return Mt(a),l=rr(a,l),a.g.has(l)}r.forEach=function(a,l){Mt(this),this.g.forEach(function(d,m){d.forEach(function(T){a.call(l,T,m,this)},this)},this)},r.na=function(){Mt(this);let a=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let m=0;m<l.length;m++){let T=a[m];for(let P=0;P<T.length;P++)d.push(l[m])}return d},r.V=function(a){Mt(this);let l=[];if(typeof a=="string")Nf(this,a)&&(l=l.concat(this.g.get(rr(this,a))));else{a=Array.from(this.g.values());for(let d=0;d<a.length;d++)l=l.concat(a[d])}return l},r.set=function(a,l){return Mt(this),this.i=null,a=rr(this,a),Nf(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},r.get=function(a,l){return a?(a=this.V(a),0<a.length?String(a[0]):l):l};function Of(a,l,d){Df(a,l),0<d.length&&(a.i=null,a.g.set(rr(a,l),V(d)),a.h+=d.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var m=l[d];let P=encodeURIComponent(String(m)),L=this.V(m);for(m=0;m<L.length;m++){var T=P;L[m]!==""&&(T+="="+encodeURIComponent(String(L[m]))),a.push(T)}}return this.i=a.join("&")};function rr(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function Nv(a,l){l&&!a.j&&(Mt(a),a.i=null,a.g.forEach(function(d,m){var T=m.toLowerCase();m!=T&&(Df(this,m),Of(this,T,d))},a)),a.j=l}function Ov(a,l){let d=new _i;if(c.Image){let m=new Image;m.onload=b(Ft,d,"TestLoadImage: loaded",!0,l,m),m.onerror=b(Ft,d,"TestLoadImage: error",!1,l,m),m.onabort=b(Ft,d,"TestLoadImage: abort",!1,l,m),m.ontimeout=b(Ft,d,"TestLoadImage: timeout",!1,l,m),c.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=a}else l(!1)}function Vv(a,l){let d=new _i,m=new AbortController,T=setTimeout(()=>{m.abort(),Ft(d,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:m.signal}).then(P=>{clearTimeout(T),P.ok?Ft(d,"TestPingServer: ok",!0,l):Ft(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(T),Ft(d,"TestPingServer: error",!1,l)})}function Ft(a,l,d,m,T){try{T&&(T.onload=null,T.onerror=null,T.onabort=null,T.ontimeout=null),m(d)}catch{}}function xv(){this.g=new _v}function Lv(a,l,d){let m=d||"";try{Rf(a,function(T,P){let L=T;h(T)&&(L=kc(T)),l.push(m+P+"="+encodeURIComponent(L))})}catch(T){throw l.push(m+"type="+encodeURIComponent("_badmap")),T}}function Ei(a){this.l=a.Ub||null,this.j=a.eb||!1}C(Ei,Dc),Ei.prototype.g=function(){return new Gs(this.l,this.j)},Ei.prototype.i=function(a){return function(){return a}}({});function Gs(a,l){Pe.call(this),this.D=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(Gs,Pe),r=Gs.prototype,r.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=l,this.readyState=1,bi(this)},r.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(l.body=a),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ti(this)),this.readyState=0},r.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,bi(this)),this.g&&(this.readyState=3,bi(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Vf(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Vf(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}r.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?Ti(this):bi(this),this.readyState==3&&Vf(this)}},r.Ra=function(a){this.g&&(this.response=this.responseText=a,Ti(this))},r.Qa=function(a){this.g&&(this.response=a,Ti(this))},r.ga=function(){this.g&&Ti(this)};function Ti(a){a.readyState=4,a.l=null,a.j=null,a.v=null,bi(a)}r.setRequestHeader=function(a,l){this.u.append(a,l)},r.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=l.next();return a.join(`\r
`)};function bi(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Gs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function xf(a){let l="";return q(a,function(d,m){l+=m,l+=":",l+=d,l+=`\r
`}),l}function Bc(a,l,d){e:{for(m in d){var m=!1;break e}m=!0}m||(d=xf(d),typeof a=="string"?d!=null&&encodeURIComponent(String(d)):oe(a,l,d))}function he(a){Pe.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(he,Pe);var Mv=/^https?$/i,Fv=["POST","PUT"];r=he.prototype,r.Ha=function(a){this.J=a},r.ea=function(a,l,d,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Vc.g(),this.v=this.o?lf(this.o):lf(Vc),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(P){Lf(this,P);return}if(a=d||"",d=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var T in m)d.set(T,m[T]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let P of m.keys())d.set(P,m.get(P));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(d.keys()).find(P=>P.toLowerCase()=="content-type"),T=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Fv,l,void 0))||m||T||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[P,L]of d)this.g.setRequestHeader(P,L);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Uf(this),this.u=!0,this.g.send(a),this.u=!1}catch(P){Lf(this,P)}};function Lf(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.m=5,Mf(a),Ws(a)}function Mf(a){a.A||(a.A=!0,Ve(a,"complete"),Ve(a,"error"))}r.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Ve(this,"complete"),Ve(this,"abort"),Ws(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ws(this,!0)),he.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?Ff(this):this.bb())},r.bb=function(){Ff(this)};function Ff(a){if(a.h&&typeof o<"u"&&(!a.v[1]||yt(a)!=4||a.Z()!=2)){if(a.u&&yt(a)==4)of(a.Ea,0,a);else if(Ve(a,"readystatechange"),yt(a)==4){a.h=!1;try{let L=a.Z();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var m;if(m=L===0){var T=String(a.D).match(Pf)[1]||null;!T&&c.self&&c.self.location&&(T=c.self.location.protocol.slice(0,-1)),m=!Mv.test(T?T.toLowerCase():"")}d=m}if(d)Ve(a,"complete"),Ve(a,"success");else{a.m=6;try{var P=2<yt(a)?a.g.statusText:""}catch{P=""}a.l=P+" ["+a.Z()+"]",Mf(a)}}finally{Ws(a)}}}}function Ws(a,l){if(a.g){Uf(a);let d=a.g,m=a.v[0]?()=>{}:null;a.g=null,a.v=null,l||Ve(a,"ready");try{d.onreadystatechange=m}catch{}}}function Uf(a){a.I&&(c.clearTimeout(a.I),a.I=null)}r.isActive=function(){return!!this.g};function yt(a){return a.g?a.g.readyState:0}r.Z=function(){try{return 2<yt(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),gv(l)}};function qf(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Uv(a){let l={};a=(a.g&&2<=yt(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<a.length;m++){if(N(a[m]))continue;var d=E(a[m]);let T=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let P=l[T]||[];l[T]=P,P.push(d)}w(l,function(m){return m.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ai(a,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||l}function Bf(a){this.Aa=0,this.i=[],this.j=new _i,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ai("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ai("baseRetryDelayMs",5e3,a),this.cb=Ai("retryDelaySeedMs",1e4,a),this.Wa=Ai("forwardChannelMaxRetries",2,a),this.wa=Ai("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Ef(a&&a.concurrentRequestLimit),this.Da=new xv,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=Bf.prototype,r.la=8,r.G=1,r.connect=function(a,l,d,m){xe(0),this.W=a,this.H=l||{},d&&m!==void 0&&(this.H.OSID=d,this.H.OAID=m),this.F=this.X,this.I=Jf(this,null,this.W),Hs(this)};function jc(a){if(jf(a),a.G==3){var l=a.U++,d=_t(a.I);if(oe(d,"SID",a.K),oe(d,"RID",l),oe(d,"TYPE","terminate"),Si(a,d),l=new Lt(a,a.j,l),l.L=2,l.v=zs(_t(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=Yf(l.j,null),l.g.ea(l.v)),l.F=Date.now(),Bs(l)}Qf(a)}function Ks(a){a.g&&(zc(a),a.g.cancel(),a.g=null)}function jf(a){Ks(a),a.u&&(c.clearTimeout(a.u),a.u=null),Qs(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Hs(a){if(!Tf(a.h)&&!a.s){a.s=!0;var l=a.Ga;ui||Zd(),li||(ui(),li=!0),Ic.add(l,a),a.B=0}}function qv(a,l){return bf(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=l.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=gi(g(a.Ga,a,l),Hf(a,a.B)),a.B++,!0)}r.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let T=new Lt(this,this.j,a),P=this.o;if(this.S&&(P?(P=_(P),I(P,this.S)):P=this.S),this.m!==null||this.O||(T.H=P,P=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var m=this.i[d];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(l+=m,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=zf(this,T,l),d=_t(this.I),oe(d,"RID",a),oe(d,"CVER",22),this.D&&oe(d,"X-HTTP-Session-Id",this.D),Si(this,d),P&&(this.O?l="headers="+encodeURIComponent(String(xf(P)))+"&"+l:this.m&&Bc(d,this.m,P)),qc(this.h,T),this.Ua&&oe(d,"TYPE","init"),this.P?(oe(d,"$req",l),oe(d,"SID","null"),T.T=!0,Lc(T,d,null)):Lc(T,d,l),this.G=2}}else this.G==3&&(a?$f(this,a):this.i.length==0||Tf(this.h)||$f(this))};function $f(a,l){var d;l?d=l.l:d=a.U++;let m=_t(a.I);oe(m,"SID",a.K),oe(m,"RID",d),oe(m,"AID",a.T),Si(a,m),a.m&&a.o&&Bc(m,a.m,a.o),d=new Lt(a,a.j,d,a.B+1),a.m===null&&(d.H=a.o),l&&(a.i=l.D.concat(a.i)),l=zf(a,d,1e3),d.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),qc(a.h,d),Lc(d,m,l)}function Si(a,l){a.H&&q(a.H,function(d,m){oe(l,m,d)}),a.l&&Rf({},function(d,m){oe(l,m,d)})}function zf(a,l,d){d=Math.min(a.i.length,d);var m=a.l?g(a.l.Na,a.l,a):null;e:{var T=a.i;let P=-1;for(;;){let L=["count="+d];P==-1?0<d?(P=T[0].g,L.push("ofs="+P)):P=0:L.push("ofs="+P);let se=!0;for(let Te=0;Te<d;Te++){let te=T[Te].g,Ce=T[Te].map;if(te-=P,0>te)P=Math.max(0,T[Te].g-100),se=!1;else try{Lv(Ce,L,"req"+te+"_")}catch{m&&m(Ce)}}if(se){m=L.join("&");break e}}}return a=a.i.splice(0,d),l.D=a,m}function Gf(a){if(!a.g&&!a.u){a.Y=1;var l=a.Fa;ui||Zd(),li||(ui(),li=!0),Ic.add(l,a),a.v=0}}function $c(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=gi(g(a.Fa,a),Hf(a,a.v)),a.v++,!0)}r.Fa=function(){if(this.u=null,Wf(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=gi(g(this.ab,this),a)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,xe(10),Ks(this),Wf(this))};function zc(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Wf(a){a.g=new Lt(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var l=_t(a.qa);oe(l,"RID","rpc"),oe(l,"SID",a.K),oe(l,"AID",a.T),oe(l,"CI",a.F?"0":"1"),!a.F&&a.ja&&oe(l,"TO",a.ja),oe(l,"TYPE","xmlhttp"),Si(a,l),a.m&&a.o&&Bc(l,a.m,a.o),a.L&&(a.g.I=a.L);var d=a.g;a=a.ia,d.L=1,d.v=zs(_t(l)),d.m=null,d.P=!0,vf(d,a)}r.Za=function(){this.C!=null&&(this.C=null,Ks(this),$c(this),xe(19))};function Qs(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Kf(a,l){var d=null;if(a.g==l){Qs(a),zc(a),a.g=null;var m=2}else if(Uc(a.h,l))d=l.D,Af(a.h,l),m=1;else return;if(a.G!=0){if(l.o)if(m==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var T=a.B;m=Fs(),Ve(m,new mf(m,d)),Hs(a)}else Gf(a);else if(T=l.s,T==3||T==0&&0<l.X||!(m==1&&qv(a,l)||m==2&&$c(a)))switch(d&&0<d.length&&(l=a.h,l.i=l.i.concat(d)),T){case 1:In(a,5);break;case 4:In(a,10);break;case 3:In(a,6);break;default:In(a,2)}}}function Hf(a,l){let d=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(d*=2),d*l}function In(a,l){if(a.j.info("Error code "+l),l==2){var d=g(a.fb,a),m=a.Xa;let T=!m;m=new wn(m||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||js(m,"https"),zs(m),T?Ov(m.toString(),d):Vv(m.toString(),d)}else xe(2);a.G=0,a.l&&a.l.sa(l),Qf(a),jf(a)}r.fb=function(a){a?(this.j.info("Successfully pinged google.com"),xe(2)):(this.j.info("Failed to ping google.com"),xe(1))};function Qf(a){if(a.G=0,a.ka=[],a.l){let l=Sf(a.h);(l.length!=0||a.i.length!=0)&&(R(a.ka,l),R(a.ka,a.i),a.h.i.length=0,V(a.i),a.i.length=0),a.l.ra()}}function Jf(a,l,d){var m=d instanceof wn?_t(d):new wn(d);if(m.g!="")l&&(m.g=l+"."+m.g),$s(m,m.s);else{var T=c.location;m=T.protocol,l=l?l+"."+T.hostname:T.hostname,T=+T.port;var P=new wn(null);m&&js(P,m),l&&(P.g=l),T&&$s(P,T),d&&(P.l=d),m=P}return d=a.D,l=a.ya,d&&l&&oe(m,d,l),oe(m,"VER",a.la),Si(a,m),m}function Yf(a,l,d){if(l&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Ca&&!a.pa?new he(new Ei({eb:d})):new he(a.pa),l.Ha(a.J),l}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function Xf(){}r=Xf.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function Js(){}Js.prototype.g=function(a,l){return new Be(a,l)};function Be(a,l){Pe.call(this),this.g=new Bf(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(a?a["X-WebChannel-Client-Profile"]=l.va:a={"X-WebChannel-Client-Profile":l.va}),this.g.S=a,(a=l&&l.Sb)&&!N(a)&&(this.g.m=a),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!N(l)&&(this.g.D=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new ir(this)}C(Be,Pe),Be.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Be.prototype.close=function(){jc(this.g)},Be.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.u&&(d={},d.__data__=kc(a),a=d);l.i.push(new Tv(l.Ya++,a)),l.G==3&&Hs(l)},Be.prototype.N=function(){this.g.l=null,delete this.j,jc(this.g),delete this.g,Be.aa.N.call(this)};function Zf(a){Nc.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(let d in l){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}C(Zf,Nc);function ep(){Oc.call(this),this.status=1}C(ep,Oc);function ir(a){this.g=a}C(ir,Xf),ir.prototype.ua=function(){Ve(this.g,"a")},ir.prototype.ta=function(a){Ve(this.g,new Zf(a))},ir.prototype.sa=function(a){Ve(this.g,new ep)},ir.prototype.ra=function(){Ve(this.g,"b")},Js.prototype.createWebChannel=Js.prototype.g,Be.prototype.send=Be.prototype.o,Be.prototype.open=Be.prototype.m,Be.prototype.close=Be.prototype.close,ol=At.createWebChannelTransport=function(){return new Js},sl=At.getStatEventTarget=function(){return Fs()},il=At.Event=yn,jo=At.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Us.NO_ERROR=0,Us.TIMEOUT=8,Us.HTTP_ERROR=6,Gi=At.ErrorCode=Us,gf.COMPLETE="complete",rl=At.EventType=gf,hf.EventType=pi,pi.OPEN="a",pi.CLOSE="b",pi.ERROR="c",pi.MESSAGE="d",Pe.prototype.listen=Pe.prototype.K,hr=At.WebChannel=hf,XE=At.FetchXmlHttpFactory=Ei,he.prototype.listenOnce=he.prototype.L,he.prototype.getLastError=he.prototype.Ka,he.prototype.getLastErrorCode=he.prototype.Ba,he.prototype.getStatus=he.prototype.Z,he.prototype.getResponseJson=he.prototype.Oa,he.prototype.getResponseText=he.prototype.oa,he.prototype.send=he.prototype.ea,he.prototype.setWithCredentials=he.prototype.Ha,nl=At.XhrIo=he}).apply(typeof Bo<"u"?Bo:typeof self<"u"?self:typeof window<"u"?window:{});var xm="@firebase/firestore",Lm="4.8.0";var Ee=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ee.UNAUTHENTICATED=new Ee(null),Ee.GOOGLE_CREDENTIALS=new Ee("google-credentials-uid"),Ee.FIRST_PARTY=new Ee("first-party-uid"),Ee.MOCK_USER=new Ee("mock-user");var Zr="11.10.0";var Gn=new qt("@firebase/firestore");function yr(){return Gn.logLevel}function O(r,...e){if(Gn.logLevel<=J.DEBUG){let t=e.map(fd);Gn.debug(`Firestore (${Zr}): ${r}`,...t)}}function pe(r,...e){if(Gn.logLevel<=J.ERROR){let t=e.map(fd);Gn.error(`Firestore (${Zr}): ${r}`,...t)}}function nn(r,...e){if(Gn.logLevel<=J.WARN){let t=e.map(fd);Gn.warn(`Firestore (${Zr}): ${r}`,...t)}}function fd(r){if(typeof r=="string")return r;try{return function(t){return JSON.stringify(t)}(r)}catch{return r}}function B(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,Jg(r,n,t)}function Jg(r,e,t){let n=`FIRESTORE (${Zr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw pe(n),new Error(n)}function z(r,e,t,n){let i="Unexpected state";typeof t=="string"?i=t:n=t,r||Jg(e,i,n)}function $(r,e){return r}var k={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},F=class extends je{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var dt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var pl=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},ml=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Ee.UNAUTHENTICATED))}shutdown(){}};var gl=class{constructor(e){this.t=e,this.currentUser=Ee.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){z(this.o===void 0,42304);let n=this.i,i=u=>this.i!==n?(n=this.i,t(u)):Promise.resolve(),s=new dt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new dt,e.enqueueRetryable(()=>i(this.currentUser))};let o=()=>{let u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},c=u=>{O("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(O("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new dt)}},0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.i!==e?(O("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(z(typeof n.accessToken=="string",31837,{l:n}),new pl(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return z(e===null||typeof e=="string",2055,{h:e}),new Ee(e)}},_l=class{constructor(e,t,n){this.P=e,this.T=t,this.I=n,this.type="FirstParty",this.user=Ee.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},yl=class{constructor(e,t,n){this.P=e,this.T=t,this.I=n}getToken(){return Promise.resolve(new _l(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(Ee.FIRST_PARTY))}shutdown(){}invalidateToken(){}},na=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},vl=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ue(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){z(this.o===void 0,3512);let n=s=>{s.error!=null&&O("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let o=s.token!==this.m;return this.m=s.token,O("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>n(s))};let i=s=>{O("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):O("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new na(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(z(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new na(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function ZE(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}function Yg(){return new TextEncoder}var as=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let i=ZE(40);for(let s=0;s<i.length;++s)n.length<20&&i[s]<t&&(n+=e.charAt(i[s]%62))}return n}};function K(r,e){return r<e?-1:r>e?1:0}function wl(r,e){let t=0;for(;t<r.length&&t<e.length;){let n=r.codePointAt(t),i=e.codePointAt(t);if(n!==i){if(n<128&&i<128)return K(n,i);{let s=Yg(),o=eT(s.encode(Mm(r,t)),s.encode(Mm(e,t)));return o!==0?o:K(n,i)}}t+=n>65535?2:1}return K(r.length,e.length)}function Mm(r,e){return r.codePointAt(e)>65535?r.substring(e,e+2):r.substring(e,e+1)}function eT(r,e){for(let t=0;t<r.length&&t<e.length;++t)if(r[t]!==e[t])return K(r[t],e[t]);return K(r.length,e.length)}function Pr(r,e,t){return r.length===e.length&&r.every((n,i)=>t(n,e[i]))}function Xg(r){return r+"\0"}var Fm="__name__",ra=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&B(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&B(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let i=0;i<n;i++){let s=r.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return K(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),i=r.isNumericId(t);return n&&!i?-1:!n&&i?1:n&&i?r.extractNumericId(e).compare(r.extractNumericId(t)):wl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return bt.fromString(e.substring(4,e.length-2))}},ne=class r extends ra{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new F(k.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(i=>i.length>0))}return new r(t)}static emptyPath(){return new r([])}},tT=/^[_a-zA-Z][_a-zA-Z0-9]*$/,we=class r extends ra{construct(e,t,n){return new r(e,t,n)}static isValidIdentifier(e){return tT.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),r.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Fm}static keyField(){return new r([Fm])}static fromServerFormat(e){let t=[],n="",i=0,s=()=>{if(n.length===0)throw new F(k.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},o=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new F(k.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new F(k.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,i+=2}else c==="`"?(o=!o,i++):c!=="."||o?(n+=c,i++):(s(),i++)}if(s(),o)throw new F(k.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new r(t)}static emptyPath(){return new r([])}};var U=class r{constructor(e){this.path=e}static fromPath(e){return new r(ne.fromString(e))}static fromName(e){return new r(ne.fromString(e).popFirst(5))}static empty(){return new r(ne.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ne.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ne.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new ne(e.slice()))}};function pd(r,e,t){if(!t)throw new F(k.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function nT(r,e,t,n){if(e===!0&&n===!0)throw new F(k.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Um(r){if(!U.isDocumentKey(r))throw new F(k.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function qm(r){if(U.isDocumentKey(r))throw new F(k.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Zg(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function md(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=function(n){return n.constructor?n.constructor.name:null}(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":B(12329,{type:typeof r})}function Rt(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new F(k.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=md(r);throw new F(k.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function ye(r,e){let t={typeString:r};return e&&(t.value=e),t}function Rs(r,e){if(!Zg(r))throw new F(k.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let i=e[n].typeString,s="value"in e[n]?{value:e[n].value}:void 0;if(!(n in r)){t=`JSON missing required field: '${n}'`;break}let o=r[n];if(i&&typeof o!==i){t=`JSON field '${n}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){t=`Expected '${n}' field to equal '${s.value}'`;break}}if(t)throw new F(k.INVALID_ARGUMENT,t);return!0}var Bm=-62135596800,jm=1e6,le=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*jm);return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new F(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new F(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Bm)throw new F(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new F(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/jm}_compareTo(e){return this.seconds===e.seconds?K(this.nanoseconds,e.nanoseconds):K(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Rs(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Bm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};le._jsonSchemaVersion="firestore/timestamp/1.0",le._jsonSchema={type:ye("string",le._jsonSchemaVersion),seconds:ye("number"),nanoseconds:ye("number")};var W=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new le(0,0))}static max(){return new r(new le(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var Cr=-1,kr=class{constructor(e,t,n,i){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=i}};function Il(r){return r.fields.find(e=>e.kind===2)}function Dn(r){return r.fields.filter(e=>e.kind!==2)}kr.UNKNOWN_ID=-1;var br=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var cs=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,Qe.min())}};function e_(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,i=W.fromTimestamp(n===1e9?new le(t+1,0):new le(t,n));return new Qe(i,U.empty(),e)}function t_(r){return new Qe(r.readTime,r.key,Cr)}var Qe=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(W.min(),U.empty(),Cr)}static max(){return new r(W.max(),U.empty(),Cr)}};function gd(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=U.comparator(r.documentKey,e.documentKey),t!==0?t:K(r.largestBatchId,e.largestBatchId))}var n_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",ia=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function pn(r){if(r.code!==k.FAILED_PRECONDITION||r.message!==n_)throw r;O("LocalStore","Unexpectedly lost primary lease")}var S=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&B(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(n,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(n,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let i=0,s=0,o=!1;e.forEach(c=>{++i,c.next(()=>{++s,o&&s===i&&t()},u=>n(u))}),o=!0,s===i&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(i=>i?r.resolve(i):n());return t}static forEach(e,t){let n=[];return e.forEach((i,s)=>{n.push(t.call(this,i,s))}),this.waitFor(n)}static mapArray(e,t){return new r((n,i)=>{let s=e.length,o=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next(f=>{o[h]=f,++c,c===s&&n(o)},f=>i(f))}})}static doWhile(e,t){return new r((n,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):n()};s()})}};var $e="SimpleDb",sa=class r{static open(e,t,n,i){try{return new r(t,e.transaction(i,n))}catch(s){throw new qn(t,s)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new dt,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new qn(e,t.error)):this.S.resolve()},this.transaction.onerror=n=>{let i=_d(n.target.error);this.S.reject(new qn(e,i))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(O($e,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}v(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Tl(t)}},Dr=class r{static delete(e){return O($e,"Removing database:",e),On(Jc().indexedDB.deleteDatabase(e)).toPromise()}static C(){if(!no())return!1;if(r.F())return!0;let e=fe(),t=r.M(e),n=0<t&&t<10,i=r_(e),s=0<i&&i<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||s)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.O)==="YES"}static N(e,t){return e.store(t)}static M(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.B=n,this.L=null,r.M(fe())===12.2&&pe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async k(e){return this.db||(O($e,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let i=indexedDB.open(this.name,this.version);i.onsuccess=s=>{let o=s.target.result;t(o)},i.onblocked=()=>{n(new qn(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},i.onerror=s=>{let o=s.target.error;o.name==="VersionError"?n(new F(k.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?n(new F(k.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):n(new qn(e,o))},i.onupgradeneeded=s=>{O($e,'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);let o=s.target.result;if(this.L!==null&&this.L!==s.oldVersion)throw new Error(`refusing to open IndexedDB database due to potential corruption of the IndexedDB database data; this corruption could be caused by clicking the "clear site data" button in a web browser; try reloading the web page to re-initialize the IndexedDB database: lastClosedDbVersion=${this.L}, event.oldVersion=${s.oldVersion}, event.newVersion=${s.newVersion}, db.version=${o.version}`);this.B.q(o,i.transaction,s.oldVersion,this.version).next(()=>{O($e,"Database upgrade to version "+this.version+" complete")})}}),this.db.addEventListener("close",t=>{let n=t.target;this.L=n.version},{passive:!0})),this.db.addEventListener("versionchange",t=>{var n;t.newVersion===null&&(nn('Received "versionchange" event with newVersion===null; notifying the registered DatabaseDeletedListener, if any'),(n=this.databaseDeletedListener)===null||n===void 0||n.call(this))},{passive:!0}),this.db}setDatabaseDeletedListener(e){if(this.databaseDeletedListener)throw new Error("setDatabaseDeletedListener() may only be called once, and it has already been called");this.databaseDeletedListener=e}async runTransaction(e,t,n,i){let s=t==="readonly",o=0;for(;;){++o;try{this.db=await this.k(e);let c=sa.open(this.db,e,s?"readonly":"readwrite",n),u=i(c).next(h=>(c.v(),h)).catch(h=>(c.abort(h),S.reject(h))).toPromise();return u.catch(()=>{}),await c.D,u}catch(c){let u=c,h=u.name!=="FirebaseError"&&o<3;if(O($e,"Transaction failed with error:",u.message,"Retrying:",h),this.close(),!h)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}};function r_(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var El=class{constructor(e){this.$=e,this.U=!1,this.K=null}get isDone(){return this.U}get W(){return this.K}set cursor(e){this.$=e}done(){this.U=!0}G(e){this.K=e}delete(){return On(this.$.delete())}},qn=class extends F{constructor(e,t){super(k.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function mn(r){return r.name==="IndexedDbTransactionError"}var Tl=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(O($e,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(O($e,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),On(n)}add(e){return O($e,"ADD",this.store.name,e,e),On(this.store.add(e))}get(e){return On(this.store.get(e)).next(t=>(t===void 0&&(t=null),O($e,"GET",this.store.name,e,t),t))}delete(e){return O($e,"DELETE",this.store.name,e),On(this.store.delete(e))}count(){return O($e,"COUNT",this.store.name),On(this.store.count())}j(e,t){let n=this.options(e,t),i=n.index?this.store.index(n.index):this.store;if(typeof i.getAll=="function"){let s=i.getAll(n.range);return new S((o,c)=>{s.onerror=u=>{c(u.target.error)},s.onsuccess=u=>{o(u.target.result)}})}{let s=this.cursor(n),o=[];return this.J(s,(c,u)=>{o.push(u)}).next(()=>o)}}H(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new S((i,s)=>{n.onerror=o=>{s(o.target.error)},n.onsuccess=o=>{i(o.target.result)}})}Y(e,t){O($e,"DELETE ALL",this.store.name);let n=this.options(e,t);n.Z=!1;let i=this.cursor(n);return this.J(i,(s,o,c)=>c.delete())}X(e,t){let n;t?n=e:(n={},t=e);let i=this.cursor(n);return this.J(i,t)}ee(e){let t=this.cursor({});return new S((n,i)=>{t.onerror=s=>{let o=_d(s.target.error);i(o)},t.onsuccess=s=>{let o=s.target.result;o?e(o.primaryKey,o.value).next(c=>{c?o.continue():n()}):n()}})}J(e,t){let n=[];return new S((i,s)=>{e.onerror=o=>{s(o.target.error)},e.onsuccess=o=>{let c=o.target.result;if(!c)return void i();let u=new El(c),h=t(c.primaryKey,c.value,u);if(h instanceof S){let f=h.catch(p=>(u.done(),S.reject(p)));n.push(f)}u.isDone?i():u.W===null?c.continue():c.continue(u.W)}}).next(()=>S.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e.Z?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function On(r){return new S((e,t)=>{r.onsuccess=n=>{let i=n.target.result;e(i)},r.onerror=n=>{let i=_d(n.target.error);t(i)}})}var $m=!1;function _d(r){let e=Dr.M(fe());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new F("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return $m||($m=!0,setTimeout(()=>{throw n},0)),n}}return r}var Xi="IndexBackfiller",bl=class{constructor(e,t){this.asyncQueue=e,this.te=t,this.task=null}start(){this.ne(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}ne(e){O(Xi,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.te.re();O(Xi,`Documents written: ${t}`)}catch(t){mn(t)?O(Xi,"Ignoring IndexedDB error during index backfill: ",t):await pn(t)}await this.ne(6e4)})}},Al=class{constructor(e,t){this.localStore=e,this.persistence=t}async re(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.ie(t,e))}ie(e,t){let n=new Set,i=t,s=!0;return S.doWhile(()=>s===!0&&i>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!n.has(o))return O(Xi,`Processing collection: ${o}`),this.se(e,o,i).next(c=>{i-=c,n.add(o)});s=!1})).next(()=>t-i)}se(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(i=>this.localStore.localDocuments.getNextDocuments(e,t,i,n).next(s=>{let o=s.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this.oe(i,s)).next(c=>(O(Xi,`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c))).next(()=>o.size)}))}oe(e,t){let n=e;return t.changes.forEach((i,s)=>{let o=t_(s);gd(o,n)>0&&(n=o)}),new Qe(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};var Ne=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this._e(n),this.ae=n=>t.writeSequenceNumber(n))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};Ne.ue=-1;var Bn=-1;function nc(r){return r==null}function us(r){return r===0&&1/r==-1/0}function i_(r){return typeof r=="number"&&Number.isInteger(r)&&!us(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}var oa="";function Oe(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=zm(e)),e=rT(r.get(t),e);return zm(e)}function rT(r,e){let t=e,n=r.length;for(let i=0;i<n;i++){let s=r.charAt(i);switch(s){case"\0":t+="";break;case oa:t+="";break;default:t+=s}}return t}function zm(r){return r+oa+""}function lt(r){let e=r.length;if(z(e>=2,64408,{path:r}),e===2)return z(r.charAt(0)===oa&&r.charAt(1)==="",56145,{path:r}),ne.emptyPath();let t=e-2,n=[],i="";for(let s=0;s<e;){let o=r.indexOf(oa,s);switch((o<0||o>t)&&B(50515,{path:r}),r.charAt(o+1)){case"":let c=r.substring(s,o),u;i.length===0?u=c:(i+=c,u=i,i=""),n.push(u);break;case"":i+=r.substring(s,o),i+="\0";break;case"":i+=r.substring(s,o+1);break;default:B(61167,{path:r})}s=o+2}return new ne(n)}var Nn="remoteDocuments",Ps="owner",dr="owner",ls="mutationQueues",iT="userId",et="mutations",Gm="batchId",Mn="userMutationsIndex",Wm=["userId","batchId"];function Ho(r,e){return[r,Oe(e)]}function s_(r,e,t){return[r,Oe(e),t]}var sT={},Nr="documentMutations",aa="remoteDocumentsV14",oT=["prefixPath","collectionGroup","readTime","documentId"],Qo="documentKeyIndex",aT=["prefixPath","collectionGroup","documentId"],o_="collectionGroupIndex",cT=["collectionGroup","readTime","prefixPath","documentId"],hs="remoteDocumentGlobal",Sl="remoteDocumentGlobalKey",Or="targets",a_="queryTargetsIndex",uT=["canonicalId","targetId"],Vr="targetDocuments",lT=["targetId","path"],yd="documentTargetsIndex",hT=["path","targetId"],ca="targetGlobalKey",jn="targetGlobal",ds="collectionParents",dT=["collectionId","parent"],xr="clientMetadata",fT="clientId",rc="bundles",pT="bundleId",ic="namedQueries",mT="name",vd="indexConfiguration",gT="indexId",Rl="collectionGroupIndex",_T="collectionGroup",Zi="indexState",yT=["indexId","uid"],c_="sequenceNumberIndex",vT=["uid","sequenceNumber"],es="indexEntries",wT=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],u_="documentKeyIndex",IT=["indexId","uid","orderedDocumentKey"],sc="documentOverlays",ET=["userId","collectionPath","documentId"],Pl="collectionPathOverlayIndex",TT=["userId","collectionPath","largestBatchId"],l_="collectionGroupOverlayIndex",bT=["userId","collectionGroup","largestBatchId"],wd="globals",AT="name",h_=[ls,et,Nr,Nn,Or,Ps,jn,Vr,xr,hs,ds,rc,ic],ST=[...h_,sc],d_=[ls,et,Nr,aa,Or,Ps,jn,Vr,xr,hs,ds,rc,ic,sc],f_=d_,Id=[...f_,vd,Zi,es],RT=Id,p_=[...Id,wd],PT=p_;var fs=class extends ia{constructor(e,t){super(),this.ce=e,this.currentSequenceNumber=t}};function Ie(r,e){let t=$(r);return Dr.N(t.ce,e)}function Km(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function gn(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function m_(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}var ae=class r{constructor(e,t){this.comparator=e,this.root=t||ft.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,ft.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ft.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let i=this.comparator(e,n.key);if(i===0)return t+n.left.size;i<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Tr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Tr(this.root,e,this.comparator,!1)}getReverseIterator(){return new Tr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Tr(this.root,e,this.comparator,!0)}},Tr=class{constructor(e,t,n,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?n(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},ft=class r{constructor(e,t,n,i,s){this.key=e,this.value=t,this.color=n??r.RED,this.left=i??r.EMPTY,this.right=s??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,i,s){return new r(e??this.key,t??this.value,n??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let i=this,s=n(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,n),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,n)),i.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return r.EMPTY;n=i.right.min(),i=i.copy(n.key,n.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw B(43730,{key:this.key,value:this.value});if(this.right.isRed())throw B(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw B(27949);return e+(this.isRed()?0:1)}};ft.EMPTY=null,ft.RED=!0,ft.BLACK=!1;ft.EMPTY=new class{constructor(){this.size=0}get key(){throw B(57766)}get value(){throw B(16141)}get color(){throw B(16727)}get left(){throw B(29726)}get right(){throw B(36894)}copy(e,t,n,i,s){return this}insert(e,t,n){return new ft(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ie=class r{constructor(e){this.comparator=e,this.data=new ae(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let i=n.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new ua(this.data.getIterator())}getIteratorFrom(e){return new ua(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=n.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},ua=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function fr(r){return r.hasNext()?r.getNext():void 0}var ze=class r{constructor(e){this.fields=e,e.sort(we.comparator)}static empty(){return new r([])}unionWith(e){let t=new ie(we.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Pr(this.fields,e.fields,(t,n)=>t.isEqual(n))}};var la=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var ve=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new la("Invalid base64 string: "+s):s}}(e);return new r(t)}static fromUint8Array(e){let t=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return K(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ve.EMPTY_BYTE_STRING=new ve("");var CT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Pt(r){if(z(!!r,39018),typeof r=="string"){let e=0,t=CT.exec(r);if(z(!!t,46558,{timestamp:r}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:ue(r.seconds),nanos:ue(r.nanos)}}function ue(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Ct(r){return typeof r=="string"?ve.fromBase64String(r):ve.fromUint8Array(r)}var g_="server_timestamp",__="__type__",y_="__previous_value__",v_="__local_write_time__";function Ed(r){var e,t;return((t=(((e=r?.mapValue)===null||e===void 0?void 0:e.fields)||{})[__])===null||t===void 0?void 0:t.stringValue)===g_}function oc(r){let e=r.mapValue.fields[y_];return Ed(e)?oc(e):e}function ps(r){let e=Pt(r.mapValue.fields[v_].timestampValue);return new le(e.seconds,e.nanos)}var Cl=class{constructor(e,t,n,i,s,o,c,u,h,f){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=f}},ha="(default)",Lr=class r{constructor(e,t){this.projectId=e,this.database=t||ha}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===ha}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};var Td="__type__",w_="__max__",Yt={mapValue:{fields:{__type__:{stringValue:w_}}}},bd="__vector__",Mr="value",Jo={nullValue:"NULL_VALUE"};function rn(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Ed(r)?4:I_(r)?9007199254740991:ac(r)?10:11:B(28295,{value:r})}function pt(r,e){if(r===e)return!0;let t=rn(r);if(t!==rn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return ps(r).isEqual(ps(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let o=Pt(i.timestampValue),c=Pt(s.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(r,e);case 5:return r.stringValue===e.stringValue;case 6:return function(i,s){return Ct(i.bytesValue).isEqual(Ct(s.bytesValue))}(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return function(i,s){return ue(i.geoPointValue.latitude)===ue(s.geoPointValue.latitude)&&ue(i.geoPointValue.longitude)===ue(s.geoPointValue.longitude)}(r,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return ue(i.integerValue)===ue(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let o=ue(i.doubleValue),c=ue(s.doubleValue);return o===c?us(o)===us(c):isNaN(o)&&isNaN(c)}return!1}(r,e);case 9:return Pr(r.arrayValue.values||[],e.arrayValue.values||[],pt);case 10:case 11:return function(i,s){let o=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Km(o)!==Km(c))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!pt(o[u],c[u])))return!1;return!0}(r,e);default:return B(52216,{left:r})}}function ms(r,e){return(r.values||[]).find(t=>pt(t,e))!==void 0}function sn(r,e){if(r===e)return 0;let t=rn(r),n=rn(e);if(t!==n)return K(t,n);switch(t){case 0:case 9007199254740991:return 0;case 1:return K(r.booleanValue,e.booleanValue);case 2:return function(s,o){let c=ue(s.integerValue||s.doubleValue),u=ue(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(r,e);case 3:return Hm(r.timestampValue,e.timestampValue);case 4:return Hm(ps(r),ps(e));case 5:return wl(r.stringValue,e.stringValue);case 6:return function(s,o){let c=Ct(s),u=Ct(o);return c.compareTo(u)}(r.bytesValue,e.bytesValue);case 7:return function(s,o){let c=s.split("/"),u=o.split("/");for(let h=0;h<c.length&&h<u.length;h++){let f=K(c[h],u[h]);if(f!==0)return f}return K(c.length,u.length)}(r.referenceValue,e.referenceValue);case 8:return function(s,o){let c=K(ue(s.latitude),ue(o.latitude));return c!==0?c:K(ue(s.longitude),ue(o.longitude))}(r.geoPointValue,e.geoPointValue);case 9:return Qm(r.arrayValue,e.arrayValue);case 10:return function(s,o){var c,u,h,f;let p=s.fields||{},g=o.fields||{},b=(c=p[Mr])===null||c===void 0?void 0:c.arrayValue,C=(u=g[Mr])===null||u===void 0?void 0:u.arrayValue,V=K(((h=b?.values)===null||h===void 0?void 0:h.length)||0,((f=C?.values)===null||f===void 0?void 0:f.length)||0);return V!==0?V:Qm(b,C)}(r.mapValue,e.mapValue);case 11:return function(s,o){if(s===Yt.mapValue&&o===Yt.mapValue)return 0;if(s===Yt.mapValue)return 1;if(o===Yt.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=o.fields||{},f=Object.keys(h);u.sort(),f.sort();for(let p=0;p<u.length&&p<f.length;++p){let g=wl(u[p],f[p]);if(g!==0)return g;let b=sn(c[u[p]],h[f[p]]);if(b!==0)return b}return K(u.length,f.length)}(r.mapValue,e.mapValue);default:throw B(23264,{le:t})}}function Hm(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return K(r,e);let t=Pt(r),n=Pt(e),i=K(t.seconds,n.seconds);return i!==0?i:K(t.nanos,n.nanos)}function Qm(r,e){let t=r.values||[],n=e.values||[];for(let i=0;i<t.length&&i<n.length;++i){let s=sn(t[i],n[i]);if(s)return s}return K(t.length,n.length)}function Fr(r){return kl(r)}function kl(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?function(t){let n=Pt(t);return`time(${n.seconds},${n.nanos})`}(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?function(t){return Ct(t).toBase64()}(r.bytesValue):"referenceValue"in r?function(t){return U.fromName(t).toString()}(r.referenceValue):"geoPointValue"in r?function(t){return`geo(${t.latitude},${t.longitude})`}(r.geoPointValue):"arrayValue"in r?function(t){let n="[",i=!0;for(let s of t.values||[])i?i=!1:n+=",",n+=kl(s);return n+"]"}(r.arrayValue):"mapValue"in r?function(t){let n=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let o of n)s?s=!1:i+=",",i+=`${o}:${kl(t.fields[o])}`;return i+"}"}(r.mapValue):B(61005,{value:r})}function Yo(r){switch(rn(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=oc(r);return e?16+Yo(e):16;case 5:return 2*r.stringValue.length;case 6:return Ct(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return function(n){return(n.values||[]).reduce((i,s)=>i+Yo(s),0)}(r.arrayValue);case 10:case 11:return function(n){let i=0;return gn(n.fields,(s,o)=>{i+=s.length+Yo(o)}),i}(r.mapValue);default:throw B(13486,{value:r})}}function Ad(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Dl(r){return!!r&&"integerValue"in r}function gs(r){return!!r&&"arrayValue"in r}function Jm(r){return!!r&&"nullValue"in r}function Ym(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function Xo(r){return!!r&&"mapValue"in r}function ac(r){var e,t;return((t=(((e=r?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Td])===null||t===void 0?void 0:t.stringValue)===bd}function ts(r){if(r.geoPointValue)return{geoPointValue:Object.assign({},r.geoPointValue)};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:Object.assign({},r.timestampValue)};if(r.mapValue){let e={mapValue:{fields:{}}};return gn(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=ts(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ts(r.arrayValue.values[t]);return e}return Object.assign({},r)}function I_(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===w_}var E_={mapValue:{fields:{[Td]:{stringValue:bd},[Mr]:{arrayValue:{}}}}};function kT(r){return"nullValue"in r?Jo:"booleanValue"in r?{booleanValue:!1}:"integerValue"in r||"doubleValue"in r?{doubleValue:NaN}:"timestampValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in r?{stringValue:""}:"bytesValue"in r?{bytesValue:""}:"referenceValue"in r?Ad(Lr.empty(),U.empty()):"geoPointValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in r?{arrayValue:{}}:"mapValue"in r?ac(r)?E_:{mapValue:{}}:B(35942,{value:r})}function DT(r){return"nullValue"in r?{booleanValue:!1}:"booleanValue"in r?{doubleValue:NaN}:"integerValue"in r||"doubleValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in r?{stringValue:""}:"stringValue"in r?{bytesValue:""}:"bytesValue"in r?Ad(Lr.empty(),U.empty()):"referenceValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in r?{arrayValue:{}}:"arrayValue"in r?E_:"mapValue"in r?ac(r)?{mapValue:{}}:Yt:B(61959,{value:r})}function Xm(r,e){let t=sn(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function Zm(r,e){let t=sn(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}var Le=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Xo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ts(t)}setAll(e){let t=we.emptyPath(),n={},i=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,n,i),n={},i=[],t=c.popLast()}o?n[c.lastSegment()]=ts(o):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,n,i)}delete(e){let t=this.field(e.popLast());Xo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return pt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let i=t.mapValue.fields[e.get(n)];Xo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,n){gn(t,(i,s)=>e[i]=s);for(let i of n)delete e[i]}clone(){return new r(ts(this.value))}};function T_(r){let e=[];return gn(r.fields,(t,n)=>{let i=new we([t]);if(Xo(n)){let s=T_(n.mapValue).fields;if(s.length===0)e.push(i);else for(let o of s)e.push(i.child(o))}else e.push(i)}),new ze(e)}var Ae=class r{constructor(e,t,n,i,s,o,c){this.key=e,this.documentType=t,this.version=n,this.readTime=i,this.createTime=s,this.data=o,this.documentState=c}static newInvalidDocument(e){return new r(e,0,W.min(),W.min(),W.min(),Le.empty(),0)}static newFoundDocument(e,t,n,i){return new r(e,1,t,W.min(),n,i,0)}static newNoDocument(e,t){return new r(e,2,t,W.min(),W.min(),Le.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,W.min(),W.min(),Le.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(W.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Le.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Le.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=W.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var on=class{constructor(e,t){this.position=e,this.inclusive=t}};function eg(r,e,t){let n=0;for(let i=0;i<r.position.length;i++){let s=e[i],o=r.position[i];if(s.field.isKeyField()?n=U.comparator(U.fromName(o.referenceValue),t.key):n=sn(o,t.data.field(s.field)),s.dir==="desc"&&(n*=-1),n!==0)break}return n}function tg(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!pt(r.position[t],e.position[t]))return!1;return!0}var Ur=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function NT(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}var da=class{},Z=class r extends da{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new Vl(e,t,n):t==="array-contains"?new Ml(e,n):t==="in"?new fa(e,n):t==="not-in"?new Fl(e,n):t==="array-contains-any"?new Ul(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new xl(e,n):new Ll(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(sn(t,this.value)):t!==null&&rn(this.value)===rn(t)&&this.matchesComparison(sn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return B(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},re=class r extends da{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new r(e,t)}matches(e){return qr(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function qr(r){return r.op==="and"}function Nl(r){return r.op==="or"}function Sd(r){return b_(r)&&qr(r)}function b_(r){for(let e of r.filters)if(e instanceof re)return!1;return!0}function Ol(r){if(r instanceof Z)return r.field.canonicalString()+r.op.toString()+Fr(r.value);if(Sd(r))return r.filters.map(e=>Ol(e)).join(",");{let e=r.filters.map(t=>Ol(t)).join(",");return`${r.op}(${e})`}}function A_(r,e){return r instanceof Z?function(n,i){return i instanceof Z&&n.op===i.op&&n.field.isEqual(i.field)&&pt(n.value,i.value)}(r,e):r instanceof re?function(n,i){return i instanceof re&&n.op===i.op&&n.filters.length===i.filters.length?n.filters.reduce((s,o,c)=>s&&A_(o,i.filters[c]),!0):!1}(r,e):void B(19439)}function S_(r,e){let t=r.filters.concat(e);return re.create(t,r.op)}function R_(r){return r instanceof Z?function(t){return`${t.field.canonicalString()} ${t.op} ${Fr(t.value)}`}(r):r instanceof re?function(t){return t.op.toString()+" {"+t.getFilters().map(R_).join(" ,")+"}"}(r):"Filter"}var Vl=class extends Z{constructor(e,t,n){super(e,t,n),this.key=U.fromName(n.referenceValue)}matches(e){let t=U.comparator(e.key,this.key);return this.matchesComparison(t)}},xl=class extends Z{constructor(e,t){super(e,"in",t),this.keys=P_("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Ll=class extends Z{constructor(e,t){super(e,"not-in",t),this.keys=P_("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function P_(r,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(n=>U.fromName(n.referenceValue))}var Ml=class extends Z{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return gs(t)&&ms(t.arrayValue,this.value)}},fa=class extends Z{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&ms(this.value.arrayValue,t)}},Fl=class extends Z{constructor(e,t){super(e,"not-in",t)}matches(e){if(ms(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!ms(this.value.arrayValue,t)}},Ul=class extends Z{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!gs(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>ms(this.value.arrayValue,n))}};var ql=class{constructor(e,t=null,n=[],i=[],s=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=i,this.limit=s,this.startAt=o,this.endAt=c,this.Pe=null}};function Bl(r,e=null,t=[],n=[],i=null,s=null,o=null){return new ql(r,e,t,n,i,s,o)}function Wn(r){let e=$(r);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>Ol(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>function(s){return s.field.canonicalString()+s.dir}(n)).join(","),nc(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Fr(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Fr(n)).join(",")),e.Pe=t}return e.Pe}function Cs(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!NT(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!A_(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!tg(r.startAt,e.startAt)&&tg(r.endAt,e.endAt)}function pa(r){return U.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function ma(r,e){return r.filters.filter(t=>t instanceof Z&&t.field.isEqual(e))}function ng(r,e,t){let n=Jo,i=!0;for(let s of ma(r,e)){let o=Jo,c=!0;switch(s.op){case"<":case"<=":o=kT(s.value);break;case"==":case"in":case">=":o=s.value;break;case">":o=s.value,c=!1;break;case"!=":case"not-in":o=Jo}Xm({value:n,inclusive:i},{value:o,inclusive:c})<0&&(n=o,i=c)}if(t!==null){for(let s=0;s<r.orderBy.length;++s)if(r.orderBy[s].field.isEqual(e)){let o=t.position[s];Xm({value:n,inclusive:i},{value:o,inclusive:t.inclusive})<0&&(n=o,i=t.inclusive);break}}return{value:n,inclusive:i}}function rg(r,e,t){let n=Yt,i=!0;for(let s of ma(r,e)){let o=Yt,c=!0;switch(s.op){case">=":case">":o=DT(s.value),c=!1;break;case"==":case"in":case"<=":o=s.value;break;case"<":o=s.value,c=!1;break;case"!=":case"not-in":o=Yt}Zm({value:n,inclusive:i},{value:o,inclusive:c})>0&&(n=o,i=c)}if(t!==null){for(let s=0;s<r.orderBy.length;++s)if(r.orderBy[s].field.isEqual(e)){let o=t.position[s];Zm({value:n,inclusive:i},{value:o,inclusive:t.inclusive})>0&&(n=o,i=t.inclusive);break}}return{value:n,inclusive:i}}var Kn=class{constructor(e,t=null,n=[],i=[],s=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=i,this.limit=s,this.limitType=o,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function C_(r,e,t,n,i,s,o,c){return new Kn(r,e,t,n,i,s,o,c)}function cc(r){return new Kn(r)}function ig(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function OT(r){return r.collectionGroup!==null}function ns(r){let e=$(r);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new ie(we.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new Ur(s,n))}),t.has(we.keyField().canonicalString())||e.Te.push(new Ur(we.keyField(),n))}return e.Te}function Ke(r){let e=$(r);return e.Ie||(e.Ie=VT(e,ns(r))),e.Ie}function VT(r,e){if(r.limitType==="F")return Bl(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new Ur(i.field,s)});let t=r.endAt?new on(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new on(r.startAt.position,r.startAt.inclusive):null;return Bl(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function jl(r,e,t){return new Kn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function uc(r,e){return Cs(Ke(r),Ke(e))&&r.limitType===e.limitType}function k_(r){return`${Wn(Ke(r))}|lt:${r.limitType}`}function vr(r){return`Query(target=${function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(i=>R_(i)).join(", ")}]`),nc(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(i=>Fr(i)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(i=>Fr(i)).join(",")),`Target(${n})`}(Ke(r))}; limitType=${r.limitType})`}function ks(r,e){return e.isFoundDocument()&&function(n,i){let s=i.key.path;return n.collectionGroup!==null?i.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(s):U.isDocumentKey(n.path)?n.path.isEqual(s):n.path.isImmediateParentOf(s)}(r,e)&&function(n,i){for(let s of ns(n))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(r,e)&&function(n,i){for(let s of n.filters)if(!s.matches(i))return!1;return!0}(r,e)&&function(n,i){return!(n.startAt&&!function(o,c,u){let h=eg(o,c,u);return o.inclusive?h<=0:h<0}(n.startAt,ns(n),i)||n.endAt&&!function(o,c,u){let h=eg(o,c,u);return o.inclusive?h>=0:h>0}(n.endAt,ns(n),i))}(r,e)}function D_(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function N_(r){return(e,t)=>{let n=!1;for(let i of ns(r)){let s=xT(i,e,t);if(s!==0)return s;n=n||i.field.isKeyField()}return 0}}function xT(r,e,t){let n=r.field.isKeyField()?U.comparator(e.key,t.key):function(s,o,c){let u=o.data.field(s),h=c.data.field(s);return u!==null&&h!==null?sn(u,h):B(42886)}(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return B(19790,{direction:r.dir})}}var tt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[i,s]of n)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),i=this.inner[n];if(i===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let i=0;i<n.length;i++)if(this.equalsFn(n[i][0],e))return n.length===1?delete this.inner[t]:n.splice(i,1),this.innerSize--,!0;return!1}forEach(e){gn(this.inner,(t,n)=>{for(let[i,s]of n)e(i,s)})}isEmpty(){return m_(this.inner)}size(){return this.innerSize}};var LT=new ae(U.comparator);function Ge(){return LT}var O_=new ae(U.comparator);function Ji(...r){let e=O_;for(let t of r)e=e.insert(t.key,t);return e}function V_(r){let e=O_;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function ht(){return rs()}function x_(){return rs()}function rs(){return new tt(r=>r.toString(),(r,e)=>r.isEqual(e))}var MT=new ae(U.comparator),FT=new ie(U.comparator);function Q(...r){let e=FT;for(let t of r)e=e.add(t);return e}var UT=new ie(K);function Rd(){return UT}function Pd(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:us(e)?"-0":e}}function L_(r){return{integerValue:""+r}}function qT(r,e){return i_(e)?L_(e):Pd(r,e)}var Br=class{constructor(){this._=void 0}};function BT(r,e,t){return r instanceof an?function(i,s){let o={fields:{[__]:{stringValue:g_},[v_]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Ed(s)&&(s=oc(s)),s&&(o.fields[y_]=s),{mapValue:o}}(t,e):r instanceof cn?F_(r,e):r instanceof un?U_(r,e):function(i,s){let o=M_(i,s),c=sg(o)+sg(i.Ee);return Dl(o)&&Dl(i.Ee)?L_(c):Pd(i.serializer,c)}(r,e)}function jT(r,e,t){return r instanceof cn?F_(r,e):r instanceof un?U_(r,e):t}function M_(r,e){return r instanceof Hn?function(n){return Dl(n)||function(s){return!!s&&"doubleValue"in s}(n)}(e)?e:{integerValue:0}:null}var an=class extends Br{},cn=class extends Br{constructor(e){super(),this.elements=e}};function F_(r,e){let t=q_(e);for(let n of r.elements)t.some(i=>pt(i,n))||t.push(n);return{arrayValue:{values:t}}}var un=class extends Br{constructor(e){super(),this.elements=e}};function U_(r,e){let t=q_(e);for(let n of r.elements)t=t.filter(i=>!pt(i,n));return{arrayValue:{values:t}}}var Hn=class extends Br{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function sg(r){return ue(r.integerValue||r.doubleValue)}function q_(r){return gs(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}var ga=class{constructor(e,t){this.field=e,this.transform=t}};function $T(r,e){return r.field.isEqual(e.field)&&function(n,i){return n instanceof cn&&i instanceof cn||n instanceof un&&i instanceof un?Pr(n.elements,i.elements,pt):n instanceof Hn&&i instanceof Hn?pt(n.Ee,i.Ee):n instanceof an&&i instanceof an}(r.transform,e.transform)}var $l=class{constructor(e,t){this.version=e,this.transformResults=t}},We=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Zo(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var jr=class{};function B_(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new _s(r.key,We.none()):new ln(r.key,r.data,We.none());{let t=r.data,n=Le.empty(),i=new ie(we.comparator);for(let s of e.fields)if(!i.has(s)){let o=t.field(s);o===null&&s.length>1&&(s=s.popLast(),o=t.field(s)),o===null?n.delete(s):n.set(s,o),i=i.add(s)}return new nt(r.key,n,new ze(i.toArray()),We.none())}}function zT(r,e,t){r instanceof ln?function(i,s,o){let c=i.value.clone(),u=ag(i.fieldTransforms,s,o.transformResults);c.setAll(u),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(r,e,t):r instanceof nt?function(i,s,o){if(!Zo(i.precondition,s))return void s.convertToUnknownDocument(o.version);let c=ag(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(j_(i)),u.setAll(c),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(r,e,t):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function is(r,e,t,n){return r instanceof ln?function(s,o,c,u){if(!Zo(s.precondition,o))return c;let h=s.value.clone(),f=cg(s.fieldTransforms,u,o);return h.setAll(f),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(r,e,t,n):r instanceof nt?function(s,o,c,u){if(!Zo(s.precondition,o))return c;let h=cg(s.fieldTransforms,u,o),f=o.data;return f.setAll(j_(s)),f.setAll(h),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(p=>p.field))}(r,e,t,n):function(s,o,c){return Zo(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(r,e,t)}function GT(r,e){let t=null;for(let n of r.fieldTransforms){let i=e.data.field(n.field),s=M_(n.transform,i||null);s!=null&&(t===null&&(t=Le.empty()),t.set(n.field,s))}return t||null}function og(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!function(n,i){return n===void 0&&i===void 0||!(!n||!i)&&Pr(n,i,(s,o)=>$T(s,o))}(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var ln=class extends jr{constructor(e,t,n,i=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},nt=class extends jr{constructor(e,t,n,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function j_(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function ag(r,e,t){let n=new Map;z(r.length===t.length,32656,{Ae:t.length,Re:r.length});for(let i=0;i<t.length;i++){let s=r[i],o=s.transform,c=e.data.field(s.field);n.set(s.field,jT(o,c,t[i]))}return n}function cg(r,e,t){let n=new Map;for(let i of r){let s=i.transform,o=t.data.field(i.field);n.set(i.field,BT(s,o,e))}return n}var _s=class extends jr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},_a=class extends jr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var ys=class{constructor(e,t,n,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=i}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&zT(s,e,n[i])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=is(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=is(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=x_();return this.mutations.forEach(i=>{let s=e.get(i.key),o=s.overlayedDocument,c=this.applyToLocalView(o,s.mutatedFields);c=t.has(i.key)?null:c;let u=B_(o,c);u!==null&&n.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(W.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Q())}isEqual(e){return this.batchId===e.batchId&&Pr(this.mutations,e.mutations,(t,n)=>og(t,n))&&Pr(this.baseMutations,e.baseMutations,(t,n)=>og(t,n))}},zl=class r{constructor(e,t,n,i){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=i}static from(e,t,n){z(e.mutations.length===n.length,58842,{Ve:e.mutations.length,me:n.length});let i=function(){return MT}(),s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,n[o].version);return new r(e,t,n,i)}};var vs=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Gl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var ge,ee;function WT(r){switch(r){case k.OK:return B(64938);case k.CANCELLED:case k.UNKNOWN:case k.DEADLINE_EXCEEDED:case k.RESOURCE_EXHAUSTED:case k.INTERNAL:case k.UNAVAILABLE:case k.UNAUTHENTICATED:return!1;case k.INVALID_ARGUMENT:case k.NOT_FOUND:case k.ALREADY_EXISTS:case k.PERMISSION_DENIED:case k.FAILED_PRECONDITION:case k.ABORTED:case k.OUT_OF_RANGE:case k.UNIMPLEMENTED:case k.DATA_LOSS:return!0;default:return B(15467,{code:r})}}function $_(r){if(r===void 0)return pe("GRPC error has no .code"),k.UNKNOWN;switch(r){case ge.OK:return k.OK;case ge.CANCELLED:return k.CANCELLED;case ge.UNKNOWN:return k.UNKNOWN;case ge.DEADLINE_EXCEEDED:return k.DEADLINE_EXCEEDED;case ge.RESOURCE_EXHAUSTED:return k.RESOURCE_EXHAUSTED;case ge.INTERNAL:return k.INTERNAL;case ge.UNAVAILABLE:return k.UNAVAILABLE;case ge.UNAUTHENTICATED:return k.UNAUTHENTICATED;case ge.INVALID_ARGUMENT:return k.INVALID_ARGUMENT;case ge.NOT_FOUND:return k.NOT_FOUND;case ge.ALREADY_EXISTS:return k.ALREADY_EXISTS;case ge.PERMISSION_DENIED:return k.PERMISSION_DENIED;case ge.FAILED_PRECONDITION:return k.FAILED_PRECONDITION;case ge.ABORTED:return k.ABORTED;case ge.OUT_OF_RANGE:return k.OUT_OF_RANGE;case ge.UNIMPLEMENTED:return k.UNIMPLEMENTED;case ge.DATA_LOSS:return k.DATA_LOSS;default:return B(39323,{code:r})}}(ee=ge||(ge={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";var ug=null;var KT=new bt([4294967295,4294967295],0);function lg(r){let e=Yg().encode(r),t=new tl;return t.update(e),new Uint8Array(t.digest())}function hg(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new bt([t,n],0),new bt([i,s],0)]}var Wl=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Fn(`Invalid padding: ${t}`);if(n<0)throw new Fn(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Fn(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Fn(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=bt.fromNumber(this.fe)}pe(e,t,n){let i=e.add(t.multiply(bt.fromNumber(n)));return i.compare(KT)===1&&(i=new bt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=lg(e),[n,i]=hg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(n,i,s);if(!this.ye(o))return!1}return!0}static create(e,t,n){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new r(s,i,t);return n.forEach(c=>o.insert(c)),o}insert(e){if(this.fe===0)return;let t=lg(e),[n,i]=hg(t);for(let s=0;s<this.hashCount;s++){let o=this.pe(n,i,s);this.we(o)}}we(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},Fn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var ws=class r{constructor(e,t,n,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let i=new Map;return i.set(e,Is.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(W.min(),i,new ae(K),Ge(),Q())}},Is=class r{constructor(e,t,n,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,Q(),Q(),Q())}};var Ar=class{constructor(e,t,n,i){this.Se=e,this.removedTargetIds=t,this.key=n,this.be=i}},ya=class{constructor(e,t){this.targetId=e,this.De=t}},va=class{constructor(e,t,n=ve.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=i}},wa=class{constructor(){this.ve=0,this.Ce=dg(),this.Fe=ve.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Q(),t=Q(),n=Q();return this.Ce.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:n=n.add(i);break;default:B(38017,{changeType:s})}}),new Is(this.Fe,this.Me,e,t,n)}ke(){this.xe=!1,this.Ce=dg()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,z(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},Kl=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=Ge(),this.je=$o(),this.Je=$o(),this.He=new ae(K)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,t=>{let n=this.tt(t);switch(e.state){case 0:this.nt(t)&&n.Be(e.resumeToken);break;case 1:n.Ue(),n.Oe||n.ke(),n.Be(e.resumeToken);break;case 2:n.Ue(),n.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(n.Ke(),n.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),n.Be(e.resumeToken));break;default:B(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach((n,i)=>{this.nt(i)&&t(i)})}it(e){let t=e.targetId,n=e.De.count,i=this.st(t);if(i){let s=i.target;if(pa(s))if(n===0){let o=new U(s.path);this.Xe(t,o,Ae.newNoDocument(o,W.min()))}else z(n===1,20013,{expectedCount:n});else{let o=this.ot(t);if(o!==n){let c=this._t(e),u=c?this.ut(c,e,o):1;if(u!==0){this.rt(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}ug?.ct(function(f,p,g,b,C){var V,R,x,N,D,G;let M={localCacheCount:f,existenceFilterCount:p.count,databaseId:g.database,projectId:g.projectId},q=p.unchangedNames;return q&&(M.bloomFilter={applied:C===0,hashCount:(V=q?.hashCount)!==null&&V!==void 0?V:0,bitmapLength:(N=(x=(R=q?.bits)===null||R===void 0?void 0:R.bitmap)===null||x===void 0?void 0:x.length)!==null&&N!==void 0?N:0,padding:(G=(D=q?.bits)===null||D===void 0?void 0:D.padding)!==null&&G!==void 0?G:0,mightContain:w=>{var _;return(_=b?.mightContain(w))!==null&&_!==void 0&&_}}),M}(o,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:i=0},hashCount:s=0}=t,o,c;try{o=Ct(n).toUint8Array()}catch(u){if(u instanceof la)return nn("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Wl(o,i,s)}catch(u){return nn(u instanceof Fn?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,n){return t.De.count===n-this.ht(e,t.targetId)?0:2}ht(e,t){let n=this.We.getRemoteKeysForTarget(t),i=0;return n.forEach(s=>{let o=this.We.lt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)}),i}Pt(e){let t=new Map;this.Ge.forEach((s,o)=>{let c=this.st(o);if(c){if(s.current&&pa(c.target)){let u=new U(c.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,Ae.newNoDocument(u,e))}s.Ne&&(t.set(o,s.Le()),s.ke())}});let n=Q();this.Je.forEach((s,o)=>{let c=!0;o.forEachWhile(u=>{let h=this.st(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(n=n.add(s))}),this.ze.forEach((s,o)=>o.setReadTime(e));let i=new ws(e,t,this.He,this.ze,n);return this.ze=Ge(),this.je=$o(),this.Je=$o(),this.He=new ae(K),i}Ze(e,t){if(!this.nt(e))return;let n=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,n),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,n){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),n&&(this.ze=this.ze.insert(t,n))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new wa,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new ie(K),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new ie(K),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||O("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new wa),this.We.getRemoteKeysForTarget(e).forEach(t=>{this.Xe(e,t,null)})}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function $o(){return new ae(U.comparator)}function dg(){return new ae(U.comparator)}var HT={asc:"ASCENDING",desc:"DESCENDING"},QT={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},JT={and:"AND",or:"OR"},Hl=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Ql(r,e){return r.useProto3Json||nc(e)?e:{value:e}}function $r(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function z_(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function YT(r,e){return $r(r,e.toTimestamp())}function Me(r){return z(!!r,49232),W.fromTimestamp(function(t){let n=Pt(t);return new le(n.seconds,n.nanos)}(r))}function Cd(r,e){return Jl(r,e).canonicalString()}function Jl(r,e){let t=function(i){return new ne(["projects",i.projectId,"databases",i.database])}(r).child("documents");return e===void 0?t:t.child(e)}function G_(r){let e=ne.fromString(r);return z(ey(e),10190,{key:e.toString()}),e}function Ia(r,e){return Cd(r.databaseId,e.path)}function $n(r,e){let t=G_(e);if(t.get(1)!==r.databaseId.projectId)throw new F(k.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new F(k.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new U(H_(t))}function W_(r,e){return Cd(r.databaseId,e)}function K_(r){let e=G_(r);return e.length===4?ne.emptyPath():H_(e)}function Yl(r){return new ne(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function H_(r){return z(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function fg(r,e,t){return{name:Ia(r,e),fields:t.value.mapValue.fields}}function XT(r,e,t){let n=$n(r,e.name),i=Me(e.updateTime),s=e.createTime?Me(e.createTime):W.min(),o=new Le({mapValue:{fields:e.fields}}),c=Ae.newFoundDocument(n,i,s,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function ZT(r,e){let t;if("targetChange"in e){e.targetChange;let n=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:B(39313,{state:h})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(h,f){return h.useProto3Json?(z(f===void 0||typeof f=="string",58123),ve.fromBase64String(f||"")):(z(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),ve.fromUint8Array(f||new Uint8Array))}(r,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){let f=h.code===void 0?k.UNKNOWN:$_(h.code);return new F(f,h.message||"")}(o);t=new va(n,i,s,c||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let i=$n(r,n.document.name),s=Me(n.document.updateTime),o=n.document.createTime?Me(n.document.createTime):W.min(),c=new Le({mapValue:{fields:n.document.fields}}),u=Ae.newFoundDocument(i,s,o,c),h=n.targetIds||[],f=n.removedTargetIds||[];t=new Ar(h,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let i=$n(r,n.document),s=n.readTime?Me(n.readTime):W.min(),o=Ae.newNoDocument(i,s),c=n.removedTargetIds||[];t=new Ar([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let i=$n(r,n.document),s=n.removedTargetIds||[];t=new Ar([],s,i,null)}else{if(!("filter"in e))return B(11601,{At:e});{e.filter;let n=e.filter;n.targetId;let{count:i=0,unchangedNames:s}=n,o=new Gl(i,s),c=n.targetId;t=new ya(c,o)}}return t}function Ea(r,e){let t;if(e instanceof ln)t={update:fg(r,e.key,e.value)};else if(e instanceof _s)t={delete:Ia(r,e.key)};else if(e instanceof nt)t={update:fg(r,e.key,e.data),updateMask:sb(e.fieldMask)};else{if(!(e instanceof _a))return B(16599,{Rt:e.type});t={verify:Ia(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>function(s,o){let c=o.transform;if(c instanceof an)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof cn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof un)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Hn)return{fieldPath:o.field.canonicalString(),increment:c.Ee};throw B(20930,{transform:o.transform})}(0,n))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:YT(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:B(27497)}(r,e.precondition)),t}function Xl(r,e){let t=e.currentDocument?function(s){return s.updateTime!==void 0?We.updateTime(Me(s.updateTime)):s.exists!==void 0?We.exists(s.exists):We.none()}(e.currentDocument):We.none(),n=e.updateTransforms?e.updateTransforms.map(i=>function(o,c){let u=null;if("setToServerValue"in c)z(c.setToServerValue==="REQUEST_TIME",16630,{proto:c}),u=new an;else if("appendMissingElements"in c){let f=c.appendMissingElements.values||[];u=new cn(f)}else if("removeAllFromArray"in c){let f=c.removeAllFromArray.values||[];u=new un(f)}else"increment"in c?u=new Hn(o,c.increment):B(16584,{proto:c});let h=we.fromServerFormat(c.fieldPath);return new ga(h,u)}(r,i)):[];if(e.update){e.update.name;let i=$n(r,e.update.name),s=new Le({mapValue:{fields:e.update.fields}});if(e.updateMask){let o=function(u){let h=u.fieldPaths||[];return new ze(h.map(f=>we.fromServerFormat(f)))}(e.updateMask);return new nt(i,s,o,t,n)}return new ln(i,s,t,n)}if(e.delete){let i=$n(r,e.delete);return new _s(i,t)}if(e.verify){let i=$n(r,e.verify);return new _a(i,t)}return B(1463,{proto:e})}function eb(r,e){return r&&r.length>0?(z(e!==void 0,14353),r.map(t=>function(i,s){let o=i.updateTime?Me(i.updateTime):Me(s);return o.isEqual(W.min())&&(o=Me(s)),new $l(o,i.transformResults||[])}(t,e))):[]}function Q_(r,e){return{documents:[W_(r,e.path)]}}function J_(r,e){let t={structuredQuery:{}},n=e.path,i;e.collectionGroup!==null?(i=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=W_(r,i);let s=function(h){if(h.length!==0)return Z_(re.create(h,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let o=function(h){if(h.length!==0)return h.map(f=>function(g){return{field:wr(g.field),direction:nb(g.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=Ql(r,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{Vt:t,parent:i}}function Y_(r){let e=K_(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,i=null;if(n>0){z(n===1,65062);let f=t.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];t.where&&(s=function(p){let g=X_(p);return g instanceof re&&Sd(g)?g.getFilters():[g]}(t.where));let o=[];t.orderBy&&(o=function(p){return p.map(g=>function(C){return new Ur(Ir(C.field),function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(C.direction))}(g))}(t.orderBy));let c=null;t.limit&&(c=function(p){let g;return g=typeof p=="object"?p.value:p,nc(g)?null:g}(t.limit));let u=null;t.startAt&&(u=function(p){let g=!!p.before,b=p.values||[];return new on(b,g)}(t.startAt));let h=null;return t.endAt&&(h=function(p){let g=!p.before,b=p.values||[];return new on(b,g)}(t.endAt)),C_(e,i,o,s,c,"F",u,h)}function tb(r,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return B(28987,{purpose:i})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function X_(r){return r.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Ir(t.unaryFilter.field);return Z.create(n,"==",{doubleValue:NaN});case"IS_NULL":let i=Ir(t.unaryFilter.field);return Z.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=Ir(t.unaryFilter.field);return Z.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=Ir(t.unaryFilter.field);return Z.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return B(61313);default:return B(60726)}}(r):r.fieldFilter!==void 0?function(t){return Z.create(Ir(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return B(58110);default:return B(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(r):r.compositeFilter!==void 0?function(t){return re.create(t.compositeFilter.filters.map(n=>X_(n)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return B(1026)}}(t.compositeFilter.op))}(r):B(30097,{filter:r})}function nb(r){return HT[r]}function rb(r){return QT[r]}function ib(r){return JT[r]}function wr(r){return{fieldPath:r.canonicalString()}}function Ir(r){return we.fromServerFormat(r.fieldPath)}function Z_(r){return r instanceof Z?function(t){if(t.op==="=="){if(Ym(t.value))return{unaryFilter:{field:wr(t.field),op:"IS_NAN"}};if(Jm(t.value))return{unaryFilter:{field:wr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Ym(t.value))return{unaryFilter:{field:wr(t.field),op:"IS_NOT_NAN"}};if(Jm(t.value))return{unaryFilter:{field:wr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:wr(t.field),op:rb(t.op),value:t.value}}}(r):r instanceof re?function(t){let n=t.getFilters().map(i=>Z_(i));return n.length===1?n[0]:{compositeFilter:{op:ib(t.op),filters:n}}}(r):B(54877,{filter:r})}function sb(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function ey(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}var zr=class r{constructor(e,t,n,i,s=W.min(),o=W.min(),c=ve.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var Ta=class{constructor(e){this.gt=e}};function ob(r,e){let t;if(e.document)t=XT(r.gt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=U.fromSegments(e.noDocument.path),i=Jn(e.noDocument.readTime);t=Ae.newNoDocument(n,i),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return B(56709);{let n=U.fromSegments(e.unknownDocument.path),i=Jn(e.unknownDocument.version);t=Ae.newUnknownDocument(n,i)}}return e.readTime&&t.setReadTime(function(i){let s=new le(i[0],i[1]);return W.fromTimestamp(s)}(e.readTime)),t}function pg(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:ba(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=function(s,o){return{name:Ia(s,o.key),fields:o.data.value.mapValue.fields,updateTime:$r(s,o.version.toTimestamp()),createTime:$r(s,o.createTime.toTimestamp())}}(r.gt,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Qn(e.version)};else{if(!e.isUnknownDocument())return B(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:Qn(e.version)}}return n}function ba(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Qn(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Jn(r){let e=new le(r.seconds,r.nanoseconds);return W.fromTimestamp(e)}function Vn(r,e){let t=(e.baseMutations||[]).map(s=>Xl(r.gt,s));for(let s=0;s<e.mutations.length-1;++s){let o=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){let c=e.mutations[s+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}let n=e.mutations.map(s=>Xl(r.gt,s)),i=le.fromMillis(e.localWriteTimeMs);return new ys(e.batchId,i,t,n)}function Yi(r){let e=Jn(r.readTime),t=r.lastLimboFreeSnapshotVersion!==void 0?Jn(r.lastLimboFreeSnapshotVersion):W.min(),n;return n=function(s){return s.documents!==void 0}(r.query)?function(s){let o=s.documents.length;return z(o===1,1966,{count:o}),Ke(cc(K_(s.documents[0])))}(r.query):function(s){return Ke(Y_(s))}(r.query),new zr(n,r.targetId,"TargetPurposeListen",r.lastListenSequenceNumber,e,t,ve.fromBase64String(r.resumeToken))}function ty(r,e){let t=Qn(e.snapshotVersion),n=Qn(e.lastLimboFreeSnapshotVersion),i;i=pa(e.target)?Q_(r.gt,e.target):J_(r.gt,e.target).Vt;let s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Wn(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:i}}function ny(r){let e=Y_({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?jl(e,e.limit,"L"):e}function al(r,e){return new vs(e.largestBatchId,Xl(r.gt,e.overlayMutation))}function mg(r,e){let t=e.path.lastSegment();return[r,Oe(e.path.popLast()),t]}function gg(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Qn(n.readTime),documentKey:Oe(n.documentKey.path),largestBatchId:n.largestBatchId}}var Zl=class{getBundleMetadata(e,t){return _g(e).get(t).next(n=>{if(n)return function(s){return{id:s.bundleId,createTime:Jn(s.createTime),version:s.version}}(n)})}saveBundleMetadata(e,t){return _g(e).put(function(i){return{bundleId:i.id,createTime:Qn(Me(i.createTime)),version:i.version}}(t))}getNamedQuery(e,t){return yg(e).get(t).next(n=>{if(n)return function(s){return{name:s.name,query:ny(s.bundledQuery),readTime:Jn(s.readTime)}}(n)})}saveNamedQuery(e,t){return yg(e).put(function(i){return{name:i.name,readTime:Qn(Me(i.readTime)),bundledQuery:i.bundledQuery}}(t))}};function _g(r){return Ie(r,rc)}function yg(r){return Ie(r,ic)}var Aa=class r{constructor(e,t){this.serializer=e,this.userId=t}static yt(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return Wi(e).get(mg(this.userId,t)).next(n=>n?al(this.serializer,n):null)}getOverlays(e,t){let n=ht();return S.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&n.set(i,s)})).next(()=>n)}saveOverlays(e,t,n){let i=[];return n.forEach((s,o)=>{let c=new vs(t,o);i.push(this.wt(e,c))}),S.waitFor(i)}removeOverlaysForBatchId(e,t,n){let i=new Set;t.forEach(o=>i.add(Oe(o.getCollectionPath())));let s=[];return i.forEach(o=>{let c=IDBKeyRange.bound([this.userId,o,n],[this.userId,o,n+1],!1,!0);s.push(Wi(e).Y(Pl,c))}),S.waitFor(s)}getOverlaysForCollection(e,t,n){let i=ht(),s=Oe(t),o=IDBKeyRange.bound([this.userId,s,n],[this.userId,s,Number.POSITIVE_INFINITY],!0);return Wi(e).j(Pl,o).next(c=>{for(let u of c){let h=al(this.serializer,u);i.set(h.getKey(),h)}return i})}getOverlaysForCollectionGroup(e,t,n,i){let s=ht(),o,c=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Wi(e).X({index:l_,range:c},(u,h,f)=>{let p=al(this.serializer,h);s.size()<i||p.largestBatchId===o?(s.set(p.getKey(),p),o=p.largestBatchId):f.done()}).next(()=>s)}wt(e,t){return Wi(e).put(function(i,s,o){let[c,u,h]=mg(s,o.mutation.key);return{userId:s,collectionPath:u,documentId:h,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:Ea(i.gt,o.mutation)}}(this.serializer,this.userId,t))}};function Wi(r){return Ie(r,sc)}var eh=class{St(e){return Ie(e,wd)}getSessionToken(e){return this.St(e).get("sessionToken").next(t=>{let n=t?.value;return n?ve.fromUint8Array(n):ve.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.St(e).put({name:"sessionToken",value:t.toUint8Array()})}};var St=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(ue(e.integerValue));else if("doubleValue"in e){let n=ue(e.doubleValue);isNaN(n)?this.Ct(t,13):(this.Ct(t,15),us(n)?t.Ft(0):t.Ft(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ct(t,20),typeof n=="string"&&(n=Pt(n)),t.Mt(`${n.seconds||""}`),t.Ft(n.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Ct(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let n=e.geoPointValue;this.Ct(t,45),t.Ft(n.latitude||0),t.Ft(n.longitude||0)}else"mapValue"in e?I_(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):ac(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):B(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let n=e.fields||{};this.Ct(t,55);for(let i of Object.keys(n))this.xt(i,t),this.Dt(n[i],t)}Lt(e,t){var n,i;let s=e.fields||{};this.Ct(t,53);let o=Mr,c=((i=(n=s[o].arrayValue)===null||n===void 0?void 0:n.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(ue(c)),this.xt(o,t),this.Dt(s[o],t)}qt(e,t){let n=e.values||[];this.Ct(t,50);for(let i of n)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),U.fromName(e).path.forEach(n=>{this.Ct(t,60),this.$t(n,t)})}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};St.Ut=new St;var pr=255;function ab(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function vg(r){let e=64-function(n){let i=0;for(let s=0;s<8;++s){let o=ab(255&n[s]);if(i+=o,o!==8)break}return i}(r);return Math.ceil(e/8)}var th=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Kt(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Wt(n.value),n=t.next();this.Gt()}zt(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.jt(n.value),n=t.next();this.Jt()}Ht(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Wt(n);else if(n<2048)this.Wt(960|n>>>6),this.Wt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Wt(480|n>>>12),this.Wt(128|63&n>>>6),this.Wt(128|63&n);else{let i=t.codePointAt(0);this.Wt(240|i>>>18),this.Wt(128|63&i>>>12),this.Wt(128|63&i>>>6),this.Wt(128|63&i)}}this.Gt()}Yt(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.jt(n);else if(n<2048)this.jt(960|n>>>6),this.jt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.jt(480|n>>>12),this.jt(128|63&n>>>6),this.jt(128|63&n);else{let i=t.codePointAt(0);this.jt(240|i>>>18),this.jt(128|63&i>>>12),this.jt(128|63&i>>>6),this.jt(128|63&i)}}this.Jt()}Zt(e){let t=this.Xt(e),n=vg(t);this.en(1+n),this.buffer[this.position++]=255&n;for(let i=t.length-n;i<t.length;++i)this.buffer[this.position++]=255&t[i]}tn(e){let t=this.Xt(e),n=vg(t);this.en(1+n),this.buffer[this.position++]=~(255&n);for(let i=t.length-n;i<t.length;++i)this.buffer[this.position++]=~(255&t[i])}nn(){this.rn(pr),this.rn(255)}sn(){this._n(pr),this._n(255)}reset(){this.position=0}seed(e){this.en(e.length),this.buffer.set(e,this.position),this.position+=e.length}an(){return this.buffer.slice(0,this.position)}Xt(e){let t=function(s){let o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,s,!1),new Uint8Array(o.buffer)}(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let i=1;i<t.length;++i)t[i]^=n?255:0;return t}Wt(e){let t=255&e;t===0?(this.rn(0),this.rn(255)):t===pr?(this.rn(pr),this.rn(0)):this.rn(t)}jt(e){let t=255&e;t===0?(this._n(0),this._n(255)):t===pr?(this._n(pr),this._n(0)):this._n(e)}Gt(){this.rn(0),this.rn(1)}Jt(){this._n(0),this._n(1)}rn(e){this.en(1),this.buffer[this.position++]=e}_n(e){this.en(1),this.buffer[this.position++]=~e}en(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let i=new Uint8Array(n);i.set(this.buffer),this.buffer=i}},nh=class{constructor(e){this.un=e}Nt(e){this.un.Kt(e)}Mt(e){this.un.Ht(e)}Ft(e){this.un.Zt(e)}vt(){this.un.nn()}},rh=class{constructor(e){this.un=e}Nt(e){this.un.zt(e)}Mt(e){this.un.Yt(e)}Ft(e){this.un.tn(e)}vt(){this.un.sn()}},xn=class{constructor(){this.un=new th,this.cn=new nh(this.un),this.ln=new rh(this.un)}seed(e){this.un.seed(e)}hn(e){return e===0?this.cn:this.ln}an(){return this.un.an()}reset(){this.un.reset()}};var Ln=class r{constructor(e,t,n,i){this.Pn=e,this.Tn=t,this.In=n,this.dn=i}En(){let e=this.dn.length,t=e===0||this.dn[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.dn,0),t!==e?n.set([0],this.dn.length):++n[n.length-1],new r(this.Pn,this.Tn,this.In,n)}An(e,t,n){return{indexId:this.Pn,uid:e,arrayValue:ea(this.In),directionalValue:ea(this.dn),orderedDocumentKey:ea(t),documentKey:n.path.toArray()}}Rn(e,t,n){let i=this.An(e,t,n);return[i.indexId,i.uid,i.arrayValue,i.directionalValue,i.orderedDocumentKey,i.documentKey]}};function Kt(r,e){let t=r.Pn-e.Pn;return t!==0?t:(t=wg(r.In,e.In),t!==0?t:(t=wg(r.dn,e.dn),t!==0?t:U.comparator(r.Tn,e.Tn)))}function wg(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function ea(r){return tu()?function(t){let n="";for(let i=0;i<t.length;i++)n+=String.fromCharCode(t[i]);return n}(r):r}function Ig(r){return typeof r!="string"?r:function(t){let n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}(r)}var Sa=class{constructor(e){this.Vn=new ie((t,n)=>we.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.mn=e.orderBy,this.fn=[];for(let t of e.filters){let n=t;n.isInequality()?this.Vn=this.Vn.add(n):this.fn.push(n)}}get gn(){return this.Vn.size>1}pn(e){if(z(e.collectionGroup===this.collectionId,49279),this.gn)return!1;let t=Il(e);if(t!==void 0&&!this.yn(t))return!1;let n=Dn(e),i=new Set,s=0,o=0;for(;s<n.length&&this.yn(n[s]);++s)i=i.add(n[s].fieldPath.canonicalString());if(s===n.length)return!0;if(this.Vn.size>0){let c=this.Vn.getIterator().getNext();if(!i.has(c.field.canonicalString())){let u=n[s];if(!this.wn(c,u)||!this.Sn(this.mn[o++],u))return!1}++s}for(;s<n.length;++s){let c=n[s];if(o>=this.mn.length||!this.Sn(this.mn[o++],c))return!1}return!0}bn(){if(this.gn)return null;let e=new ie(we.comparator),t=[];for(let n of this.fn)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new br(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new br(n.field,0))}for(let n of this.mn)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new br(n.field,n.dir==="asc"?0:1)));return new kr(kr.UNKNOWN_ID,this.collectionId,t,cs.empty())}yn(e){for(let t of this.fn)if(this.wn(t,e))return!0;return!1}wn(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}Sn(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function ry(r){var e,t;if(z(r instanceof Z||r instanceof re,20012),r instanceof Z){if(r instanceof fa){let i=((t=(e=r.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>Z.create(r.field,"==",s)))||[];return re.create(i,"or")}return r}let n=r.filters.map(i=>ry(i));return re.create(n,r.op)}function cb(r){if(r.getFilters().length===0)return[];let e=oh(ry(r));return z(iy(e),7391),ih(e)||sh(e)?[e]:e.getFilters()}function ih(r){return r instanceof Z}function sh(r){return r instanceof re&&Sd(r)}function iy(r){return ih(r)||sh(r)||function(t){if(t instanceof re&&Nl(t)){for(let n of t.getFilters())if(!ih(n)&&!sh(n))return!1;return!0}return!1}(r)}function oh(r){if(z(r instanceof Z||r instanceof re,34018),r instanceof Z)return r;if(r.filters.length===1)return oh(r.filters[0]);let e=r.filters.map(n=>oh(n)),t=re.create(e,r.op);return t=Ra(t),iy(t)?t:(z(t instanceof re,64498),z(qr(t),40251),z(t.filters.length>1,57927),t.filters.reduce((n,i)=>kd(n,i)))}function kd(r,e){let t;return z(r instanceof Z||r instanceof re,38388),z(e instanceof Z||e instanceof re,25473),t=r instanceof Z?e instanceof Z?function(i,s){return re.create([i,s],"and")}(r,e):Eg(r,e):e instanceof Z?Eg(e,r):function(i,s){if(z(i.filters.length>0&&s.filters.length>0,48005),qr(i)&&qr(s))return S_(i,s.getFilters());let o=Nl(i)?i:s,c=Nl(i)?s:i,u=o.filters.map(h=>kd(h,c));return re.create(u,"or")}(r,e),Ra(t)}function Eg(r,e){if(qr(e))return S_(e,r.getFilters());{let t=e.filters.map(n=>kd(r,n));return re.create(t,"or")}}function Ra(r){if(z(r instanceof Z||r instanceof re,11850),r instanceof Z)return r;let e=r.getFilters();if(e.length===1)return Ra(e[0]);if(b_(r))return r;let t=e.map(i=>Ra(i)),n=[];return t.forEach(i=>{i instanceof Z?n.push(i):i instanceof re&&(i.op===r.op?n.push(...i.filters):n.push(i))}),n.length===1?n[0]:re.create(n,r.op)}var ah=class{constructor(){this.Dn=new Es}addToCollectionParentIndex(e,t){return this.Dn.add(t),S.resolve()}getCollectionParents(e,t){return S.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return S.resolve()}deleteFieldIndex(e,t){return S.resolve()}deleteAllFieldIndexes(e){return S.resolve()}createTargetIndexes(e,t){return S.resolve()}getDocumentsMatchingTarget(e,t){return S.resolve(null)}getIndexType(e,t){return S.resolve(0)}getFieldIndexes(e,t){return S.resolve([])}getNextCollectionGroupToUpdate(e){return S.resolve(null)}getMinOffset(e,t){return S.resolve(Qe.min())}getMinOffsetFromCollectionGroup(e,t){return S.resolve(Qe.min())}updateCollectionGroup(e,t,n){return S.resolve()}updateIndexEntries(e,t){return S.resolve()}},Es=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),i=this.index[t]||new ie(ne.comparator),s=!i.has(n);return this.index[t]=i.add(n),s}has(e){let t=e.lastSegment(),n=e.popLast(),i=this.index[t];return i&&i.has(n)}getEntries(e){return(this.index[e]||new ie(ne.comparator)).toArray()}};var Tg="IndexedDbIndexManager",zo=new Uint8Array(0),ch=class{constructor(e,t){this.databaseId=t,this.vn=new Es,this.Cn=new tt(n=>Wn(n),(n,i)=>Cs(n,i)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){let n=t.lastSegment(),i=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});let s={collectionId:n,parent:Oe(i)};return bg(e).put(s)}return S.resolve()}getCollectionParents(e,t){let n=[],i=IDBKeyRange.bound([t,""],[Xg(t),""],!1,!0);return bg(e).j(i).next(s=>{for(let o of s){if(o.collectionId!==t)break;n.push(lt(o.parent))}return n})}addFieldIndex(e,t){let n=Ki(e),i=function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete i.indexId;let s=n.add(i);if(t.indexState){let o=gr(e);return s.next(c=>{o.put(gg(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){let n=Ki(e),i=gr(e),s=mr(e);return n.delete(t.indexId).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=Ki(e),n=mr(e),i=gr(e);return t.Y().next(()=>n.Y()).next(()=>i.Y())}createTargetIndexes(e,t){return S.forEach(this.Fn(t),n=>this.getIndexType(e,n).next(i=>{if(i===0||i===1){let s=new Sa(n).bn();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){let n=mr(e),i=!0,s=new Map;return S.forEach(this.Fn(t),o=>this.Mn(e,o).next(c=>{i&&(i=!!c),s.set(o,c)})).next(()=>{if(i){let o=Q(),c=[];return S.forEach(s,(u,h)=>{O(Tg,`Using index ${function(D){return`id=${D.indexId}|cg=${D.collectionGroup}|f=${D.fields.map(G=>`${G.fieldPath}:${G.kind}`).join(",")}`}(u)} to execute ${Wn(t)}`);let f=function(D,G){let M=Il(G);if(M===void 0)return null;for(let q of ma(D,M.fieldPath))switch(q.op){case"array-contains-any":return q.value.arrayValue.values||[];case"array-contains":return[q.value]}return null}(h,u),p=function(D,G){let M=new Map;for(let q of Dn(G))for(let w of ma(D,q.fieldPath))switch(w.op){case"==":case"in":M.set(q.fieldPath.canonicalString(),w.value);break;case"not-in":case"!=":return M.set(q.fieldPath.canonicalString(),w.value),Array.from(M.values())}return null}(h,u),g=function(D,G){let M=[],q=!0;for(let w of Dn(G)){let _=w.kind===0?ng(D,w.fieldPath,D.startAt):rg(D,w.fieldPath,D.startAt);M.push(_.value),q&&(q=_.inclusive)}return new on(M,q)}(h,u),b=function(D,G){let M=[],q=!0;for(let w of Dn(G)){let _=w.kind===0?rg(D,w.fieldPath,D.endAt):ng(D,w.fieldPath,D.endAt);M.push(_.value),q&&(q=_.inclusive)}return new on(M,q)}(h,u),C=this.xn(u,h,g),V=this.xn(u,h,b),R=this.On(u,h,p),x=this.Nn(u.indexId,f,C,g.inclusive,V,b.inclusive,R);return S.forEach(x,N=>n.H(N,t.limit).next(D=>{D.forEach(G=>{let M=U.fromSegments(G.documentKey);o.has(M)||(o=o.add(M),c.push(M))})}))}).next(()=>c)}return S.resolve(null)})}Fn(e){let t=this.Cn.get(e);return t||(e.filters.length===0?t=[e]:t=cb(re.create(e.filters,"and")).map(n=>Bl(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.Cn.set(e,t),t)}Nn(e,t,n,i,s,o,c){let u=(t!=null?t.length:1)*Math.max(n.length,s.length),h=u/(t!=null?t.length:1),f=[];for(let p=0;p<u;++p){let g=t?this.Bn(t[p/h]):zo,b=this.Ln(e,g,n[p%h],i),C=this.kn(e,g,s[p%h],o),V=c.map(R=>this.Ln(e,g,R,!0));f.push(...this.createRange(b,C,V))}return f}Ln(e,t,n,i){let s=new Ln(e,U.empty(),t,n);return i?s:s.En()}kn(e,t,n,i){let s=new Ln(e,U.empty(),t,n);return i?s.En():s}Mn(e,t){let n=new Sa(t),i=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,i).next(s=>{let o=null;for(let c of s)n.pn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o})}getIndexType(e,t){let n=2,i=this.Fn(t);return S.forEach(i,s=>this.Mn(e,s).next(o=>{o?n!==0&&o.fields.length<function(u){let h=new ie(we.comparator),f=!1;for(let p of u.filters)for(let g of p.getFlattenedFilters())g.field.isKeyField()||(g.op==="array-contains"||g.op==="array-contains-any"?f=!0:h=h.add(g.field));for(let p of u.orderBy)p.field.isKeyField()||(h=h.add(p.field));return h.size+(f?1:0)}(s)&&(n=1):n=0})).next(()=>function(o){return o.limit!==null}(t)&&i.length>1&&n===2?1:n)}qn(e,t){let n=new xn;for(let i of Dn(e)){let s=t.data.field(i.fieldPath);if(s==null)return null;let o=n.hn(i.kind);St.Ut.bt(s,o)}return n.an()}Bn(e){let t=new xn;return St.Ut.bt(e,t.hn(0)),t.an()}Qn(e,t){let n=new xn;return St.Ut.bt(Ad(this.databaseId,t),n.hn(function(s){let o=Dn(s);return o.length===0?0:o[o.length-1].kind}(e))),n.an()}On(e,t,n){if(n===null)return[];let i=[];i.push(new xn);let s=0;for(let o of Dn(e)){let c=n[s++];for(let u of i)if(this.$n(t,o.fieldPath)&&gs(c))i=this.Un(i,o,c);else{let h=u.hn(o.kind);St.Ut.bt(c,h)}}return this.Kn(i)}xn(e,t,n){return this.On(e,t,n.position)}Kn(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].an();return t}Un(e,t,n){let i=[...e],s=[];for(let o of n.arrayValue.values||[])for(let c of i){let u=new xn;u.seed(c.an()),St.Ut.bt(o,u.hn(t.kind)),s.push(u)}return s}$n(e,t){return!!e.filters.find(n=>n instanceof Z&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=Ki(e),i=gr(e);return(t?n.j(Rl,IDBKeyRange.bound(t,t)):n.j()).next(s=>{let o=[];return S.forEach(s,c=>i.get([c.indexId,this.uid]).next(u=>{o.push(function(f,p){let g=p?new cs(p.sequenceNumber,new Qe(Jn(p.readTime),new U(lt(p.documentKey)),p.largestBatchId)):cs.empty(),b=f.fields.map(([C,V])=>new br(we.fromServerFormat(C),V));return new kr(f.indexId,f.collectionGroup,b,g)}(c,u))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,i)=>{let s=n.indexState.sequenceNumber-i.indexState.sequenceNumber;return s!==0?s:K(n.collectionGroup,i.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let i=Ki(e),s=gr(e);return this.Wn(e).next(o=>i.j(Rl,IDBKeyRange.bound(t,t)).next(c=>S.forEach(c,u=>s.put(gg(u.indexId,this.uid,o,n)))))}updateIndexEntries(e,t){let n=new Map;return S.forEach(t,(i,s)=>{let o=n.get(i.collectionGroup);return(o?S.resolve(o):this.getFieldIndexes(e,i.collectionGroup)).next(c=>(n.set(i.collectionGroup,c),S.forEach(c,u=>this.Gn(e,i,u).next(h=>{let f=this.zn(s,u);return h.isEqual(f)?S.resolve():this.jn(e,s,u,h,f)}))))})}Jn(e,t,n,i){return mr(e).put(i.An(this.uid,this.Qn(n,t.key),t.key))}Hn(e,t,n,i){return mr(e).delete(i.Rn(this.uid,this.Qn(n,t.key),t.key))}Gn(e,t,n){let i=mr(e),s=new ie(Kt);return i.X({index:u_,range:IDBKeyRange.only([n.indexId,this.uid,ea(this.Qn(n,t))])},(o,c)=>{s=s.add(new Ln(n.indexId,t,Ig(c.arrayValue),Ig(c.directionalValue)))}).next(()=>s)}zn(e,t){let n=new ie(Kt),i=this.qn(t,e);if(i==null)return n;let s=Il(t);if(s!=null){let o=e.data.field(s.fieldPath);if(gs(o))for(let c of o.arrayValue.values||[])n=n.add(new Ln(t.indexId,e.key,this.Bn(c),i))}else n=n.add(new Ln(t.indexId,e.key,zo,i));return n}jn(e,t,n,i,s){O(Tg,"Updating index entries for document '%s'",t.key);let o=[];return function(u,h,f,p,g){let b=u.getIterator(),C=h.getIterator(),V=fr(b),R=fr(C);for(;V||R;){let x=!1,N=!1;if(V&&R){let D=f(V,R);D<0?N=!0:D>0&&(x=!0)}else V!=null?N=!0:x=!0;x?(p(R),R=fr(C)):N?(g(V),V=fr(b)):(V=fr(b),R=fr(C))}}(i,s,Kt,c=>{o.push(this.Jn(e,t,n,c))},c=>{o.push(this.Hn(e,t,n,c))}),S.waitFor(o)}Wn(e){let t=1;return gr(e).X({index:c_,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,i,s)=>{s.done(),t=i.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((o,c)=>Kt(o,c)).filter((o,c,u)=>!c||Kt(o,u[c-1])!==0);let i=[];i.push(e);for(let o of n){let c=Kt(o,e),u=Kt(o,t);if(c===0)i[0]=e.En();else if(c>0&&u<0)i.push(o),i.push(o.En());else if(u>0)break}i.push(t);let s=[];for(let o=0;o<i.length;o+=2){if(this.Yn(i[o],i[o+1]))return[];let c=i[o].Rn(this.uid,zo,U.empty()),u=i[o+1].Rn(this.uid,zo,U.empty());s.push(IDBKeyRange.bound(c,u))}return s}Yn(e,t){return Kt(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Ag)}getMinOffset(e,t){return S.mapArray(this.Fn(t),n=>this.Mn(e,n).next(i=>i||B(44426))).next(Ag)}};function bg(r){return Ie(r,ds)}function mr(r){return Ie(r,es)}function Ki(r){return Ie(r,vd)}function gr(r){return Ie(r,Zi)}function Ag(r){z(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let i=r[n].indexState.offset;gd(i,e)<0&&(e=i),t<i.largestBatchId&&(t=i.largestBatchId)}return new Qe(e.readTime,e.documentKey,t)}var Sg={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},sy=41943040,qe=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};function oy(r,e,t){let n=r.store(et),i=r.store(Nr),s=[],o=IDBKeyRange.only(t.batchId),c=0,u=n.X({range:o},(f,p,g)=>(c++,g.delete()));s.push(u.next(()=>{z(c===1,47070,{batchId:t.batchId})}));let h=[];for(let f of t.mutations){let p=s_(e,f.key.path,t.batchId);s.push(i.delete(p)),h.push(f.key)}return S.waitFor(s).next(()=>h)}function Pa(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw B(14731);e=r.noDocument}return JSON.stringify(e).length}qe.DEFAULT_COLLECTION_PERCENTILE=10,qe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,qe.DEFAULT=new qe(sy,qe.DEFAULT_COLLECTION_PERCENTILE,qe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),qe.DISABLED=new qe(-1,0,0);var Ca=class r{constructor(e,t,n,i){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=i,this.Zn={}}static yt(e,t,n,i){z(e.uid!=="",64387);let s=e.isAuthenticated()?e.uid:"";return new r(s,t,n,i)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Ht(e).X({index:Mn,range:n},(i,s,o)=>{t=!1,o.done()}).next(()=>t)}addMutationBatch(e,t,n,i){let s=Er(e),o=Ht(e);return o.add({}).next(c=>{z(typeof c=="number",49019);let u=new ys(c,t,n,i),h=function(b,C,V){let R=V.baseMutations.map(N=>Ea(b.gt,N)),x=V.mutations.map(N=>Ea(b.gt,N));return{userId:C,batchId:V.batchId,localWriteTimeMs:V.localWriteTime.toMillis(),baseMutations:R,mutations:x}}(this.serializer,this.userId,u),f=[],p=new ie((g,b)=>K(g.canonicalString(),b.canonicalString()));for(let g of i){let b=s_(this.userId,g.key.path,c);p=p.add(g.key.path.popLast()),f.push(o.put(h)),f.push(s.put(b,sT))}return p.forEach(g=>{f.push(this.indexManager.addToCollectionParentIndex(e,g))}),e.addOnCommittedListener(()=>{this.Zn[c]=u.keys()}),S.waitFor(f).next(()=>u)})}lookupMutationBatch(e,t){return Ht(e).get(t).next(n=>n?(z(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),Vn(this.serializer,n)):null)}Xn(e,t){return this.Zn[t]?S.resolve(this.Zn[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let i=n.keys();return this.Zn[t]=i,i}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,i=IDBKeyRange.lowerBound([this.userId,n]),s=null;return Ht(e).X({index:Mn,range:i},(o,c,u)=>{c.userId===this.userId&&(z(c.batchId>=n,47524,{er:n}),s=Vn(this.serializer,c)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),n=Bn;return Ht(e).X({index:Mn,range:t,reverse:!0},(i,s,o)=>{n=s.batchId,o.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,Bn],[this.userId,Number.POSITIVE_INFINITY]);return Ht(e).j(Mn,t).next(n=>n.map(i=>Vn(this.serializer,i)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Ho(this.userId,t.path),i=IDBKeyRange.lowerBound(n),s=[];return Er(e).X({range:i},(o,c,u)=>{let[h,f,p]=o,g=lt(f);if(h===this.userId&&t.path.isEqual(g))return Ht(e).get(p).next(b=>{if(!b)throw B(61480,{tr:o,batchId:p});z(b.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:b.userId,batchId:p}),s.push(Vn(this.serializer,b))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new ie(K),i=[];return t.forEach(s=>{let o=Ho(this.userId,s.path),c=IDBKeyRange.lowerBound(o),u=Er(e).X({range:c},(h,f,p)=>{let[g,b,C]=h,V=lt(b);g===this.userId&&s.path.isEqual(V)?n=n.add(C):p.done()});i.push(u)}),S.waitFor(i).next(()=>this.nr(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,i=n.length+1,s=Ho(this.userId,n),o=IDBKeyRange.lowerBound(s),c=new ie(K);return Er(e).X({range:o},(u,h,f)=>{let[p,g,b]=u,C=lt(g);p===this.userId&&n.isPrefixOf(C)?C.length===i&&(c=c.add(b)):f.done()}).next(()=>this.nr(e,c))}nr(e,t){let n=[],i=[];return t.forEach(s=>{i.push(Ht(e).get(s).next(o=>{if(o===null)throw B(35274,{batchId:s});z(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:s}),n.push(Vn(this.serializer,o))}))}),S.waitFor(i).next(()=>n)}removeMutationBatch(e,t){return oy(e.ce,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.rr(t.batchId)}),S.forEach(n,i=>this.referenceDelegate.markPotentiallyOrphaned(e,i))))}rr(e){delete this.Zn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return S.resolve();let n=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),i=[];return Er(e).X({range:n},(s,o,c)=>{if(s[0]===this.userId){let u=lt(s[1]);i.push(u)}else c.done()}).next(()=>{z(i.length===0,56720,{ir:i.map(s=>s.canonicalString())})})})}containsKey(e,t){return ay(e,this.userId,t)}sr(e){return cy(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:Bn,lastStreamToken:""})}};function ay(r,e,t){let n=Ho(e,t.path),i=n[1],s=IDBKeyRange.lowerBound(n),o=!1;return Er(r).X({range:s,Z:!0},(c,u,h)=>{let[f,p,g]=c;f===e&&p===i&&(o=!0),h.done()}).next(()=>o)}function Ht(r){return Ie(r,et)}function Er(r){return Ie(r,Nr)}function cy(r){return Ie(r,ls)}var Gr=class r{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new r(0)}static ur(){return new r(-1)}};var uh=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.cr(e).next(t=>{let n=new Gr(t.highestTargetId);return t.highestTargetId=n.next(),this.lr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.cr(e).next(t=>W.fromTimestamp(new le(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.cr(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.cr(e).next(i=>(i.highestListenSequenceNumber=t,n&&(i.lastRemoteSnapshotVersion=n.toTimestamp()),t>i.highestListenSequenceNumber&&(i.highestListenSequenceNumber=t),this.lr(e,i)))}addTargetData(e,t){return this.hr(e,t).next(()=>this.cr(e).next(n=>(n.targetCount+=1,this.Pr(t,n),this.lr(e,n))))}updateTargetData(e,t){return this.hr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>_r(e).delete(t.targetId)).next(()=>this.cr(e)).next(n=>(z(n.targetCount>0,8065),n.targetCount-=1,this.lr(e,n)))}removeTargets(e,t,n){let i=0,s=[];return _r(e).X((o,c)=>{let u=Yi(c);u.sequenceNumber<=t&&n.get(u.targetId)===null&&(i++,s.push(this.removeTargetData(e,u)))}).next(()=>S.waitFor(s)).next(()=>i)}forEachTarget(e,t){return _r(e).X((n,i)=>{let s=Yi(i);t(s)})}cr(e){return Rg(e).get(ca).next(t=>(z(t!==null,2888),t))}lr(e,t){return Rg(e).put(ca,t)}hr(e,t){return _r(e).put(ty(this.serializer,t))}Pr(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.cr(e).next(t=>t.targetCount)}getTargetData(e,t){let n=Wn(t),i=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),s=null;return _r(e).X({range:i,index:a_},(o,c,u)=>{let h=Yi(c);Cs(t,h.target)&&(s=h,u.done())}).next(()=>s)}addMatchingKeys(e,t,n){let i=[],s=Jt(e);return t.forEach(o=>{let c=Oe(o.path);i.push(s.put({targetId:n,path:c})),i.push(this.referenceDelegate.addReference(e,n,o))}),S.waitFor(i)}removeMatchingKeys(e,t,n){let i=Jt(e);return S.forEach(t,s=>{let o=Oe(s.path);return S.waitFor([i.delete([n,o]),this.referenceDelegate.removeReference(e,n,s)])})}removeMatchingKeysForTargetId(e,t){let n=Jt(e),i=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(i)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),i=Jt(e),s=Q();return i.X({range:n,Z:!0},(o,c,u)=>{let h=lt(o[1]),f=new U(h);s=s.add(f)}).next(()=>s)}containsKey(e,t){let n=Oe(t.path),i=IDBKeyRange.bound([n],[Xg(n)],!1,!0),s=0;return Jt(e).X({index:yd,Z:!0,range:i},([o,c],u,h)=>{o!==0&&(s++,h.done())}).next(()=>s>0)}Et(e,t){return _r(e).get(t).next(n=>n?Yi(n):null)}};function _r(r){return Ie(r,Or)}function Rg(r){return Ie(r,jn)}function Jt(r){return Ie(r,Vr)}var Pg="LruGarbageCollector",uy=1048576;function Cg([r,e],[t,n]){let i=K(r,t);return i===0?K(e,n):i}var lh=class{constructor(e){this.Tr=e,this.buffer=new ie(Cg),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();Cg(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},ka=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){O(Pg,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){mn(t)?O(Pg,"Ignoring IndexedDB error during garbage collection: ",t):await pn(t)}await this.Rr(3e5)})}},hh=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return S.resolve(Ne.ue);let n=new lh(t);return this.Vr.forEachTarget(e,i=>n.Er(i.sequenceNumber)).next(()=>this.Vr.gr(e,i=>n.Er(i))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Vr.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(O("LruGarbageCollector","Garbage collection skipped; disabled"),S.resolve(Sg)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(O("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Sg):this.pr(e,t))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let n,i,s,o,c,u,h,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(p=>(p>this.params.maximumSequenceNumbersToCollect?(O("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),i=this.params.maximumSequenceNumbersToCollect):i=p,o=Date.now(),this.nthSequenceNumber(e,i))).next(p=>(n=p,c=Date.now(),this.removeTargets(e,n,t))).next(p=>(s=p,u=Date.now(),this.removeOrphanedDocuments(e,n))).next(p=>(h=Date.now(),yr()<=J.DEBUG&&O("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${i} in `+(c-o)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${p} documents in `+(h-u)+`ms
Total Duration: ${h-f}ms`),S.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:p})))}};function ly(r,e){return new hh(r,e)}var dh=class{constructor(e,t){this.db=e,this.garbageCollector=ly(this,t)}mr(e){let t=this.yr(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(i=>n+i))}yr(e){let t=0;return this.gr(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}gr(e,t){return this.wr(e,(n,i)=>t(i))}addReference(e,t,n){return Go(e,n)}removeReference(e,t,n){return Go(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Go(e,t)}Sr(e,t){return function(i,s){let o=!1;return cy(i).ee(c=>ay(i,c,s).next(u=>(u&&(o=!0),S.resolve(!u)))).next(()=>o)}(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),i=[],s=0;return this.wr(e,(o,c)=>{if(c<=t){let u=this.Sr(e,o).next(h=>{if(!h)return s++,n.getEntry(e,o).next(()=>(n.removeEntry(o,W.min()),Jt(e).delete(function(p){return[0,Oe(p.path)]}(o))))});i.push(u)}}).next(()=>S.waitFor(i)).next(()=>n.apply(e)).next(()=>s)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Go(e,t)}wr(e,t){let n=Jt(e),i,s=Ne.ue;return n.X({index:yd},([o,c],{path:u,sequenceNumber:h})=>{o===0?(s!==Ne.ue&&t(new U(lt(i)),s),s=h,i=u):s=Ne.ue}).next(()=>{s!==Ne.ue&&t(new U(lt(i)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Go(r,e){return Jt(r).put(function(n,i){return{targetId:0,path:Oe(n.path),sequenceNumber:i}}(e,r.currentSequenceNumber))}var Da=class{constructor(){this.changes=new tt(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ae.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?S.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var fh=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return kn(e).put(n)}removeEntry(e,t,n){return kn(e).delete(function(s,o){let c=s.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],ba(o),c[c.length-1]]}(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.br(e,n)))}getEntry(e,t){let n=Ae.newInvalidDocument(t);return kn(e).X({index:Qo,range:IDBKeyRange.only(Hi(t))},(i,s)=>{n=this.Dr(t,s)}).next(()=>n)}vr(e,t){let n={size:0,document:Ae.newInvalidDocument(t)};return kn(e).X({index:Qo,range:IDBKeyRange.only(Hi(t))},(i,s)=>{n={document:this.Dr(t,s),size:Pa(s)}}).next(()=>n)}getEntries(e,t){let n=Ge();return this.Cr(e,t,(i,s)=>{let o=this.Dr(i,s);n=n.insert(i,o)}).next(()=>n)}Fr(e,t){let n=Ge(),i=new ae(U.comparator);return this.Cr(e,t,(s,o)=>{let c=this.Dr(s,o);n=n.insert(s,c),i=i.insert(s,Pa(o))}).next(()=>({documents:n,Mr:i}))}Cr(e,t,n){if(t.isEmpty())return S.resolve();let i=new ie(Ng);t.forEach(u=>i=i.add(u));let s=IDBKeyRange.bound(Hi(i.first()),Hi(i.last())),o=i.getIterator(),c=o.getNext();return kn(e).X({index:Qo,range:s},(u,h,f)=>{let p=U.fromSegments([...h.prefixPath,h.collectionGroup,h.documentId]);for(;c&&Ng(c,p)<0;)n(c,null),c=o.getNext();c&&c.isEqual(p)&&(n(c,h),c=o.hasNext()?o.getNext():null),c?f.G(Hi(c)):f.done()}).next(()=>{for(;c;)n(c,null),c=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,t,n,i,s){let o=t.path,c=[o.popLast().toArray(),o.lastSegment(),ba(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],u=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return kn(e).j(IDBKeyRange.bound(c,u,!0)).next(h=>{s?.incrementDocumentReadCount(h.length);let f=Ge();for(let p of h){let g=this.Dr(U.fromSegments(p.prefixPath.concat(p.collectionGroup,p.documentId)),p);g.isFoundDocument()&&(ks(t,g)||i.has(g.key))&&(f=f.insert(g.key,g))}return f})}getAllFromCollectionGroup(e,t,n,i){let s=Ge(),o=Dg(t,n),c=Dg(t,Qe.max());return kn(e).X({index:o_,range:IDBKeyRange.bound(o,c,!0)},(u,h,f)=>{let p=this.Dr(U.fromSegments(h.prefixPath.concat(h.collectionGroup,h.documentId)),h);s=s.insert(p.key,p),s.size===i&&f.done()}).next(()=>s)}newChangeBuffer(e){return new ph(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return kg(e).get(Sl).next(t=>(z(!!t,20021),t))}br(e,t){return kg(e).put(Sl,t)}Dr(e,t){if(t){let n=ob(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(W.min())))return n}return Ae.newInvalidDocument(e)}};function hy(r){return new fh(r)}var ph=class extends Da{constructor(e,t){super(),this.Or=e,this.trackRemovals=t,this.Nr=new tt(n=>n.toString(),(n,i)=>n.isEqual(i))}applyChanges(e){let t=[],n=0,i=new ie((s,o)=>K(s.canonicalString(),o.canonicalString()));return this.changes.forEach((s,o)=>{let c=this.Nr.get(s);if(t.push(this.Or.removeEntry(e,s,c.readTime)),o.isValidDocument()){let u=pg(this.Or.serializer,o);i=i.add(s.path.popLast());let h=Pa(u);n+=h-c.size,t.push(this.Or.addEntry(e,s,u))}else if(n-=c.size,this.trackRemovals){let u=pg(this.Or.serializer,o.convertToNoDocument(W.min()));t.push(this.Or.addEntry(e,s,u))}}),i.forEach(s=>{t.push(this.Or.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.Or.updateMetadata(e,n)),S.waitFor(t)}getFromCache(e,t){return this.Or.vr(e,t).next(n=>(this.Nr.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.Or.Fr(e,t).next(({documents:n,Mr:i})=>(i.forEach((s,o)=>{this.Nr.set(s,{size:o,readTime:n.get(s).readTime})}),n))}};function kg(r){return Ie(r,hs)}function kn(r){return Ie(r,aa)}function Hi(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Dg(r,e){let t=e.documentKey.path.toArray();return[r,ba(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Ng(r,e){let t=r.path.toArray(),n=e.path.toArray(),i=0;for(let s=0;s<t.length-2&&s<n.length-2;++s)if(i=K(t[s],n[s]),i)return i;return i=K(t.length,n.length),i||(i=K(t[t.length-2],n[n.length-2]),i||K(t[t.length-1],n[n.length-1]))}var mh=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Na=class{constructor(e,t,n,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=i}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(n=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(n!==null&&is(n.mutation,i,ze.empty(),le.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Q()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Q()){let i=ht();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,n).next(s=>{let o=Ji();return s.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let n=ht();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Q()))}populateOverlays(e,t,n){let i=[];return n.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,n,i){let s=Ge(),o=rs(),c=function(){return rs()}();return t.forEach((u,h)=>{let f=n.get(h.key);i.has(h.key)&&(f===void 0||f.mutation instanceof nt)?s=s.insert(h.key,h):f!==void 0?(o.set(h.key,f.mutation.getFieldMask()),is(f.mutation,h,f.mutation.getFieldMask(),le.now())):o.set(h.key,ze.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((h,f)=>o.set(h,f)),t.forEach((h,f)=>{var p;return c.set(h,new mh(f,(p=o.get(h))!==null&&p!==void 0?p:null))}),c))}recalculateAndSaveOverlays(e,t){let n=rs(),i=new ae((o,c)=>o-c),s=Q();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let h=t.get(u);if(h===null)return;let f=n.get(u)||ze.empty();f=c.applyToLocalView(h,f),n.set(u,f);let p=(i.get(c.batchId)||Q()).add(u);i=i.insert(c.batchId,p)})}).next(()=>{let o=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,f=u.value,p=x_();f.forEach(g=>{if(!s.has(g)){let b=B_(t.get(g),n.get(g));b!==null&&p.set(g,b),s=s.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,p))}return S.waitFor(o)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,i){return function(o){return U.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):OT(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,i):this.getDocumentsMatchingCollectionQuery(e,t,n,i)}getNextDocuments(e,t,n,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,i).next(s=>{let o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,i-s.size):S.resolve(ht()),c=Cr,u=s;return o.next(h=>S.forEach(h,(f,p)=>(c<p.largestBatchId&&(c=p.largestBatchId),s.get(f)?S.resolve():this.remoteDocumentCache.getEntry(e,f).next(g=>{u=u.insert(f,g)}))).next(()=>this.populateOverlays(e,h,s)).next(()=>this.computeViews(e,u,h,Q())).next(f=>({batchId:c,changes:V_(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new U(t)).next(n=>{let i=Ji();return n.isFoundDocument()&&(i=i.insert(n.key,n)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,n,i){let s=t.collectionGroup,o=Ji();return this.indexManager.getCollectionParents(e,s).next(c=>S.forEach(c,u=>{let h=function(p,g){return new Kn(g,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,n,i).next(f=>{f.forEach((p,g)=>{o=o.insert(p,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,n,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,s,i))).next(o=>{s.forEach((u,h)=>{let f=h.getKey();o.get(f)===null&&(o=o.insert(f,Ae.newInvalidDocument(f)))});let c=Ji();return o.forEach((u,h)=>{let f=s.get(u);f!==void 0&&is(f.mutation,h,ze.empty(),le.now()),ks(t,h)&&(c=c.insert(u,h))}),c})}};var gh=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return S.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,function(i){return{id:i.id,version:i.version,createTime:Me(i.createTime)}}(t)),S.resolve()}getNamedQuery(e,t){return S.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,function(i){return{name:i.name,query:ny(i.bundledQuery),readTime:Me(i.readTime)}}(t)),S.resolve()}};var _h=class{constructor(){this.overlays=new ae(U.comparator),this.kr=new Map}getOverlay(e,t){return S.resolve(this.overlays.get(t))}getOverlays(e,t){let n=ht();return S.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&n.set(i,s)})).next(()=>n)}saveOverlays(e,t,n){return n.forEach((i,s)=>{this.wt(e,t,s)}),S.resolve()}removeOverlaysForBatchId(e,t,n){let i=this.kr.get(n);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(n)),S.resolve()}getOverlaysForCollection(e,t,n){let i=ht(),s=t.length+1,o=new U(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>n&&i.set(u.getKey(),u)}return S.resolve(i)}getOverlaysForCollectionGroup(e,t,n,i){let s=new ae((h,f)=>h-f),o=this.overlays.getIterator();for(;o.hasNext();){let h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>n){let f=s.get(h.largestBatchId);f===null&&(f=ht(),s=s.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}let c=ht(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((h,f)=>c.set(h,f)),!(c.size()>=i)););return S.resolve(c)}wt(e,t,n){let i=this.overlays.get(n.key);if(i!==null){let o=this.kr.get(i.largestBatchId).delete(n.key);this.kr.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new vs(t,n));let s=this.kr.get(t);s===void 0&&(s=Q(),this.kr.set(t,s)),this.kr.set(t,s.add(n.key))}};var yh=class{constructor(){this.sessionToken=ve.EMPTY_BYTE_STRING}getSessionToken(e){return S.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,S.resolve()}};var Ts=class{constructor(){this.qr=new ie(_e.Qr),this.$r=new ie(_e.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let n=new _e(e,t);this.qr=this.qr.add(n),this.$r=this.$r.add(n)}Kr(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Wr(new _e(e,t))}Gr(e,t){e.forEach(n=>this.removeReference(n,t))}zr(e){let t=new U(new ne([])),n=new _e(t,e),i=new _e(t,e+1),s=[];return this.$r.forEachInRange([n,i],o=>{this.Wr(o),s.push(o.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new U(new ne([])),n=new _e(t,e),i=new _e(t,e+1),s=Q();return this.$r.forEachInRange([n,i],o=>{s=s.add(o.key)}),s}containsKey(e){let t=new _e(e,0),n=this.qr.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},_e=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return U.comparator(e.key,t.key)||K(e.Hr,t.Hr)}static Ur(e,t){return K(e.Hr,t.Hr)||U.comparator(e.key,t.key)}};var vh=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new ie(_e.Qr)}checkEmpty(e){return S.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new ys(s,t,n,i);this.mutationQueue.push(o);for(let c of i)this.Yr=this.Yr.add(new _e(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return S.resolve(o)}lookupMutationBatch(e,t){return S.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,i=this.Xr(n),s=i<0?0:i;return S.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return S.resolve(this.mutationQueue.length===0?Bn:this.er-1)}getAllMutationBatches(e){return S.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new _e(t,0),i=new _e(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([n,i],o=>{let c=this.Zr(o.Hr);s.push(c)}),S.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new ie(K);return t.forEach(i=>{let s=new _e(i,0),o=new _e(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,o],c=>{n=n.add(c.Hr)})}),S.resolve(this.ei(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,i=n.length+1,s=n;U.isDocumentKey(s)||(s=s.child(""));let o=new _e(new U(s),0),c=new ie(K);return this.Yr.forEachWhile(u=>{let h=u.key.path;return!!n.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Hr)),!0)},o),S.resolve(this.ei(c))}ei(e){let t=[];return e.forEach(n=>{let i=this.Zr(n);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){z(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Yr;return S.forEach(t.mutations,i=>{let s=new _e(i.key,t.batchId);return n=n.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.Yr=n})}rr(e){}containsKey(e,t){let n=new _e(t,0),i=this.Yr.firstAfterOrEqual(n);return S.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,S.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var wh=class{constructor(e){this.ni=e,this.docs=function(){return new ae(U.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,i=this.docs.get(n),s=i?i.size:0,o=this.ni(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return S.resolve(n?n.document.mutableCopy():Ae.newInvalidDocument(t))}getEntries(e,t){let n=Ge();return t.forEach(i=>{let s=this.docs.get(i);n=n.insert(i,s?s.document.mutableCopy():Ae.newInvalidDocument(i))}),S.resolve(n)}getDocumentsMatchingQuery(e,t,n,i){let s=Ge(),o=t.path,c=new U(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:f}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||gd(t_(f),n)<=0||(i.has(f.key)||ks(t,f))&&(s=s.insert(f.key,f.mutableCopy()))}return S.resolve(s)}getAllFromCollectionGroup(e,t,n,i){B(9500)}ri(e,t){return S.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new Ih(this)}getSize(e){return S.resolve(this.size)}},Ih=class extends Da{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach((n,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(n)}),S.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Eh=class{constructor(e){this.persistence=e,this.ii=new tt(t=>Wn(t),Cs),this.lastRemoteSnapshotVersion=W.min(),this.highestTargetId=0,this.si=0,this.oi=new Ts,this.targetCount=0,this._i=Gr.ar()}forEachTarget(e,t){return this.ii.forEach((n,i)=>t(i)),S.resolve()}getLastRemoteSnapshotVersion(e){return S.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return S.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),S.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.si&&(this.si=t),S.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new Gr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,S.resolve()}updateTargetData(e,t){return this.hr(t),S.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,S.resolve()}removeTargets(e,t,n){let i=0,s=[];return this.ii.forEach((o,c)=>{c.sequenceNumber<=t&&n.get(c.targetId)===null&&(this.ii.delete(o),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),S.waitFor(s).next(()=>i)}getTargetCount(e){return S.resolve(this.targetCount)}getTargetData(e,t){let n=this.ii.get(t)||null;return S.resolve(n)}addMatchingKeys(e,t,n){return this.oi.Kr(t,n),S.resolve()}removeMatchingKeys(e,t,n){this.oi.Gr(t,n);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),S.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),S.resolve()}getMatchingKeysForTargetId(e,t){let n=this.oi.Jr(t);return S.resolve(n)}containsKey(e,t){return S.resolve(this.oi.containsKey(t))}};var bs=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new Ne(0),this.ci=!1,this.ci=!0,this.li=new yh,this.referenceDelegate=e(this),this.hi=new Eh(this),this.indexManager=new ah,this.remoteDocumentCache=function(i){return new wh(i)}(n=>this.referenceDelegate.Pi(n)),this.serializer=new Ta(t),this.Ti=new gh(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new _h,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.ai[e.toKey()];return n||(n=new vh(t,this.referenceDelegate),this.ai[e.toKey()]=n),n}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,n){O("MemoryPersistence","Starting transaction:",e);let i=new Th(this.ui.next());return this.referenceDelegate.Ii(),n(i).next(s=>this.referenceDelegate.di(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Ei(e,t){return S.or(Object.values(this.ai).map(n=>()=>n.containsKey(e,t)))}},Th=class extends ia{constructor(e){super(),this.currentSequenceNumber=e}},Oa=class r{constructor(e){this.persistence=e,this.Ai=new Ts,this.Ri=null}static Vi(e){return new r(e)}get mi(){if(this.Ri)return this.Ri;throw B(60996)}addReference(e,t,n){return this.Ai.addReference(n,t),this.mi.delete(n.toString()),S.resolve()}removeReference(e,t,n){return this.Ai.removeReference(n,t),this.mi.add(n.toString()),S.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),S.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach(i=>this.mi.add(i.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.mi.add(s.toString()))}).next(()=>n.removeTargetData(e,t))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return S.forEach(this.mi,n=>{let i=U.fromPath(n);return this.fi(e,i).next(s=>{s||t.removeEntry(i,W.min())})}).next(()=>(this.Ri=null,t.apply(e)))}updateLimboDocument(e,t){return this.fi(e,t).next(n=>{n?this.mi.delete(t.toString()):this.mi.add(t.toString())})}Pi(e){return 0}fi(e,t){return S.or([()=>S.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},Va=class r{constructor(e,t){this.persistence=e,this.gi=new tt(n=>Oe(n.path),(n,i)=>n.isEqual(i)),this.garbageCollector=ly(this,t)}static Vi(e,t){return new r(e,t)}Ii(){}di(e){return S.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(i=>n+i))}yr(e){let t=0;return this.gr(e,n=>{t++}).next(()=>t)}gr(e,t){return S.forEach(this.gi,(n,i)=>this.Sr(e,n,i).next(s=>s?S.resolve():t(i)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,o=>this.Sr(e,o,t).next(c=>{c||(n++,s.removeEntry(o,W.min()))})).next(()=>s.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),S.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.gi.set(n,e.currentSequenceNumber),S.resolve()}removeReference(e,t,n){return this.gi.set(n,e.currentSequenceNumber),S.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),S.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Yo(e.data.value)),t}Sr(e,t,n){return S.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return S.resolve(i!==void 0&&i>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var bh=class{constructor(e){this.serializer=e}q(e,t,n,i){let s=new sa("createOrUpgrade",t);n<1&&i>=1&&(function(u){u.createObjectStore(Ps)}(e),function(u){u.createObjectStore(ls,{keyPath:iT}),u.createObjectStore(et,{keyPath:Gm,autoIncrement:!0}).createIndex(Mn,Wm,{unique:!0}),u.createObjectStore(Nr)}(e),Og(e),function(u){u.createObjectStore(Nn)}(e));let o=S.resolve();return n<3&&i>=3&&(n!==0&&(function(u){u.deleteObjectStore(Vr),u.deleteObjectStore(Or),u.deleteObjectStore(jn)}(e),Og(e)),o=o.next(()=>function(u){let h=u.store(jn),f={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:W.min().toTimestamp(),targetCount:0};return h.put(ca,f)}(s))),n<4&&i>=4&&(n!==0&&(o=o.next(()=>function(u,h){return h.store(et).j().next(p=>{u.deleteObjectStore(et),u.createObjectStore(et,{keyPath:Gm,autoIncrement:!0}).createIndex(Mn,Wm,{unique:!0});let g=h.store(et),b=p.map(C=>g.put(C));return S.waitFor(b)})}(e,s))),o=o.next(()=>{(function(u){u.createObjectStore(xr,{keyPath:fT})})(e)})),n<5&&i>=5&&(o=o.next(()=>this.pi(s))),n<6&&i>=6&&(o=o.next(()=>(function(u){u.createObjectStore(hs)}(e),this.yi(s)))),n<7&&i>=7&&(o=o.next(()=>this.wi(s))),n<8&&i>=8&&(o=o.next(()=>this.Si(e,s))),n<9&&i>=9&&(o=o.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&i>=10&&(o=o.next(()=>this.bi(s))),n<11&&i>=11&&(o=o.next(()=>{(function(u){u.createObjectStore(rc,{keyPath:pT})})(e),function(u){u.createObjectStore(ic,{keyPath:mT})}(e)})),n<12&&i>=12&&(o=o.next(()=>{(function(u){let h=u.createObjectStore(sc,{keyPath:ET});h.createIndex(Pl,TT,{unique:!1}),h.createIndex(l_,bT,{unique:!1})})(e)})),n<13&&i>=13&&(o=o.next(()=>function(u){let h=u.createObjectStore(aa,{keyPath:oT});h.createIndex(Qo,aT),h.createIndex(o_,cT)}(e)).next(()=>this.Di(e,s)).next(()=>e.deleteObjectStore(Nn))),n<14&&i>=14&&(o=o.next(()=>this.Ci(e,s))),n<15&&i>=15&&(o=o.next(()=>function(u){u.createObjectStore(vd,{keyPath:gT,autoIncrement:!0}).createIndex(Rl,_T,{unique:!1}),u.createObjectStore(Zi,{keyPath:yT}).createIndex(c_,vT,{unique:!1}),u.createObjectStore(es,{keyPath:wT}).createIndex(u_,IT,{unique:!1})}(e))),n<16&&i>=16&&(o=o.next(()=>{t.objectStore(Zi).clear()}).next(()=>{t.objectStore(es).clear()})),n<17&&i>=17&&(o=o.next(()=>{(function(u){u.createObjectStore(wd,{keyPath:AT})})(e)})),n<18&&i>=18&&tu()&&(o=o.next(()=>{t.objectStore(Zi).clear()}).next(()=>{t.objectStore(es).clear()})),o}yi(e){let t=0;return e.store(Nn).X((n,i)=>{t+=Pa(i)}).next(()=>{let n={byteSize:t};return e.store(hs).put(Sl,n)})}pi(e){let t=e.store(ls),n=e.store(et);return t.j().next(i=>S.forEach(i,s=>{let o=IDBKeyRange.bound([s.userId,Bn],[s.userId,s.lastAcknowledgedBatchId]);return n.j(Mn,o).next(c=>S.forEach(c,u=>{z(u.userId===s.userId,18650,"Cannot process batch from unexpected user",{batchId:u.batchId});let h=Vn(this.serializer,u);return oy(e,s.userId,h).next(()=>{})}))}))}wi(e){let t=e.store(Vr),n=e.store(Nn);return e.store(jn).get(ca).next(i=>{let s=[];return n.X((o,c)=>{let u=new ne(o),h=function(p){return[0,Oe(p)]}(u);s.push(t.get(h).next(f=>f?S.resolve():(p=>t.put({targetId:0,path:Oe(p),sequenceNumber:i.highestListenSequenceNumber}))(u)))}).next(()=>S.waitFor(s))})}Si(e,t){e.createObjectStore(ds,{keyPath:dT});let n=t.store(ds),i=new Es,s=o=>{if(i.add(o)){let c=o.lastSegment(),u=o.popLast();return n.put({collectionId:c,parent:Oe(u)})}};return t.store(Nn).X({Z:!0},(o,c)=>{let u=new ne(o);return s(u.popLast())}).next(()=>t.store(Nr).X({Z:!0},([o,c,u],h)=>{let f=lt(c);return s(f.popLast())}))}bi(e){let t=e.store(Or);return t.X((n,i)=>{let s=Yi(i),o=ty(this.serializer,s);return t.put(o)})}Di(e,t){let n=t.store(Nn),i=[];return n.X((s,o)=>{let c=t.store(aa),u=function(p){return p.document?new U(ne.fromString(p.document.name).popFirst(5)):p.noDocument?U.fromSegments(p.noDocument.path):p.unknownDocument?U.fromSegments(p.unknownDocument.path):B(36783)}(o).path.toArray(),h={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};i.push(c.put(h))}).next(()=>S.waitFor(i))}Ci(e,t){let n=t.store(et),i=hy(this.serializer),s=new bs(Oa.Vi,this.serializer.gt);return n.j().next(o=>{let c=new Map;return o.forEach(u=>{var h;let f=(h=c.get(u.userId))!==null&&h!==void 0?h:Q();Vn(this.serializer,u).keys().forEach(p=>f=f.add(p)),c.set(u.userId,f)}),S.forEach(c,(u,h)=>{let f=new Ee(h),p=Aa.yt(this.serializer,f),g=s.getIndexManager(f),b=Ca.yt(f,this.serializer,g,s.referenceDelegate);return new Na(i,b,p,g).recalculateAndSaveOverlaysForDocumentKeys(new fs(t,Ne.ue),u).next()})})}};function Og(r){r.createObjectStore(Vr,{keyPath:lT}).createIndex(yd,hT,{unique:!0}),r.createObjectStore(Or,{keyPath:"targetId"}).createIndex(a_,uT,{unique:!0}),r.createObjectStore(jn)}var Qt="IndexedDbPersistence",cl=18e5,ul=5e3,ll="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",ub="main",Ah=class r{constructor(e,t,n,i,s,o,c,u,h,f,p=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Fi=s,this.window=o,this.document=c,this.Mi=h,this.xi=f,this.Oi=p,this.ui=null,this.ci=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Ni=null,this.inForeground=!1,this.Bi=null,this.Li=null,this.ki=Number.NEGATIVE_INFINITY,this.qi=g=>Promise.resolve(),!r.C())throw new F(k.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new dh(this,i),this.Qi=t+ub,this.serializer=new Ta(u),this.$i=new Dr(this.Qi,this.Oi,new bh(this.serializer)),this.li=new eh,this.hi=new uh(this.referenceDelegate,this.serializer),this.remoteDocumentCache=hy(this.serializer),this.Ti=new Zl,this.window&&this.window.localStorage?this.Ui=this.window.localStorage:(this.Ui=null,f===!1&&pe(Qt,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Ki().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new F(k.FAILED_PRECONDITION,ll);return this.Wi(),this.Gi(),this.zi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.hi.getHighestSequenceNumber(e))}).then(e=>{this.ui=new Ne(e,this.Mi)}).then(()=>{this.ci=!0}).catch(e=>(this.$i&&this.$i.close(),Promise.reject(e)))}ji(e){return this.qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.$i.setDatabaseDeletedListener(e)}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Fi.enqueueAndForget(async()=>{this.started&&await this.Ki()}))}Ki(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Wo(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Ji(e).next(t=>{t||(this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)))})}).next(()=>this.Hi(e)).next(t=>this.isPrimary&&!t?this.Yi(e).next(()=>!1):!!t&&this.Zi(e).next(()=>!0))).catch(e=>{if(mn(e))return O(Qt,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return O(Qt,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Fi.enqueueRetryable(()=>this.qi(e)),this.isPrimary=e})}Ji(e){return Qi(e).get(dr).next(t=>S.resolve(this.Xi(t)))}es(e){return Wo(e).delete(this.clientId)}async ts(){if(this.isPrimary&&!this.ns(this.ki,cl)){this.ki=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=Ie(t,xr);return n.j().next(i=>{let s=this.rs(i,cl),o=i.filter(c=>s.indexOf(c)===-1);return S.forEach(o,c=>n.delete(c.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ui)for(let t of e)this.Ui.removeItem(this.ss(t.clientId))}}zi(){this.Li=this.Fi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Ki().then(()=>this.ts()).then(()=>this.zi()))}Xi(e){return!!e&&e.ownerId===this.clientId}Hi(e){return this.xi?S.resolve(!0):Qi(e).get(dr).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,ul)&&!this._s(t.ownerId)){if(this.Xi(t)&&this.networkEnabled)return!0;if(!this.Xi(t)){if(!t.allowTabSynchronization)throw new F(k.FAILED_PRECONDITION,ll);return!1}}return!(!this.networkEnabled||!this.inForeground)||Wo(e).j().next(n=>this.rs(n,ul).find(i=>{if(this.clientId!==i.clientId){let s=!this.networkEnabled&&i.networkEnabled,o=!this.inForeground&&i.inForeground,c=this.networkEnabled===i.networkEnabled;if(s||o&&c)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&O(Qt,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.ci=!1,this.us(),this.Li&&(this.Li.cancel(),this.Li=null),this.cs(),this.ls(),await this.$i.runTransaction("shutdown","readwrite",[Ps,xr],e=>{let t=new fs(e,Ne.ue);return this.Yi(t).next(()=>this.es(t))}),this.$i.close(),this.hs()}rs(e,t){return e.filter(n=>this.ns(n.updateTimeMs,t)&&!this._s(n.clientId))}Ps(){return this.runTransaction("getActiveClients","readonly",e=>Wo(e).j().next(t=>this.rs(t,cl).map(n=>n.clientId)))}get started(){return this.ci}getGlobalsCache(){return this.li}getMutationQueue(e,t){return Ca.yt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new ch(e,this.serializer.gt.databaseId)}getDocumentOverlayCache(e){return Aa.yt(this.serializer,e)}getBundleCache(){return this.Ti}runTransaction(e,t,n){O(Qt,"Starting transaction:",e);let i=t==="readonly"?"readonly":"readwrite",s=function(u){return u===18?PT:u===17?p_:u===16?RT:u===15?Id:u===14?f_:u===13?d_:u===12?ST:u===11?h_:void B(60245)}(this.Oi),o;return this.$i.runTransaction(e,i,s,c=>(o=new fs(c,this.ui?this.ui.next():Ne.ue),t==="readwrite-primary"?this.Ji(o).next(u=>!!u||this.Hi(o)).next(u=>{if(!u)throw pe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)),new F(k.FAILED_PRECONDITION,n_);return n(o)}).next(u=>this.Zi(o).next(()=>u)):this.Ts(o).next(()=>n(o)))).then(c=>(o.raiseOnCommittedEvent(),c))}Ts(e){return Qi(e).get(dr).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,ul)&&!this._s(t.ownerId)&&!this.Xi(t)&&!(this.xi||this.allowTabSynchronization&&t.allowTabSynchronization))throw new F(k.FAILED_PRECONDITION,ll)})}Zi(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Qi(e).put(dr,t)}static C(){return Dr.C()}Yi(e){let t=Qi(e);return t.get(dr).next(n=>this.Xi(n)?(O(Qt,"Releasing primary lease."),t.delete(dr)):S.resolve())}ns(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(pe(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Wi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Bi=()=>{this.Fi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Ki()))},this.document.addEventListener("visibilitychange",this.Bi),this.inForeground=this.document.visibilityState==="visible")}cs(){this.Bi&&(this.document.removeEventListener("visibilitychange",this.Bi),this.Bi=null)}Gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Ni=()=>{this.us();let t=/(?:Version|Mobile)\/1[456]/;eu()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.Fi.enterRestrictedMode(!0),this.Fi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Ni))}ls(){this.Ni&&(this.window.removeEventListener("pagehide",this.Ni),this.Ni=null)}_s(e){var t;try{let n=((t=this.Ui)===null||t===void 0?void 0:t.getItem(this.ss(e)))!==null;return O(Qt,`Client '${e}' ${n?"is":"is not"} zombied in LocalStorage`),n}catch(n){return pe(Qt,"Failed to get zombied client id.",n),!1}}us(){if(this.Ui)try{this.Ui.setItem(this.ss(this.clientId),String(Date.now()))}catch(e){pe("Failed to set zombie client id.",e)}}hs(){if(this.Ui)try{this.Ui.removeItem(this.ss(this.clientId))}catch{}}ss(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function Qi(r){return Ie(r,Ps)}function Wo(r){return Ie(r,xr)}function dy(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}var Sh=class r{constructor(e,t,n,i){this.targetId=e,this.fromCache=t,this.Is=n,this.ds=i}static Es(e,t){let n=Q(),i=Q();for(let s of t.docChanges)switch(s.type){case 0:n=n.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new r(e,t.fromCache,n,i)}};var Rh=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var xa=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return eu()?8:r_(fe())>0?6:4}()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,n,i){let s={result:null};return this.ps(e,t).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.ys(e,t,i,n).next(o=>{s.result=o})}).next(()=>{if(s.result)return;let o=new Rh;return this.ws(e,t,o).next(c=>{if(s.result=c,this.Rs)return this.Ss(e,t,o,c.size)})}).next(()=>s.result)}Ss(e,t,n,i){return n.documentReadCount<this.Vs?(yr()<=J.DEBUG&&O("QueryEngine","SDK will not create cache indexes for query:",vr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),S.resolve()):(yr()<=J.DEBUG&&O("QueryEngine","Query:",vr(t),"scans",n.documentReadCount,"local documents and returns",i,"documents as results."),n.documentReadCount>this.fs*i?(yr()<=J.DEBUG&&O("QueryEngine","The SDK decides to create cache indexes for query:",vr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ke(t))):S.resolve())}ps(e,t){if(ig(t))return S.resolve(null);let n=Ke(t);return this.indexManager.getIndexType(e,n).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=jl(t,null,"F"),n=Ke(t)),this.indexManager.getDocumentsMatchingTarget(e,n).next(s=>{let o=Q(...s);return this.gs.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,n).next(u=>{let h=this.bs(t,c);return this.Ds(t,h,o,u.readTime)?this.ps(e,jl(t,null,"F")):this.vs(e,h,t,u)}))})))}ys(e,t,n,i){return ig(t)||i.isEqual(W.min())?S.resolve(null):this.gs.getDocuments(e,n).next(s=>{let o=this.bs(t,s);return this.Ds(t,o,n,i)?S.resolve(null):(yr()<=J.DEBUG&&O("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),vr(t)),this.vs(e,o,t,e_(i,Cr)).next(c=>c))})}bs(e,t){let n=new ie(N_(e));return t.forEach((i,s)=>{ks(e,s)&&(n=n.add(s))}),n}Ds(e,t,n,i){if(e.limit===null)return!1;if(n.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,n){return yr()<=J.DEBUG&&O("QueryEngine","Using full collection scan to execute query:",vr(t)),this.gs.getDocumentsMatchingQuery(e,t,Qe.min(),n)}vs(e,t,n,i){return this.gs.getDocumentsMatchingQuery(e,n,i).next(s=>(t.forEach(o=>{s=s.insert(o.key,o)}),s))}};var Dd="LocalStore",lb=3e8,Ph=class{constructor(e,t,n,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new ae(K),this.Ms=new tt(s=>Wn(s),Cs),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(n)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Na(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Fs))}};function fy(r,e,t,n){return new Ph(r,e,t,n)}async function py(r,e){let t=$(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let i;return t.mutationQueue.getAllMutationBatches(n).next(s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(n))).next(s=>{let o=[],c=[],u=Q();for(let h of i){o.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}for(let h of s){c.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(n,u).next(h=>({Bs:h,removedBatchIds:o,addedBatchIds:c}))})})}function hb(r,e){let t=$(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return function(c,u,h,f){let p=h.batch,g=p.keys(),b=S.resolve();return g.forEach(C=>{b=b.next(()=>f.getEntry(u,C)).next(V=>{let R=h.docVersions.get(C);z(R!==null,48541),V.version.compareTo(R)<0&&(p.applyToRemoteDocument(V,h),V.isValidDocument()&&(V.setReadTime(h.commitVersion),f.addEntry(V)))})}),b.next(()=>c.mutationQueue.removeMutationBatch(u,p))}(t,n,e,s).next(()=>s.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,function(c){let u=Q();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u}(e))).next(()=>t.localDocuments.getDocuments(n,i))})}function my(r){let e=$(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.hi.getLastRemoteSnapshotVersion(t))}function db(r,e){let t=$(r),n=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let o=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach((f,p)=>{let g=i.get(p);if(!g)return;c.push(t.hi.removeMatchingKeys(s,f.removedDocuments,p).next(()=>t.hi.addMatchingKeys(s,f.addedDocuments,p)));let b=g.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(p)!==null?b=b.withResumeToken(ve.EMPTY_BYTE_STRING,W.min()).withLastLimboFreeSnapshotVersion(W.min()):f.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(f.resumeToken,n)),i=i.insert(p,b),function(V,R,x){return V.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-V.snapshotVersion.toMicroseconds()>=lb?!0:x.addedDocuments.size+x.modifiedDocuments.size+x.removedDocuments.size>0}(g,b,f)&&c.push(t.hi.updateTargetData(s,b))});let u=Ge(),h=Q();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,f))}),c.push(fb(s,o,e.documentUpdates).next(f=>{u=f.Ls,h=f.ks})),!n.isEqual(W.min())){let f=t.hi.getLastRemoteSnapshotVersion(s).next(p=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,n));c.push(f)}return S.waitFor(c).next(()=>o.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,h)).next(()=>u)}).then(s=>(t.Fs=i,s))}function fb(r,e,t){let n=Q(),i=Q();return t.forEach(s=>n=n.add(s)),e.getEntries(r,n).next(s=>{let o=Ge();return t.forEach((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(W.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):O(Dd,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)}),{Ls:o,ks:i}})}function pb(r,e){let t=$(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=Bn),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function La(r,e){let t=$(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let i;return t.hi.getTargetData(n,e).next(s=>s?(i=s,S.resolve(i)):t.hi.allocateTargetId(n).next(o=>(i=new zr(e,o,"TargetPurposeListen",n.currentSequenceNumber),t.hi.addTargetData(n,i).next(()=>i))))}).then(n=>{let i=t.Fs.get(n.targetId);return(i===null||n.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(n.targetId,n),t.Ms.set(e,n.targetId)),n})}async function Wr(r,e,t){let n=$(r),i=n.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",s,o=>n.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!mn(o))throw o;O(Dd,`Failed to update sequence numbers for target ${e}: ${o}`)}n.Fs=n.Fs.remove(e),n.Ms.delete(i.target)}function Ch(r,e,t){let n=$(r),i=W.min(),s=Q();return n.persistence.runTransaction("Execute query","readwrite",o=>function(u,h,f){let p=$(u),g=p.Ms.get(f);return g!==void 0?S.resolve(p.Fs.get(g)):p.hi.getTargetData(h,f)}(n,o,Ke(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,n.hi.getMatchingKeysForTargetId(o,c.targetId).next(u=>{s=u})}).next(()=>n.Cs.getDocumentsMatchingQuery(o,e,t?i:W.min(),t?s:Q())).next(c=>(yy(n,D_(e),c),{documents:c,qs:s})))}function gy(r,e){let t=$(r),n=$(t.hi),i=t.Fs.get(e);return i?Promise.resolve(i.target):t.persistence.runTransaction("Get target data","readonly",s=>n.Et(s,e).next(o=>o?o.target:null))}function _y(r,e){let t=$(r),n=t.xs.get(e)||W.min();return t.persistence.runTransaction("Get new document changes","readonly",i=>t.Os.getAllFromCollectionGroup(i,e,e_(n,Cr),Number.MAX_SAFE_INTEGER)).then(i=>(yy(t,e,i),i))}function yy(r,e,t){let n=r.xs.get(e)||W.min();t.forEach((i,s)=>{s.readTime.compareTo(n)>0&&(n=s.readTime)}),r.xs.set(e,n)}var vy="firestore_clients";function Vg(r,e){return`${vy}_${r}_${e}`}var wy="firestore_mutations";function xg(r,e,t){let n=`${wy}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var Iy="firestore_targets";function hl(r,e){return`${Iy}_${r}_${e}`}var ut="SharedClientState",Ma=class r{constructor(e,t,n,i){this.user=e,this.batchId=t,this.state=n,this.error=i}static Ks(e,t,n){let i=JSON.parse(n),s,o=typeof i=="object"&&["pending","acknowledged","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return o&&i.error&&(o=typeof i.error.message=="string"&&typeof i.error.code=="string",o&&(s=new F(i.error.code,i.error.message))),o?new r(e,t,i.state,s):(pe(ut,`Failed to parse mutation state for ID '${t}': ${n}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},ss=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static Ks(e,t){let n=JSON.parse(t),i,s=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return s&&n.error&&(s=typeof n.error.message=="string"&&typeof n.error.code=="string",s&&(i=new F(n.error.code,n.error.message))),s?new r(e,n.state,i):(pe(ut,`Failed to parse target state for ID '${e}': ${t}`),null)}Ws(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Fa=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ks(e,t){let n=JSON.parse(t),i=typeof n=="object"&&n.activeTargetIds instanceof Array,s=Rd();for(let o=0;i&&o<n.activeTargetIds.length;++o)i=i_(n.activeTargetIds[o]),s=s.add(n.activeTargetIds[o]);return i?new r(e,s):(pe(ut,`Failed to parse client data for instance '${e}': ${t}`),null)}},kh=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static Ks(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(pe(ut,`Failed to parse online state: ${e}`),null)}},As=class{constructor(){this.activeTargetIds=Rd()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},os=class{constructor(e,t,n,i,s){this.window=e,this.Fi=t,this.persistenceKey=n,this.js=i,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Js=this.Hs.bind(this),this.Ys=new ae(K),this.started=!1,this.Zs=[];let o=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Xs=Vg(this.persistenceKey,this.js),this.eo=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ys=this.Ys.insert(this.js,new As),this.no=new RegExp(`^${vy}_${o}_([^_]*)$`),this.ro=new RegExp(`^${wy}_${o}_(\\d+)(?:_(.*))?$`),this.io=new RegExp(`^${Iy}_${o}_(\\d+)$`),this.so=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.oo=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.Js)}static C(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Ps();for(let n of e){if(n===this.js)continue;let i=this.getItem(Vg(this.persistenceKey,n));if(i){let s=Fa.Ks(n,i);s&&(this.Ys=this.Ys.insert(s.clientId,s))}}this._o();let t=this.storage.getItem(this.so);if(t){let n=this.ao(t);n&&this.uo(n)}for(let n of this.Zs)this.Hs(n);this.Zs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.eo,JSON.stringify(e))}getAllActiveQueryTargets(){return this.co(this.Ys)}isActiveQueryTarget(e){let t=!1;return this.Ys.forEach((n,i)=>{i.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.lo(e,"pending")}updateMutationState(e,t,n){this.lo(e,t,n),this.ho(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let i=this.storage.getItem(hl(this.persistenceKey,e));if(i){let s=ss.Ks(e,i);s&&(n=s.state)}}return t&&this.Po.Gs(e),this._o(),n}removeLocalQueryTarget(e){this.Po.zs(e),this._o()}isLocalQueryTarget(e){return this.Po.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(hl(this.persistenceKey,e))}updateQueryState(e,t,n){this.To(e,t,n)}handleUserChange(e,t,n){t.forEach(i=>{this.ho(i)}),this.currentUser=e,n.forEach(i=>{this.addPendingMutation(i)})}setOnlineState(e){this.Io(e)}notifyBundleLoaded(e){this.Eo(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Js),this.removeItem(this.Xs),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return O(ut,"READ",e,t),t}setItem(e,t){O(ut,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){O(ut,"REMOVE",e),this.storage.removeItem(e)}Hs(e){let t=e;if(t.storageArea===this.storage){if(O(ut,"EVENT",t.key,t.newValue),t.key===this.Xs)return void pe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Fi.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.no.test(t.key)){if(t.newValue==null){let n=this.Ao(t.key);return this.Ro(n,null)}{let n=this.Vo(t.key,t.newValue);if(n)return this.Ro(n.clientId,n)}}else if(this.ro.test(t.key)){if(t.newValue!==null){let n=this.mo(t.key,t.newValue);if(n)return this.fo(n)}}else if(this.io.test(t.key)){if(t.newValue!==null){let n=this.po(t.key,t.newValue);if(n)return this.yo(n)}}else if(t.key===this.so){if(t.newValue!==null){let n=this.ao(t.newValue);if(n)return this.uo(n)}}else if(t.key===this.eo){let n=function(s){let o=Ne.ue;if(s!=null)try{let c=JSON.parse(s);z(typeof c=="number",30636,{wo:s}),o=c}catch(c){pe(ut,"Failed to read sequence number from WebStorage",c)}return o}(t.newValue);n!==Ne.ue&&this.sequenceNumberHandler(n)}else if(t.key===this.oo){let n=this.So(t.newValue);await Promise.all(n.map(i=>this.syncEngine.bo(i)))}}}else this.Zs.push(t)})}}get Po(){return this.Ys.get(this.js)}_o(){this.setItem(this.Xs,this.Po.Ws())}lo(e,t,n){let i=new Ma(this.currentUser,e,t,n),s=xg(this.persistenceKey,this.currentUser,e);this.setItem(s,i.Ws())}ho(e){let t=xg(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Io(e){let t={clientId:this.js,onlineState:e};this.storage.setItem(this.so,JSON.stringify(t))}To(e,t,n){let i=hl(this.persistenceKey,e),s=new ss(e,t,n);this.setItem(i,s.Ws())}Eo(e){let t=JSON.stringify(Array.from(e));this.setItem(this.oo,t)}Ao(e){let t=this.no.exec(e);return t?t[1]:null}Vo(e,t){let n=this.Ao(e);return Fa.Ks(n,t)}mo(e,t){let n=this.ro.exec(e),i=Number(n[1]),s=n[2]!==void 0?n[2]:null;return Ma.Ks(new Ee(s),i,t)}po(e,t){let n=this.io.exec(e),i=Number(n[1]);return ss.Ks(i,t)}ao(e){return kh.Ks(e)}So(e){return JSON.parse(e)}async fo(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Do(e.batchId,e.state,e.error);O(ut,`Ignoring mutation for non-active user ${e.user.uid}`)}yo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Ro(e,t){let n=t?this.Ys.insert(e,t):this.Ys.remove(e),i=this.co(this.Ys),s=this.co(n),o=[],c=[];return s.forEach(u=>{i.has(u)||o.push(u)}),i.forEach(u=>{s.has(u)||c.push(u)}),this.syncEngine.Co(o,c).then(()=>{this.Ys=n})}uo(e){this.Ys.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}co(e){let t=Rd();return e.forEach((n,i)=>{t=t.unionWith(i.activeTargetIds)}),t}},Ua=class{constructor(){this.Fo=new As,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,n){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new As,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Dh=class{xo(e){}shutdown(){}};var Lg="ConnectivityMonitor",qa=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){O(Lg,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){O(Lg,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Ko=null;function Nh(){return Ko===null?Ko=function(){return 268435456+Math.round(2147483648*Math.random())}():Ko++,"0x"+Ko.toString(16)}var dl="RestConnection",mb={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Oh=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${n}/databases/${i}`,this.Ko=this.databaseId.database===ha?`project_id=${n}`:`project_id=${n}&database_id=${i}`}Wo(e,t,n,i,s){let o=Nh(),c=this.Go(e,t.toUriEncodedString());O(dl,`Sending RPC '${e}' ${o}:`,c,n);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,i,s);let{host:h}=new URL(c),f=Ut(h);return this.jo(e,c,u,n,f).then(p=>(O(dl,`Received RPC '${e}' ${o}: `,p),p),p=>{throw nn(dl,`RPC '${e}' ${o} failed with error: `,p,"url: ",c,"request:",n),p})}Jo(e,t,n,i,s,o){return this.Wo(e,t,n,i,s)}zo(e,t,n){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Zr}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((i,s)=>e[s]=i),n&&n.headers.forEach((i,s)=>e[s]=i)}Go(e,t){let n=mb[e];return`${this.$o}/v1/${t}:${n}`}terminate(){}};var Vh=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var De="WebChannelConnection",xh=class extends Oh{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,n,i,s){let o=Nh();return new Promise((c,u)=>{let h=new nl;h.setWithCredentials(!0),h.listenOnce(rl.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case Gi.NO_ERROR:let p=h.getResponseJson();O(De,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(p)),c(p);break;case Gi.TIMEOUT:O(De,`RPC '${e}' ${o} timed out`),u(new F(k.DEADLINE_EXCEEDED,"Request time out"));break;case Gi.HTTP_ERROR:let g=h.getStatus();if(O(De,`RPC '${e}' ${o} failed with status:`,g,"response text:",h.getResponseText()),g>0){let b=h.getResponseJson();Array.isArray(b)&&(b=b[0]);let C=b?.error;if(C&&C.status&&C.message){let V=function(x){let N=x.toLowerCase().replace(/_/g,"-");return Object.values(k).indexOf(N)>=0?N:k.UNKNOWN}(C.status);u(new F(V,C.message))}else u(new F(k.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new F(k.UNAVAILABLE,"Connection failed."));break;default:B(9055,{c_:e,streamId:o,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{O(De,`RPC '${e}' ${o} completed.`)}});let f=JSON.stringify(i);O(De,`RPC '${e}' ${o} sending request:`,i),h.send(t,"POST",f,n,15)})}P_(e,t,n){let i=Nh(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=ol(),c=sl(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,n),u.encodeInitMessageHeaders=!0;let f=s.join("");O(De,`Creating RPC '${e}' stream ${i}: ${f}`,u);let p=o.createWebChannel(f,u);this.T_(p);let g=!1,b=!1,C=new Vh({Ho:R=>{b?O(De,`Not sending because RPC '${e}' stream ${i} is closed:`,R):(g||(O(De,`Opening RPC '${e}' stream ${i} transport.`),p.open(),g=!0),O(De,`RPC '${e}' stream ${i} sending:`,R),p.send(R))},Yo:()=>p.close()}),V=(R,x,N)=>{R.listen(x,D=>{try{N(D)}catch(G){setTimeout(()=>{throw G},0)}})};return V(p,hr.EventType.OPEN,()=>{b||(O(De,`RPC '${e}' stream ${i} transport opened.`),C.s_())}),V(p,hr.EventType.CLOSE,()=>{b||(b=!0,O(De,`RPC '${e}' stream ${i} transport closed`),C.__(),this.I_(p))}),V(p,hr.EventType.ERROR,R=>{b||(b=!0,nn(De,`RPC '${e}' stream ${i} transport errored. Name:`,R.name,"Message:",R.message),C.__(new F(k.UNAVAILABLE,"The operation could not be completed")))}),V(p,hr.EventType.MESSAGE,R=>{var x;if(!b){let N=R.data[0];z(!!N,16349);let D=N,G=D?.error||((x=D[0])===null||x===void 0?void 0:x.error);if(G){O(De,`RPC '${e}' stream ${i} received error:`,G);let M=G.status,q=function(v){let I=ge[v];if(I!==void 0)return $_(I)}(M),w=G.message;q===void 0&&(q=k.INTERNAL,w="Unknown error status: "+M+" with message "+G.message),b=!0,C.__(new F(q,w)),p.close()}else O(De,`RPC '${e}' stream ${i} received:`,N),C.a_(N)}}),V(c,il.STAT_EVENT,R=>{R.stat===jo.PROXY?O(De,`RPC '${e}' stream ${i} detected buffering proxy`):R.stat===jo.NOPROXY&&O(De,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{C.o_()},0),C}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(t=>t===e)}};function Ey(){return typeof window<"u"?window:null}function ta(){return typeof document<"u"?document:null}function lc(r){return new Hl(r,!0)}var Ba=class{constructor(e,t,n=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=n,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),n=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-n);i>0&&O("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var Mg="PersistentStream",ja=class{constructor(e,t,n,i,s,o,c,u){this.Fi=e,this.w_=n,this.S_=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Ba(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===k.RESOURCE_EXHAUSTED?(pe(t.toString()),pe("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===k.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,i])=>{this.b_===t&&this.W_(n,i)},n=>{e(()=>{let i=new F(k.UNKNOWN,"Fetching auth token failed: "+n.message);return this.G_(i)})})}W_(e,t){let n=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo(()=>{n(()=>this.listener.Zo())}),this.stream.e_(()=>{n(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{n(()=>this.G_(i))}),this.stream.onMessage(i=>{n(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return O(Mg,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget(()=>this.b_===e?t():(O(Mg,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Lh=class extends ja{constructor(e,t,n,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,i,o),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=ZT(this.serializer,e),n=function(s){if(!("targetChange"in s))return W.min();let o=s.targetChange;return o.targetIds&&o.targetIds.length?W.min():o.readTime?Me(o.readTime):W.min()}(e);return this.listener.J_(t,n)}H_(e){let t={};t.database=Yl(this.serializer),t.addTarget=function(s,o){let c,u=o.target;if(c=pa(u)?{documents:Q_(s,u)}:{query:J_(s,u).Vt},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=z_(s,o.resumeToken);let h=Ql(s,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(W.min())>0){c.readTime=$r(s,o.snapshotVersion.toTimestamp());let h=Ql(s,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);let n=tb(this.serializer,e);n&&(t.labels=n),this.k_(t)}Y_(e){let t={};t.database=Yl(this.serializer),t.removeTarget=e,this.k_(t)}},Mh=class extends ja{constructor(e,t,n,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,i,o),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return z(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,z(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){z(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=eb(e.writeResults,e.commitTime),n=Me(e.commitTime);return this.listener.ta(n,t)}na(){let e={};e.database=Yl(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>Ea(this.serializer,n))};this.k_(t)}};var Fh=class{},Uh=class extends Fh{constructor(e,t,n,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new F(k.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,n,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Wo(e,Jl(t,n),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new F(k.UNKNOWN,s.toString())})}Jo(e,t,n,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Jo(e,Jl(t,n),i,o,c,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new F(k.UNKNOWN,o.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},qh=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(pe(t),this._a=!1):O("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var Yn="RemoteStore",Bh=class{constructor(e,t,n,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(o=>{n.enqueueAndForget(async()=>{er(this)&&(O(Yn,"Restarting streams for network reachability change."),await async function(u){let h=$(u);h.Ia.add(4),await Ds(h),h.Aa.set("Unknown"),h.Ia.delete(4),await hc(h)}(this))})}),this.Aa=new qh(n,i)}};async function hc(r){if(er(r))for(let e of r.da)await e(!0)}async function Ds(r){for(let e of r.da)await e(!1)}function dc(r,e){let t=$(r);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Vd(t)?Od(t):ti(t).x_()&&Nd(t,e))}function Kr(r,e){let t=$(r),n=ti(t);t.Ta.delete(e),n.x_()&&Ty(t,e),t.Ta.size===0&&(n.x_()?n.B_():er(t)&&t.Aa.set("Unknown"))}function Nd(r,e){if(r.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(W.min())>0){let t=r.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ti(r).H_(e)}function Ty(r,e){r.Ra.$e(e),ti(r).Y_(e)}function Od(r){r.Ra=new Kl({getRemoteKeysForTarget:e=>r.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>r.Ta.get(e)||null,lt:()=>r.datastore.serializer.databaseId}),ti(r).start(),r.Aa.aa()}function Vd(r){return er(r)&&!ti(r).M_()&&r.Ta.size>0}function er(r){return $(r).Ia.size===0}function by(r){r.Ra=void 0}async function gb(r){r.Aa.set("Online")}async function _b(r){r.Ta.forEach((e,t)=>{Nd(r,e)})}async function yb(r,e){by(r),Vd(r)?(r.Aa.la(e),Od(r)):r.Aa.set("Unknown")}async function vb(r,e,t){if(r.Aa.set("Online"),e instanceof va&&e.state===2&&e.cause)try{await async function(i,s){let o=s.cause;for(let c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,o),i.Ta.delete(c),i.Ra.removeTarget(c))}(r,e)}catch(n){O(Yn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await $a(r,n)}else if(e instanceof Ar?r.Ra.Ye(e):e instanceof ya?r.Ra.it(e):r.Ra.et(e),!t.isEqual(W.min()))try{let n=await my(r.localStore);t.compareTo(n)>=0&&await function(s,o){let c=s.Ra.Pt(o);return c.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let f=s.Ta.get(h);f&&s.Ta.set(h,f.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,h)=>{let f=s.Ta.get(u);if(!f)return;s.Ta.set(u,f.withResumeToken(ve.EMPTY_BYTE_STRING,f.snapshotVersion)),Ty(s,u);let p=new zr(f.target,u,h,f.sequenceNumber);Nd(s,p)}),s.remoteSyncer.applyRemoteEvent(c)}(r,t)}catch(n){O(Yn,"Failed to raise snapshot:",n),await $a(r,n)}}async function $a(r,e,t){if(!mn(e))throw e;r.Ia.add(1),await Ds(r),r.Aa.set("Offline"),t||(t=()=>my(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{O(Yn,"Retrying IndexedDB access"),await t(),r.Ia.delete(1),await hc(r)})}function Ay(r,e){return e().catch(t=>$a(r,t,e))}async function ei(r){let e=$(r),t=hn(e),n=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Bn;for(;wb(e);)try{let i=await pb(e.localStore,n);if(i===null){e.Pa.length===0&&t.B_();break}n=i.batchId,Ib(e,i)}catch(i){await $a(e,i)}Sy(e)&&Ry(e)}function wb(r){return er(r)&&r.Pa.length<10}function Ib(r,e){r.Pa.push(e);let t=hn(r);t.x_()&&t.Z_&&t.X_(e.mutations)}function Sy(r){return er(r)&&!hn(r).M_()&&r.Pa.length>0}function Ry(r){hn(r).start()}async function Eb(r){hn(r).na()}async function Tb(r){let e=hn(r);for(let t of r.Pa)e.X_(t.mutations)}async function bb(r,e,t){let n=r.Pa.shift(),i=zl.from(n,e,t);await Ay(r,()=>r.remoteSyncer.applySuccessfulWrite(i)),await ei(r)}async function Ab(r,e){e&&hn(r).Z_&&await async function(n,i){if(function(o){return WT(o)&&o!==k.ABORTED}(i.code)){let s=n.Pa.shift();hn(n).N_(),await Ay(n,()=>n.remoteSyncer.rejectFailedWrite(s.batchId,i)),await ei(n)}}(r,e),Sy(r)&&Ry(r)}async function Fg(r,e){let t=$(r);t.asyncQueue.verifyOperationInProgress(),O(Yn,"RemoteStore received new credentials");let n=er(t);t.Ia.add(3),await Ds(t),n&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await hc(t)}async function jh(r,e){let t=$(r);e?(t.Ia.delete(2),await hc(t)):e||(t.Ia.add(2),await Ds(t),t.Aa.set("Unknown"))}function ti(r){return r.Va||(r.Va=function(t,n,i){let s=$(t);return s.ia(),new Lh(n,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(r.datastore,r.asyncQueue,{Zo:gb.bind(null,r),e_:_b.bind(null,r),n_:yb.bind(null,r),J_:vb.bind(null,r)}),r.da.push(async e=>{e?(r.Va.N_(),Vd(r)?Od(r):r.Aa.set("Unknown")):(await r.Va.stop(),by(r))})),r.Va}function hn(r){return r.ma||(r.ma=function(t,n,i){let s=$(t);return s.ia(),new Mh(n,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(r.datastore,r.asyncQueue,{Zo:()=>Promise.resolve(),e_:Eb.bind(null,r),n_:Ab.bind(null,r),ea:Tb.bind(null,r),ta:bb.bind(null,r)}),r.da.push(async e=>{e?(r.ma.N_(),await ei(r)):(await r.ma.stop(),r.Pa.length>0&&(O(Yn,`Stopping write stream with ${r.Pa.length} pending writes`),r.Pa=[]))})),r.ma}var $h=class r{constructor(e,t,n,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=i,this.removalCallback=s,this.deferred=new dt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,i,s){let o=Date.now()+n,c=new r(e,t,o,i,s);return c.start(n),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new F(k.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function xd(r,e){if(pe("AsyncQueue",`${e}: ${r}`),mn(r))return new F(k.UNAVAILABLE,`${e}: ${r}`);throw r}var za=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||U.comparator(t.key,n.key):(t,n)=>U.comparator(t.key,n.key),this.keyedMap=Ji(),this.sortedSet=new ae(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=n.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};var Ga=class{constructor(){this.fa=new ae(U.comparator)}track(e){let t=e.doc.key,n=this.fa.get(t);n?e.type!==0&&n.type===3?this.fa=this.fa.insert(t,e):e.type===3&&n.type!==1?this.fa=this.fa.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.fa=this.fa.remove(t):e.type===1&&n.type===2?this.fa=this.fa.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):B(63341,{At:e,ga:n}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal((t,n)=>{e.push(n)}),e}},Hr=class r{constructor(e,t,n,i,s,o,c,u,h){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,n,i,s){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new r(e,t,za.emptySet(t),o,n,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&uc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==n[i].type||!t[i].doc.isEqual(n[i].doc))return!1;return!0}};var zh=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}},Gh=class{constructor(){this.queries=Ug(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,n){let i=$(t),s=i.queries;i.queries=Ug(),s.forEach((o,c)=>{for(let u of c.wa)u.onError(n)})})(this,new F(k.ABORTED,"Firestore shutting down"))}};function Ug(){return new tt(r=>k_(r),uc)}async function Sb(r,e){let t=$(r),n=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(n=2):(s=new zh,n=e.ba()?0:1);try{switch(n){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(o){let c=xd(o,`Initialization of query '${vr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&Ld(t)}async function Rb(r,e){let t=$(r),n=e.query,i=3,s=t.queries.get(n);if(s){let o=s.wa.indexOf(e);o>=0&&(s.wa.splice(o,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function Pb(r,e){let t=$(r),n=!1;for(let i of e){let s=i.query,o=t.queries.get(s);if(o){for(let c of o.wa)c.Ca(i)&&(n=!0);o.ya=i}}n&&Ld(t)}function Cb(r,e,t){let n=$(r),i=n.queries.get(e);if(i)for(let s of i.wa)s.onError(t);n.queries.delete(e)}function Ld(r){r.Da.forEach(e=>{e.next()})}var Wh,qg;(qg=Wh||(Wh={})).Fa="default",qg.Cache="cache";var Kh=class{constructor(e,t,n){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=n||{}}Ca(e){if(!this.options.includeMetadataChanges){let n=[];for(let i of e.docChanges)i.type!==3&&n.push(i);e=new Hr(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let n=t!=="Offline";return(!this.options.ka||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Hr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Wh.Cache}};var Wa=class{constructor(e){this.key=e}},Ka=class{constructor(e){this.key=e}},Hh=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Q(),this.mutatedKeys=Q(),this.Xa=N_(e),this.eu=new za(this.Xa)}get tu(){return this.Ha}nu(e,t){let n=t?t.ru:new Ga,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,o=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((f,p)=>{let g=i.get(f),b=ks(this.query,p)?p:null,C=!!g&&this.mutatedKeys.has(g.key),V=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations),R=!1;g&&b?g.data.isEqual(b.data)?C!==V&&(n.track({type:3,doc:b}),R=!0):this.iu(g,b)||(n.track({type:2,doc:b}),R=!0,(u&&this.Xa(b,u)>0||h&&this.Xa(b,h)<0)&&(c=!0)):!g&&b?(n.track({type:0,doc:b}),R=!0):g&&!b&&(n.track({type:1,doc:g}),R=!0,(u||h)&&(c=!0)),R&&(b?(o=o.add(b),s=V?s.add(f):s.delete(f)):(o=o.delete(f),s=s.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){let f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),s=s.delete(f.key),n.track({type:1,doc:f})}return{eu:o,ru:n,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let o=e.ru.pa();o.sort((f,p)=>function(b,C){let V=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return B(20277,{At:R})}};return V(b)-V(C)}(f.type,p.type)||this.Xa(f.doc,p.doc)),this.su(n),i=i!=null&&i;let c=t&&!i?this.ou():[],u=this.Za.size===0&&this.current&&!i?1:0,h=u!==this.Ya;return this.Ya=u,o.length!==0||h?{snapshot:new Hr(this.query,e.eu,s,o,e.mutatedKeys,u===0,h,!1,!!n&&n.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Ga,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(t=>this.Ha=this.Ha.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ha=this.Ha.delete(t)),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=Q(),this.eu.forEach(n=>{this.au(n.key)&&(this.Za=this.Za.add(n.key))});let t=[];return e.forEach(n=>{this.Za.has(n)||t.push(new Ka(n))}),this.Za.forEach(n=>{e.has(n)||t.push(new Wa(n))}),t}uu(e){this.Ha=e.qs,this.Za=Q();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Hr.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},ni="SyncEngine",Qh=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Jh=class{constructor(e){this.key=e,this.lu=!1}},Yh=class{constructor(e,t,n,i,s,o){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new tt(c=>k_(c),uc),this.Tu=new Map,this.Iu=new Set,this.du=new ae(U.comparator),this.Eu=new Map,this.Au=new Ts,this.Ru={},this.Vu=new Map,this.mu=Gr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function kb(r,e,t=!0){let n=fc(r),i,s=n.Pu.get(e);return s?(n.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Py(n,e,t,!0),i}async function Db(r,e){let t=fc(r);await Py(t,e,!0,!1)}async function Py(r,e,t,n){let i=await La(r.localStore,Ke(e)),s=i.targetId,o=r.sharedClientState.addLocalQueryTarget(s,t),c;return n&&(c=await Md(r,e,s,o==="current",i.resumeToken)),r.isPrimaryClient&&t&&dc(r.remoteStore,i),c}async function Md(r,e,t,n,i){r.gu=(p,g,b)=>async function(V,R,x,N){let D=R.view.nu(x);D.Ds&&(D=await Ch(V.localStore,R.query,!1).then(({documents:w})=>R.view.nu(w,D)));let G=N&&N.targetChanges.get(R.targetId),M=N&&N.targetMismatches.get(R.targetId)!=null,q=R.view.applyChanges(D,V.isPrimaryClient,G,M);return Xh(V,R.targetId,q._u),q.snapshot}(r,p,g,b);let s=await Ch(r.localStore,e,!0),o=new Hh(e,s.qs),c=o.nu(s.documents),u=Is.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",i),h=o.applyChanges(c,r.isPrimaryClient,u);Xh(r,t,h._u);let f=new Qh(e,t,o);return r.Pu.set(e,f),r.Tu.has(t)?r.Tu.get(t).push(e):r.Tu.set(t,[e]),h.snapshot}async function Nb(r,e,t){let n=$(r),i=n.Pu.get(e),s=n.Tu.get(i.targetId);if(s.length>1)return n.Tu.set(i.targetId,s.filter(o=>!uc(o,e))),void n.Pu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(i.targetId),n.sharedClientState.isActiveQueryTarget(i.targetId)||await Wr(n.localStore,i.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(i.targetId),t&&Kr(n.remoteStore,i.targetId),Qr(n,i.targetId)}).catch(pn)):(Qr(n,i.targetId),await Wr(n.localStore,i.targetId,!0))}async function Ob(r,e){let t=$(r),n=t.Pu.get(e),i=t.Tu.get(n.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Kr(t.remoteStore,n.targetId))}async function Vb(r,e,t){let n=Bd(r);try{let i=await function(o,c){let u=$(o),h=le.now(),f=c.reduce((b,C)=>b.add(C.key),Q()),p,g;return u.persistence.runTransaction("Locally write mutations","readwrite",b=>{let C=Ge(),V=Q();return u.Os.getEntries(b,f).next(R=>{C=R,C.forEach((x,N)=>{N.isValidDocument()||(V=V.add(x))})}).next(()=>u.localDocuments.getOverlayedDocuments(b,C)).next(R=>{p=R;let x=[];for(let N of c){let D=GT(N,p.get(N.key).overlayedDocument);D!=null&&x.push(new nt(N.key,D,T_(D.value.mapValue),We.exists(!0)))}return u.mutationQueue.addMutationBatch(b,h,x,c)}).next(R=>{g=R;let x=R.applyToLocalDocumentSet(p,V);return u.documentOverlayCache.saveOverlays(b,R.batchId,x)})}).then(()=>({batchId:g.batchId,changes:V_(p)}))}(n.localStore,e);n.sharedClientState.addPendingMutation(i.batchId),function(o,c,u){let h=o.Ru[o.currentUser.toKey()];h||(h=new ae(K)),h=h.insert(c,u),o.Ru[o.currentUser.toKey()]=h}(n,i.batchId,t),await _n(n,i.changes),await ei(n.remoteStore)}catch(i){let s=xd(i,"Failed to persist write");t.reject(s)}}async function Cy(r,e){let t=$(r);try{let n=await db(t.localStore,e);e.targetChanges.forEach((i,s)=>{let o=t.Eu.get(s);o&&(z(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.lu=!0:i.modifiedDocuments.size>0?z(o.lu,14607):i.removedDocuments.size>0&&(z(o.lu,42227),o.lu=!1))}),await _n(t,n,e)}catch(n){await pn(n)}}function Bg(r,e,t){let n=$(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let i=[];n.Pu.forEach((s,o)=>{let c=o.view.va(e);c.snapshot&&i.push(c.snapshot)}),function(o,c){let u=$(o);u.onlineState=c;let h=!1;u.queries.forEach((f,p)=>{for(let g of p.wa)g.va(c)&&(h=!0)}),h&&Ld(u)}(n.eventManager,e),i.length&&n.hu.J_(i),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function xb(r,e,t){let n=$(r);n.sharedClientState.updateQueryState(e,"rejected",t);let i=n.Eu.get(e),s=i&&i.key;if(s){let o=new ae(U.comparator);o=o.insert(s,Ae.newNoDocument(s,W.min()));let c=Q().add(s),u=new ws(W.min(),new Map,new ae(K),o,c);await Cy(n,u),n.du=n.du.remove(s),n.Eu.delete(e),qd(n)}else await Wr(n.localStore,e,!1).then(()=>Qr(n,e,t)).catch(pn)}async function Lb(r,e){let t=$(r),n=e.batch.batchId;try{let i=await hb(t.localStore,e);Ud(t,n,null),Fd(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await _n(t,i)}catch(i){await pn(i)}}async function Mb(r,e,t){let n=$(r);try{let i=await function(o,c){let u=$(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let f;return u.mutationQueue.lookupMutationBatch(h,c).next(p=>(z(p!==null,37113),f=p.keys(),u.mutationQueue.removeMutationBatch(h,p))).next(()=>u.mutationQueue.performConsistencyCheck(h)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(h,f,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f)).next(()=>u.localDocuments.getDocuments(h,f))})}(n.localStore,e);Ud(n,e,t),Fd(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await _n(n,i)}catch(i){await pn(i)}}function Fd(r,e){(r.Vu.get(e)||[]).forEach(t=>{t.resolve()}),r.Vu.delete(e)}function Ud(r,e,t){let n=$(r),i=n.Ru[n.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),n.Ru[n.currentUser.toKey()]=i}}function Qr(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Tu.get(e))r.Pu.delete(n),t&&r.hu.pu(n,t);r.Tu.delete(e),r.isPrimaryClient&&r.Au.zr(e).forEach(n=>{r.Au.containsKey(n)||ky(r,n)})}function ky(r,e){r.Iu.delete(e.path.canonicalString());let t=r.du.get(e);t!==null&&(Kr(r.remoteStore,t),r.du=r.du.remove(e),r.Eu.delete(t),qd(r))}function Xh(r,e,t){for(let n of t)n instanceof Wa?(r.Au.addReference(n.key,e),Fb(r,n)):n instanceof Ka?(O(ni,"Document no longer in limbo: "+n.key),r.Au.removeReference(n.key,e),r.Au.containsKey(n.key)||ky(r,n.key)):B(19791,{yu:n})}function Fb(r,e){let t=e.key,n=t.path.canonicalString();r.du.get(t)||r.Iu.has(n)||(O(ni,"New document in limbo: "+t),r.Iu.add(n),qd(r))}function qd(r){for(;r.Iu.size>0&&r.du.size<r.maxConcurrentLimboResolutions;){let e=r.Iu.values().next().value;r.Iu.delete(e);let t=new U(ne.fromString(e)),n=r.mu.next();r.Eu.set(n,new Jh(t)),r.du=r.du.insert(t,n),dc(r.remoteStore,new zr(Ke(cc(t.path)),n,"TargetPurposeLimboResolution",Ne.ue))}}async function _n(r,e,t){let n=$(r),i=[],s=[],o=[];n.Pu.isEmpty()||(n.Pu.forEach((c,u)=>{o.push(n.gu(u,e,t).then(h=>{var f;if((h||t)&&n.isPrimaryClient){let p=h?!h.fromCache:(f=t?.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;n.sharedClientState.updateQueryState(u.targetId,p?"current":"not-current")}if(h){i.push(h);let p=Sh.Es(u.targetId,h);s.push(p)}}))}),await Promise.all(o),n.hu.J_(i),await async function(u,h){let f=$(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",p=>S.forEach(h,g=>S.forEach(g.Is,b=>f.persistence.referenceDelegate.addReference(p,g.targetId,b)).next(()=>S.forEach(g.ds,b=>f.persistence.referenceDelegate.removeReference(p,g.targetId,b)))))}catch(p){if(!mn(p))throw p;O(Dd,"Failed to update sequence numbers: "+p)}for(let p of h){let g=p.targetId;if(!p.fromCache){let b=f.Fs.get(g),C=b.snapshotVersion,V=b.withLastLimboFreeSnapshotVersion(C);f.Fs=f.Fs.insert(g,V)}}}(n.localStore,s))}async function Ub(r,e){let t=$(r);if(!t.currentUser.isEqual(e)){O(ni,"User change. New user:",e.toKey());let n=await py(t.localStore,e);t.currentUser=e,function(s,o){s.Vu.forEach(c=>{c.forEach(u=>{u.reject(new F(k.CANCELLED,o))})}),s.Vu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await _n(t,n.Bs)}}function qb(r,e){let t=$(r),n=t.Eu.get(e);if(n&&n.lu)return Q().add(n.key);{let i=Q(),s=t.Tu.get(e);if(!s)return i;for(let o of s){let c=t.Pu.get(o);i=i.unionWith(c.view.tu)}return i}}async function Bb(r,e){let t=$(r),n=await Ch(t.localStore,e.query,!0),i=e.view.uu(n);return t.isPrimaryClient&&Xh(t,e.targetId,i._u),i}async function jb(r,e){let t=$(r);return _y(t.localStore,e).then(n=>_n(t,n))}async function $b(r,e,t,n){let i=$(r),s=await function(c,u){let h=$(c),f=$(h.mutationQueue);return h.persistence.runTransaction("Lookup mutation documents","readonly",p=>f.Xn(p,u).next(g=>g?h.localDocuments.getDocuments(p,g):S.resolve(null)))}(i.localStore,e);s!==null?(t==="pending"?await ei(i.remoteStore):t==="acknowledged"||t==="rejected"?(Ud(i,e,n||null),Fd(i,e),function(c,u){$($(c).mutationQueue).rr(u)}(i.localStore,e)):B(6720,"Unknown batchState",{wu:t}),await _n(i,s)):O(ni,"Cannot apply mutation batch with id: "+e)}async function zb(r,e){let t=$(r);if(fc(t),Bd(t),e===!0&&t.fu!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),i=await jg(t,n.toArray());t.fu=!0,await jh(t.remoteStore,!0);for(let s of i)dc(t.remoteStore,s)}else if(e===!1&&t.fu!==!1){let n=[],i=Promise.resolve();t.Tu.forEach((s,o)=>{t.sharedClientState.isLocalQueryTarget(o)?n.push(o):i=i.then(()=>(Qr(t,o),Wr(t.localStore,o,!0))),Kr(t.remoteStore,o)}),await i,await jg(t,n),function(o){let c=$(o);c.Eu.forEach((u,h)=>{Kr(c.remoteStore,h)}),c.Au.jr(),c.Eu=new Map,c.du=new ae(U.comparator)}(t),t.fu=!1,await jh(t.remoteStore,!1)}}async function jg(r,e,t){let n=$(r),i=[],s=[];for(let o of e){let c,u=n.Tu.get(o);if(u&&u.length!==0){c=await La(n.localStore,Ke(u[0]));for(let h of u){let f=n.Pu.get(h),p=await Bb(n,f);p.snapshot&&s.push(p.snapshot)}}else{let h=await gy(n.localStore,o);c=await La(n.localStore,h),await Md(n,Dy(h),o,!1,c.resumeToken)}i.push(c)}return n.hu.J_(s),i}function Dy(r){return C_(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function Gb(r){return function(t){return $($(t).persistence).Ps()}($(r).localStore)}async function Wb(r,e,t,n){let i=$(r);if(i.fu)return void O(ni,"Ignoring unexpected query state notification.");let s=i.Tu.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{let o=await _y(i.localStore,D_(s[0])),c=ws.createSynthesizedRemoteEventForCurrentChange(e,t==="current",ve.EMPTY_BYTE_STRING);await _n(i,o,c);break}case"rejected":await Wr(i.localStore,e,!0),Qr(i,e,n);break;default:B(64155,t)}}async function Kb(r,e,t){let n=fc(r);if(n.fu){for(let i of e){if(n.Tu.has(i)&&n.sharedClientState.isActiveQueryTarget(i)){O(ni,"Adding an already active target "+i);continue}let s=await gy(n.localStore,i),o=await La(n.localStore,s);await Md(n,Dy(s),o.targetId,!1,o.resumeToken),dc(n.remoteStore,o)}for(let i of t)n.Tu.has(i)&&await Wr(n.localStore,i,!1).then(()=>{Kr(n.remoteStore,i),Qr(n,i)}).catch(pn)}}function fc(r){let e=$(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=Cy.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=qb.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=xb.bind(null,e),e.hu.J_=Pb.bind(null,e.eventManager),e.hu.pu=Cb.bind(null,e.eventManager),e}function Bd(r){let e=$(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Lb.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Mb.bind(null,e),e}var Xn=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=lc(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return fy(this.persistence,new xa,e.initialUser,this.serializer)}Du(e){return new bs(Oa.Vi,this.serializer)}bu(e){return new Ua}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Xn.provider={build:()=>new Xn};var Zh=class extends Xn{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){z(this.persistence.referenceDelegate instanceof Va,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new ka(n,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?qe.withCacheSize(this.cacheSizeBytes):qe.DEFAULT;return new bs(n=>Va.Vi(n,t),this.serializer)}},Ha=class extends Xn{constructor(e,t,n){super(),this.Mu=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Mu.initialize(this,e),await Bd(this.Mu.syncEngine),await ei(this.Mu.remoteStore),await this.persistence.ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return fy(this.persistence,new xa,e.initialUser,this.serializer)}Cu(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new ka(n,e.asyncQueue,t)}Fu(e,t){let n=new Al(t,this.persistence);return new bl(e.asyncQueue,n)}Du(e){let t=dy(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?qe.withCacheSize(this.cacheSizeBytes):qe.DEFAULT;return new Ah(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,Ey(),ta(),this.serializer,this.sharedClientState,!!this.forceOwnership)}bu(e){return new Ua}},ed=class extends Ha{constructor(e,t){super(e,t,!1),this.Mu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Mu.syncEngine;this.sharedClientState instanceof os&&(this.sharedClientState.syncEngine={Do:$b.bind(null,t),vo:Wb.bind(null,t),Co:Kb.bind(null,t),Ps:Gb.bind(null,t),bo:jb.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ji(async n=>{await zb(this.Mu.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}bu(e){let t=Ey();if(!os.C(t))throw new F(k.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=dy(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new os(t,e.asyncQueue,n,e.clientId,e.initialUser)}},Zn=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Bg(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=Ub.bind(null,this.syncEngine),await jh(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Gh}()}createDatastore(e){let t=lc(e.databaseInfo.databaseId),n=function(s){return new xh(s)}(e.databaseInfo);return function(s,o,c,u){return new Uh(s,o,c,u)}(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return function(n,i,s,o,c){return new Bh(n,i,s,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>Bg(this.syncEngine,t,0),function(){return qa.C()?new qa:new Dh}())}createSyncEngine(e,t){return function(i,s,o,c,u,h,f){let p=new Yh(i,s,o,c,u,h);return f&&(p.fu=!0),p}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=$(i);O(Yn,"RemoteStore shutting down."),s.Ia.add(5),await Ds(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Zn.provider={build:()=>new Zn};var td=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):pe("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var dn="FirestoreClient",nd=class{constructor(e,t,n,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this.databaseInfo=i,this.user=Ee.UNAUTHENTICATED,this.clientId=as.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(n,async o=>{O(dn,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(n,o=>(O(dn,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new dt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=xd(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function fl(r,e){r.asyncQueue.verifyOperationInProgress(),O(dn,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async i=>{n.isEqual(i)||(await py(e.localStore,i),n=i)}),e.persistence.setDatabaseDeletedListener(()=>{nn("Terminating Firestore due to IndexedDb database deletion"),r.terminate().then(()=>{O("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{nn("Terminating Firestore due to IndexedDb database deletion failed",i)})}),r._offlineComponents=e}async function $g(r,e){r.asyncQueue.verifyOperationInProgress();let t=await Hb(r);O(dn,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>Fg(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,i)=>Fg(e.remoteStore,i)),r._onlineComponents=e}async function Hb(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){O(dn,"Using user provided OfflineComponentProvider");try{await fl(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===k.FAILED_PRECONDITION||i.code===k.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;nn("Error using user provided cache. Falling back to memory cache: "+t),await fl(r,new Xn)}}else O(dn,"Using default OfflineComponentProvider"),await fl(r,new Zh(void 0));return r._offlineComponents}async function Ny(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(O(dn,"Using user provided OnlineComponentProvider"),await $g(r,r._uninitializedComponentsProvider._online)):(O(dn,"Using default OnlineComponentProvider"),await $g(r,new Zn))),r._onlineComponents}function Qb(r){return Ny(r).then(e=>e.syncEngine)}async function zg(r){let e=await Ny(r),t=e.eventManager;return t.onListen=kb.bind(null,e.syncEngine),t.onUnlisten=Nb.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Db.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Ob.bind(null,e.syncEngine),t}function Oy(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}var Gg=new Map;var Jb="firestore.googleapis.com",Wg=!0,Qa=class{constructor(e){var t,n;if(e.host===void 0){if(e.ssl!==void 0)throw new F(k.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Jb,this.ssl=Wg}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Wg;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=sy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<uy)throw new F(k.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}nT("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Oy((n=e.experimentalLongPollingOptions)!==null&&n!==void 0?n:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new F(k.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new F(k.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new F(k.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(n,i){return n.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Jr=class{constructor(e,t,n,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Qa({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new F(k.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new F(k.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Qa(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new ml;switch(n.type){case"firstParty":return new yl(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new F(k.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let n=Gg.get(t);n&&(O("ComponentProvider","Removing Datastore"),Gg.delete(t),n.terminate())}(this),Promise.resolve()}};var Ss=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},Se=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Xt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(Rs(t,r._jsonSchema))return new r(e,n||null,new U(ne.fromString(t.referencePath)))}};Se._jsonSchemaVersion="firestore/documentReference/1.0",Se._jsonSchema={type:ye("string",Se._jsonSchemaVersion),referencePath:ye("string")};var Xt=class r extends Ss{constructor(e,t,n){super(e,t,cc(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Se(this.firestore,null,new U(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function ri(r,e,...t){if(r=de(r),pd("collection","path",e),r instanceof Jr){let n=ne.fromString(e,...t);return qm(n),new Xt(r,null,n)}{if(!(r instanceof Se||r instanceof Xt))throw new F(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ne.fromString(e,...t));return qm(n),new Xt(r.firestore,null,n)}}function Vy(r,e){if(r=Rt(r,Jr),pd("collectionGroup","collection id",e),e.indexOf("/")>=0)throw new F(k.INVALID_ARGUMENT,`Invalid collection ID '${e}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new Ss(r,null,function(n){return new Kn(ne.emptyPath(),n)}(e))}function Je(r,e,...t){if(r=de(r),arguments.length===1&&(e=as.newId()),pd("doc","path",e),r instanceof Jr){let n=ne.fromString(e,...t);return Um(n),new Se(r,null,new U(n))}{if(!(r instanceof Se||r instanceof Xt))throw new F(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ne.fromString(e,...t));return Um(n),new Se(r.firestore,r instanceof Xt?r.converter:null,new U(n))}}var Kg="AsyncQueue",Ja=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Ba(this,"async_queue_retry"),this.oc=()=>{let n=ta();n&&O(Kg,"Visibility state changed to "+n.visibilityState),this.F_.y_()},this._c=e;let t=ta();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=ta();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});let t=new dt;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!mn(e))throw e;O(Kg,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){let t=this._c.then(()=>(this.nc=!0,e().catch(n=>{throw this.tc=n,this.nc=!1,pe("INTERNAL UNHANDLED ERROR: ",Hg(n)),n}).then(n=>(this.nc=!1,n))));return this._c=t,t}enqueueAfterDelay(e,t,n){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=$h.createAndSchedule(this,e,t,n,s=>this.lc(s));return this.ec.push(i),i}ac(){this.tc&&B(47125,{hc:Hg(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function Hg(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}function Qg(r){return function(t,n){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of n)if(s in i&&typeof i[s]=="function")return!0;return!1}(r,["next","error","complete"])}var fn=class extends Jr{constructor(e,t,n,i){super(e,t,n,i),this.type="firestore",this._queue=new Ja,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Ja(e),this._firestoreClient=void 0,await e}}};function xy(r,e,t){t||(t=ha);let n=Ci(r,"firestore");if(n.isInitialized(t)){let i=n.getImmediate({identifier:t}),s=n.getOptions(t);if(rt(s,e))return i;throw new F(k.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new F(k.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<uy)throw new F(k.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&Ut(e.host)&&to(e.host),n.initialize({options:e,instanceIdentifier:t})}function Ly(r){if(r._terminated)throw new F(k.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||Yb(r),r._firestoreClient}function Yb(r){var e,t,n;let i=r._freezeSettings(),s=function(c,u,h,f){return new Cl(c,u,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Oy(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)}(r._databaseId,((e=r._app)===null||e===void 0?void 0:e.options.appId)||"",r._persistenceKey,i);r._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((n=i.localCache)===null||n===void 0)&&n._onlineComponentProvider)&&(r._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),r._firestoreClient=new nd(r._authCredentials,r._appCheckCredentials,r._queue,s,r._componentsProvider&&function(c){let u=c?._online.build();return{_offline:c?._offline.build(u),_online:u}}(r._componentsProvider))}var Zt=class r{constructor(e){this._byteString=e}static fromBase64String(e){try{return new r(ve.fromBase64String(e))}catch(t){throw new F(k.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new r(ve.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:r._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Rs(e,r._jsonSchema))return r.fromBase64String(e.bytes)}};Zt._jsonSchemaVersion="firestore/bytes/1.0",Zt._jsonSchema={type:ye("string",Zt._jsonSchemaVersion),bytes:ye("string")};var Yr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new F(k.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new we(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Xr=class{constructor(e){this._methodName=e}};var en=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new F(k.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new F(k.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return K(this._lat,e._lat)||K(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(Rs(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};en._jsonSchemaVersion="firestore/geoPoint/1.0",en._jsonSchema={type:ye("string",en._jsonSchemaVersion),latitude:ye("number"),longitude:ye("number")};var tn=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(n,i){if(n.length!==i.length)return!1;for(let s=0;s<n.length;++s)if(n[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Rs(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new F(k.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};tn._jsonSchemaVersion="firestore/vectorValue/1.0",tn._jsonSchema={type:ye("string",tn._jsonSchemaVersion),vectorValues:ye("object")};var Xb=/^__.*__$/,rd=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new nt(e,this.data,this.fieldMask,t,this.fieldTransforms):new ln(e,this.data,t,this.fieldTransforms)}},Ya=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new nt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function My(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw B(40011,{Ec:r})}}var id=class r{constructor(e,t,n,i,s,o){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new r(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let n=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:n,mc:!1});return i.fc(e),i}gc(e){var t;let n=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:n,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Za(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(My(this.Ec)&&Xb.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},sd=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||lc(e)}Dc(e,t,n,i=!1){return new id({Ec:e,methodName:t,bc:n,path:we.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function jd(r){let e=r._freezeSettings(),t=lc(r._databaseId);return new sd(r._databaseId,!!e.ignoreUndefinedProperties,t)}function Fy(r,e,t,n,i,s={}){let o=r.Dc(s.merge||s.mergeFields?2:0,e,t,i);$d("Data must be an object, but it was:",o,n);let c=Uy(n,o),u,h;if(s.merge)u=new ze(o.fieldMask),h=o.fieldTransforms;else if(s.mergeFields){let f=[];for(let p of s.mergeFields){let g=ad(e,p,t);if(!o.contains(g))throw new F(k.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);By(f,g)||f.push(g)}u=new ze(f),h=o.fieldTransforms.filter(p=>u.covers(p.field))}else u=null,h=o.fieldTransforms;return new rd(new Le(c),u,h)}var Xa=class r extends Xr{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};var od=class r extends Xr{_toFieldTransform(e){return new ga(e.path,new an)}isEqual(e){return e instanceof r}};function Zb(r,e,t,n){let i=r.Dc(1,e,t);$d("Data must be an object, but it was:",i,n);let s=[],o=Le.empty();gn(n,(u,h)=>{let f=zd(e,u,t);h=de(h);let p=i.gc(f);if(h instanceof Xa)s.push(f);else{let g=pc(h,p);g!=null&&(s.push(f),o.set(f,g))}});let c=new ze(s);return new Ya(o,c,i.fieldTransforms)}function eA(r,e,t,n,i,s){let o=r.Dc(1,e,t),c=[ad(e,n,t)],u=[i];if(s.length%2!=0)throw new F(k.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<s.length;g+=2)c.push(ad(e,s[g])),u.push(s[g+1]);let h=[],f=Le.empty();for(let g=c.length-1;g>=0;--g)if(!By(h,c[g])){let b=c[g],C=u[g];C=de(C);let V=o.gc(b);if(C instanceof Xa)h.push(b);else{let R=pc(C,V);R!=null&&(h.push(b),f.set(b,R))}}let p=new ze(h);return new Ya(f,p,o.fieldTransforms)}function pc(r,e){if(qy(r=de(r)))return $d("Unsupported field value:",e,r),Uy(r,e);if(r instanceof Xr)return function(n,i){if(!My(i.Ec))throw i.wc(`${n._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${n._methodName}() is not currently supported inside arrays`);let s=n._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(n,i){let s=[],o=0;for(let c of n){let u=pc(c,i.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(r,e)}return function(n,i){if((n=de(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return qT(i.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){let s=le.fromDate(n);return{timestampValue:$r(i.serializer,s)}}if(n instanceof le){let s=new le(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:$r(i.serializer,s)}}if(n instanceof en)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof Zt)return{bytesValue:z_(i.serializer,n._byteString)};if(n instanceof Se){let s=i.databaseId,o=n.firestore._databaseId;if(!o.isEqual(s))throw i.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Cd(n.firestore._databaseId||i.databaseId,n._key.path)}}if(n instanceof tn)return function(o,c){return{mapValue:{fields:{[Td]:{stringValue:bd},[Mr]:{arrayValue:{values:o.toArray().map(h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return Pd(c.serializer,h)})}}}}}}(n,i);throw i.wc(`Unsupported field value: ${md(n)}`)}(r,e)}function Uy(r,e){let t={};return m_(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):gn(r,(n,i)=>{let s=pc(i,e.Vc(n));s!=null&&(t[n]=s)}),{mapValue:{fields:t}}}function qy(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof le||r instanceof en||r instanceof Zt||r instanceof Se||r instanceof Xr||r instanceof tn)}function $d(r,e,t){if(!qy(t)||!Zg(t)){let n=md(t);throw n==="an object"?e.wc(r+" a custom object"):e.wc(r+" "+n)}}function ad(r,e,t){if((e=de(e))instanceof Yr)return e._internalPath;if(typeof e=="string")return zd(r,e);throw Za("Field path arguments must be of type string or ",r,!1,void 0,t)}var tA=new RegExp("[~\\*/\\[\\]]");function zd(r,e,t){if(e.search(tA)>=0)throw Za(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Yr(...e.split("."))._internalPath}catch{throw Za(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Za(r,e,t,n,i){let s=n&&!n.isEmpty(),o=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${n}`),o&&(u+=` in document ${i}`),u+=")"),new F(k.INVALID_ARGUMENT,c+r+u)}function By(r,e){return r.some(t=>t.isEqual(e))}var ec=class{constructor(e,t,n,i,s){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Se(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new cd(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(jy("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},cd=class extends ec{data(){return super.data()}};function jy(r,e){return typeof e=="string"?zd(r,e):e instanceof Yr?e._internalPath:e._delegate._internalPath}function nA(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new F(k.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var ud=class{convertValue(e,t="none"){switch(rn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ue(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ct(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw B(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return gn(e,(i,s)=>{n[i]=this.convertValue(s,t)}),n}convertVectorValue(e){var t,n,i;let s=(i=(n=(t=e.fields)===null||t===void 0?void 0:t[Mr].arrayValue)===null||n===void 0?void 0:n.values)===null||i===void 0?void 0:i.map(o=>ue(o.doubleValue));return new tn(s)}convertGeoPoint(e){return new en(ue(e.latitude),ue(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=oc(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(ps(e));default:return null}}convertTimestamp(e){let t=Pt(e);return new le(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=ne.fromString(e);z(ey(n),9688,{name:e});let i=new Lr(n.get(1),n.get(3)),s=new U(n.popFirst(5));return i.isEqual(t)||pe(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function $y(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}var Un=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},zn=class r extends ec{constructor(e,t,n,i,s,o){super(e,t,n,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Sr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(jy("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new F(k.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};zn._jsonSchemaVersion="firestore/documentSnapshot/1.0",zn._jsonSchema={type:ye("string",zn._jsonSchemaVersion),bundleSource:ye("string","DocumentSnapshot"),bundleName:ye("string"),bundle:ye("string")};var Sr=class extends zn{data(e={}){return super.data(e)}},Rr=class r{constructor(e,t,n,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Un(i.hasPendingWrites,i.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new Sr(this._firestore,this._userDataWriter,n.key,n,new Un(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new F(k.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(c=>{let u=new Sr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Un(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let u=new Sr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Un(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,f=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:rA(c.type),doc:u,oldIndex:h,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new F(k.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=as.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(t.push(s._document),n.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function rA(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return B(61501,{type:r})}}Rr._jsonSchemaVersion="firestore/querySnapshot/1.0",Rr._jsonSchema={type:ye("string",Rr._jsonSchemaVersion),bundleSource:ye("string","QuerySnapshot"),bundleName:ye("string"),bundle:ye("string")};var tc=class extends ud{constructor(e){super(),this.firestore=e}convertBytes(e){return new Zt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Se(this.firestore,null,t)}};function ii(r,e,t){r=Rt(r,Se);let n=Rt(r.firestore,fn),i=$y(r.converter,e,t);return Wd(n,[Fy(jd(n),"setDoc",r._key,i,r.converter!==null,t).toMutation(r._key,We.none())])}function Gd(r,e,t,...n){r=Rt(r,Se);let i=Rt(r.firestore,fn),s=jd(i),o;return o=typeof(e=de(e))=="string"||e instanceof Yr?eA(s,"updateDoc",r._key,e,t,n):Zb(s,"updateDoc",r._key,e),Wd(i,[o.toMutation(r._key,We.exists(!0))])}function zy(r,e){let t=Rt(r.firestore,fn),n=Je(r),i=$y(r.converter,e);return Wd(t,[Fy(jd(r.firestore),"addDoc",n._key,i,r.converter!==null,{}).toMutation(n._key,We.exists(!1))]).then(()=>n)}function kt(r,...e){var t,n,i;r=de(r);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||Qg(e[o])||(s=e[o++]);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(Qg(e[o])){let p=e[o];e[o]=(t=p.next)===null||t===void 0?void 0:t.bind(p),e[o+1]=(n=p.error)===null||n===void 0?void 0:n.bind(p),e[o+2]=(i=p.complete)===null||i===void 0?void 0:i.bind(p)}let u,h,f;if(r instanceof Se)h=Rt(r.firestore,fn),f=cc(r._key.path),u={next:p=>{e[o]&&e[o](iA(h,r,p))},error:e[o+1],complete:e[o+2]};else{let p=Rt(r,Ss);h=Rt(p.firestore,fn),f=p._query;let g=new tc(h);u={next:b=>{e[o]&&e[o](new Rr(h,g,p,b))},error:e[o+1],complete:e[o+2]},nA(r._query)}return function(g,b,C,V){let R=new td(V),x=new Kh(b,R,C);return g.asyncQueue.enqueueAndForget(async()=>Sb(await zg(g),x)),()=>{R.Ou(),g.asyncQueue.enqueueAndForget(async()=>Rb(await zg(g),x))}}(Ly(h),f,c,u)}function Wd(r,e){return function(n,i){let s=new dt;return n.asyncQueue.enqueueAndForget(async()=>Vb(await Qb(n),i,s)),s.promise}(Ly(r),e)}function iA(r,e,t){let n=t.docs.get(e._key),i=new tc(r);return new zn(r,i,e._key,n,new Un(t.hasPendingWrites,t.fromCache),e.converter)}var ld=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=sA(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function Gy(r){return new ld(r)}var hd=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Zn.provider,this._offlineComponentProvider={build:t=>new Ha(t,e?.cacheSizeBytes,this.forceOwnership)}}},dd=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Zn.provider,this._offlineComponentProvider={build:t=>new ed(t,e?.cacheSizeBytes)}}};function sA(r){return new hd(r?.forceOwnership)}function Wy(){return new dd}function mc(){return new od("serverTimestamp")}(function(e,t=!0){(function(i){Zr=i})($t),jt(new He("firestore",(n,{instanceIdentifier:i,options:s})=>{let o=n.getProvider("app").getImmediate(),c=new fn(new gl(n.getProvider("auth-internal")),new vl(o,n.getProvider("app-check-internal")),function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new F(k.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Lr(h.options.projectId,f)}(o,i),o);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),Xe(xm,Lm,e),Xe(xm,Lm,"esm2017")})();var Ky=r=>{let e=r.data({serverTimestamps:"estimate"});return{id:r.id,type:e.type,date:e.date,v:e.v||{},ts:e.ts?e.ts.toMillis():Date.now()}};function Hy(r){let e=gu(r),t=el(e);t.languageCode="ar";let n=xy(e,{localCache:Gy({tabManager:Wy()})}),i=s=>o=>{console.warn(o),s&&s(o)};return{kind:"firebase",onAuth:s=>Ju(t,o=>s(o&&{uid:o.uid,email:o.email,emailVerified:o.emailVerified})),signIn:(s,o)=>Hu(t,s,o),async signUp(s,o,c){let u=await Ku(t,s,o);await ii(Je(n,"users",u.user.uid),{name:c,email:s,createdAt:mc()})},signOut:()=>Yu(t),sendVerify:()=>t.currentUser&&Qu(t.currentUser),async reloadUser(){return t.currentUser&&(await t.currentUser.reload(),await t.currentUser.getIdToken(!0)),t.currentUser&&{uid:t.currentUser.uid,email:t.currentUser.email,emailVerified:t.currentUser.emailVerified}},resetPw:s=>Wu(t,s),watchConfig:(s,o)=>kt(Je(n,"config","main"),c=>s(c.exists()?c.data():null),i(o)),saveConfig:s=>ii(Je(n,"config","main"),s),watchResults:(s,o)=>kt(ri(n,"results"),c=>s(c.docs.map(u=>u.data())),i(o)),publishResult:(s,o)=>ii(Je(n,"results",s),o),watchMe:(s,o,c)=>kt(Je(n,"users",s),u=>o(u.exists()?u.data():null),i(c)),createMe:(s,o,c)=>ii(Je(n,"users",s),{name:o,email:c,createdAt:mc()}),renameMe:(s,o)=>Gd(Je(n,"users",s),{name:o}),watchMyEvents:(s,o,c)=>kt(ri(n,"users",s,"events"),u=>o(u.docs.map(Ky)),i(c)),addLog:(s,o,c)=>zy(ri(n,"users",s,"events"),{type:"log",date:o,v:c,ts:mc()}),watchMyExcuses:(s,o,c)=>kt(Je(n,"excuses",s),u=>o(u.exists()?u.data().d||{}:{}),i(c)),watchUsers:(s,o)=>kt(ri(n,"users"),c=>s(c.docs.map(u=>Object.assign({id:u.id},u.data()))),i(o)),watchAllEvents:(s,o)=>kt(Vy(n,"events"),c=>s(c.docs.map(u=>Object.assign(Ky(u),{uid:u.ref.parent.parent.id}))),i(o)),watchExcuses:(s,o)=>kt(ri(n,"excuses"),c=>{let u={};for(let h of c.docs)u[h.id]=h.data().d||{};s(u)},i(o)),setExcuses:(s,o)=>ii(Je(n,"excuses",s),{d:o}),setUserFlag:(s,o)=>Gd(Je(n,"users",s),o)}}function Qy(r){let e={config:null,results:{},users:{p1:{name:"\u0645\u062A\u0633\u0627\u0628\u0642 \u062A\u062C\u0631\u064A\u0628\u064A",email:"p@x.com"}},events:[],excuses:{}},t=new Set,n=()=>setTimeout(()=>t.forEach(o=>o()),0),i=o=>(t.add(o),setTimeout(o,0),()=>t.delete(o)),s=r?{uid:"adm",email:"forworck56@gmail.com",emailVerified:!0}:{uid:"p1",email:"p@x.com",emailVerified:!0};return{kind:"mock",_S:e,onAuth:o=>(setTimeout(()=>o(s),0),()=>{}),signIn:async()=>{},signUp:async()=>{},signOut:async()=>{},sendVerify:async()=>{},reloadUser:async()=>s,resetPw:async()=>{},watchConfig:o=>i(()=>o(e.config)),saveConfig:async o=>{e.config=JSON.parse(JSON.stringify(o)),n()},watchResults:o=>i(()=>o(Object.values(e.results))),publishResult:async(o,c)=>{e.results[o]=c,n()},watchMe:(o,c)=>i(()=>c(e.users[o]||null)),createMe:async(o,c,u)=>{e.users[o]={name:c,email:u},n()},renameMe:async(o,c)=>{e.users[o].name=c,n()},watchMyEvents:(o,c)=>i(()=>c(e.events.filter(u=>u.uid===o))),addLog:async(o,c,u)=>{e.events.push({id:"e"+e.events.length,uid:o,type:"log",date:c,v:u,ts:Date.now()}),n()},watchMyExcuses:(o,c)=>i(()=>c(e.excuses[o]||{})),watchUsers:o=>i(()=>o(Object.entries(e.users).map(([c,u])=>Object.assign({id:c},u)))),watchAllEvents:o=>i(()=>o(e.events.slice())),watchExcuses:o=>i(()=>o(Object.assign({},e.excuses))),setExcuses:async(o,c)=>{e.excuses[o]=c,n()},setUserFlag:async(o,c)=>{Object.assign(e.users[o],c),n()}}}var Kd="America/Los_Angeles",Yy="forworck56@gmail.com",H=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Y=r=>`<span class="n">${H(r)}</span>`,oA=new Intl.DateTimeFormat("en-CA",{timeZone:Kd,year:"numeric",month:"2-digit",day:"2-digit"}),si=(r=Date.now())=>oA.format(new Date(r)),gc=r=>{let[e,t,n]=String(r).split("-").map(Number);return new Date(Date.UTC(e,t-1,n))},mt=(r,e)=>{let t=gc(r);return t.setUTCDate(t.getUTCDate()+e),t.toISOString().slice(0,10)},Dt=r=>{let e=gc(r);return e.getUTCDate()+"/"+(e.getUTCMonth()+1)},aA=["\u0627\u0644\u0623\u062D\u062F","\u0627\u0644\u0627\u062B\u0646\u064A\u0646","\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062E\u0645\u064A\u0633","\u0627\u0644\u062C\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062A"],Nt=r=>aA[gc(r).getUTCDay()],cA=new Intl.DateTimeFormat("en-US",{timeZone:Kd,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"});function Jy(r){let e=cA.formatToParts(new Date(r)),t=n=>+e.find(i=>i.type===n).value;return Date.UTC(t("year"),t("month")-1,t("day"),t("hour")%24,t("minute"),t("second"))-r}function uA(r){let e=gc(r).getTime(),t=e-Jy(e),n=Jy(t);return e-n!==t&&(t=e-n),t}var oi=r=>uA(mt(r,2)),Xy=r=>new Intl.DateTimeFormat("ar",{timeZone:Kd,numberingSystem:"latn",weekday:"short",hour:"numeric",minute:"2-digit"}).format(new Date(r));var Ns=["\u062F\u0648\u0646 \u0627\u0644\u0623\u062F\u0646\u0649","\u0627\u0644\u0623\u062F\u0646\u0649","\u0627\u0644\u0645\u062A\u0648\u0633\u0637","\u0627\u0644\u0643\u0627\u0645\u0644"],Zy={title:"\u062A\u062D\u062F\u064A \u0627\u0644\u0627\u0644\u062A\u0632\u0627\u0645",weekStart:"",bet:30,penMin:5,penLate:5,bonusMid:15,bonusFull:30,tasks:[{id:"en",name:"\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",unit:"\u062F\u0642\u064A\u0642\u0629",min:6,mid:15,full:30,per:1,pts:1},{id:"dh",name:"\u0627\u0644\u0630\u0643\u0631",unit:"\u062F\u0642\u064A\u0642\u0629",min:6,mid:20,full:40,per:2,pts:1},{id:"qi",name:"\u0627\u0644\u0642\u064A\u0627\u0645",unit:"\u062B\u0645\u0646",min:1,mid:4,full:8,per:1,pts:2},{id:"rd",name:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0628\u0642\u0631\u0629",unit:"\u062B\u0645\u0646",min:4,mid:20,full:40,per:1,pts:1}]};function tr(r){let e=Object.assign({},Zy,r||{});return Array.isArray(e.tasks)||(e.tasks=Zy.tasks),e.weekStart||(e.weekStart=si()),e}var Hd=r=>[...Array(7)].map((e,t)=>mt(r.weekStart,t));function _c(r,e){let t=0,n=3;for(let s of e.tasks){let o=Math.max(0,+(r||{})[s.id]||0);t+=Math.floor(o/(+s.per||1))*(+s.pts||0),n=Math.min(n,o>=+s.full?3:o>=+s.mid?2:o>=+s.min?1:0)}e.tasks.length||(n=0);let i=n===3?+e.bonusFull:n===2?+e.bonusMid:0;return{pts:t,bonus:i,total:t+i,l:n}}function lA(r,e,t,n,i=Date.now(),s=si(i)){let o=oi(r),c=(e||[]).slice().sort((N,D)=>N.ts-D.ts),u=c.filter(N=>N.ts<=o),h=u.length?u[u.length-1]:c[c.length-1],f=!!h,p=h?_c(h.v,n):{pts:0,bonus:0,total:0,l:0},g=Math.max(0,c.length-1),b=u.length?c.length-u.length:0;if(t)return{d:r,s:p,logged:f,used:h,edits:g,ignored:b,ex:!0,late:!1,below:!1,fines:0,pending:!1};let C=i>=o,V=f?!u.length:C,R=r<s&&p.l===0&&(f||C),x=(R?+n.penMin:0)+(V?+n.penLate:0);return{d:r,s:p,logged:f,used:h,edits:g,ignored:b,ex:!1,late:V,below:R,fines:x,pending:!f&&!C}}function yc(r,e,t,n=Date.now()){var u;let i=si(n),s={};for(let h of r||[])(s[u=h.date]||(s[u]=[])).push(h);let o=Hd(t).filter(h=>h<=i).map(h=>lA(h,s[h],(e||{})[h],t,n,i)),c={rows:o,total:0,lv:[0,0,0,0],fines:0,lateN:0,belowN:0};for(let h of o)c.total+=h.s.total,h.logged&&c.lv[h.s.l]++,c.fines+=h.fines,h.late&&c.lateN++,h.below&&c.belowN++;return c}var X=(r,e=document)=>e.querySelector(r),Ot=(r,e=document)=>[...e.querySelectorAll(r)];function ce(r){let e=X("#toast");e||(e=document.createElement("div"),e.id="toast",e.setAttribute("role","status"),document.body.appendChild(e)),e.textContent=r,e.className="show",clearTimeout(ce._t),ce._t=setTimeout(()=>e.className="",2600)}var Fe=r=>{let e=r&&r.code||"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"\u0627\u0644\u0628\u0631\u064A\u062F \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629":e.includes("email-already-in-use")?"\u0647\u0630\u0627 \u0627\u0644\u0628\u0631\u064A\u062F \u0645\u0633\u062C\u0651\u0644 \u0645\u0646 \u0642\u0628\u0644\u060C \u0627\u062F\u062E\u0644 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628":e.includes("weak-password")?"\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0642\u0635\u064A\u0631\u0629\u060C \u0627\u062C\u0639\u0644\u0647\u0627 6 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644":e.includes("invalid-email")?"\u0627\u0644\u0628\u0631\u064A\u062F \u063A\u064A\u0631 \u0635\u062D\u064A\u062D":e.includes("too-many-requests")?"\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062B\u064A\u0631\u0629\u060C \u0627\u0646\u062A\u0638\u0631 \u0642\u0644\u064A\u0644\u064B\u0627":e.includes("network")?"\u0644\u0627 \u064A\u0648\u062C\u062F \u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A":e.includes("permission-denied")?"\u0644\u0627 \u062A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u0644\u0647\u0630\u0627":"\u062D\u062F\u062B \u062E\u0637\u0623\u060C \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649"};function ev(r,e){return`<div class="slide" id="${r}"><input type="range" min="0" max="100" value="0" aria-label="${H(e)}"><span>${H(e)} \u27F5</span></div>`}function tv(r,e){if(!r)return;let t=r.querySelector("input"),n=()=>{t.value=0,r.style.setProperty("--p","0%")};t.addEventListener("input",()=>{r.style.setProperty("--p",t.value+"%"),+t.value>=96&&!r.classList.contains("busy")&&(r.classList.add("busy"),t.disabled=!0,Promise.resolve(e()).finally(()=>{r.classList.remove("busy"),t.disabled=!1,n()}))}),t.addEventListener("change",()=>{+t.value<96&&n()})}function hA(r){return r.ex?'<span class="pill">\u0639\u0630\u0631</span>':r.logged?`<span class="pill l${r.s.l}">${Ns[r.s.l]}</span>`:r.pending?'<span class="pill">\u0644\u0645 \u064A\u064F\u0633\u062C\u064E\u0651\u0644</span>':'<span class="pill l0">\u0644\u0645 \u064A\u064F\u0633\u062C\u064E\u0651\u0644</span>'}function vc(r,e={}){let t=r.rows.slice().reverse();return t.length?`<table><thead><tr><th>\u0627\u0644\u064A\u0648\u0645</th><th>\u0627\u0644\u0645\u0633\u062A\u0648\u0649</th><th class="num">\u0627\u0644\u0646\u0642\u0627\u0637</th><th>\u0645\u0644\u0627\u062D\u0638\u0629</th>${e.admin?"<th></th>":""}</tr></thead><tbody>${t.map(n=>`<tr>
    <td>${H(Nt(n.d))} ${Y(Dt(n.d))}</td><td>${hA(n)}</td><td class="num">${Y(n.s.total)}</td>
    <td>${n.late?'<span class="fine">\u0645\u062A\u0623\u062E\u0631</span> ':""}${n.below?'<span class="fine">\u062F\u0648\u0646 \u0627\u0644\u0623\u062F\u0646\u0649</span> ':""}${n.fines?`<span class="fine">${Y(n.fines)} \u062F\u0648\u0644\u0627\u0631</span> `:""}${e.admin&&n.edits?`<span class="note">\u0639\u064F\u062F\u0651\u0644 ${Y(n.edits)} \u0645\u0631\u0629${n.ignored?"\u060C \u0648\u062A\u0639\u062F\u064A\u0644 \u0628\u0639\u062F \u0627\u0644\u0645\u0647\u0644\u0629 \u0644\u0645 \u064A\u064F\u062D\u062A\u0633\u0628":""}</span>`:""}${e.admin&&n.used?`<br><span class="note">${H(Xy(n.used.ts))}</span>`:""}</td>
    ${e.admin?`<td><button class="ghost sm" data-exc="${H(e.uid)}" data-d="${H(n.d)}">${n.ex?"\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0639\u0630\u0631":"\u0639\u0630\u0631"}</button></td>`:""}</tr>`).join("")}</tbody></table>`:'<p class="note">\u0644\u0645 \u064A\u0628\u062F\u0623 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0628\u0639\u062F.</p>'}function Os(r){return`<section class="card"><h2>\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0648\u0627\u0644\u0646\u0642\u0627\u0637</h2><table><thead><tr><th>\u0627\u0644\u0645\u0647\u0645\u0629</th><th class="num">\u0627\u0644\u0623\u062F\u0646\u0649</th><th class="num">\u0627\u0644\u0645\u062A\u0648\u0633\u0637</th><th class="num">\u0627\u0644\u0643\u0627\u0645\u0644</th></tr></thead><tbody>${r.tasks.map(e=>`<tr><td>${H(e.name)}<br><span class="note">${Y(e.pts)} \u0646\u0642\u0637\u0629 \u0644\u0643\u0644 ${Y(e.per)} ${H(e.unit)}</span></td><td class="num">${Y(e.min)}</td><td class="num">${Y(e.mid)}</td><td class="num">${Y(e.full)}</td></tr>`).join("")}</tbody></table>
  <ul class="rules">
    <li>\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0645\u062A\u0648\u0633\u0637 ${Y(r.bonusMid)} \u0646\u0642\u0637\u0629\u060C \u0648\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0643\u0627\u0645\u0644 ${Y(r.bonusFull)} \u0646\u0642\u0637\u0629\u060C \u0625\u0630\u0627 \u0628\u0644\u063A\u062A \u0643\u0644 \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0646\u0641\u0633\u0647.</li>
    <li>\u063A\u0631\u0627\u0645\u0629 \u0627\u0644\u0646\u0642\u0635 \u0639\u0646 \u0627\u0644\u0623\u062F\u0646\u0649 ${Y(r.penMin)} \u062F\u0648\u0644\u0627\u0631\u0627\u062A \u0639\u0646 \u0643\u0644 \u064A\u0648\u0645.</li>
    <li>\u063A\u0631\u0627\u0645\u0629 \u0627\u0644\u062A\u0623\u062E\u0631 ${Y(r.penLate)} \u062F\u0648\u0644\u0627\u0631\u0627\u062A \u0625\u0630\u0627 \u0644\u0645 \u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0627\u0644\u064A\u0648\u0645 \u0642\u0628\u0644 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0630\u064A \u064A\u0644\u064A\u0647.</li>
    <li>\u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0628\u0639\u062F \u0627\u0644\u0645\u0647\u0644\u0629 \u0644\u0627 \u064A\u064F\u062D\u062A\u0633\u0628\u060C \u0648\u0627\u0644\u0645\u0634\u0631\u0641 \u064A\u0631\u0649 \u0643\u0644 \u062A\u0639\u062F\u064A\u0644.</li>
    <li>\u0627\u0644\u0623\u064A\u0627\u0645 \u062A\u064F\u062D\u0633\u0628 \u0628\u062A\u0648\u0642\u064A\u062A \u0633\u064A\u0627\u062A\u0644.</li>
  </ul></section>`}function Vs(r){let e=(r||[]).slice().sort((t,n)=>String(n.week).localeCompare(String(t.week)));return e.length?`<section class="card"><h2>\u0627\u0644\u0646\u062A\u0627\u0626\u062C</h2>${e.map((t,n)=>`<details ${n?"":"open"}><summary>\u0623\u0633\u0628\u0648\u0639 ${Y(Dt(t.week))} \u2014 \u0627\u0644\u0641\u0627\u0626\u0632: ${H(t.winner)}</summary>
  <table><thead><tr><th>\u0627\u0644\u0627\u0633\u0645</th><th class="num">\u0627\u0644\u0646\u0642\u0627\u0637</th><th class="num">\u0643\u0627\u0645\u0644</th><th class="num">\u0645\u062A\u0648\u0633\u0637</th><th class="num">\u063A\u0631\u0627\u0645\u0627\u062A</th></tr></thead><tbody>${(t.rows||[]).map(i=>`<tr><td>${H(i.name)}</td><td class="num">${Y(i.total)}</td><td class="num">${Y(i.full)}</td><td class="num">${Y(i.mid)}</td><td class="num">${Y(i.fines)}</td></tr>`).join("")}</tbody></table>
  <p class="note">\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0631\u0647\u0627\u0646 \u0648\u0627\u0644\u063A\u0631\u0627\u0645\u0627\u062A: ${Y(t.pot)} \u062F\u0648\u0644\u0627\u0631\u064B\u0627</p></details>`).join("")}</section>`:'<section class="card"><h2>\u0627\u0644\u0646\u062A\u0627\u0626\u062C</h2><p class="note">\u062A\u0638\u0647\u0631 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0647\u0646\u0627 \u0639\u0646\u062F\u0645\u0627 \u064A\u0639\u0644\u0646\u0647\u0627 \u0627\u0644\u0645\u0634\u0631\u0641 \u0641\u064A \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639.</p></section>'}function nv(r,e,t){let n={cfg:null,me:void 0,events:[],exc:{},results:[],selD:null,draft:null,loaded:0},i=[],s=()=>{n.loaded>=4&&u()},o=p=>{let g=!1;return b=>{p(b),g||(g=!0,n.loaded++),s()}},c=p=>{t.innerHTML=`<section class="card"><p>${H(Fe(p))}</p></section>`};i.push(r.watchConfig(o(p=>n.cfg=p),c)),i.push(r.watchMe(e.uid,o(p=>n.me=p),c)),i.push(r.watchMyEvents(e.uid,o(p=>n.events=p),c)),i.push(r.watchMyExcuses(e.uid,o(p=>n.exc=p),c)),i.push(r.watchResults(p=>{n.results=p,s()},()=>{}));function u(){let p=tr(n.cfg);if(!n.me)return h(p);let g=Date.now(),b=si(g),C=Hd(p).filter(M=>M<=b),V=yc(n.events,n.exc,p,g);if(!C.length){t.innerHTML=`<section class="card"><h2>\u0623\u0647\u0644\u064B\u0627 ${H(n.me.name)}</h2><p>\u064A\u0628\u062F\u0623 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 ${H(Nt(p.weekStart))} ${Y(Dt(p.weekStart))}.</p></section>${Vs(n.results)}${Os(p)}`;return}let R={};for(let M of V.rows)R[M.d]=M;if(!n.selD||!C.includes(n.selD)){let M=mt(b,-1);n.selD=C.includes(M)&&!R[M].logged&&g<oi(M)?M:b,n.draft=null}let x=R[n.selD],N=x.logged&&!x.late&&g>oi(n.selD);n.draft||(n.draft=Object.assign({},x.used&&x.used.v||{}));let D=_c(n.draft,p),G=g>oi(n.selD);t.innerHTML=`
    <section class="card hero">
      <div class="row between"><h2>\u062A\u0633\u062C\u064A\u0644 \u064A\u0648\u0645</h2><span class="note">${H(n.me.name)}</span></div>
      <label for="ds">\u0627\u0644\u064A\u0648\u0645</label>
      <select id="ds">${C.slice().reverse().map(M=>`<option value="${M}" ${M===n.selD?"selected":""}>${Nt(M)} ${Dt(M)}${R[M].logged?" \u2713":""}</option>`).join("")}</select>
      ${p.tasks.map(M=>`<div class="task"><div><b>${H(M.name)}</b><small>\u0628\u0627\u0644${H(M.unit)} \xB7 \u0627\u0644\u0623\u062F\u0646\u0649 ${Y(M.min)} \xB7 \u0627\u0644\u0645\u062A\u0648\u0633\u0637 ${Y(M.mid)} \xB7 \u0627\u0644\u0643\u0627\u0645\u0644 ${Y(M.full)}</small></div>
        <input type="number" inputmode="numeric" min="0" step="1" data-t="${H(M.id)}" value="${H(n.draft[M.id]??"")}" ${N?"disabled":""} aria-label="${H(M.name)}"></div>`).join("")}
      <div class="big"><span><span class="pill l${D.l}" id="pl">${Ns[D.l]}</span><br><span class="note" id="pb">\u0645\u0643\u0627\u0641\u0623\u0629 ${Y(D.bonus)}</span></span><span><span class="n" id="pt">${D.total}</span> \u0646\u0642\u0637\u0629</span></div>
      ${N?'<p class="note">\u0627\u0646\u062A\u0647\u062A \u0645\u0647\u0644\u0629 \u0647\u0630\u0627 \u0627\u0644\u064A\u0648\u0645\u060C \u0641\u0644\u0627 \u064A\u0645\u0643\u0646 \u062A\u0639\u062F\u064A\u0644\u0647.</p>':`${ev("sv",x.logged?"\u0627\u0633\u062D\u0628 \u0644\u0644\u062A\u062D\u062F\u064A\u062B":"\u0627\u0633\u062D\u0628 \u0644\u0644\u062D\u0641\u0638")}
      <p class="note">${G?"\u26A0 \u0645\u0631\u0651\u062A \u0645\u0647\u0644\u0629 \u0647\u0630\u0627 \u0627\u0644\u064A\u0648\u0645\u060C \u0641\u0633\u064A\u064F\u0633\u062C\u064E\u0651\u0644 \u0645\u062A\u0623\u062E\u0631\u064B\u0627.":"\u0627\u0644\u0645\u0647\u0644\u0629: \u0642\u0628\u0644 \u0646\u0647\u0627\u064A\u0629 "+H(Nt(mt(n.selD,1)))}${x.edits?` \xB7 \u0639\u064F\u062F\u0651\u0644 ${Y(x.edits)} \u0645\u0631\u0629`:""}</p>`}
    </section>
    <section class="card"><h2>\u0623\u0633\u0628\u0648\u0639\u064A</h2>
      <div class="stats"><div><b class="n">${V.total}</b><span>\u0646\u0642\u0627\u0637\u064A</span></div><div><b class="n">${V.lv[3]}</b><span>\u0623\u064A\u0627\u0645 \u0643\u0627\u0645\u0644\u0629</span></div><div><b class="n fine">${V.fines}</b><span>\u063A\u0631\u0627\u0645\u0627\u062A\u064A \u0628\u0627\u0644\u062F\u0648\u0644\u0627\u0631</span></div></div>
      ${vc(V)}
      <p class="note">\u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u062A\u0633\u0627\u0628\u0642 \u0627\u0644\u0622\u062E\u0631 \u0645\u062E\u0641\u064A\u0629 \u062D\u062A\u0649 \u064A\u0639\u0644\u0646 \u0627\u0644\u0645\u0634\u0631\u0641 \u0627\u0644\u0646\u062A\u0627\u0626\u062C.</p>
    </section>
    ${Vs(n.results)}${Os(p)}`,X("#ds").onchange=M=>{n.selD=M.target.value,n.draft=null,u()};for(let M of Ot("[data-t]",t))M.oninput=()=>{n.draft[M.dataset.t]=M.value===""?"":Math.max(0,Math.floor(+M.value||0));let q=_c(n.draft,p);X("#pt").textContent=q.total,X("#pl").textContent=Ns[q.l],X("#pl").className="pill l"+q.l,X("#pb").innerHTML="\u0645\u0643\u0627\u0641\u0623\u0629 "+Y(q.bonus)};tv(X("#sv"),async()=>{let M={};for(let w of p.tasks)M[w.id]=Math.max(0,Math.floor(+n.draft[w.id]||0));if(x.used&&p.tasks.every(w=>(+x.used.v[w.id]||0)===M[w.id])){ce("\u0644\u0645 \u064A\u062A\u063A\u064A\u0631 \u0634\u064A\u0621");return}try{await r.addLog(e.uid,n.selD,M),ce("\u2705 \u062A\u0645 \u0627\u0644\u062D\u0641\u0638")}catch(w){ce(Fe(w))}})}function h(){t.innerHTML='<section class="card"><h2>\u0627\u0633\u0645\u0643 \u0641\u064A \u0627\u0644\u062A\u062D\u062F\u064A</h2><label for="nm">\u0627\u0644\u0627\u0633\u0645</label><input id="nm" maxlength="40" autocomplete="nickname"><div class="row" style="margin-top:12px"><button id="nb">\u062D\u0641\u0638</button></div></section>',X("#nb").onclick=async()=>{let p=X("#nm").value.trim();if(!p)return ce("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643");try{await r.createMe(e.uid,p,e.email)}catch(g){ce(Fe(g))}}}let f=setInterval(()=>{(!document.activeElement||!document.activeElement.matches("input,select"))&&s()},6e4);return()=>{i.forEach(p=>p&&p()),clearInterval(f)}}var Qd=`rules_version = '2';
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
`;function rv(r,e,t,n,i){let s={cfg:null,users:[],events:[],excs:{},results:[],tab:"panel",edit:null,loaded:0},o=[],c=()=>{s.loaded>=4&&g()},u=R=>{let x=!1;return N=>{R(N),x||(x=!0,s.loaded++),c()}},h=R=>{t.innerHTML=`<section class="card"><p>${H(Fe(R))}</p><p class="note">\u0625\u0630\u0627 \u0643\u0627\u0646\u062A \u0647\u0630\u0647 \u0623\u0648\u0644 \u0645\u0631\u0629\u060C \u0641\u0627\u0646\u0634\u0631 \u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0623\u0645\u0627\u0646 \u0645\u0646 \u062A\u0628\u0648\u064A\u0628 \xAB\u0627\u0644\u0625\u0639\u062F\u0627\u062F\xBB.</p></section>`,s.tab="setup",p()};o.push(r.watchConfig(u(R=>s.cfg=R),h)),o.push(r.watchUsers(u(R=>s.users=R),h)),o.push(r.watchAllEvents(u(R=>s.events=R),h)),o.push(r.watchResults(u(R=>s.results=R),h)),o.push(r.watchExcuses(R=>{s.excs=R,c()},()=>{}));function f(){let R=tr(s.cfg);return s.users.filter(x=>x.email!==e.email).map(x=>({id:x.id,name:x.name||x.email||"\u0628\u0644\u0627 \u0627\u0633\u0645",out:!!x.out,r:yc(s.events.filter(N=>N.uid===x.id),s.excs[x.id],R)}))}function p(){let R=[["panel","\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645"],["set","\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A"],["rules","\u0627\u0644\u0642\u0648\u0627\u0639\u062F"],["setup","\u0627\u0644\u0625\u0639\u062F\u0627\u062F"]];n.hidden=!1,n.innerHTML=R.map(([x,N])=>`<button class="${s.tab===x?"on":""}" data-tab="${x}">${N}</button>`).join("");for(let x of Ot("[data-tab]",n))x.onclick=()=>{s.tab=x.dataset.tab,s.edit=null,p(),g(!0)}}p();function g(R){if(s.tab==="set"){(R||!X("#ss"))&&C();return}if(s.tab==="rules"){t.innerHTML=Os(tr(s.cfg));return}if(s.tab==="setup")return V();b()}function b(){let R=tr(s.cfg),x=f(),N=x.filter(D=>!D.out);t.innerHTML=`<section class="card hero"><h2>\u0627\u0644\u0645\u062A\u0633\u0627\u0628\u0642\u0648\u0646 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639</h2>
      ${x.length?`<table><thead><tr><th>\u0627\u0644\u0627\u0633\u0645</th><th class="num">\u0627\u0644\u0646\u0642\u0627\u0637</th><th class="num">\u0643\u0627\u0645\u0644</th><th class="num">\u0645\u062A\u0648\u0633\u0637</th><th class="num">\u063A\u0631\u0627\u0645\u0627\u062A</th></tr></thead><tbody>${x.map(D=>`<tr class="${D.out?"out":""}"><td>${H(D.name)}</td><td class="num">${Y(D.r.total)}</td><td class="num">${Y(D.r.lv[3])}</td><td class="num">${Y(D.r.lv[2])}</td><td class="num fine">${Y(D.r.fines)}</td></tr>`).join("")}</tbody></table>`:'<p class="note">\u0644\u0645 \u064A\u0633\u062C\u0651\u0644 \u0623\u062D\u062F \u0628\u0639\u062F. \u0623\u0631\u0633\u0644 \u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0644\u0644\u0645\u062A\u0633\u0627\u0628\u0642\u064E\u064A\u0646 \u0644\u064A\u064F\u0646\u0634\u0626\u0627 \u062D\u0633\u0627\u0628\u064A\u0647\u0645\u0627.</p>'}
      ${x.map(D=>`<details><summary>\u062A\u0641\u0627\u0635\u064A\u0644 ${H(D.name)}${D.out?" (\u0645\u0633\u062A\u0628\u0639\u062F)":""}</summary>${vc(D.r,{admin:!0,uid:D.id})}
        <button class="ghost sm" data-out="${H(D.id)}" data-v="${D.out?"0":"1"}">${D.out?"\u0625\u0639\u0627\u062F\u062A\u0647 \u0625\u0644\u0649 \u0627\u0644\u062A\u062D\u062F\u064A":"\u0627\u0633\u062A\u0628\u0639\u0627\u062F\u0647 \u0645\u0646 \u0627\u0644\u0646\u062A\u0627\u0626\u062C"}</button></details>`).join("")}
      <div class="row" style="margin-top:14px"><button id="pub" ${N.length?"":"disabled"}>\u0625\u0639\u0644\u0627\u0646 \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0623\u0633\u0628\u0648\u0639</button><button class="ghost" id="nx">\u0628\u062F\u0621 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A</button></div>
      <p class="note">\u0627\u0644\u0623\u0633\u0628\u0648\u0639: ${H(Nt(R.weekStart))} ${Y(Dt(R.weekStart))} \u0625\u0644\u0649 ${H(Nt(mt(R.weekStart,6)))} ${Y(Dt(mt(R.weekStart,6)))}. \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u064A\u064F\u0638\u0647\u0631 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0644\u0644\u0645\u062A\u0633\u0627\u0628\u0642\u064E\u064A\u0646\u060C \u0648\u064A\u0645\u0643\u0646 \u0625\u0639\u0627\u062F\u062A\u0647 \u0628\u0639\u062F \u0623\u064A \u062A\u0639\u062F\u064A\u0644.</p>
    </section>${Vs(s.results)}`;for(let D of Ot("[data-exc]",t))D.onclick=async()=>{let G=D.dataset.exc,M=D.dataset.d,q=Object.assign({},s.excs[G]||{});q[M]?delete q[M]:q[M]=!0,D.disabled=!0;try{await r.setExcuses(G,q)}catch(w){ce(Fe(w)),D.disabled=!1}};for(let D of Ot("[data-out]",t))D.onclick=async()=>{try{await r.setUserFlag(D.dataset.out,{out:D.dataset.v==="1"})}catch(G){ce(Fe(G))}};X("#pub").onclick=async()=>{let D=N.map(q=>({name:q.name,total:q.r.total,full:q.r.lv[3],mid:q.r.lv[2],min:q.r.lv[1],fines:q.r.fines,late:q.r.lateN,below:q.r.belowN})).sort((q,w)=>w.total-q.total),G=D.length>1&&D[0].total===D[1].total?"\u062A\u0639\u0627\u062F\u0644":D[0].name,M=D.reduce((q,w)=>q+(+R.bet||0)+w.fines,0);try{await r.publishResult(R.weekStart,{week:R.weekStart,rows:D,winner:G,pot:M,at:Date.now()}),ce("\u2705 \u0623\u064F\u0639\u0644\u0646\u062A \u0627\u0644\u0646\u062A\u0627\u0626\u062C")}catch(q){ce(Fe(q))}},X("#nx").onclick=async()=>{if(X("#nx").dataset.sure!=="1"){X("#nx").dataset.sure="1",X("#nx").textContent="\u0627\u0636\u063A\u0637 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0644\u0644\u062A\u0623\u0643\u064A\u062F";return}try{await r.saveConfig(Object.assign({},R,{weekStart:mt(R.weekStart,7)})),ce("\u2705 \u0628\u062F\u0623 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A")}catch(D){ce(Fe(D))}}}function C(){s.edit||(s.edit=JSON.parse(JSON.stringify(tr(s.cfg))));let R=s.edit,x=(N,D,G="number")=>`<div><label for="s_${N}">${D}</label><input id="s_${N}" data-k="${N}" type="${G}" value="${H(R[N])}"></div>`;t.innerHTML=`<section class="card"><h2>\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A</h2>${x("title","\u0627\u0633\u0645 \u0627\u0644\u062A\u062D\u062F\u064A","text")}${x("weekStart","\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639","date")}
      <div class="grid3">${x("bonusMid","\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0645\u062A\u0648\u0633\u0637")}${x("bonusFull","\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0643\u0627\u0645\u0644")}${x("bet","\u0627\u0644\u0631\u0647\u0627\u0646 \u0644\u0643\u0644 \u0648\u0627\u062D\u062F")}${x("penMin","\u063A\u0631\u0627\u0645\u0629 \u0627\u0644\u0623\u062F\u0646\u0649")}${x("penLate","\u063A\u0631\u0627\u0645\u0629 \u0627\u0644\u062A\u0623\u062E\u0631")}</div>
      <h2 class="mt">\u0627\u0644\u0645\u0647\u0627\u0645</h2>
      ${R.tasks.map((N,D)=>`<div class="tasked"><div class="row"><input data-i="${D}" data-f="name" value="${H(N.name)}" aria-label="\u0627\u0633\u0645 \u0627\u0644\u0645\u0647\u0645\u0629" class="grow">
        <select data-i="${D}" data-f="unit" aria-label="\u0627\u0644\u0648\u062D\u062F\u0629" class="unit">${["\u062F\u0642\u064A\u0642\u0629","\u062B\u0645\u0646","\u0635\u0641\u062D\u0629","\u0645\u0631\u0629"].map(G=>`<option ${G===N.unit?"selected":""}>${G}</option>`).join("")}</select>
        <button class="ghost sm" data-del="${D}">\u062D\u0630\u0641</button></div>
        <div class="grid3">${[["min","\u0627\u0644\u0623\u062F\u0646\u0649"],["mid","\u0627\u0644\u0645\u062A\u0648\u0633\u0637"],["full","\u0627\u0644\u0643\u0627\u0645\u0644"],["per","\u0644\u0643\u0644 \u0643\u0645"],["pts","\u0646\u0642\u0627\u0637"]].map(([G,M])=>`<div><label>${M}</label><input type="number" min="0" data-i="${D}" data-f="${G}" value="${H(N[G])}"></div>`).join("")}</div></div>`).join("")}
      <div class="row"><button class="ghost" id="at">\u0625\u0636\u0627\u0641\u0629 \u0645\u0647\u0645\u0629</button><button id="ss">\u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A</button><button class="ghost" id="sr">\u062A\u0631\u0627\u062C\u0639</button></div>
      <p class="note">\u0645\u062B\u0627\u0644: \xAB\u0644\u0643\u0644 \u0643\u0645\xBB ${Y(2)} \u0648\xAB\u0646\u0642\u0627\u0637\xBB ${Y(1)} \u062A\u0639\u0646\u064A \u0646\u0642\u0637\u0629 \u0644\u0643\u0644 \u062F\u0642\u064A\u0642\u062A\u064A\u0646.</p></section>`;for(let N of Ot("[data-k]",t))N.oninput=()=>{R[N.dataset.k]=N.type==="number"?+N.value:N.value};for(let N of Ot("[data-f]",t))N.oninput=N.onchange=()=>{R.tasks[+N.dataset.i][N.dataset.f]=N.type==="number"?+N.value:N.value};for(let N of Ot("[data-del]",t))N.onclick=()=>{R.tasks.splice(+N.dataset.del,1),C()};X("#at").onclick=()=>{R.tasks.push({id:"t"+Date.now().toString(36),name:"\u0645\u0647\u0645\u0629 \u062C\u062F\u064A\u062F\u0629",unit:"\u062F\u0642\u064A\u0642\u0629",min:1,mid:5,full:10,per:1,pts:1}),C()},X("#sr").onclick=()=>{s.edit=null,C()},X("#ss").onclick=async()=>{if(!R.weekStart)return ce("\u0627\u062E\u062A\u0631 \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639");if(!R.tasks.every(N=>N.name&&+N.per>0&&+N.min<=+N.mid&&+N.mid<=+N.full))return ce("\u062A\u0623\u0643\u062F \u0623\u0646 \u0627\u0644\u0623\u062F\u0646\u0649 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0648\u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0643\u0627\u0645\u0644");try{await r.saveConfig(JSON.parse(JSON.stringify(R))),ce("\u2705 \u062D\u064F\u0641\u0638\u062A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A")}catch(N){ce(Fe(N))}}}function V(){let R=`https://console.firebase.google.com/project/${encodeURIComponent(i||"")}/firestore/databases/-default-/rules`;t.innerHTML=`<section class="card"><h2>\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0623\u0645\u0627\u0646</h2>
      <p>\u0627\u0646\u0633\u062E \u0627\u0644\u0642\u0648\u0627\u0639\u062F\u060C \u062B\u0645 \u0627\u0644\u0635\u0642\u0647\u0627 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0641\u064A Firebase \u0648\u0627\u0636\u063A\u0637 <b>Publish</b>.</p>
      <div class="row"><button id="cp">\u0646\u0633\u062E \u0627\u0644\u0642\u0648\u0627\u0639\u062F</button><a class="btn ghost" href="${H(R)}" target="_blank" rel="noopener">\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u0642\u0648\u0627\u0639\u062F</a></div>
      <pre class="code">${H(Qd)}</pre></section>
      <section class="card"><h2>\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u062A\u0633\u0627\u0628\u0642\u064A\u0646</h2><p>\u0623\u0631\u0633\u0644 \u0644\u0647\u0645\u0627 \u0647\u0630\u0627 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u064A\u064F\u0646\u0634\u0626 \u0643\u0644 \u0648\u0627\u062D\u062F \u062D\u0633\u0627\u0628\u0647:</p><p><a href="${H(location.href.split("#")[0])}">${H(location.href.split("#")[0])}</a></p>
      <p class="note">\u0639\u0644\u0649 \u0627\u0644\u0622\u064A\u0641\u0648\u0646: \u0627\u0641\u062A\u062D\u0647 \u0641\u064A Safari\u060C \u062B\u0645 \xAB\u0645\u0634\u0627\u0631\u0643\u0629\xBB \u2190 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB.</p></section>`,X("#cp").onclick=async()=>{try{await navigator.clipboard.writeText(Qd),ce("\u2705 \u0646\u064F\u0633\u062E\u062A \u0627\u0644\u0642\u0648\u0627\u0639\u062F")}catch{ce("\u0627\u0646\u0633\u062E\u0647\u0627 \u064A\u062F\u0648\u064A\u064B\u0627 \u0645\u0646 \u0627\u0644\u0645\u0631\u0628\u0639")}}}return()=>o.forEach(R=>R&&R())}var sv=new URLSearchParams(location.search),Yd=window.FIREBASE_CONFIG||{},Xd=sv.has("mock")||!Yd.apiKey,Vt=Xd?Qy(sv.get("mock")==="admin"):Hy(Yd),ai=X("#main"),Jd=X("#tabs"),iv=X("#who"),wc=null;Xd&&document.body.insertAdjacentHTML("afterbegin",'<div class="mockbar">\u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629: \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0627 \u062A\u064F\u062D\u0641\u0638</div>');Vt.onAuth(r=>{if(wc&&(wc(),wc=null),Jd.hidden=!0,Jd.innerHTML="",!r)return iv.innerHTML="",ov();iv.innerHTML=`<span>${H(r.email)}</span><button class="ghost sm" id="out">\u062E\u0631\u0648\u062C</button>`,X("#out").onclick=()=>Vt.signOut();let e=(r.email||"").toLowerCase()===Yy;if(e&&!r.emailVerified)return fA(r);ai.innerHTML='<section class="card"><p>\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u2026</p></section>',wc=e?rv(Vt,r,ai,Jd,Yd.projectId):nv(Vt,r,ai)});function ov(r="in"){ai.innerHTML=`<section class="card hero auth">
    <div class="seg"><button class="${r==="in"?"on":""}" data-m="in">\u062F\u062E\u0648\u0644</button><button class="${r==="up"?"on":""}" data-m="up">\u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F</button></div>
    <form id="af" novalidate>
      ${r==="up"?'<label for="an">\u0627\u0633\u0645\u0643 \u0641\u064A \u0627\u0644\u062A\u062D\u062F\u064A</label><input id="an" maxlength="40" autocomplete="nickname" required>':""}
      <label for="ae">\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A</label><input id="ae" type="email" dir="ltr" autocomplete="email" required>
      <label for="ap">\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631</label><input id="ap" type="password" dir="ltr" autocomplete="${r==="up"?"new-password":"current-password"}" minlength="6" required>
      <div class="msg" id="am" role="alert"></div>
      <button type="submit" class="wide">${r==="up"?"\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628":"\u062F\u062E\u0648\u0644"}</button>
      ${r==="in"?'<button type="button" class="link" id="fp">\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F</button>':""}
    </form></section>`;for(let n of ai.querySelectorAll("[data-m]"))n.onclick=()=>ov(n.dataset.m);let e=n=>X("#am").textContent=n;X("#af").onsubmit=async n=>{n.preventDefault();let i=X("#ae").value.trim(),s=X("#ap").value,o=r==="up"?X("#an").value.trim():"";if(r==="up"&&!o)return e("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643");if(!i||!s)return e("\u0627\u0643\u062A\u0628 \u0627\u0644\u0628\u0631\u064A\u062F \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631");let c=n.submitter||X("#af button[type=submit]");c.disabled=!0,e("");try{r==="up"?await Vt.signUp(i,s,o):await Vt.signIn(i,s)}catch(u){e(Fe(u)),c.disabled=!1}};let t=X("#fp");t&&(t.onclick=async()=>{let n=X("#ae").value.trim();if(!n)return e("\u0627\u0643\u062A\u0628 \u0628\u0631\u064A\u062F\u0643 \u0623\u0648\u0644\u064B\u0627");try{await Vt.resetPw(n),e("\u0623\u0631\u0633\u0644\u0646\u0627 \u0631\u0627\u0628\u0637 \u062A\u063A\u064A\u064A\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0625\u0644\u0649 \u0628\u0631\u064A\u062F\u0643")}catch(i){e(Fe(i))}})}function fA(r){ai.innerHTML=`<section class="card"><h2>\u0623\u0643\u0651\u062F \u0628\u0631\u064A\u062F\u0643</h2><p>\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645 \u062A\u062D\u062A\u0627\u062C \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0628\u0631\u064A\u062F <b dir="ltr">${H(r.email)}</b>. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062A\u064A \u062A\u0635\u0644\u0643\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \xAB\u0623\u0643\u0651\u062F\u062A \u0628\u0631\u064A\u062F\u064A\xBB.</p>
    <div class="row"><button id="sv">\u0625\u0631\u0633\u0627\u0644 \u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0623\u0643\u064A\u062F</button><button class="ghost" id="rv">\u0623\u0643\u0651\u062F\u062A \u0628\u0631\u064A\u062F\u064A</button></div></section>`,X("#sv").onclick=async()=>{try{await Vt.sendVerify(),ce("\u0623\u064F\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637\u060C \u0648\u0642\u062F \u064A\u0635\u0644 \u0625\u0644\u0649 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0645\u0632\u0639\u062C")}catch(e){ce(Fe(e))}},X("#rv").onclick=async()=>{let e=await Vt.reloadUser();e&&e.emailVerified?location.reload():ce("\u0644\u0645 \u064A\u064F\u0624\u0643\u064E\u0651\u062F \u0627\u0644\u0628\u0631\u064A\u062F \u0628\u0639\u062F")}}"serviceWorker"in navigator&&!Xd&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});})();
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
