(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function y(){return`
      <section class="FAQ" id="faq">
        <div class="FAQ_container">
          <div class="FAQ_text_container">
            <h2 class="FAQ_text_heading">Frequently Asked Questions</h2>
            <h3 class="FAQ_text_text">
              Still you have any questions? Contact our Team via support@skillbridge.com
            </h3>
            <a class="FAQ_btn" href="#faq">See All FAQ’s</a>
          </div>
        </div>

        <div class="FAQ_item_container">
          <div class="FAQ_item_card_1">
            <div class="FAQ_item_card_cont">
              <h3 class="FAQ_item_card_cont_head">Can I enroll in multiple courses at once?</h3>
            </div>
            <p class="FAQ_item_card_cont_paragraph">
              Absolutely! You can enroll in multiple courses simultaneously and access them at your
              convenience.
            </p>
            <div class="FAQ_item_card_sub">
              <h3 class="FAQ_item_card_sub_head">Enrollment Process for Different Courses</h3>

              <a class="FAQ_item_card_sub_btn" href="#">
                <img src="./assets/icon/Icon4.svg" alt="" />
              </a>
            </div>
          </div>
          <div class="FAQ_item_card_2">
            <h3 class="FAQ_card_head">What kind of support can I expect from instructors?</h3>
            <a class="FAQ_card_btn" href="#">
              <img src="./assets/icon/Icon5.svg" alt="" />
            </a>
          </div>

          <div class="FAQ_item_card_2">
            <h3 class="FAQ_card_head">
              Are the courses self-paced or do they have specific start and end dates?
            </h3>
            <a class="FAQ_card_btn" href="#">
              <img src="./assets/icon/Icon5.svg" alt="" />
            </a>
          </div>

          <div class="FAQ_item_card_2">
            <h3 class="FAQ_card_head">Are there any prerequisites for the courses?</h3>
            <a class="FAQ_card_btn" href="#">
              <img src="./assets/icon/Icon5.svg" alt="" />
            </a>
          </div>

          <div class="FAQ_item_card_2">
            <h3 class="FAQ_card_head">Can I download the course materials for offline access?</h3>
            <a class="FAQ_card_btn" href="#">
              <img src="./assets/icon/Icon5.svg" alt="" />
            </a>
          </div>
        </div>
      </section>
  `}async function cr(e){if(e===`USD`)return 1;let t=await fetch(`https://api.frankfurter.dev/v2/rate/USD/${e}`);if(!t.ok)throw Error(`Request failed: ${t.status}`);return(await t.json()).rate}var $=e=>typeof e==`string`,r=()=>{let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n},i=e=>e==null?``:String(e),a=e=>e?.callbackApi??e?.constructor?.callbackApi,o=(e,t,n)=>{e.forEach(e=>{t[e]&&(n[e]=t[e])})},s=/###/g,c=e=>e&&e.includes(`###`)?e.replace(s,`.`):e,l=e=>!e||typeof e!=`object`&&typeof e!=`function`,u=(e,t,n)=>{let r=$(t)?t.split(`.`):t,i=0;for(;i<r.length-1;){if(l(e))return{};let t=c(r[i]);!e[t]&&n&&(e[t]=new n),e=Object.prototype.hasOwnProperty.call(e,t)?e[t]:{},++i}return l(e)?{}:{obj:e,k:c(r[i])}},d=(e,t,n)=>{let{obj:r,k:i}=u(e,t,Object);if(r!==void 0&&!(Array.isArray(r)&&i===`length`)||t.length===1){r[i]=n;return}let a=t[t.length-1],o=t.slice(0,t.length-1),s=u(e,o,Object);for(;s.obj===void 0&&o.length;)a=`${o[o.length-1]}.${a}`,o=o.slice(0,o.length-1),(s=u(e,o,Object))?.obj&&s.obj[`${s.k}.${a}`]!==void 0&&(s.obj=void 0);s.obj[`${s.k}.${a}`]=n},f=(e,t,n,r)=>{let{obj:i,k:a}=u(e,t,Object);Object.prototype.hasOwnProperty.call(i,a)&&i[a]||(i[a]=[]),i[a].push(n)},p=(e,t)=>{let{obj:n,k:r}=u(e,t);if(n&&Object.prototype.hasOwnProperty.call(n,r))return n[r]},m=(e,t,n)=>{let r=p(e,n);return r===void 0?p(t,n):r},h=e=>typeof e!=`object`||!e||e instanceof String,g=(e,t,n)=>{for(let r in t)r!==`__proto__`&&r!==`constructor`&&(Object.prototype.hasOwnProperty.call(e,r)?h(e[r])||h(t[r])?n&&(e[r]=t[r]):g(e[r],t[r],n):e[r]=t[r]);return e},_=e=>e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,`\\$&`),v={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},ee=e=>$(e)?e.replace(/[&<>"']/g,e=>v[e]):e,e=class{constructor(e){this.capacity=e,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(e){let t=this.regExpMap.get(e);if(t!==void 0)return t;let n=new RegExp(e);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(e,n),this.regExpQueue.push(e),n}},b=[` `,`,`,`?`,`!`,`;`],x=new e(20),S=(e,t,n)=>{t||=``,n||=``;let r=b.filter(e=>!t.includes(e)&&!n.includes(e));if(r.length===0)return!0;let i=x.getRegExp(`(${r.map(e=>e===`?`?`\\?`:e).join(`|`)})`),a=!i.test(e);if(!a){let t=e.indexOf(n);t>0&&!i.test(e.substring(0,t))&&(a=!0)}return a},C=100,w=(e,t,n=`.`)=>{if(!e)return;if(e[t]||!n)return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;let r=t.split(n);if(r.length>C)return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;let i=e;for(let e=0;e<r.length;){if(!i||typeof i!=`object`)return;let t,a=``;for(let o=e;o<r.length;++o)if(o!==e&&(a+=n),a+=r[o],typeof(t=i[a])!=`function`&&a!==`__proto__`||Object.prototype.hasOwnProperty.call(i,a)||(t=void 0),t!==void 0){if([`string`,`number`,`boolean`].includes(typeof t)&&o<r.length-1)continue;e+=o-e+1;break}i=t}return i},T=e=>e?.replace(/_/g,`-`),E=e=>e===` `||e===`	`||e===`
`||e===`\r`,D=(e,t)=>{let n=[],r=0,i=!1,a=``,o=0;for(let s=0;s<e.length;s+=1){if(t&&r===0&&e.startsWith(t,s)){n.push(e.slice(o,s)),s+=t.length-1,o=s+1,i=!1,a=``;continue}let c=e[s];if(i){if(c===`'`){let t=s+1;for(;t<e.length&&E(e[t]);)t+=1;(e[t]===`)`||e[t]===`;`)&&(i=!1,a=c)}}else c===`'`&&(a===`(`||a===`:`||a===`;`)?i=!0:(c===`(`?r+=1:c===`)`&&r>0&&--r,E(c)||(a=c))}return n.push(e.slice(o)),n},O={type:`logger`,log(e){this.output(`log`,e)},warn(e){this.output(`warn`,e)},error(e){this.output(`error`,e)},output(e,t){console?.[e]?.apply?.(console,t)}},k=class e{constructor(e,t={}){this.init(e,t)}init(e,t={}){this.prefix=t.prefix||`i18next:`,this.logger=e||O,this.options=t,this.debug=t.debug,this.seen=new Set}log(...e){return this.forward(e,`log`,``,!0)}warn(...e){return this.forward(e,`warn`,``,!0)}error(...e){return this.forward(e,`error`,``)}deprecate(...e){return this.forward(e,`warn`,`WARNING DEPRECATED: `,!0)}once(e,t,...n){return!this.debug||this.seen.has(e)||this.seen.size>=1e3?null:(this.seen.add(e),this[t](...n))}forward(e,t,n,r){return r&&!this.debug?null:(e=e.map(e=>$(e)?e.replace(/[\r\n\x00-\x1F\x7F]/g,` `):e),$(e[0])&&(e[0]=`${n}${this.prefix} ${e[0]}`),this.logger[t](e))}create(t){return new e(this.logger,{prefix:`${this.prefix}:${t}:`,...this.options})}clone(t){return t||=this.options,t.prefix=t.prefix||this.prefix,new e(this.logger,t)}},A=new k,j=new WeakSet,M=class{constructor(){this.observers={}}on(e,t){return e.split(` `).forEach(e=>{this.observers[e]||(this.observers[e]=new Map);let n=this.observers[e].get(t)||0;this.observers[e].set(t,n+1)}),this}off(e,t){(typeof e==`string`?e.split(` `):[e]).forEach(e=>{this.observers[e]&&(t?(this.observers[e].delete(t),j.has(t)&&this.observers[e].forEach((n,r)=>{r.listener===t&&this.observers[e].delete(r)})):delete this.observers[e])})}once(e,t){let n=(...r)=>{this.off(e,n),t(...r)};return n.listener=t,j.add(t),this.on(e,n),this}emit(e,...t){this.observers[e]&&Array.from(this.observers[e].entries()).forEach(([e,n])=>{for(let r=0;r<n;r++)e(...t)}),this.observers[`*`]&&Array.from(this.observers[`*`].entries()).forEach(([n,r])=>{for(let i=0;i<r;i++)n(e,...t)})}},N=new WeakSet,P=(e,...t)=>{if(t.some(e=>!$(e)))throw TypeError(`${e}: pass language, namespace${e===`addResource`?` and key`:``} as separate strings; the dotted form ('en.translation.key') was removed in i18next v27`)},te=class extends M{constructor(e,t={ns:[`translation`],defaultNS:`translation`},n=A){super(),this.data=e||{},this.options=t,this.logger=n.create(`resourceStore`),this.options.keySeparator===void 0&&(this.options.keySeparator=`.`),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(e){this.options.ns.includes(e)||this.options.ns.push(e)}removeNamespaces(e){let t=this.options.ns.indexOf(e);t>-1&&this.options.ns.splice(t,1)}getResource(e,t,n,r={}){let i=r.keySeparator===void 0?this.options.keySeparator:r.keySeparator,a=r.ignoreJSONStructure===void 0?this.options.ignoreJSONStructure:r.ignoreJSONStructure,o=[e,t];n&&(Array.isArray(n)?o=[e,t,...n]:$(n)&&i?o=[e,t,...n.split(i)]:o.push(n));let s=p(this.data,o);return s!=null||!a||!$(n)?s:w(this.data?.[e]?.[t],n,i)}addResource(e,t,n,r,i={silent:!1}){P(`addResource`,e,t,n);let a=i.keySeparator===void 0?this.options.keySeparator:i.keySeparator,o=[e,t];n&&(o=o.concat(a?n.split(a):n)),this.addNamespaces(t),d(this.data,o,r),i.silent||this.emit(`added`,e,t,n,r)}addResources(e,t,n,r={silent:!1}){P(`addResources`,e,t),Object.keys(n||{}).forEach(r=>{r!==`__proto__`&&r!==`constructor`&&this.addResource(e,t,r,n[r],{silent:!0})}),r.silent||this.emit(`added`,e,t,n)}addResourceBundle(e,t,n,r,i,a={silent:!1,skipCopy:!1}){P(`addResourceBundle`,e,t);let o=[e,t];this.addNamespaces(t);let s=p(this.data,o)||{};a.skipCopy||(n=JSON.parse(JSON.stringify(n))),r?g(s,n,i):s={...s,...n},d(this.data,o,s),a.silent||this.emit(`added`,e,t,n)}removeResourceBundle(e,t){this.hasResourceBundle(e,t)&&delete this.data[e][t],this.removeNamespaces(t),this.emit(`removed`,e,t)}hasResourceBundle(e,t){return this.getResource(e,t)!==void 0}getResourceBundle(e,t){return t||=this.options.defaultNS,this.getResource(e,t)}getDataByLanguage(e){return this.data[e]}hasLanguageSomeTranslations(e){let t=this.getDataByLanguage(e);return!!(t&&Object.keys(t)||[]).find(e=>{let n=t[e];return N.has(n)?!0:!n||Object.keys(n).length===0?!1:(typeof n==`object`&&N.add(n),!0)})}toJSON(){return this.data}},ne=Symbol(`i18next/PATH_KEY`);function F(e,t){let{[ne]:n}=e(function(){let e=[],t=Object.create(null),n;return t.get=(r,i)=>(n?.revoke?.(),i===ne?e:(e.push(i),n=Proxy.revocable(r,t),n.proxy)),Proxy.revocable(Object.create(null),t).proxy}()),r=t?.keySeparator||`.`,i=t?.nsSeparator??`:`,a=t?.enableSelector===`strict`;if(n.length>1&&i){let e=t?.ns,o=a?Array.isArray(e)?e:e?[e]:null:Array.isArray(e)?e:null;if(o&&(a?o:o.length>1?o.slice(1):[]).includes(n[0]))return`${n[0]}${i}${n.slice(1).join(r)}`}return n.join(r)}var I=e=>e===0||typeof e==`bigint`&&!e,re={},L=e=>!$(e)&&typeof e!=`boolean`&&typeof e!=`number`,ie=class e extends M{constructor(e,t={}){super(),o([`resourceStore`,`languageUtils`,`pluralResolver`,`interpolator`,`backendConnector`,`i18nFormat`,`utils`,`postProcessors`],e,this),this.options=t,this.options.keySeparator===void 0&&(this.options.keySeparator=`.`),this.logger=(e.logger||A).create(`translator`),this.checkedLoadedFor={}}changeLanguage(e){e&&(this.language=e)}exists(e,t={interpolation:{}}){let n={...t};if(e==null)return!1;let r=this.resolve(e,n);if(r?.res===void 0)return!1;let i=L(r.res);return!(n.returnObjects===!1&&i)}extractFromKey(e,t){let n=t.nsSeparator===void 0?this.options.nsSeparator:t.nsSeparator;n===void 0&&(n=`:`);let r=t.keySeparator===void 0?this.options.keySeparator:t.keySeparator,i=t.ns||this.options.defaultNS||[],a=n&&e.includes(n),o=a&&!this.options.userDefinedKeySeparator&&!t.keySeparator&&!this.options.userDefinedNsSeparator&&!t.nsSeparator&&!S(e,n,r);if(a&&!o){let t=e.match(this.interpolator.nestingRegexp);if(t&&t.length>0)return{key:e,namespaces:$(i)?[i]:i};let a=e.split(n);(n!==r||n===r&&this.options.ns.includes(a[0]))&&(i=a.shift()),e=a.join(r===!1?n:r)}return{key:e,namespaces:$(i)?[i]:i}}translate(t,n,r,i){let a=typeof n==`object`?{...n}:n;if(typeof a!=`object`&&this.options.overloadTranslationOptionHandler&&(a=this.options.overloadTranslationOptionHandler(arguments)),typeof a==`object`&&(a={...a}),a||={},t==null)return``;typeof t==`function`&&(t=F(t,{...this.options,...a})),Array.isArray(t)||(t=[String(t)]),t=t.map(e=>typeof e==`function`?F(e,{...this.options,...a}):String(e));let o=a.returnDetails===void 0?this.options.returnDetails:a.returnDetails,s=a.keySeparator===void 0?this.options.keySeparator:a.keySeparator,c=i===re?{...a,nsSeparator:!1}:a,{key:l,namespaces:u}=this.extractFromKey(t[t.length-1],c),d=u[u.length-1],f=a.nsSeparator===void 0?this.options.nsSeparator:a.nsSeparator;f===void 0&&(f=`:`);let p=a.lng||this.language,m=a.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(p?.toLowerCase()===`cimode`)return m?o?{res:`${d}${f}${l}`,usedKey:l,exactUsedKey:l,usedLng:p,usedNS:d,usedParams:this.getUsedParamsDetails(a)}:`${d}${f}${l}`:o?{res:l,usedKey:l,exactUsedKey:l,usedLng:p,usedNS:d,usedParams:this.getUsedParamsDetails(a)}:l;let h=this.resolve(t,c),g=h?.res,_=h?.usedKey||l,v=h?.exactUsedKey||l,ee=[`[object Number]`,`[object Function]`,`[object RegExp]`],y=a.joinArrays===void 0?this.options.joinArrays:a.joinArrays,b=!this.i18nFormat||this.i18nFormat.handleAsObject,x=a.count!==void 0&&!$(a.count),S=e.hasDefaultValue(a),C=x?this.pluralResolver.getSuffix(p,a.count,a):``,w=a.ordinal&&x?this.pluralResolver.getSuffix(p,a.count,{ordinal:!1}):``,T=x&&!a.ordinal&&I(a.count),E=this.options.pluralSeparator,D=a.defaultValue??(x?a[`defaultValue${a.ordinal?`${E}ordinal${E}`:E}other`]:void 0),O=a[`defaultValue${C}`]??a[`defaultValue${w}`]??D,k=(T?a[`defaultValue${E}zero`]:void 0)??O,A=g;b&&!g&&S&&(A=k);let j=L(A),M=Object.prototype.toString.apply(A),N=b&&A&&j&&!ee.includes(M)&&!($(y)&&Array.isArray(A)),P=N&&!a.returnObjects&&!this.options.returnObjects;if(P&&this.options.returnedObjectHandler){let e=this.options.returnedObjectHandler(_,A,{...a,ns:u});return o?(h.res=e,h.usedParams=this.getUsedParamsDetails(a),h):e}if(P&&this.logger.warn(`accessing an object - but returnObjects options is not enabled!`),N&&!P){if(s){let e=Array.isArray(A),t=e?[]:{},n=e?v:_;for(let e in A)if(Object.prototype.hasOwnProperty.call(A,e)){let r=`${n}${s}${e}`,i={...a,joinArrays:!1,ns:u};S&&!g&&(i.defaultValue=L(k)?k[e]:void 0),t[e]=this.translate(r,i,void 0,re),t[e]===r&&(t[e]=A[e])}g=t}}else if(b&&$(y)&&Array.isArray(g))g=g.join(y),g&&=this.extendTranslation(g,t,a,h,r);else{let e=!1,n=!1;P&&(g=void 0),!this.isValidLookup(g)&&S&&!(P&&L(k))&&(e=!0,g=k),!this.isValidLookup(g)&&!(e&&g===``)&&(n=!0,g=l);let i=(a.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&n?void 0:g,o=S&&k!==g&&this.options.updateMissing;if(!P&&(n||e||o)){if(this.logger.log(o?`updateKey`:`missingKey`,p,d,x&&!o?`${l}${this.pluralResolver.getSuffix(p,a.count,a)}`:l,o?k:g),s&&this.logger.debug){let e=this.resolve(l,{...c,keySeparator:!1});e&&e.res&&this.logger.warn(`Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.`)}let e=[],t=this.languageUtils.getFallbackCodes(this.options.fallbackLng,a.lng||this.language);if(this.options.saveMissingTo===`fallback`&&t&&t[0])for(let n=0;n<t.length;n++)e.push(t[n]);else this.options.saveMissingTo===`all`?e=this.languageUtils.toResolveHierarchy(a.lng||this.language):e.push(a.lng||this.language);let n=(e,t,n)=>{let r=S&&n!==g?n:i;this.options.missingKeyHandler?this.options.missingKeyHandler(e,d,t,r,o,a):this.backendConnector?.saveMissing&&this.backendConnector.saveMissing(e,d,t,r,o,a,void 0,this.utils?.hasLoadedNamespace),this.emit(`missingKey`,e,d,t,g)};this.options.saveMissing&&(this.options.saveMissingPlurals&&x?e.forEach(e=>{let t=this.pluralResolver.getSuffixes(e,a),r=a[`defaultValue${E}zero`];T&&r!=null&&!t.includes(`${E}zero`)&&t.push(`${E}zero`),t.forEach(t=>{n([e],l+t,a[`defaultValue${t}`]??(t===C?O:D)??k)})}):n(e,l,k))}g=this.extendTranslation(g,t,a,h,r),n&&g===l&&this.options.appendNamespaceToMissingKey&&(g=`${d}${f}${l}`),(n||e)&&this.options.parseMissingKeyHandler&&(g=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${d}${f}${l}`:l,e?g:void 0,a))}return o?(h.res=g,h.usedParams=this.getUsedParamsDetails(a),h):g}extendTranslation(e,t,n,r,i){if(this.i18nFormat?.parse)e=this.i18nFormat.parse(e,{...this.options.interpolation.defaultVariables,...n},n.lng||this.language||r.usedLng,r.usedNS,r.usedKey,{resolved:r});else if(!n.skipInterpolation){let a=n.interpolation?{...this.interpolator}:void 0;try{a&&this.interpolator.init({...n,interpolation:{...this.options.interpolation,...n.interpolation}});let o=$(e)&&(n?.interpolation?.skipOnVariables===void 0?this.options.interpolation.skipOnVariables:n.interpolation.skipOnVariables),s;if(o){let t=e.includes(this.interpolator.nestingPrefixText)?e.match(this.interpolator.nestingRegexp):null;s=t&&t.length}let c=n.replace&&!$(n.replace)?n.replace:n;if(this.options.interpolation.defaultVariables&&(c={...this.options.interpolation.defaultVariables,...c}),e=this.interpolator.interpolate(e,c,n.lng||this.language||r.usedLng,n),o){let t=e.includes(this.interpolator.nestingPrefixText)?e.match(this.interpolator.nestingRegexp):null,r=t&&t.length;s<r&&(n.nest=!1)}!n.lng&&r&&r.res&&(n.lng=this.language||r.usedLng),n.nest!==!1&&(e=this.interpolator.nest(e,(...e)=>i?.[0]===e[0]&&!n.context?(this.logger.warn(`It seems you are nesting recursively key: ${e[0]} in key: ${t[0]}`),null):this.translate(...e,t),n))}finally{a&&Object.assign(this.interpolator,a)}}let a=n.postProcess||this.options.postProcess,o=$(a)?[a]:a;if(e!=null&&o?.length&&n.applyPostProcessor!==!1){let i=this.options?.postProcessPassResolved?{i18nResolved:{...r,usedParams:this.getUsedParamsDetails(n)},...n}:n;o.forEach(n=>{let r=this.postProcessors?.[n];r?e=r.process(e,t,i,this)??e:this.logger.once(`postProcess:${n}`,`warn`,`postProcess: '${n}' is not registered on this i18next instance; call use() with it on this instance`)})}return e}resolve(e,t={}){let n,r,i,a,o;return $(e)&&(e=[e]),Array.isArray(e)&&(e=e.map(e=>typeof e==`function`?F(e,{...this.options,...t}):e)),e.forEach(e=>{if(this.isValidLookup(n))return;let s=this.extractFromKey(e,t),c=s.key;r=c;let l=s.namespaces;this.options.fallbackNS&&(l=l.concat(this.options.fallbackNS));let u=t.count!==void 0&&!$(t.count),d=u&&!t.ordinal&&I(t.count),f=t.context!==void 0&&($(t.context)||typeof t.context==`number`)&&t.context!==``,p=t.lngs?t.lngs:this.languageUtils.toResolveHierarchy(t.lng||this.language,t.fallbackLng);l.forEach(e=>{this.isValidLookup(n)||(o=e,!this.checkedLoadedFor[`${p[0]}-${e}`]&&this.utils?.hasLoadedNamespace&&!this.utils?.hasLoadedNamespace(o)&&(this.checkedLoadedFor[`${p[0]}-${e}`]=!0,this.logger.warn(`key "${r}" for languages "${p.join(`, `)}" won't get resolved as namespace "${o}" was not yet loaded`,`This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!`)),p.forEach(r=>{if(this.isValidLookup(n))return;a=r;let o=[c],s;if(this.i18nFormat?.addLookupKeys)this.i18nFormat.addLookupKeys(o,c,r,e,t);else{let e;u&&(e=this.pluralResolver.getSuffix(r,t.count,t));let n=`${this.options.pluralSeparator}zero`,i=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(u&&(t.ordinal&&e.startsWith(i)&&o.push(c+e.replace(i,this.options.pluralSeparator)),o.push(c+e),d&&o.push(c+n)),f){let r=`${c}${this.options.contextSeparator||`_`}${t.context}`;o.push(r),u&&(t.ordinal&&e.startsWith(i)&&o.push(r+e.replace(i,this.options.pluralSeparator)),o.push(r+e),d&&o.push(r+n))}if(u){let n=`${t.ordinal?i:this.options.pluralSeparator}other`;e!==n&&(f&&o.unshift(`${c}${this.options.contextSeparator||`_`}${t.context}${n}`),o.unshift(c+n))}}for(;s=o.pop();)this.isValidLookup(n)||(i=s,n=this.getResource(r,e,s,t))}))})}),{res:n,usedKey:r,exactUsedKey:i,usedLng:a,usedNS:o}}isValidLookup(e){return e!==void 0&&!(!this.options.returnNull&&e===null)&&!(!this.options.returnEmptyString&&e===``)}getResource(e,t,n,r={}){return this.i18nFormat?.getResource?this.i18nFormat.getResource(e,t,n,r):this.resourceStore.getResource(e,t,n,r)}getUsedParamsDetails(e={}){let t=[`defaultValue`,`ordinal`,`context`,`replace`,`lng`,`lngs`,`fallbackLng`,`ns`,`keySeparator`,`nsSeparator`,`returnObjects`,`returnDetails`,`joinArrays`,`postProcess`,`interpolation`],n=e.replace&&!$(e.replace),r=n?e.replace:e;if(n&&e.count!==void 0&&(r={...r,count:e.count}),this.options.interpolation.defaultVariables&&(r={...this.options.interpolation.defaultVariables,...r}),!n){r={...r};for(let e of t)delete r[e]}return r}static hasDefaultValue(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&t.startsWith(`defaultValue`)&&e[t]!==void 0)return!0;return!1}},ae=class{constructor(e,t=A){this.options=e,this.supportedLngs=this.options.supportedLngs||!1,this.logger=t.create(`languageUtils`),this.resolveHierarchyCache={},this.formattedCodes=new Map}clearCache(){this.resolveHierarchyCache={},this.formattedCodes.clear()}getScriptPartFromCode(e){if(!(e=T(e))||!e.includes(`-`))return null;let t=e.split(`-`);return t.length===2||(t.pop(),t[t.length-1].toLowerCase()===`x`)?null:this.formatLanguageCode(t.join(`-`))}getLanguagePartFromCode(e){if(!(e=T(e)))return e;if(!e.includes(`-`))return this.formatLanguageCode(e);let t=e.split(`-`);return this.formatLanguageCode(t[0])}formatLanguageCode(e){if(!$(e))return e;let t=this.formattedCodes.get(e);return t===void 0&&(t=this.formatUncached(e),this.formattedCodes.size>=1e3&&this.formattedCodes.clear(),this.formattedCodes.set(e,t)),t}formatUncached(e){let t=e.includes(`-`);if(t||this.options.cleanCode!==!1){let n;try{n=Intl.getCanonicalLocales(e)[0]}catch{}if(n&&(t||n.toLowerCase()===e.toLowerCase()))return this.options.lowerCaseLng?n.toLowerCase():n;if(n)return e.toLowerCase()}return this.options.lowerCaseLng||this.options.cleanCode&&!t?e.toLowerCase():e}isSupportedCode(e){if((this.options.load===`languageOnly`||this.options.nonExplicitSupportedLngs)&&(e=this.getLanguagePartFromCode(e)),!this.supportedLngs||!this.supportedLngs.length)return!0;if(!Array.isArray(this.supportedLngs))return this.supportedLngs.includes(e);let t=this.formatLanguageCode(e);return this.supportedLngs.some(e=>this.formatLanguageCode(e)===t)}getBestMatchFromCodes(e){if(!e)return null;let t;return e.forEach(e=>{if(t)return;let n=this.formatLanguageCode(e);(!this.options.supportedLngs||this.isSupportedCode(n))&&(t=n)}),!t&&this.options.supportedLngs&&e.forEach(e=>{if(t)return;let n=this.getScriptPartFromCode(e);if(this.isSupportedCode(n))return t=n;let r=this.getLanguagePartFromCode(e);if(this.isSupportedCode(r))return t=r;t=this.options.supportedLngs.map(e=>this.formatLanguageCode(e)).find(e=>e===r?!0:!e.includes(`-`)&&!r.includes(`-`)?!1:!(!e.includes(`-`)||r.includes(`-`)||e.slice(0,e.indexOf(`-`))!==r))}),t||=this.getFallbackCodes(this.options.fallbackLng)[0]}getFallbackCodes(e,t){if(!e)return[];if(typeof e==`function`&&(e=e(t)),$(e)&&(e=[e]),Array.isArray(e))return e;let n=t=>Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;if(!t)return n(`default`)||[];let r=n(t);return r||=n(this.getScriptPartFromCode(t)),r||=n(this.formatLanguageCode(t)),r||=n(this.getLanguagePartFromCode(t)),(r||=n(`default`))||[]}toResolveHierarchy(e,t){let n=this.options.fallbackLng,r=Array.isArray(n)?n.join(`|`):n;r!==this._cachedFallbackLng&&(this.resolveHierarchyCache={},this._cachedFallbackLng=r);let i=t===void 0||t===!1||$(t),a=t===void 0&&typeof this.options.fallbackLng==`function`,o=$(e)&&i&&!a,s=null;if(o){let n;n=t===void 0?`undefined`:t===!1?`boolean:false`:`string:${t}`,s=`${e.length}:${e}|${n}`}if(s!==null){let e=this.resolveHierarchyCache[s];if(e!==void 0)return e.slice()}let c=this.getFallbackCodes((t===!1?[]:t)||this.options.fallbackLng||[],e),l=[],u=e=>{e&&(this.isSupportedCode(e)?l.push(e):this.logger.warn(`rejecting language code not found in supportedLngs: ${e}`))};return $(e)&&(e.includes(`-`)||e.includes(`_`))?(this.options.load!==`languageOnly`&&u(this.formatLanguageCode(e)),this.options.load!==`languageOnly`&&this.options.load!==`currentOnly`&&u(this.getScriptPartFromCode(e)),this.options.load!==`currentOnly`&&u(this.getLanguagePartFromCode(e))):$(e)&&u(this.formatLanguageCode(e)),c.forEach(e=>{let t=this.formatLanguageCode(e);l.includes(t)||u(t)}),s===null?l:(Object.keys(this.resolveHierarchyCache).length>=1e3&&(this.resolveHierarchyCache={}),this.resolveHierarchyCache[s]=l,l.slice())}},oe={zero:0,one:1,two:2,few:3,many:4,other:5},se={select:e=>e===1?`one`:`other`,resolvedOptions:()=>({pluralCategories:[`one`,`other`]})},ce=class{constructor(e,t={},n=A){this.languageUtils=e,this.options=t,this.logger=n.create(`pluralResolver`),this.pluralRulesCache={}}clearCache(){this.pluralRulesCache={}}getRule(e,t={}){let n=T(e===`dev`?`en`:e),r=t.ordinal?`ordinal`:`cardinal`,i=JSON.stringify({cleanedCode:n,type:r}),a;if(i in this.pluralRulesCache)return this.pluralRulesCache[i];try{a=new Intl.PluralRules(n,{type:r})}catch{if(typeof Intl>`u`)return this.logger.error(`No Intl support, please use an Intl polyfill!`),se;if(!e.match(/-|_/))return se;let n=this.languageUtils.getLanguagePartFromCode(e);a=this.getRule(n,t)}return Object.keys(this.pluralRulesCache).length>=1e3&&(this.pluralRulesCache={}),this.pluralRulesCache[i]=a,a}needsPlural(e,t={}){let n=this.getRule(e,t);return(n||=this.getRule(`dev`,t))?.resolvedOptions().pluralCategories.length>1}getPluralFormsOfKey(e,t,n={}){return this.getSuffixes(e,n).map(e=>`${t}${e}`)}getSuffixes(e,t={}){let n=this.getRule(e,t);return(n||=this.getRule(`dev`,t))?n.resolvedOptions().pluralCategories.sort((e,t)=>oe[e]-oe[t]).map(e=>`${this.options.prepend}${t.ordinal?`ordinal${this.options.prepend}`:``}${e}`):[]}getSuffix(e,t,n={}){let r=this.getRule(e,n);if(r){let e=typeof t==`bigint`?Number(t):t;return`${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:``}${r.select(e)}`}return this.logger.warn(`no plural rule found for: ${e}`),this.getSuffix(`dev`,t,n)}},le=(e,t,n,r=`.`,i=!0)=>{let a=m(e,t,n);return a==null&&i&&$(n)&&(a=w(e,n,r))===void 0&&(a=w(t,n,r)),a},R=e=>i(e).replace(/["'\\&<>\u0000-\u001f]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,`0`)}`),z=(e,t)=>{if($(e)){let n=0;return t.forEach(t=>{for(let r=e.indexOf(t);r!==-1;r=e.indexOf(t,r+1))n+=1}),n}return e&&typeof e==`object`?Object.values(e).reduce((e,n)=>e+z(n,t),0):0},B=class{constructor(e={},t=A){this.logger=t.create(`interpolator`),this.options=e,this.format=e?.interpolation?.format||(e=>e),this.init(e)}init(e={}){e.interpolation||={escapeValue:!0};let{escape:t,escapeValue:n,useRawValueToEscape:r,prefix:i,suffix:a,formatSeparator:o,unescapeSuffix:s,unescapePrefix:c,nestingPrefix:l,nestingSuffix:u,nestingOptionsSeparator:d,maxReplaces:f,alwaysFormat:p}=e.interpolation;this.escape=t===void 0?ee:t,this.escapeValue=n===void 0||n,this.useRawValueToEscape=r!==void 0&&r,this.prefix=i?_(i):`{{`,this.suffix=a?_(a):`}}`,this.formatSeparator=o||`,`,this.unescapePrefix=s?``:c?_(c):`-`,this.unescapeSuffix=this.unescapePrefix?``:s?_(s):``,this.prefixText=i||`{{`,this.nestingPrefixText=l||`$t(`,this.nestingPrefix=_(l||`$t(`),this.nestingSuffix=_(u||`)`),this.nestingOptionsSeparator=d||`,`,this.maxReplaces=f||1e3,this.alwaysFormat=p!==void 0&&p,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){let e=(e,t)=>e?.source===t?(e.lastIndex=0,e):new RegExp(t,`g`);this.regexp=e(this.regexp,`${this.prefix}(?:(.+?)${this.suffix}|.+)`),this.regexpUnescape=e(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(?:(.+?)${this.unescapeSuffix}${this.suffix}|.+)`),this.nestingRegexp=e(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(e,t,n,r,a){let o,s,c,l=e,u=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},d=e=>{if(!e.includes(this.formatSeparator)){let i=le(t,u,e,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(i,void 0,n,{...r,...t,interpolationkey:e}):i}let i=e.split(this.formatSeparator),a=i.shift().trim(),o=i.join(this.formatSeparator).trim();return this.format(le(t,u,a,this.options.keySeparator,this.options.ignoreJSONStructure),o,n,{...r,...t,interpolationkey:a})};this.logger.debug&&typeof e==`string`&&/\$t\([^)]*\{[^}]*\{\{-/.test(e)&&this.logger.warn(`nesting options string contains a variable inserted unescaped with {{- }}: if its value is attacker-controlled it can inject additional nesting options (e.g. redirect lng/ns). Use {{var}} there, which is escaped for the options, or sanitise untrusted input before passing it to t().`);let f=r?.missingInterpolationHandler||this.options.missingInterpolationHandler,p=r?.interpolation?.skipOnVariables===void 0?this.options.interpolation.skipOnVariables:r.interpolation.skipOnVariables;if($(e)&&!e.includes(this.prefixText))return e;if(this.resetRegExp(),!a&&(a=e=>this.escapeValue?this.escape(e):e,$(e)&&e.includes(this.nestingPrefixText))){let i=new RegExp(this.nestingRegexp),o=RegExp(`${_(this.nestingOptionsSeparator)}[ ]*{`),s=``,c=0,l;for(;l=i.exec(e);){let i=l.index+this.nestingPrefixText.length,u=o.exec(l[1]),d=u?i+u.index+u[0].length-1:-1,f=i+l[1].lastIndexOf(`}`)+1;d!==-1&&f>d&&!e.startsWith(this.prefixText,d)&&(s+=this.interpolate(e.slice(c,d),t,n,r,a)+e.slice(d,f),c=f)}if(c)return s+this.interpolate(e.slice(c),t,n,r,a)}let m=[{regex:this.regexpUnescape,safeValue:e=>e},{regex:this.regexp,safeValue:a}],h=[],g=0;return m.forEach(t=>{for(c=0,t.regex.lastIndex=0;o=t.regex.exec(e);){if(o[1]===void 0)continue;let n=o.index-g,a=h.find(([e,t])=>n>=e&&n<t);if(a){t.regex.lastIndex=a[1]+g;continue}let u=o[1].trim(),m=t.regex.lastIndex;s=d(u),t.regex.lastIndex=m;let _=!1;if(s===void 0){if(typeof f==`function`){let n=f(e,o,r);t.regex.lastIndex=m,s=$(n)?n:``,_=!0}else if(r&&Object.prototype.hasOwnProperty.call(r,u.split(this.formatSeparator)[0].trim()))s=``;else if(p){this.logger.debug&&this.logger.once(`${l}\0${o[0]}`,`warn`,`missed to pass in variable ${u} for interpolating ${l}`),s=o[0];continue}else this.logger.warn(`missed to pass in variable ${u} for interpolating ${e}`),s=``}else!$(s)&&!this.useRawValueToEscape&&(s=i(s));let v=i(t.safeValue(s,_));if(e=e.slice(0,o.index)+v+e.slice(o.index+o[0].length),p?(t.regex===this.regexpUnescape?h.push([o.index,o.index+v.length]):g+=v.length-o[0].length,t.regex.lastIndex=m+v.length-o[0].length):t.regex.lastIndex=0,++c>=this.maxReplaces)break}}),e}nest(e,t,n={}){let r,a,o,s=(e,t)=>{let r=this.nestingOptionsSeparator;if(!e.includes(r))return e;let i=e.split(RegExp(`${_(r)}[ ]*{`)),a=`{${i[1]}`;e=i[0];let s,c=e=>{s=this.interpolate(a,t,n.lng,n,e);let r=s.match(/'/g),i=s.match(/"/g);return((r?.length??0)%2==0&&!i||(i?.length??0)%2!=0)&&(s=s.replace(/'/g,`"`)),JSON.parse(s)};try{let r=c(R),i=Object.keys(r).filter(e=>e.startsWith(`defaultValue`)||e===`joinArrays`);if(i.length){let t=this.escapeValue?e=>R(this.escape(e)):R,a=this.escapeValue?c(t):r,o=n.interpolation?.skipOnVariables??this.options.interpolation.skipOnVariables,s=[this.prefixText,this.nestingPrefixText],l=[`1`,`2`,`3`].find(e=>!s.some(t=>t.includes(e))),u=o&&i.some(e=>z(a[e],s)>0)&&c((e,n)=>n?t(e):l);i.forEach(t=>{u&&z(a[t],s)>z(u[t],s)?(this.logger.warn(`a value in the nesting options of ${e} adds a placeholder or a nesting to ${t}, which is left out`),delete r[t]):r[t]=a[t]})}o=t?{...t,...r}:r}catch(t){return this.logger.warn(`failed parsing options string in nesting for key ${e}`,t),`${e}${r}${s}`}return e};if($(e)&&!e.includes(this.nestingPrefixText))return e;let c=new RegExp(this.nestingRegexp),l=``,u=0;for(;r=c.exec(e);){let d=[];o={...n},o=o.replace&&!$(o.replace)?o.replace:o,o.applyPostProcessor=!1,delete o.defaultValue;let f=r[1].indexOf(`{`),p=r[1].lastIndexOf(`}`)+1,m=f>-1&&p>f?p:r[1].indexOf(this.formatSeparator);if(m!==-1&&(d=D(r[1].slice(m),this.formatSeparator).map(e=>e.trim()).filter(Boolean),r[1]=r[1].slice(0,m)),(a=t(s.call(this,r[1].trim(),o),o))&&r[0]===e&&!$(a))return a;$(a)||(a=i(a)),a||=(this.logger.warn(`missed to resolve ${r[1]} for nesting ${e}`),``),d.length&&(a=d.reduce((e,t)=>this.format(e,t,n.lng,{...n,interpolationkey:r[1].trim()}),a.trim())),l+=e.slice(u,r.index)+i(a),u=c.lastIndex,this.regexp.lastIndex=0}return u?l+e.slice(u):e}},ue=e=>{let t=e.trim(),n=t.toLowerCase(),r={},i=t.indexOf(`(`);if(i>-1){n=t.slice(0,i).toLowerCase().trim();let e=t.lastIndexOf(`)`),a=e>i?t.slice(i+1,e):t.slice(i+1);n===`currency`&&!a.includes(`:`)?r.currency||=a.trim():n===`relativetime`&&!a.includes(`:`)?r.range||=a.trim():a.split(`;`).forEach(e=>{if(e){let[t,...n]=e.split(`:`),i=n.join(`:`).trim().replace(/^'+|'+$/g,``),a=t.trim();r[a]||(r[a]=i),i===`false`&&(r[a]=!1),i===`true`&&(r[a]=!0),!isNaN(i)&&i.trim()!==``&&(r[a]=parseFloat(i))}})}return{formatName:n,formatOptions:r}},de=1e3,V=e=>{let t=new Map;return(n,r,i)=>{let a=i,o;i?.interpolationkey&&i[i.interpolationkey]!==void 0&&(a={...i,[i.interpolationkey]:void 0});try{o=r+JSON.stringify(a)}catch{return e(T(r),i)(n)}let s=t.get(o);return s||(s=e(T(r),i),t.size>=de&&t.delete(t.keys().next().value),t.set(o,s)),s(n)}},et=e=>(t,n,r)=>e(T(n),r)(t),tt=class{constructor(e={}){this.logger=A.create(`formatter`),this.options=e,this.init(e)}init(e,t={interpolation:{}}){e?.logger?.create&&(this.logger=e.logger.create(`formatter`)),this.formatSeparator=t.interpolation.formatSeparator||`,`;let n=t.cacheInBuiltFormats?V:et;this.formats={number:n((e,t)=>{let n=new Intl.NumberFormat(e,{...t});return e=>n.format(e)}),currency:n((e,t)=>{let n=new Intl.NumberFormat(e,{...t,style:`currency`});return e=>n.format(e)}),datetime:n((e,t)=>{let n=new Intl.DateTimeFormat(e,{...t});return e=>n.format(e)}),relativetime:n((e,t)=>{let n=new Intl.RelativeTimeFormat(e,{...t});return e=>n.format(e,t.range||`day`)}),list:n((e,t)=>{let n=new Intl.ListFormat(e,{...t});return e=>n.format(e)})}}add(e,t){this.formats[e.toLowerCase().trim()]=t}addCached(e,t){this.formats[e.toLowerCase().trim()]=V(t)}format(e,t,n,r={}){return!t||e==null?e:D(t,this.formatSeparator).reduce((e,t)=>{let{formatName:i,formatOptions:a}=ue(t);if(this.formats[i]){let t=e;try{let o=r?.formatParams?.[r.interpolationkey]||{},s=o.locale||o.lng||r.locale||r.lng||n;t=this.formats[i](e,s,{...a,...r,...o})}catch(e){this.logger.warn(e)}return t}return this.logger.warn(`there was no format function for ${i}`),e},e)}},nt=1e3,rt=(e,t)=>{e.pending[t]!==void 0&&(delete e.pending[t],e.pendingCount--)},it=class extends M{constructor(e,t,n,r={}){super(),this.backend=e,this.store=t,this.services=n,this.languageUtils=n.languageUtils,this.options=r,this.logger=(n.logger||A).create(`backendConnector`),this.waitingReads=[],this.maxParallelReads=r.maxParallelReads||10,this.readingCalls=0,this.maxRetries=r.maxRetries>=0?r.maxRetries:5,this.retryTimeout=r.retryTimeout>=1?r.retryTimeout:350,this.state={},this.failed=new Set,this.queue=[],this.backend?.init?.(n,r.backend,r),this.callbackApi=a(this.backend),this.backend&&this.callbackApi===void 0&&(this.backend.read||this.backend.create)&&this.logger.deprecate(`backend: set callbackApi to declare the calling convention (true: read(language, namespace, callback) and create(languages, namespace, key, fallbackValue, callback, options); false: both return a promise or a value); guessing it from the number of parameters is deprecated`)}queueLoad(e,t,n,r){let i={},a={},o={},s={};return e.forEach(e=>{let r=!0;t.forEach(t=>{let o=`${e}|${t}`;!n.reload&&this.store.hasResourceBundle(e,t)?this.state[o]=2:!n.reload&&this.state[o]<0||(this.state[o]===1?a[o]===void 0&&(a[o]=!0):(this.state[o]=1,r=!1,a[o]===void 0&&(a[o]=!0),i[o]===void 0&&(i[o]=!0),s[t]===void 0&&(s[t]=!0)))}),r||(o[e]=!0)}),(Object.keys(i).length||Object.keys(a).length)&&this.queue.push({pending:a,pendingCount:Object.keys(a).length,loaded:{},errors:[],callback:r}),{toLoad:Object.keys(i),pending:Object.keys(a),toLoadLanguages:Object.keys(o),toLoadNamespaces:Object.keys(s)}}loaded(e,t,n){let r=e.split(`|`),i=r[0],a=r[1];if(t&&this.emit(`failedLoading`,i,a,t),!t&&n&&this.store.addResourceBundle(i,a,n,void 0,void 0,{skipCopy:!0}),this.state[e]=t?-1:2,t&&n&&(this.state[e]=0),this.failed.delete(e),t&&(this.failed.add(e),this.failed.size>nt)){let e=this.failed.values().next().value;this.failed.delete(e),this.state[e]<1&&delete this.state[e]}let o={},s=[];if(this.queue.forEach(n=>{if(f(n.loaded,[i],a),rt(n,e),t&&n.errors.push(t),n.pendingCount===0&&!n.done){Object.keys(n.loaded).forEach(e=>{Object.prototype.hasOwnProperty.call(o,e)||(o[e]={});let t=n.loaded[e];t.length&&t.forEach(t=>{o[e][t]===void 0&&(o[e][t]=!0)})}),n.done=!0;try{n.errors.length?n.callback(n.errors):n.callback()}catch(e){s.push(e)}}}),this.queue=this.queue.filter(e=>!e.done),this.emit(`loaded`,o),s.length)throw s[0]}read(e,t,n,r=0,i=this.retryTimeout,a){if(!e.length)return a(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:e,ns:t,fcName:n,tried:r,wait:i,callback:a});return}this.readingCalls++;let o=(o,s)=>{if(this.readingCalls--,this.waitingReads.length>0){let e=this.waitingReads.shift();this.read(e.lng,e.ns,e.fcName,e.tried,e.wait,e.callback)}o&&s&&r<this.maxRetries?setTimeout(()=>{this.read(e,t,n,r+1,i*2,a)},i):a(o,s)},s=this.backend[n].bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&s.length===2){let n;try{n=s(e,t)}catch(e){o(e);return}n&&typeof n.then==`function`?n.then(e=>o(null,e),o):o(null,n)}else return s(e,t,o)}prepareLoading(e,t,n={},r){if(!this.backend)return this.logger.warn(`No backend was added via i18next.use. Will not load resources.`),r&&r();$(e)&&(e=this.languageUtils.toResolveHierarchy(e)),$(t)&&(t=[t]);let i=this.queueLoad(e,t,n,r);if(!i.toLoad.length)return i.pending.length||r(),null;let a;if(i.toLoad.forEach(e=>{try{this.loadOne(e)}catch(e){a||={error:e}}}),a)throw a.error}load(e,t,n){this.prepareLoading(e,t,{},n)}reload(e,t,n){this.prepareLoading(e,t,{reload:!0},n)}loadOne(e,t=``){let n=e.split(`|`),r=n[0],i=n[1];this.read(r,i,`read`,void 0,void 0,(n,a)=>{n&&this.logger.warn(`${t}loading namespace ${i} for language ${r} failed`,n),!n&&a&&this.logger.log(`${t}loaded namespace ${i} for language ${r}`,a),this.loaded(e,n,a)})}saveMissing(e,t,n,r,i,a={},o=()=>{},s=this.newestCloneHasLoadedNamespace||this.services?.utils?.hasLoadedNamespace){if(s&&!s(t))this.logger.warn(`did not save key "${n}" as the namespace "${t}" was not yet loaded`,`This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!`);else if(n!=null&&n!==``){if(this.backend?.create){let s={...a,isUpdate:i},c=this.backend.create.bind(this.backend);if(this.callbackApi===!1||this.callbackApi===void 0&&c.length<6)try{let i;(i=this.callbackApi===!1||c.length===5?c(e,t,n,r,s):c(e,t,n,r))&&typeof i.then==`function`?i.then(e=>o(null,e)).catch(o):o(null,i)}catch(e){o(e)}else c(e,t,n,r,o,s)}e&&e[0]&&this.store.addResource(e[0],t,n,r)}}},H=()=>({debug:!1,initAsync:!0,ns:[`translation`],defaultNS:[`translation`],fallbackLng:!1,fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:`all`,preload:!1,keySeparator:`.`,nsSeparator:`:`,pluralSeparator:`_`,contextSeparator:`_`,enableSelector:!1,partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:`fallback`,saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!1,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:e=>{let t={};if(typeof e[1]==`object`&&(t=e[1]),$(e[1])&&(t.defaultValue=e[1]),$(e[2])&&(t.tDescription=e[2]),typeof e[2]==`object`||typeof e[3]==`object`){let n=e[3]||e[2];Object.keys(n).forEach(e=>{t[e]=n[e]})}return t},interpolation:{escapeValue:!0,prefix:`{{`,suffix:`}}`,formatSeparator:`,`,unescapePrefix:`-`,nestingPrefix:`$t(`,nestingSuffix:`)`,nestingOptionsSeparator:`,`,maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),at=e=>($(e.ns)&&(e.ns=[e.ns]),$(e.fallbackLng)&&(e.fallbackLng=[e.fallbackLng]),$(e.fallbackNS)&&(e.fallbackNS=[e.fallbackNS]),e.supportedLngs&&!e.supportedLngs.includes(`cimode`)&&(e.supportedLngs=e.supportedLngs.concat([`cimode`])),e),U=()=>{},ot=e=>{let t=H(),n={...t,...e};return n.interpolation={...t.interpolation,...e.interpolation},typeof n.overloadTranslationOptionHandler!=`function`&&(n.overloadTranslationOptionHandler=t.overloadTranslationOptionHandler),n},st=e=>{let t=[].concat(e.supportedLngs||[],e.preload||[]);t.push(...Object.keys(e.resources||{}));let n=e.fallbackLng;return $(n)||Array.isArray(n)?t.push(...[].concat(n)):n&&typeof n==`object`&&Object.keys(n).forEach(e=>{e!=="default"&&t.push(e),t.push(...[].concat(n[e]))}),t},W=(e,t)=>!$(t)||$(t)&&/^[A-Za-z0-9_@.-]{1,128}$/.test(t)&&!t.includes(`..`)&&![`__proto__`,`constructor`,`prototype`].includes(t)||e.configuredLngs?.has(t)?!1:(e.logger.once(`lng:${t}`,`warn`,`refused the language code '${t.slice(0,64)}' from lng, changeLanguage(), the language detector, loadLanguages(), loadResources() or reloadResources(): it is not configured and has other characters than letters, digits, '-', '_', '@' and '.' (or '..', or more than 128). List it in supportedLngs to use it`),!0),ct=1e3,lt=(e,t)=>{let n=t.filter(t=>!e.configuredLngs?.has(t));if(n.length<=ct)return t;let r=new Set(n.slice(0,n.length-ct));return t.filter(e=>!r.has(e))},ut=(e,t,n)=>{n&&n!==`cimode`&&e.services.languageUtils.toResolveHierarchy(n).forEach(e=>{e!==`cimode`&&!t.includes(e)&&t.push(e)})},dt=e=>{Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(t=>{typeof e[t]==`function`&&(e[t]=e[t].bind(e))})},G=class e extends M{constructor(e={},t){if(super(),this.userOptions=at(e),this.options=ot(this.userOptions),this.services={postProcessors:Object.create(null)},this.logger=new k(null,this.options),this.modules={external:[]},dt(this),t&&!this.isInitialized&&!e.isClone){if(!this.userOptions.initAsync)return this.init(e,t),this;setTimeout(()=>{this.init(e,t)},0)}}init(e={},t){this.isInitializing=!0,typeof e==`function`&&(t=e,e={}),e.defaultNS==null&&e.ns&&($(e.ns)?e.defaultNS=e.ns:e.ns.includes(`translation`)||(e.defaultNS=e.ns[0])),at(e);let n={...this.userOptions,...e};this.options=ot({...this.options,...e}),n.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=n.keySeparator),n.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=n.nsSeparator),this.options.isClone||(this.configuredLngs=new Set([...this.configuredLngs||[],...st(n)]));let i=e=>e?typeof e==`function`?new e:e:null;if(!this.options.isClone){this.logger.init(i(this.modules.logger),this.options);let{logger:e}=this,t;this.pendingWarnings?.forEach(e=>this.logger.warn(e)),this.pendingWarnings=void 0,t=this.modules.formatter?this.modules.formatter:tt;let n=new ae(this.options,e);this.store=new te(this.options.resources,this.options,e);let r=this.services;r.logger=e,r.resourceStore=this.store,r.languageUtils=n,r.pluralResolver=new ce(n,{prepend:this.options.pluralSeparator},e),t&&(r.formatter=i(t),r.formatter.init&&r.formatter.init(r,this.options),this.options.interpolation.format=r.formatter.format.bind(r.formatter)),r.interpolator=new B(this.options,e),r.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this),reloadResources:this.reloadResources.bind(this)},r.backendConnector=new it(i(this.modules.backend),r.resourceStore,r,this.options),r.backendConnector.on(`*`,(e,...t)=>{this.emit(e,...t)}),this.modules.languageDetector&&(r.languageDetector=i(this.modules.languageDetector),r.languageDetector.init&&r.languageDetector.init(r,this.options.detection,this.options),r.languageDetector.async&&a(r.languageDetector)===void 0&&this.logger.deprecate(`languageDetector: set callbackApi to declare how the async detect() answers (true: detect(callback); false: detect() returns a promise); guessing it from the number of parameters is deprecated`)),this.modules.i18nFormat&&(r.i18nFormat=i(this.modules.i18nFormat),r.i18nFormat.init&&r.i18nFormat.init(this)),this.translator=new ie(this.services,this.options),this.translator.on(`*`,(e,...t)=>{this.emit(e,...t)}),this.modules.external.forEach(e=>{e.init&&e.init(this)})}if(this.format=this.options.interpolation.format,t||=U,this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){let e=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);e.length>0&&e[0]!==`dev`&&(this.options.lng=e[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn(`init: no languageDetector is used and no lng is defined`),[`getResource`,`hasResourceBundle`,`getResourceBundle`,`getDataByLanguage`].forEach(e=>{this[e]=(...t)=>this.store[e](...t)}),[`addResource`,`addResources`,`addResourceBundle`,`removeResourceBundle`].forEach(e=>{this[e]=(...t)=>(this.store[e](...t),this)});let o=r(),s=()=>{let e=(e,n)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn(`init: i18next is already initialized. You should call init just once!`),this.isInitialized=!0,this.options.isClone||this.logger.log(`initialized`,this.options),this.emit(`initialized`,this.options),o.resolve(n),t(e,n)};if((this.languages||this.isLanguageChangingTo)&&!this.isInitialized)return e(null,this.t.bind(this));this.changeLanguage(this.options.lng,e)};return this.options.resources||!this.options.initAsync?s():setTimeout(s,0),o}loadResources(e,t=U){let n=t,r=$(e)&&!W(this,e)?e:this.language;if(typeof e==`function`&&(n=e),!this.options.resources||this.options.partialBundledLanguages){if(r?.toLowerCase()===`cimode`&&(!this.options.preload||this.options.preload.length===0))return n();let e=[],t=t=>ut(this,e,t);r?t(r):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(e=>t(e)),this.options.preload?.forEach?.(e=>t(e)),this.services.backendConnector.load(e,this.options.ns,e=>{!e&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),n(e)})}else n(null)}reloadResources(e,t,n){let i=r();if(typeof e==`function`&&(n=e,e=void 0),typeof t==`function`&&(n=t,t=void 0),e)$(e)?W(this,e)&&(e=[]):e=e.filter(e=>!W(this,e));else{let t=Object.keys(this.services.backendConnector.state).map(e=>e.split(`|`)[0]);e=[...new Set([...this.languages||[],...t])].filter(e=>e!==`cimode`)}return t||=this.options.ns,n||=U,this.services.backendConnector.reload(e,t,e=>{i.resolve(),n(e)}),i}use(e){if(!e)throw Error(`You are passing an undefined module! Please check the object you are passing to i18next.use()`);if(!e.type)throw Error(`You are passing a wrong module! Please check the object you are passing to i18next.use()`);let t=t=>{if(this.modules[t]&&this.modules[t]!==e){let e=`use: this ${t} replaces the ${t} passed to an earlier use() call; only one ${t} is used per instance`;this.isInitializing||this.isInitialized?this.logger.warn(e):(this.pendingWarnings=this.pendingWarnings||[]).push(e)}this.modules[t]=e};return e.type===`backend`&&t(`backend`),(e.type===`logger`||e.log&&e.warn&&e.error)&&(this.modules.logger=e),e.type===`languageDetector`&&t(`languageDetector`),e.type===`i18nFormat`&&t(`i18nFormat`),e.type===`postProcessor`&&(this.services.postProcessors[e.name]=e),e.type===`formatter`&&t(`formatter`),e.type===`3rdParty`&&this.modules.external.push(e),this}hydrate(e,t){return this.options.isClone||(this.services.resourceStore?(e&&!this.initializedStoreOnce&&(this.services.resourceStore.data=e,Object.values(e).forEach(e=>{Object.keys(e).forEach(e=>{this.options.ns.includes(e)||this.options.ns.push(e)})}),this.initializedStoreOnce=!0,this.isInitialized=!0),t&&!this.initializedLanguageOnce&&(this.changeLanguage(t),this.initializedLanguageOnce=!0)):this.logger.warn(`hydrate: call init() first, the instance has no resource store yet`)),this}setResolvedLanguage(e){if(e&&this.languages&&![`cimode`,`dev`].includes(e)){for(let e=0;e<this.languages.length;e++){let t=this.languages[e];if(![`cimode`,`dev`].includes(t)&&this.store.hasLanguageSomeTranslations(t)){this.resolvedLanguage=t;break}}!this.resolvedLanguage&&!this.languages.includes(e)&&this.store.hasLanguageSomeTranslations(e)&&(this.resolvedLanguage=e,this.languages.unshift(e))}}changeLanguage(e,t){this.isLanguageChangingTo=e;let n=r();this.emit(`languageChanging`,e);let i=e=>{this.language=e,this.languages=this.services.languageUtils.toResolveHierarchy(e),this.resolvedLanguage=void 0,this.setResolvedLanguage(e)},o=(r,a)=>{a?this.isLanguageChangingTo===e&&(i(a),this.translator.changeLanguage(a),this.isLanguageChangingTo=void 0,this.emit(`languageChanged`,a),this.logger.log(`languageChanged`,a)):this.isLanguageChangingTo=void 0,n.resolve((...e)=>this.t(...e)),t&&t(r,(...e)=>this.t(...e))},s=t=>{!e&&!t&&this.services.languageDetector&&(t=[]);let{supportedLngs:n}=this.options;if(t&&!n){let e=[].concat(t).filter(e=>!W(this,e));e.length<[].concat(t).length&&(t=e)}let r=$(t)?t:t&&t[0],a=this.store.hasLanguageSomeTranslations(r)?r:this.services.languageUtils.getBestMatchFromCodes($(t)?[t]:t);n&&W(this,a)&&(a=this.services.languageUtils.getBestMatchFromCodes([])),a&&(this.language||i(a),this.translator.language||this.translator.changeLanguage(a),this.services.languageDetector?.cacheUserLanguage?.(a)),this.loadResources(a,e=>{o(e,a)})};if(!e&&this.services.languageDetector&&!this.services.languageDetector.async)s(this.services.languageDetector.detect());else if(!e&&this.services.languageDetector&&this.services.languageDetector.async){let e=a(this.services.languageDetector);e===!1||e===void 0&&this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(s):this.services.languageDetector.detect(s)}else s(e);return n}getFixedT(e,t,n,r){let i=r?.scopeNs,a=(e,t,...r)=>{let o;o=typeof t==`object`?{...t}:this.options.overloadTranslationOptionHandler([e,t].concat(r)),o.lng=o.lng||a.lng,o.lngs=o.lngs||a.lngs;let s=o.ns!==void 0&&o.ns!==null;o.ns=o.ns||a.ns,o.keyPrefix!==``&&(o.keyPrefix=o.keyPrefix||n||a.keyPrefix);let c={...this.options,...o};Array.isArray(i)&&!s&&(c.ns=i),typeof o.keyPrefix==`function`&&(o.keyPrefix=F(o.keyPrefix,c));let l=this.options.keySeparator||`.`,u;return o.keyPrefix&&Array.isArray(e)?u=e.map(e=>(typeof e==`function`&&(e=F(e,c)),`${o.keyPrefix}${l}${e}`)):(typeof e==`function`&&(e=F(e,c)),u=o.keyPrefix?`${o.keyPrefix}${l}${e}`:e),this.t(u,o)};return $(e)?a.lng=e:a.lngs=e,a.ns=t,a.keyPrefix=n,a}t(...e){return this.translator?this.translator.translate(...e):(this.logger.warn(`t: called before init(); returning an empty string`),``)}exists(...e){return this.translator?.exists(...e)}setDefaultNamespace(e){this.options.defaultNS=e,this.translator?.options&&(this.translator.options.defaultNS=e)}hasLoadedNamespace(e,t={}){if(!this.isInitialized)return this.logger.warn(`hasLoadedNamespace: i18next was not initialized`,this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn(`hasLoadedNamespace: i18n.languages were undefined or empty`,this.languages),!1;let n=t.lng||this.resolvedLanguage||this.languages[0],r=this.options?this.options.fallbackLng:!1,i=this.languages[this.languages.length-1];if(n.toLowerCase()===`cimode`)return!0;let a=(e,t)=>{let n=this.services.backendConnector.state[`${e}|${t}`];return n===-1||n===0||n===2};if(t.precheck){let e=t.precheck(this,a);if(e!==void 0)return e}if(this.hasResourceBundle(n,e)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages)return!0;let{languageUtils:o}=this.services,s=t.lng?o.isSupportedCode(n)&&o.toResolveHierarchy(n,!1)[0]:n;return!(s&&!a(s,e)||r&&!a(i,e))}loadNamespaces(e,t){let n=r();return!this.options.ns||!this.services.backendConnector?(t&&t(),Promise.resolve()):($(e)&&(e=[e]),e.forEach(e=>{this.options.ns.includes(e)||this.options.ns.push(e)}),this.loadResources(e=>{n.resolve(),t&&t(e)}),n)}loadLanguages(e,t){let n=r();$(e)&&(e=[e]);let i=this.options.preload||[],a=e.filter(e=>!i.includes(e)&&!W(this,e)&&this.services.languageUtils.isSupportedCode(e));if(!a.length)return t&&t(),Promise.resolve();this.options.preload=lt(this,i.concat(a));let o=e=>{n.resolve(),t&&t(e)};if(this.options.resources&&!this.options.partialBundledLanguages)return o(null),n;let s=[];return a.forEach(e=>ut(this,s,e)),this.services.backendConnector.load(s,this.options.ns,e=>{!e&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),o(e)}),n}dir(e){if(!(e||=this.resolvedLanguage||(this.languages?.length>0?this.languages[0]:this.language)))return`ltr`;try{let t=new Intl.Locale(e);if(t&&t.getTextInfo){let e=t.getTextInfo();if(e&&e.direction)return e.direction}}catch{}let t=`ar.shu.sqr.ssh.xaa.yhd.yud.aao.abh.abv.acm.acq.acw.acx.acy.adf.ads.aeb.aec.afb.ajp.apc.apd.arb.arq.ars.ary.arz.auz.avl.ayh.ayl.ayn.ayp.bbz.pga.he.iw.ps.pbt.pbu.pst.prp.prd.ug.ur.ydd.yds.yih.ji.yi.hbo.men.xmn.fa.jpr.peo.pes.prs.dv.sam.ckb`.split(`.`),n=this.services?.languageUtils||new ae(H());return e.toLowerCase().indexOf(`-latn`)>1?`ltr`:t.includes(n.getLanguagePartFromCode(e)?.toLowerCase())||e.toLowerCase().indexOf(`-arab`)>1?`rtl`:`ltr`}static createInstance(t={},n){let r=new e(t,n);return r.createInstance=e.createInstance,r}cloneInstance(t={},n=U){let r=t.forkResourceStore;r&&(t={...t},delete t.forkResourceStore);let i={...this.options,preload:!1,...t,isClone:!0},a=new e(i);if(a.logger=t.debug!==void 0||t.prefix!==void 0?this.logger.clone(t):this.logger,[`store`,`language`].forEach(e=>{a[e]=this[e]}),a.services={...this.services},a.services.postProcessors=Object.create(this.services.postProcessors),a.services.utils={...a.services.utils,hasLoadedNamespace:a.hasLoadedNamespace.bind(a),reloadResources:a.reloadResources.bind(a)},r){let e=t=>{let n=Array.isArray(t)?[...t]:{...t};return Object.keys(n).forEach(t=>{n[t]&&typeof n[t]==`object`&&(n[t]=e(n[t]))}),n};a.store=new te(e(this.store.data),i,this.logger),a.services.resourceStore=a.store}if(t.interpolation){let e={...H().interpolation,...this.options.interpolation,...t.interpolation},n={...i,interpolation:e};a.services.interpolator=new B(n,this.logger)}return a.configuredLngs=new Set([...this.configuredLngs||[],...st(t)]),a.translator=new ie(a.services,i),a.translator.on(`*`,(e,...t)=>{a.emit(e,...t)}),a.init(i,n),a.translator.options=i,a.translator.backendConnector.newestCloneHasLoadedNamespace=a.hasLoadedNamespace.bind(a),a}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}.createInstance();G.createInstance,G.dir,G.init,G.loadResources,G.reloadResources,G.use,G.changeLanguage,G.getFixedT,G.t,G.exists,G.setDefaultNamespace,G.hasLoadedNamespace,G.loadNamespaces,G.loadLanguages;var en={Home:`Головна`,Courses:`Курси`,"About Us":`Про нас`,Pricing:`Ціни`,Contact:`Контакти`,"Sign Up":`Реєстрація`,Login:`Увійти`,Unlock:`Розкрийте`,"Your Creative Potential":`свій творчий потенціал`,"with Online Design and Development Courses.":`з онлайн-курсами дизайну та розробки.`,"Learn from Industry Experts and Enhance Your Skills.":`Навчайтеся у фахівців галузі та вдосконалюйте свої навички.`,"Explore Courses":`Переглянути курси`,"View Pricing":`Переглянути ціни`,Benefits:`Переваги`,"Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.":`SkillBridge допомагає навчатися онлайн у зручному темпі: практичні курси, досвідчені викладачі та зрозуміла програма для кожного рівня.`,"View All":`Дивитися всі`,"Flexible Learning Schedule":`Гнучкий графік навчання`,"Fit your coursework around your existing commitments and obligations.":`Поєднуйте навчання зі своїми справами та обов'язками.`,"Expert Instruction":`Досвідчені викладачі`,"Learn from industry experts who have hands-on experience in design and development.":`Навчайтеся у фахівців із практичним досвідом у дизайні та розробці.`,"Diverse Course Offerings":`Великий вибір курсів`,"Explore a wide range of design and development courses covering various topics.":`Обирайте серед багатьох курсів дизайну та розробки на різні теми.`,"Updated Curriculum":`Актуальна програма`,"Access courses with up-to-date content reflecting the latest trends and industry practices.":`Отримайте доступ до курсів із сучасним змістом, що відповідає останнім тенденціям і практикам галузі.`,"Our Courses":`Наші курси`,"4 Weeks":`4 тижні`,"6 Weeks":`6 тижнів`,"8 Weeks":`8 тижнів`,"10 Weeks":`10 тижнів`,Beginner:`Початковий`,Intermediate:`Середній`,Advance:`Високий`,"By John Smith":`Автор: John Smith`,"By Emily Johnson":`Авторка: Emily Johnson`,"By David Brown":`Автор: David Brown`,"By Sarah Thompson":`Авторка: Sarah Thompson`,"By Michael Adams":`Автор: Michael Adams`,"By Jennifer Wilson":`Авторка: Jennifer Wilson`,"Web Design Fundamentals":`Основи вебдизайну`,"Learn the fundamentals of web design, including HTML, CSS, and responsive design principles. Develop the skills to create visually appealing and user-friendly websites.":`Вивчіть основи вебдизайну: HTML, CSS і принципи адаптивного дизайну. Навчіться створювати привабливі та зручні сайти.`,"Get it Now":`Отримати зараз`,"UI/UX Design":`UI/UX-дизайн`,"Master the art of creating intuitive user interfaces (UI) and enhancing user experiences (UX). Learn design principles, wireframing, prototyping, and usability testing techniques.":`Опануйте мистецтво створення зрозумілих інтерфейсів (UI) і покращення досвіду користувачів (UX). Вивчіть принципи дизайну, вайрфрейми, прототипування та тестування зручності.`,"Mobile App Development":`Розробка мобільних застосунків`,"Dive into the world of mobile app development. Learn to build native iOS and Android applications using industry-leading frameworks like Swift and Kotlin.":`Пориньте у світ мобільної розробки. Навчіться створювати нативні застосунки для iOS та Android на Swift і Kotlin.`,"Graphic Design for Beginners":`Графічний дизайн для початківців`,"Discover the fundamentals of graphic design, including typography, color theory, layout design, and image manipulation techniques. Create visually stunning designs for print and digital media.":`Відкрийте для себе основи графічного дизайну: типографіку, теорію кольору, макетування та обробку зображень. Створюйте вражаючий дизайн для друку та цифрових медіа.`,"Front-End Web Development":`Front-End веброзробка`,"Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and popular frameworks like Bootstrap and React. Build interactive and responsive websites.":`Опануйте front-end розробку. Вивчіть HTML, CSS, JavaScript і популярні фреймворки, як-от Bootstrap і React. Створюйте інтерактивні та адаптивні сайти.`,"Advanced JavaScript":`JavaScript для досвідчених`,"Take your JavaScript skills to the next level. Explore advanced concepts like closures, prototypes, asynchronous programming, and ES6 features. Build complex applications with confidence.":`Підніміть свої навички JavaScript на новий рівень. Вивчіть замикання, прототипи, асинхронне програмування та можливості ES6. Впевнено створюйте складні застосунки.`,"Our Testimonials":`Наші відгуки`,"The web design course provided a solid foundation for me. The instructors were knowledgeable and supportive, and the interactive learning environment was engaging. I highly recommend it!":`Курс вебдизайну дав мені міцну основу. Викладачі були обізнані й завжди підтримували, а інтерактивне навчання захоплювало. Дуже рекомендую!`,"The UI/UX design course exceeded my expectations. The instructor's expertise and practical assignments helped me improve my design skills. I feel more confident in my career now. Thank you!":`Курс UI/UX-дизайну перевершив мої очікування. Досвід викладача та практичні завдання допомогли мені покращити навички дизайну. Тепер я почуваюся впевненіше у своїй кар'єрі. Дякую!`,"The mobile app development course was fantastic! The step-by-step tutorials and hands-on projects helped me grasp the concepts easily. I'm now building my own app. Great course!":`Курс мобільної розробки був чудовий! Покрокові уроки та практичні проєкти допомогли легко все зрозуміти. Зараз я створюю власний застосунок. Чудовий курс!`,"I enrolled in the graphic design course as a beginner, and it was the perfect starting point. The instructor's guidance and feedback improved my design abilities significantly. I'm grateful for this course!":`Я почав курс графічного дизайну з нуля, і це був ідеальний старт. Поради та відгуки викладача значно покращили мої навички. Я дуже вдячний за цей курс!`,"Read Full Story":`Читати повністю`,"Our Pricing":`Наші ціни`,"Our Pricings":`Наші ціни`,"Free Plan":`Безкоштовний план`,"Pro Plan":`План Pro`,"/month":`/місяць`,"/year":`/рік`,"Available Features":`Доступні можливості`,"Access to selected free courses.":`Доступ до вибраних безкоштовних курсів.`,"Limited course materials and resources.":`Обмежені матеріали та ресурси курсів.`,"Basic community support.":`Базова підтримка спільноти.`,"No certification upon completion.":`Без сертифіката після завершення.`,"Ad-supported platform.":`Платформа з рекламою.`,"Access to exclusive Pro Plan community forums.":`Доступ до закритих форумів спільноти Pro.`,"Early access to new courses and updates.":`Ранній доступ до нових курсів та оновлень.`,"Unlimited access to all courses.":`Необмежений доступ до всіх курсів.`,"Unlimited course materials and resources.":`Необмежені матеріали та ресурси курсів.`,"Priority support from instructors.":`Пріоритетна підтримка викладачів.`,"Course completion certificates.":`Сертифікати про завершення курсів.`,"Ad-free experience.":`Без реклами.`,"Get Started":`Почати`,"Frequently Asked Questions":`Поширені запитання`,"Still you have any questions? Contact our Team via support@skillbridge.com":`Залишилися запитання? Напишіть нашій команді: support@skillbridge.com`,"See All FAQ’s":`Усі запитання`,"Can I enroll in multiple courses at once?":`Чи можна записатися на кілька курсів одночасно?`,"Absolutely! You can enroll in multiple courses simultaneously and access them at your convenience.":`Так! Ви можете записатися на кілька курсів одночасно та проходити їх у зручний час.`,"Enrollment Process for Different Courses":`Як записатися на різні курси`,"What kind of support can I expect from instructors?":`Яку підтримку надають викладачі?`,"Are the courses self-paced or do they have specific start and end dates?":`Курси проходять у власному темпі чи мають дати початку й завершення?`,"Are there any prerequisites for the courses?":`Чи потрібна попередня підготовка?`,"Can I download the course materials for offline access?":`Чи можна завантажити матеріали для навчання офлайн?`,"Our FAQ":`Запитання`,Company:`Компанія`,Achievements:`Досягнення`,"Our Goals":`Наші цілі`,"Social Profiles":`Соціальні мережі`,"© 2023 Skillbridge. All rights reserved.":`© 2023 Skillbridge. Усі права захищено.`,Name:`Ім'я`,Email:`Електронна пошта`,Password:`Пароль`,"Create Account":`Створити акаунт`,"Already have an account?":`Вже маєте акаунт?`,"Don't have an account?":`Ще не маєте акаунта?`,"Dark theme":`Темна тема`,Menu:`Меню`,Close:`Закрити`,Language:`Мова`,"Your name":`Ваше ім'я`,"Min. 8 characters":`Мінімум 8 символів`,"Your password":`Ваш пароль`,"Home Page":`Головна`,"Online Courses on Design and Development":`Онлайн-курси з дизайну та розробки`,"Welcome to our online course page, where you can enhance your skills in design and development. Choose from our carefully curated selection of 10 courses designed to provide you with comprehensive knowledge and practical experience. Explore the courses below and find the perfect fit for your learning journey.":`Вітаємо на сторінці онлайн-курсів, де ви можете вдосконалити навички дизайну та розробки. Обирайте з ретельно підібраних курсів, які дають ґрунтовні знання та практичний досвід. Перегляньте курси нижче та знайдіть той, що підходить саме вам.`,"View Course":`Переглянути курс`,Curriculum:`Програма курсу`,"Introduction to HTML":`Вступ до HTML`,"Styling with CSS":`Стилізація з CSS`,"Introduction to Responsive Design":`Вступ до адаптивного дизайну`,"Design Principles for Web":`Принципи дизайну для вебу`,"Building a Basic Website":`Створення простого сайту`,"Introduction to UI/UX Design":`Вступ до UI/UX-дизайну`,"User Research and Personas":`Дослідження користувачів і персони`,"Wireframing and Prototyping":`Вайрфрейми та прототипування`,"Visual Design and Branding":`Візуальний дизайн і брендинг`,"Usability Testing and Iteration":`Тестування зручності та вдосконалення`,"Introduction to Mobile App Development":`Вступ до мобільної розробки`,"Fundamentals of Swift Programming (iOS)":`Основи програмування на Swift (iOS)`,"Fundamentals of Kotlin Programming (Android)":`Основи програмування на Kotlin (Android)`,"Building User Interfaces":`Створення інтерфейсів користувача`,"App Deployment and Testing":`Публікація та тестування застосунків`,"Introduction to Graphic Design":`Вступ до графічного дизайну`,"Typography and Color Theory":`Типографіка та теорія кольору`,"Layout Design and Composition":`Макет і композиція`,"Image Editing and Manipulation":`Редагування та обробка зображень`,"Designing for Print and Digital Media":`Дизайн для друку та цифрових медіа`,"HTML Fundamentals":`Основи HTML`,"CSS Styling and Layouts":`Стилі та макети в CSS`,"JavaScript Basics":`Основи JavaScript`,"Building Responsive Websites":`Створення адаптивних сайтів`,"Introduction to Bootstrap and React":`Вступ до Bootstrap і React`,"Courses Page":`Курси`,"UI/UX Design Course":`Курс UI/UX-дизайну`,"Welcome to our UI/UX Design course! This comprehensive program will equip you with the knowledge and skills to create exceptional user interfaces (UI) and enhance user experiences (UX). Dive into the world of design thinking, wireframing, prototyping, and usability testing. Below is an overview of the curriculum":`Вітаємо на курсі UI/UX-дизайну! Ця комплексна програма дасть вам знання та навички для створення чудових інтерфейсів (UI) і покращення досвіду користувачів (UX). Пориньте у світ дизайн-мислення, вайрфреймів, прототипування та тестування зручності. Нижче наведено огляд програми`,"Understanding UI/UX Design Principles":`Розуміння принципів UI/UX-дизайну`,"Lesson 01":`Урок 01`,"Lesson 02":`Урок 02`,"Lesson 03":`Урок 03`,"45 Minutes":`45 хвилин`,"1 Hour":`1 година`,"Importance of User-Centered Design":`Важливість дизайну, орієнтованого на користувача`,"The Role of UI/UX Design in Product Development":`Роль UI/UX-дизайну в розробці продукту`,"User Research and Analysis":`Дослідження та аналіз користувачів`,"Conducting User Research and Interviews":`Проведення досліджень та інтерв'ю з користувачами`,"Analyzing User Needs and Behavior":`Аналіз потреб і поведінки користувачів`,"Creating User Personas and Scenarios":`Створення персон і сценаріїв користувачів`,"Introduction to Wireframing Tools and Techniques":`Вступ до інструментів і технік вайрфреймінгу`,"Creating Low-Fidelity Wireframes":`Створення простих вайрфреймів`,"Prototyping and Interactive Mockups":`Прототипування та інтерактивні макети`,"Color Theory and Typography in UI Design":`Теорія кольору та типографіка в UI-дизайні`,"Visual Hierarchy and Layout Design":`Візуальна ієрархія та макет`,"Creating a Strong Brand Identity":`Створення сильного образу бренду`,"Usability Testing Methods and Techniques":`Методи та техніки тестування зручності`,"Analyzing Usability Test Results":`Аналіз результатів тестування зручності`,"Iterating and Improving UX Designs":`Удосконалення та покращення UX-дизайну`,"About Skillbridge":`Про Skillbridge`,"Welcome to our platform, where we are passionate about empowering individuals to master the world of design and development. We offer a wide range of online courses designed to equip learners with the skills and knowledge needed to succeed in the ever-evolving digital landscape.":`Вітаємо на нашій платформі! Ми з натхненням допомагаємо людям опановувати світ дизайну та розробки. Ми пропонуємо широкий вибір онлайн-курсів, які дають знання та навички для успіху в цифровому світі, що постійно змінюється.`,"Our commitment to excellence has led us to achieve significant milestones along our journey. Here are some of our notable achievements":`Прагнення до досконалості привело нас до важливих результатів. Ось деякі з наших помітних досягнень`,"Trusted by Thousands":`Нам довіряють тисячі`,"We have successfully served thousands of students, helping them unlock their potential and achieve their career goals.":`Ми допомогли тисячам студентів розкрити свій потенціал і досягти кар'єрних цілей.`,"Award-Winning Courses":`Відзначені курси`,"Our courses have received recognition and accolades in the industry for their quality, depth of content, and effective teaching methodologies.":`Наші курси здобули визнання та нагороди в галузі за якість, глибину змісту та ефективні методи навчання.`,"Positive Student Feedback":`Позитивні відгуки студентів`,"We take pride in the positive feedback we receive from our students, who appreciate the practicality and relevance of our course materials.":`Ми пишаємося позитивними відгуками студентів, які цінують практичність і актуальність наших матеріалів.`,"Industry Partnerships":`Партнерства в галузі`,"We have established strong partnerships with industry leaders, enabling us to provide our students with access to the latest tools and technologies.":`Ми налагодили міцні партнерства з лідерами галузі, щоб студенти мали доступ до найновіших інструментів і технологій.`,"At SkillBridge, our goal is to empower individuals from all backgrounds to thrive in the world of design and development. We believe that education should be accessible and transformative, enabling learners to pursue their passions and make a meaningful impact.":`Мета SkillBridge: допомогти людям із будь-яким досвідом досягти успіху у світі дизайну та розробки. Ми віримо, що освіта має бути доступною та змінювати життя, щоб кожен міг займатися улюбленою справою.`,"Through our carefully crafted courses, we aim to":`За допомогою ретельно створених курсів ми прагнемо`,"Provide Practical Skills":`Давати практичні навички`,"We focus on delivering practical skills that are relevant to the current industry demands. Our courses are designed to equip learners with the knowledge and tools needed to excel in their chosen field.":`Ми зосереджуємося на практичних навичках, які потрібні галузі сьогодні. Наші курси дають знання та інструменти для успіху в обраній сфері.`,"Foster Creative Problem-Solving":`Розвивати творче мислення`,"We encourage creative thinking and problem-solving abilities, allowing our students to tackle real-world challenges with confidence and innovation.":`Ми заохочуємо творче мислення та вміння розв'язувати проблеми, щоб студенти впевнено бралися за реальні завдання.`,"Promote Collaboration and Community":`Підтримувати співпрацю та спільноту`,"We believe in the power of collaboration and peer learning. Our platform fosters a supportive and inclusive community where learners can connect, share insights, and grow together.":`Ми віримо в силу співпраці та взаємного навчання. Наша платформа об'єднує дружню спільноту, де студенти спілкуються, діляться думками та розвиваються разом.`,"Stay Ahead of the Curve":`Бути на крок попереду`,"The digital landscape is constantly evolving, and we strive to stay at the forefront of industry trends. We regularly update our course content to ensure our students receive the latest knowledge and skills.":`Цифровий світ постійно змінюється, і ми стежимо за тенденціями галузі. Ми регулярно оновлюємо курси, щоб студенти отримували найновіші знання та навички.`,Together:`Разом`,", let's shape the future of digital innovation":` створюймо майбутнє цифрових інновацій`,"Join us on this exciting learning journey and unlock your potential in design and development.":`Приєднуйтеся до цієї захопливої навчальної подорожі та розкрийте свій потенціал у дизайні та розробці.`,"Join Now":`Приєднатися`,"Welcome to SkillBridge's Pricing Plan page, where we offer two comprehensive options to cater to your needs: Free and Pro. We believe in providing flexible and affordable pricing options for our services. Whether you're an individual looking to enhance your skills or a business seeking professional development solutions, we have a plan that suits you. Explore our pricing options below and choose the one that best fits your requirements.":`Вітаємо на сторінці цін SkillBridge, де ми пропонуємо два плани для ваших потреб: безкоштовний і Pro. Ми віримо в гнучкі та доступні ціни. Якщо ви хочете вдосконалити свої навички або шукаєте навчання для бізнесу, у нас є план для вас. Перегляньте варіанти нижче та оберіть той, що підходить найкраще.`,Monthly:`Щомісяця`,Yearly:`Щороку`,Currency:`Валюта`,"Contact Us":`Зв'яжіться з нами`,"Have a question about our courses, pricing or your account? Fill in the form below and our team will get back to you. You can also reach us by email, by phone or on social media.":`Маєте запитання про курси, ціни чи свій акаунт? Заповніть форму нижче, і наша команда вам відповість. Також можна зв'язатися з нами електронною поштою, телефоном або в соціальних мережах.`,"First Name":`Ім'я`,"Last Name":`Прізвище`,Phone:`Телефон`,Subject:`Тема`,Message:`Повідомлення`,"Send Your Message":`Надіслати повідомлення`,"Enter First Name":`Введіть ім'я`,"Enter Last Name":`Введіть прізвище`,"Enter your Email":`Введіть електронну пошту`,"Enter Phone Number":`Введіть номер телефону`,"Enter your Subject":`Введіть тему`,"Enter your Message here...":`Введіть повідомлення...`,"Enter at least 2 characters":`Введіть щонайменше 2 символи`,"Enter at least 3 characters":`Введіть щонайменше 3 символи`,"Enter at least 10 characters":`Введіть щонайменше 10 символів`,"Enter a valid email, like you@example.com":`Введіть правильну пошту, наприклад you@example.com`,"Enter a valid phone number":`Введіть правильний номер телефону`,"Password must be at least 8 characters":`Пароль має містити щонайменше 8 символів`,"Thank you! The form is filled in correctly.":`Дякуємо! Форму заповнено правильно.`,"Loading exchange rate...":`Завантажуємо курс валют...`,"Could not load the exchange rate. Please try again later.":`Не вдалося завантажити курс валют. Спробуйте пізніше.`},tn={Home:`Domů`,Courses:`Kurzy`,"About Us":`O nás`,Pricing:`Ceník`,Contact:`Kontakt`,"Sign Up":`Registrace`,Login:`Přihlásit`,Unlock:`Odemkněte`,"Your Creative Potential":`svůj tvůrčí potenciál`,"with Online Design and Development Courses.":`s online kurzy designu a vývoje.`,"Learn from Industry Experts and Enhance Your Skills.":`Učte se od odborníků z oboru a zdokonalujte své dovednosti.`,"Explore Courses":`Prohlédnout kurzy`,"View Pricing":`Zobrazit ceník`,Benefits:`Výhody`,"Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.":`SkillBridge vám pomůže učit se online vlastním tempem: praktické kurzy, zkušení lektoři a srozumitelný program pro každou úroveň.`,"View All":`Zobrazit vše`,"Flexible Learning Schedule":`Flexibilní rozvrh`,"Fit your coursework around your existing commitments and obligations.":`Přizpůsobte studium svým závazkům a povinnostem.`,"Expert Instruction":`Výuka od odborníků`,"Learn from industry experts who have hands-on experience in design and development.":`Učte se od odborníků s praktickými zkušenostmi v designu a vývoji.`,"Diverse Course Offerings":`Široká nabídka kurzů`,"Explore a wide range of design and development courses covering various topics.":`Vybírejte z mnoha kurzů designu a vývoje na různá témata.`,"Updated Curriculum":`Aktuální osnova`,"Access courses with up-to-date content reflecting the latest trends and industry practices.":`Získejte přístup ke kurzům s aktuálním obsahem, který odpovídá nejnovějším trendům a postupům v oboru.`,"Our Courses":`Naše kurzy`,"4 Weeks":`4 týdny`,"6 Weeks":`6 týdnů`,"8 Weeks":`8 týdnů`,"10 Weeks":`10 týdnů`,Beginner:`Začátečník`,Intermediate:`Středně pokročilý`,Advance:`Pokročilý`,"By John Smith":`Autor: John Smith`,"By Emily Johnson":`Autorka: Emily Johnson`,"By David Brown":`Autor: David Brown`,"By Sarah Thompson":`Autorka: Sarah Thompson`,"By Michael Adams":`Autor: Michael Adams`,"By Jennifer Wilson":`Autorka: Jennifer Wilson`,"Web Design Fundamentals":`Základy webdesignu`,"Learn the fundamentals of web design, including HTML, CSS, and responsive design principles. Develop the skills to create visually appealing and user-friendly websites.":`Naučte se základy webdesignu včetně HTML, CSS a principů responzivního designu. Získejte dovednosti pro tvorbu atraktivních a uživatelsky přívětivých webů.`,"Get it Now":`Získat hned`,"UI/UX Design":`UI/UX design`,"Master the art of creating intuitive user interfaces (UI) and enhancing user experiences (UX). Learn design principles, wireframing, prototyping, and usability testing techniques.":`Osvojte si umění tvorby intuitivních uživatelských rozhraní (UI) a zlepšování uživatelské zkušenosti (UX). Naučte se principy designu, wireframing, prototypování a testování použitelnosti.`,"Mobile App Development":`Vývoj mobilních aplikací`,"Dive into the world of mobile app development. Learn to build native iOS and Android applications using industry-leading frameworks like Swift and Kotlin.":`Ponořte se do světa vývoje mobilních aplikací. Naučte se vytvářet nativní aplikace pro iOS a Android pomocí Swiftu a Kotlinu.`,"Graphic Design for Beginners":`Grafický design pro začátečníky`,"Discover the fundamentals of graphic design, including typography, color theory, layout design, and image manipulation techniques. Create visually stunning designs for print and digital media.":`Objevte základy grafického designu: typografii, teorii barev, tvorbu layoutu a úpravu obrázků. Vytvářejte působivé návrhy pro tisk i digitální média.`,"Front-End Web Development":`Front-end vývoj webu`,"Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and popular frameworks like Bootstrap and React. Build interactive and responsive websites.":`Staňte se zdatnými ve front-end vývoji. Naučte se HTML, CSS, JavaScript a oblíbené frameworky jako Bootstrap a React. Tvořte interaktivní a responzivní weby.`,"Advanced JavaScript":`Pokročilý JavaScript`,"Take your JavaScript skills to the next level. Explore advanced concepts like closures, prototypes, asynchronous programming, and ES6 features. Build complex applications with confidence.":`Posuňte své dovednosti v JavaScriptu na vyšší úroveň. Prozkoumejte uzávěry, prototypy, asynchronní programování a funkce ES6. Tvořte složité aplikace s jistotou.`,"Our Testimonials":`Naše reference`,"The web design course provided a solid foundation for me. The instructors were knowledgeable and supportive, and the interactive learning environment was engaging. I highly recommend it!":`Kurz webdesignu mi dal pevné základy. Lektoři byli znalí a vstřícní a interaktivní výuka mě bavila. Vřele doporučuji!`,"The UI/UX design course exceeded my expectations. The instructor's expertise and practical assignments helped me improve my design skills. I feel more confident in my career now. Thank you!":`Kurz UI/UX designu předčil má očekávání. Odbornost lektora a praktické úkoly mi pomohly zlepšit dovednosti v designu. Ve své kariéře se teď cítím jistěji. Děkuji!`,"The mobile app development course was fantastic! The step-by-step tutorials and hands-on projects helped me grasp the concepts easily. I'm now building my own app. Great course!":`Kurz vývoje mobilních aplikací byl fantastický! Podrobné návody a praktické projekty mi pomohly vše snadno pochopit. Teď vytvářím vlastní aplikaci. Skvělý kurz!`,"I enrolled in the graphic design course as a beginner, and it was the perfect starting point. The instructor's guidance and feedback improved my design abilities significantly. I'm grateful for this course!":`Do kurzu grafického designu jsem se přihlásil jako začátečník a byl to ideální start. Vedení a zpětná vazba lektora výrazně zlepšily mé dovednosti. Jsem za tento kurz vděčný!`,"Read Full Story":`Přečíst celý příběh`,"Our Pricing":`Náš ceník`,"Our Pricings":`Náš ceník`,"Free Plan":`Plán Free`,"Pro Plan":`Plán Pro`,"/month":`/měsíc`,"/year":`/rok`,"Available Features":`Dostupné funkce`,"Access to selected free courses.":`Přístup k vybraným bezplatným kurzům.`,"Limited course materials and resources.":`Omezené studijní materiály a zdroje.`,"Basic community support.":`Základní podpora komunity.`,"No certification upon completion.":`Bez certifikátu po dokončení.`,"Ad-supported platform.":`Platforma s reklamami.`,"Access to exclusive Pro Plan community forums.":`Přístup k exkluzivním fórům komunity Pro.`,"Early access to new courses and updates.":`Dřívější přístup k novým kurzům a aktualizacím.`,"Unlimited access to all courses.":`Neomezený přístup ke všem kurzům.`,"Unlimited course materials and resources.":`Neomezené studijní materiály a zdroje.`,"Priority support from instructors.":`Přednostní podpora od lektorů.`,"Course completion certificates.":`Certifikáty o dokončení kurzu.`,"Ad-free experience.":`Bez reklam.`,"Get Started":`Začít`,"Frequently Asked Questions":`Časté dotazy`,"Still you have any questions? Contact our Team via support@skillbridge.com":`Máte další otázky? Napište našemu týmu: support@skillbridge.com`,"See All FAQ’s":`Všechny dotazy`,"Can I enroll in multiple courses at once?":`Mohu se zapsat do více kurzů najednou?`,"Absolutely! You can enroll in multiple courses simultaneously and access them at your convenience.":`Ano! Můžete se zapsat do více kurzů současně a studovat je, kdykoli se vám to hodí.`,"Enrollment Process for Different Courses":`Postup zápisu do různých kurzů`,"What kind of support can I expect from instructors?":`Jakou podporu mohu od lektorů očekávat?`,"Are the courses self-paced or do they have specific start and end dates?":`Studuji vlastním tempem, nebo mají kurzy pevný začátek a konec?`,"Are there any prerequisites for the courses?":`Vyžadují kurzy nějaké předchozí znalosti?`,"Can I download the course materials for offline access?":`Mohu si studijní materiály stáhnout pro použití offline?`,"Our FAQ":`Časté dotazy`,Company:`Společnost`,Achievements:`Úspěchy`,"Our Goals":`Naše cíle`,"Social Profiles":`Sociální sítě`,"© 2023 Skillbridge. All rights reserved.":`© 2023 Skillbridge. Všechna práva vyhrazena.`,Name:`Jméno`,Email:`E-mail`,Password:`Heslo`,"Create Account":`Vytvořit účet`,"Already have an account?":`Už máte účet?`,"Don't have an account?":`Ještě nemáte účet?`,"Dark theme":`Tmavý režim`,Menu:`Menu`,Close:`Zavřít`,Language:`Jazyk`,"Your name":`Vaše jméno`,"Min. 8 characters":`Min. 8 znaků`,"Your password":`Vaše heslo`,"Home Page":`Domů`,"Online Courses on Design and Development":`Online kurzy designu a vývoje`,"Welcome to our online course page, where you can enhance your skills in design and development. Choose from our carefully curated selection of 10 courses designed to provide you with comprehensive knowledge and practical experience. Explore the courses below and find the perfect fit for your learning journey.":`Vítejte na stránce online kurzů, kde si můžete zlepšit dovednosti v designu a vývoji. Vyberte si z pečlivě sestavené nabídky kurzů, které vám dají ucelené znalosti a praktické zkušenosti. Prohlédněte si kurzy níže a najděte ten pravý pro sebe.`,"View Course":`Zobrazit kurz`,Curriculum:`Osnova`,"Introduction to HTML":`Úvod do HTML`,"Styling with CSS":`Stylování pomocí CSS`,"Introduction to Responsive Design":`Úvod do responzivního designu`,"Design Principles for Web":`Principy designu pro web`,"Building a Basic Website":`Tvorba jednoduchého webu`,"Introduction to UI/UX Design":`Úvod do UI/UX designu`,"User Research and Personas":`Uživatelský výzkum a persony`,"Wireframing and Prototyping":`Wireframing a prototypování`,"Visual Design and Branding":`Vizuální design a branding`,"Usability Testing and Iteration":`Testování použitelnosti a iterace`,"Introduction to Mobile App Development":`Úvod do vývoje mobilních aplikací`,"Fundamentals of Swift Programming (iOS)":`Základy programování ve Swiftu (iOS)`,"Fundamentals of Kotlin Programming (Android)":`Základy programování v Kotlinu (Android)`,"Building User Interfaces":`Tvorba uživatelských rozhraní`,"App Deployment and Testing":`Nasazení a testování aplikací`,"Introduction to Graphic Design":`Úvod do grafického designu`,"Typography and Color Theory":`Typografie a teorie barev`,"Layout Design and Composition":`Layout a kompozice`,"Image Editing and Manipulation":`Úprava a zpracování obrázků`,"Designing for Print and Digital Media":`Design pro tisk a digitální média`,"HTML Fundamentals":`Základy HTML`,"CSS Styling and Layouts":`Styly a layouty v CSS`,"JavaScript Basics":`Základy JavaScriptu`,"Building Responsive Websites":`Tvorba responzivních webů`,"Introduction to Bootstrap and React":`Úvod do Bootstrapu a Reactu`,"Courses Page":`Kurzy`,"UI/UX Design Course":`Kurz UI/UX designu`,"Welcome to our UI/UX Design course! This comprehensive program will equip you with the knowledge and skills to create exceptional user interfaces (UI) and enhance user experiences (UX). Dive into the world of design thinking, wireframing, prototyping, and usability testing. Below is an overview of the curriculum":`Vítejte v našem kurzu UI/UX designu! Tento ucelený program vám dá znalosti a dovednosti pro tvorbu výjimečných uživatelských rozhraní (UI) a lepší uživatelské zkušenosti (UX). Ponořte se do světa design thinkingu, wireframingu, prototypování a testování použitelnosti. Níže najdete přehled osnovy`,"Understanding UI/UX Design Principles":`Porozumění principům UI/UX designu`,"Lesson 01":`Lekce 01`,"Lesson 02":`Lekce 02`,"Lesson 03":`Lekce 03`,"45 Minutes":`45 minut`,"1 Hour":`1 hodina`,"Importance of User-Centered Design":`Význam designu zaměřeného na uživatele`,"The Role of UI/UX Design in Product Development":`Role UI/UX designu ve vývoji produktu`,"User Research and Analysis":`Uživatelský výzkum a analýza`,"Conducting User Research and Interviews":`Provádění uživatelského výzkumu a rozhovorů`,"Analyzing User Needs and Behavior":`Analýza potřeb a chování uživatelů`,"Creating User Personas and Scenarios":`Tvorba uživatelských person a scénářů`,"Introduction to Wireframing Tools and Techniques":`Úvod do nástrojů a technik wireframingu`,"Creating Low-Fidelity Wireframes":`Tvorba jednoduchých wireframů`,"Prototyping and Interactive Mockups":`Prototypování a interaktivní mockupy`,"Color Theory and Typography in UI Design":`Teorie barev a typografie v UI designu`,"Visual Hierarchy and Layout Design":`Vizuální hierarchie a návrh layoutu`,"Creating a Strong Brand Identity":`Tvorba silné identity značky`,"Usability Testing Methods and Techniques":`Metody a techniky testování použitelnosti`,"Analyzing Usability Test Results":`Analýza výsledků testování použitelnosti`,"Iterating and Improving UX Designs":`Iterace a zlepšování UX návrhů`,"About Skillbridge":`O Skillbridge`,"Welcome to our platform, where we are passionate about empowering individuals to master the world of design and development. We offer a wide range of online courses designed to equip learners with the skills and knowledge needed to succeed in the ever-evolving digital landscape.":`Vítejte na naší platformě, kde s nadšením pomáháme lidem zvládnout svět designu a vývoje. Nabízíme širokou škálu online kurzů, které studentům dávají dovednosti a znalosti potřebné k úspěchu v neustále se měnícím digitálním světě.`,"Our commitment to excellence has led us to achieve significant milestones along our journey. Here are some of our notable achievements":`Naše snaha o dokonalost nás dovedla k významným milníkům. Zde jsou některé z našich nejdůležitějších úspěchů`,"Trusted by Thousands":`Důvěřují nám tisíce`,"We have successfully served thousands of students, helping them unlock their potential and achieve their career goals.":`Pomohli jsme tisícům studentů rozvinout jejich potenciál a dosáhnout kariérních cílů.`,"Award-Winning Courses":`Oceňované kurzy`,"Our courses have received recognition and accolades in the industry for their quality, depth of content, and effective teaching methodologies.":`Naše kurzy získaly uznání a ocenění v oboru za kvalitu, hloubku obsahu a účinné výukové metody.`,"Positive Student Feedback":`Pozitivní ohlasy studentů`,"We take pride in the positive feedback we receive from our students, who appreciate the practicality and relevance of our course materials.":`Jsme hrdí na pozitivní ohlasy studentů, kteří oceňují praktičnost a aktuálnost našich materiálů.`,"Industry Partnerships":`Partnerství v oboru`,"We have established strong partnerships with industry leaders, enabling us to provide our students with access to the latest tools and technologies.":`Navázali jsme silná partnerství s lídry v oboru, díky nimž mají naši studenti přístup k nejnovějším nástrojům a technologiím.`,"At SkillBridge, our goal is to empower individuals from all backgrounds to thrive in the world of design and development. We believe that education should be accessible and transformative, enabling learners to pursue their passions and make a meaningful impact.":`Cílem SkillBridge je pomáhat lidem s jakýmkoli zázemím uspět ve světě designu a vývoje. Věříme, že vzdělání má být dostupné a má měnit životy, aby se studenti mohli věnovat tomu, co je baví.`,"Through our carefully crafted courses, we aim to":`Prostřednictvím pečlivě připravených kurzů chceme`,"Provide Practical Skills":`Předávat praktické dovednosti`,"We focus on delivering practical skills that are relevant to the current industry demands. Our courses are designed to equip learners with the knowledge and tools needed to excel in their chosen field.":`Zaměřujeme se na praktické dovednosti, které dnes obor vyžaduje. Naše kurzy dávají studentům znalosti a nástroje k úspěchu ve zvolené oblasti.`,"Foster Creative Problem-Solving":`Podporovat kreativní řešení problémů`,"We encourage creative thinking and problem-solving abilities, allowing our students to tackle real-world challenges with confidence and innovation.":`Podporujeme kreativní myšlení a schopnost řešit problémy, aby studenti zvládali skutečné výzvy s jistotou a novými nápady.`,"Promote Collaboration and Community":`Podporovat spolupráci a komunitu`,"We believe in the power of collaboration and peer learning. Our platform fosters a supportive and inclusive community where learners can connect, share insights, and grow together.":`Věříme v sílu spolupráce a vzájemného učení. Naše platforma vytváří vstřícnou a otevřenou komunitu, kde se studenti propojují, sdílejí poznatky a rostou společně.`,"Stay Ahead of the Curve":`Být o krok napřed`,"The digital landscape is constantly evolving, and we strive to stay at the forefront of industry trends. We regularly update our course content to ensure our students receive the latest knowledge and skills.":`Digitální svět se neustále vyvíjí a my se snažíme držet krok s trendy v oboru. Obsah kurzů pravidelně aktualizujeme, aby studenti získávali nejnovější znalosti a dovednosti.`,Together:`Společně`,", let's shape the future of digital innovation":` utvářejme budoucnost digitálních inovací`,"Join us on this exciting learning journey and unlock your potential in design and development.":`Vydejte se s námi na tuto vzrušující cestu za vzděláním a rozvíjejte svůj potenciál v designu a vývoji.`,"Join Now":`Připojit se`,"Welcome to SkillBridge's Pricing Plan page, where we offer two comprehensive options to cater to your needs: Free and Pro. We believe in providing flexible and affordable pricing options for our services. Whether you're an individual looking to enhance your skills or a business seeking professional development solutions, we have a plan that suits you. Explore our pricing options below and choose the one that best fits your requirements.":`Vítejte na stránce ceníku SkillBridge, kde nabízíme dva plány podle vašich potřeb: Free a Pro. Věříme ve flexibilní a dostupné ceny. Ať už si chcete zlepšit dovednosti, nebo hledáte vzdělávání pro svou firmu, máme plán pro vás. Prohlédněte si možnosti níže a vyberte si tu, která vám nejlépe vyhovuje.`,Monthly:`Měsíčně`,Yearly:`Ročně`,Currency:`Měna`,"Contact Us":`Kontaktujte nás`,"Have a question about our courses, pricing or your account? Fill in the form below and our team will get back to you. You can also reach us by email, by phone or on social media.":`Máte dotaz ke kurzům, cenám nebo svému účtu? Vyplňte formulář níže a náš tým se vám ozve. Můžete nás také kontaktovat e-mailem, telefonicky nebo na sociálních sítích.`,"First Name":`Jméno`,"Last Name":`Příjmení`,Phone:`Telefon`,Subject:`Předmět`,Message:`Zpráva`,"Send Your Message":`Odeslat zprávu`,"Enter First Name":`Zadejte jméno`,"Enter Last Name":`Zadejte příjmení`,"Enter your Email":`Zadejte e-mail`,"Enter Phone Number":`Zadejte telefonní číslo`,"Enter your Subject":`Zadejte předmět`,"Enter your Message here...":`Napište zprávu...`,"Enter at least 2 characters":`Zadejte alespoň 2 znaky`,"Enter at least 3 characters":`Zadejte alespoň 3 znaky`,"Enter at least 10 characters":`Zadejte alespoň 10 znaků`,"Enter a valid email, like you@example.com":`Zadejte platný e-mail, například you@example.com`,"Enter a valid phone number":`Zadejte platné telefonní číslo`,"Password must be at least 8 characters":`Heslo musí mít alespoň 8 znaků`,"Thank you! The form is filled in correctly.":`Děkujeme! Formulář je vyplněn správně.`,"Loading exchange rate...":`Načítáme směnný kurz...`,"Could not load the exchange rate. Please try again later.":`Směnný kurz se nepodařilo načíst. Zkuste to prosím později.`},nn=`skillbridge-language`,rn=[`en`,`uk`,`cs`],an=[`placeholder`,`aria-label`],K=new WeakMap,q=new WeakMap,on=document.title;function sn(e){K.has(e)||K.set(e,e.nodeValue);let t=K.get(e),n=t.replace(/\s+/g,` `).trim();n&&(e.nodeValue=t.replace(t.trim(),()=>G.t(n)))}function cn(e){if(!q.has(e)){let t={};an.forEach(n=>{t[n]=e.getAttribute(n)}),q.set(e,t)}let t=q.get(e);an.forEach(n=>{t[n]&&e.setAttribute(n,G.t(t[n]))})}function J(e=document.body){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(;t.nextNode();)sn(t.currentNode);e.querySelectorAll(`[placeholder], [aria-label]`).forEach(cn)}function ln(e){document.documentElement.lang=e,document.title=G.t(on),J()}var un=`skillbridge-currency`,dn={month:[0,79],year:[0,790]},Y=`month`,X=`USD`,Z=1;function er(){document.querySelectorAll(`.Pricing_number`).forEach((e,t)=>{e.textContent=function(e){return new Intl.NumberFormat(`en-US`,{style:`currency`,currency:X,currencyDisplay:`narrowSymbol`,maximumFractionDigits:0}).format(e*Z)}(dn[Y][t])}),document.querySelectorAll(`.Pricing_period`).forEach(e=>{e.textContent=`/${Y}`}),J(document.querySelector(`.Pricing`))}async function Q(e,t){let n=e.value;e.disabled=!0,t.textContent=`Loading exchange rate...`,J(t);try{Z=await cr(n),X=n,localStorage.setItem(un,X),t.textContent=X===`USD`?``:`1 USD = ${Z.toFixed(2)} ${X}`}catch(n){console.error(n),e.value=X,t.textContent=`Could not load the exchange rate. Please try again later.`}finally{e.disabled=!1,er()}}var tr=`skillbridge-theme`;function nr(e){let t=document.querySelector(`.Theme_btn`),n=e===`dark`;document.documentElement.dataset.theme=e,t.textContent=n?`☀`:`☾`,t.setAttribute(`aria-pressed`,n)}var rr=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,ir=/^\+?[\d\s()-]{9,}$/,ar={name:e=>e.length<2?`Enter at least 2 characters`:``,firstName:e=>e.length<2?`Enter at least 2 characters`:``,lastName:e=>e.length<2?`Enter at least 2 characters`:``,email:e=>rr.test(e)?``:`Enter a valid email, like you@example.com`,phone:e=>e===``||ir.test(e)?``:`Enter a valid phone number`,subject:e=>e.length<3?`Enter at least 3 characters`:``,message:e=>e.length<10?`Enter at least 10 characters`:``,password:e=>e.length<8?`Password must be at least 8 characters`:``};function or(e){let t=e.name===`password`?e.value:e.value.trim(),n=ar[e.name](t);return function(e,t){let n=e.parentElement.querySelector(`.Form_error`);n||(n=document.createElement(`span`),n.className=`Form_error`,e.after(n)),n.textContent=t,J(n),e.setAttribute(`aria-invalid`,t!==``)}(e,n),n===``}function sr(e,t){let n=e.querySelector(`.Form_success`);n||(n=document.createElement(`p`),n.className=`Form_success`,n.setAttribute(`role`,`status`),e.append(n)),n.textContent=t,J(n)}var t={home:function(){return`
    <section class="Hero_section" id="home">
        <div class="Container">
          <div class="Sub_container">
            <img class="Abstract_line" src="./assets/icon/Abstract Line.svg" alt="" />
            <div class="Icon_container">
              <img class="Icon" src="./assets/icon/Icon2.svg" alt="" />
            </div>
            <p class="Heading"><span class="First_word">Unlock </span>Your Creative Potential</p>
          </div>
          <div class="Text_container">
            <h1>with Online Design and Development Courses.</h1>
            <p>Learn from Industry Experts and Enhance Your Skills.</p>
          </div>
        </div>
        <div class="Hero_section_buttons_container">
          <div class="Hero_section_buttons">
            <a class="Explore_Courses" href="#courses">Explore Courses</a>
          </div>
          <div class="Hero_section_buttons_2">
            <a class="View_Pricing" href="#pricing">View Pricing</a>
          </div>
        </div>
      </section>

      <section class="Container_card">
        <a class="Card_zapier" href="https://zapier.com" target="_blank" rel="noopener"
          ><img class="Card_zapier_icon" src="./assets/icon/Zapier.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_spotify" href="https://spotify.com" target="_blank" rel="noopener"
          ><img class="Card_spotify_icon" src="./assets/icon/Spotify.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_zoom" href="https://zoom.us" target="_blank" rel="noopener"
          ><img class="Card_zoom_icon" src="./assets/icon/Zoom.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_amazon" href="https://amazon.com" target="_blank" rel="noopener"
          ><img class="Card_amazon_icon" src="./assets/icon/Amazon.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_adobe" href="https://adobe.com" target="_blank" rel="noopener"
          ><img class="Card_adobe_icon" src="./assets/icon/Adobe.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_notion" href="https://notion.so" target="_blank" rel="noopener"
          ><img class="Card_notion_icon" src="./assets/icon/Notion.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_netflix" href="https://netflix.com" target="_blank" rel="noopener"
          ><img class="Card_netflix_icon" src="./assets/icon/Netslix.svg" alt=""
        /></a>
      </section>

      <video class="Video" controls poster="">
        <source
          src="./assets/image/mixkit-woman-and-man-working-in-an-office-312-hd-ready.mp4"
          type="video/mp4"
        />
      </video>

      <section class="Benefits" id="about">
        <div class="Benefit_container">
          <h2 class="Benefit_container_heading">Benefits</h2>
          <p class="Benefit_container_paragraph">
            Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet
            et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla
            feugiat senectus in.
          </p>
          <div class="Benefit_container_btn">
            <a class="View_all" href="#about">View All</a>
          </div>
        </div>
        <div class="Benefit_card">
          <div class="Benefit_card_container">
            <h3 class="Card_number">01</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Flexible Learning Schedule</h3>
              <p class="Benefit_text_p1">
                Fit your coursework around your existing commitments and obligations.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">02</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Expert Instruction</h3>
              <p class="Benefit_text_p1">
                Learn from industry experts who have hands-on experience in design and development.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">03</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Diverse Course Offerings</h3>
              <p class="Benefit_text_p1">
                Explore a wide range of design and development courses covering various topics.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">04</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Updated Curriculum</h3>
              <p class="Benefit_text_p1">
                Access courses with up-to-date content reflecting the latest trends and industry
                practices.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">05</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Flexible Learning Schedule</h3>
              <p class="Benefit_text_p1">
                Fit your coursework around your existing commitments and obligations.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">06</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Flexible Learning Schedule</h3>
              <p class="Benefit_text_p1">
                Fit your coursework around your existing commitments and obligations.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>
        </div>
      </section>

      <section class="Courses" id="courses">
        <div class="Courses_container">
          <h2 class="Courses_container_heading">Our Courses</h2>
          <p class="Courses_container_paragraph">
            Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet
            et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla
            feugiat senectus in.
          </p>
          <div class="Courses_container_btn">
            <a class="View_all" href="#courses">View All</a>
          </div>
        </div>

        <div class="Courses_list">
          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">4 Weeks</span>
              <span class="Course_tag">Beginner</span>
              <span class="Course_author">By John Smith</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Web Design Fundamentals</h3>
              <p class="Course_desc">
                Learn the fundamentals of web design, including HTML, CSS, and responsive design
                principles. Develop the skills to create visually appealing and user-friendly
                websites.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>
          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image2.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">6 Weeks</span>
              <span class="Course_tag">Intermediate</span>
              <span class="Course_author">By Emily Johnson</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">UI/UX Design</h3>
              <p class="Course_desc">
                Master the art of creating intuitive user interfaces (UI) and enhancing user
                experiences (UX). Learn design principles, wireframing, prototyping, and usability
                testing techniques.
              </p>
            </div>
            <a class="Course_btn" href="./courseopenpage.html">Get it Now</a>
          </div>

          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/a7d3f078dc042dad81bad99e7f006e230e937e06.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">8 Weeks</span>
              <span class="Course_tag">Intermediate</span>
              <span class="Course_author">By David Brown</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Mobile App Development</h3>
              <p class="Course_desc">
                Dive into the world of mobile app development. Learn to build native iOS and Android
                applications using industry-leading frameworks like Swift and Kotlin.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>

          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image3.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">10 Weeks</span>
              <span class="Course_tag">Beginner</span>
              <span class="Course_author">By Sarah Thompson</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Graphic Design for Beginners</h3>
              <p class="Course_desc">
                Discover the fundamentals of graphic design, including typography, color theory,
                layout design, and image manipulation techniques. Create visually stunning designs
                for print and digital media.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>

          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image4.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">10 Weeks</span>
              <span class="Course_tag">Intermediate</span>
              <span class="Course_author">By Michael Adams</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Front-End Web Development</h3>
              <p class="Course_desc">
                Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and
                popular frameworks like Bootstrap and React. Build interactive and responsive
                websites.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>

          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image5.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">6 Weeks</span>
              <span class="Course_tag">Advance</span>
              <span class="Course_author">By Jennifer Wilson</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Advanced JavaScript</h3>
              <p class="Course_desc">
                Take your JavaScript skills to the next level. Explore advanced concepts like
                closures, prototypes, asynchronous programming, and ES6 features. Build complex
                applications with confidence.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>
        </div>
      </section>

      <section class="Testimonials" id="testimonials">
        <div class="Testimonials_container">
          <div class="Testimonials_text_container">
            <h2 class="Our_Testimonials">Our Testimonials</h2>
            <p class="Testimonials_paragraph">
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet
              et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla
              feugiat senectus in.
            </p>
          </div>
          <div class="Testimonials_btn">
            <a class="View_All" href="#testimonials">View All</a>
          </div>
        </div>
        <div class="Testimonials_item">
          <div class="Testimonials_item_1">
            <div class="Item_card">
              <div class="Item_card_container">
                <p class="Item_paragraph">
                  The web design course provided a solid foundation for me. The instructors were
                  knowledgeable and supportive, and the interactive learning environment was
                  engaging. I highly recommend it!
                </p>
              </div>
              <span class="Line"></span>
              <div class="Item_card_container_2">
                <div class="Iten_sub_container">
                  <span class="Item_image">
                    <img src="./assets/image/Image6.png" alt="" />
                  </span>
                  <span class="Item_name">Sarah L</span>
                </div>
                <a class="Item_btn" href="#testimonials">Read Full Story</a>
              </div>
            </div>

            <div class="Item_card">
              <div class="Item_card_container">
                <p class="Item_paragraph">
                  The UI/UX design course exceeded my expectations. The instructor's expertise and
                  practical assignments helped me improve my design skills. I feel more confident in
                  my career now. Thank you!
                </p>
              </div>
              <span class="Line"></span>
              <div class="Item_card_container_2">
                <div class="Iten_sub_container">
                  <span class="Item_image">
                    <img src="./assets/image/Image7.png" alt="" />
                  </span>
                  <span class="Item_name">Jason M</span>
                </div>
                <a class="Item_btn" href="#testimonials">Read Full Story</a>
              </div>
            </div>

            <div class="Item_card">
              <div class="Item_card_container">
                <p class="Item_paragraph">
                  The mobile app development course was fantastic! The step-by-step tutorials and
                  hands-on projects helped me grasp the concepts easily. I'm now building my own
                  app. Great course!
                </p>
              </div>
              <span class="Line"></span>
              <div class="Item_card_container_2">
                <div class="Iten_sub_container">
                  <span class="Item_image">
                    <img src="./assets/image/Image8.png" alt="" />
                  </span>
                  <span class="Item_name">Emily R</span>
                </div>
                <a class="Item_btn" href="#testimonials">Read Full Story</a>
              </div>
            </div>

            <div class="Item_card">
              <div class="Item_card_container">
                <p class="Item_paragraph">
                  I enrolled in the graphic design course as a beginner, and it was the perfect
                  starting point. The instructor's guidance and feedback improved my design
                  abilities significantly. I'm grateful for this course!
                </p>
              </div>
              <span class="Line"></span>
              <div class="Item_card_container_2">
                <div class="Iten_sub_container">
                  <span class="Item_image">
                    <img src="./assets/image/Image9.png" alt="" />
                  </span>
                  <span class="Item_name">Michael K</span>
                </div>
                <a class="Item_btn" href="#testimonials">Read Full Story</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section class="Price" id="pricing">
        <div class="Price_container_1">
          <div class="Price_text_container">
            <h2 class="Price_text_heading">Our Pricing</h2>
            <p class="Price_paragraph">
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet
              et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla
              feugiat senectus in.
            </p>
          </div>
        </div>
        <div class="Price_container_2">
          <div class="Price_card_1">
            <div class="Price_card_1_cont">
              <h3 class="Price_card_1_heading">Free Plan</h3>
            </div>
            <div class="Price_card_text_cont">
              <span class="Price_number">$0</span>
              <span class="Price_text">/month</span>
            </div>
            <div class="Price_card_2_cont">
              <div class="Price_card_sub">
                <h3 class="Price_card_sub_text">Available Features</h3>
                <div class="Price_item">
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Access to selected free courses.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Limited course materials and resources.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Basic community support.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">No certification upon completion.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Ad-supported platform.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" />
                    <span class="Check">Access to exclusive Pro Plan community forums.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" />
                    <span class="Check">Early access to new courses and updates.</span>
                  </label>
                </div>
              </div>
              <a class="Price_btn" href="#"> Get Started </a>
            </div>
          </div>
          <div class="Price_card_1">
            <div class="Price_card_1_cont">
              <h3 class="Price_card_1_heading">Pro Plan</h3>
            </div>
            <div class="Price_card_text_cont">
              <span class="Price_number">$79</span>
              <span class="Price_text">/month</span>
            </div>
            <div class="Price_card_2_cont">
              <div class="Price_card_sub">
                <h3 class="Price_card_sub_text">Available Features</h3>
                <div class="Price_item">
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Unlimited access to all courses.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Unlimited course materials and resources.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Priority support from instructors.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Course completion certificates.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Ad-free experience.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" />
                    <span class="Check">Access to exclusive Pro Plan community forums.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" />
                    <span class="Check">Early access to new courses and updates.</span>
                  </label>
                </div>
              </div>
              <a class="Price_btn" href="#"> Get Started </a>
            </div>
          </div>
          <div class="Price_card_2"></div>
        </div>
      </section>
  
      ${y()}
    `},courses:function(){return`
    <div class="Course_page_container">
        <h1 class="Left">Online Courses on Design and Development</h1>
        <p class="Right">
          Welcome to our online course page, where you can enhance your skills in design and
          development. Choose from our carefully curated selection of 10 courses designed to provide
          you with comprehensive knowledge and practical experience. Explore the courses below and
          find the perfect fit for your learning journey.
        </p>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">Web Design Fundamentals</h2>
                <p class="Courses_paragraph">
                  Learn the fundamentals of web design, including HTML, CSS, and responsive design
                  principles. Develop the skills to create visually appealing and user-friendly
                  websites.
                </p>
              </div>
              <button class="Courses_btn">
                <p class="Courses_btn_text">View Course</p>
              </button>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image1.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image10.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">4 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Beginner</span>
                </div>
              </div>
              <span class="Course_name">By John Smith</span>
            </div>
          </div>

          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">Introduction to HTML</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">Styling with CSS</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">Introduction to Responsive Design</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Design Principles for Web</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">Building a Basic Website</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">UI/UX Design</h2>
                <p class="Courses_paragraph">
                  Master the art of creating intuitive user interfaces (UI) and enhancing user
                  experiences (UX). Learn design principles, wireframing, prototyping, and usability
                  testing techniques.
                </p>
              </div>
              <a class="Courses_btn" href="./courseopenpage.html">
                <span class="Courses_btn_text">View Course</span>
              </a>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image2.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image11.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image12.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">6 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Intermediate</span>
                </div>
              </div>
              <span class="Course_name">By Emily Johnson</span>
            </div>
          </div>
          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">Introduction to UI/UX Design</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">User Research and Personas</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">Wireframing and Prototyping</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Visual Design and Branding</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">Usability Testing and Iteration</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">Mobile App Development</h2>
                <p class="Courses_paragraph">
                  Dive into the world of mobile app development. Learn to build native iOS and
                  Android applications using industry-leading frameworks like Swift and Kotlin.
                </p>
              </div>
              <button class="Courses_btn">
                <p class="Courses_btn_text">View Course</p>
              </button>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image13.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image14.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image15.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">8 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Intermediate</span>
                </div>
              </div>
              <span class="Course_name">By David Brown</span>
            </div>
          </div>
          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">Introduction to Mobile App Development</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">Fundamentals of Swift Programming (iOS)</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">Fundamentals of Kotlin Programming (Android)</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Building User Interfaces</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">App Deployment and Testing</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">Graphic Design for Beginners</h2>
                <p class="Courses_paragraph">
                  Discover the fundamentals of graphic design, including typography, color theory,
                  layout design, and image manipulation techniques. Create visually stunning designs
                  for print and digital media.
                </p>
              </div>
              <button class="Courses_btn">
                <p class="Courses_btn_text">View Course</p>
              </button>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image16.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image17.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image18.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">10 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Beginner</span>
                </div>
              </div>
              <span class="Course_name">By Sarah Thompson</span>
            </div>
          </div>
          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">Introduction to Graphic Design</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">Typography and Color Theory</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">Layout Design and Composition</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Image Editing and Manipulation</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">Designing for Print and Digital Media</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">Front-End Web Development</h2>
                <p class="Courses_paragraph">
                  Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and
                  popular frameworks like Bootstrap and React. Build interactive and responsive
                  websites.
                </p>
              </div>
              <button class="Courses_btn">
                <p class="Courses_btn_text">View Course</p>
              </button>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image19.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image20.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image21.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">10 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Intermediate</span>
                </div>
              </div>
              <span class="Course_name">By Michael Adams</span>
            </div>
          </div>
          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">HTML Fundamentals</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">CSS Styling and Layouts</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">JavaScript Basics</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Building Responsive Websites</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">Introduction to Bootstrap and React</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    `},course:function(){return`
    <div class="Course_page_container">
        <h1 class="Left">UI/UX Design Course</h1>
        <p class="Right">
          Welcome to our UI/UX Design course! This comprehensive program will equip you with the
          knowledge and skills to create exceptional user interfaces (UI) and enhance user
          experiences (UX). Dive into the world of design thinking, wireframing, prototyping, and
          usability testing. Below is an overview of the curriculum
        </p>
      </div>
      <video class="Video" controls poster="">
        <source
          src="./assets/image/mixkit-woman-and-man-working-in-an-office-312-hd-ready.mp4"
          type="video/mp4"
        />
      </video>

      <section class="Open_lessons">
        <div class="Open_card">
          <span class="Open_card_number">01</span>
          <h2 class="Open_card_title">Introduction to UI/UX Design</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Understanding UI/UX Design Principles</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Importance of User-Centered Design</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">The Role of UI/UX Design in Product Development</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
          </div>
        </div>

        <div class="Open_card">
          <span class="Open_card_number">02</span>
          <h2 class="Open_card_title">User Research and Analysis</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Conducting User Research and Interviews</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Analyzing User Needs and Behavior</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Creating User Personas and Scenarios</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
          </div>
        </div>

        <div class="Open_card">
          <span class="Open_card_number">03</span>
          <h2 class="Open_card_title">Wireframing and Prototyping</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Introduction to Wireframing Tools and Techniques</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Creating Low-Fidelity Wireframes</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Prototyping and Interactive Mockups</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
          </div>
        </div>

        <div class="Open_card">
          <span class="Open_card_number">04</span>
          <h2 class="Open_card_title">Visual Design and Branding</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Color Theory and Typography in UI Design</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Visual Hierarchy and Layout Design</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Creating a Strong Brand Identity</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
          </div>
        </div>

        <div class="Open_card">
          <span class="Open_card_number">05</span>
          <h2 class="Open_card_title">Usability Testing and Iteration</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Usability Testing Methods and Techniques</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Analyzing Usability Test Results</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Iterating and Improving UX Designs</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
          </div>
        </div>
      </section>
    `},about:function(){return`
    <div class="Course_page_container">
      <h1 class="Left">About Skillbridge</h1>
      <p class="Right">
        Welcome to our platform, where we are passionate about empowering individuals to master the
        world of design and development. We offer a wide range of online courses designed to equip
        learners with the skills and knowledge needed to succeed in the ever-evolving digital
        landscape.
      </p>
    </div>

    <section class="About_section" id="achievements">
      <h2 class="About_section_title">Achievements</h2>
      <p class="About_section_text">
        Our commitment to excellence has led us to achieve significant milestones along our journey.
        Here are some of our notable achievements
      </p>
      <div class="About_cards">
        <div class="About_card">
          <div class="About_card_icon">
           <img src="./assets/icon/crown.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Trusted by Thousands</h3>
          <p class="About_card_text">
            We have successfully served thousands of students, helping them unlock
            their potential and achieve their career goals.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/medal.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Award-Winning Courses</h3>
          <p class="About_card_text">
            Our courses have received recognition and accolades in the industry for
            their quality, depth of content, and effective teaching methodologies.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
           <img src="./assets/icon/theatermasks.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Positive Student Feedback</h3>
          <p class="About_card_text">
            We take pride in the positive feedback we receive from our students, who
            appreciate the practicality and relevance of our course materials.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/bolt.shield.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Industry Partnerships</h3>
          <p class="About_card_text">
            We have established strong partnerships with industry leaders, enabling us
            to provide our students with access to the latest tools and technologies.
          </p>
        </div>
      </div>
    </section>

    <section class="About_section" id="goals">
      <h2 class="About_section_title">Our Goals</h2>
      <p class="About_section_text">
        At SkillBridge, our goal is to empower individuals from all backgrounds to thrive in the
        world of design and development. We believe that education should be accessible and
        transformative, enabling learners to pursue their passions and make a meaningful impact.
        <br />
        Through our carefully crafted courses, we aim to
      </p>
      <div class="About_cards">
        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/backpack.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Provide Practical Skills</h3>
          <p class="About_card_text">
            We focus on delivering practical skills that are relevant to the current
            industry demands. Our courses are designed to equip learners with the
            knowledge and tools needed to excel in their chosen field.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/book.closed.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Foster Creative Problem-Solving</h3>
          <p class="About_card_text">
            We encourage creative thinking and problem-solving abilities, allowing our
            students to tackle real-world challenges with confidence and innovation.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/puzzlepiece.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Promote Collaboration and Community</h3>
          <p class="About_card_text">
            We believe in the power of collaboration and peer learning. Our platform
            fosters a supportive and inclusive community where learners can connect,
            share insights, and grow together.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
           <img src="./assets/icon/light.beacon.max.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Stay Ahead of the Curve</h3>
          <p class="About_card_text">
            The digital landscape is constantly evolving, and we strive to stay at the
            forefront of industry trends. We regularly update our course content to
            ensure our students receive the latest knowledge and skills.
          </p>
        </div>
      </div>
    </section>

    <section class="About_cta">
      <img class="About_cta_image" src="./assets/icon/about/abstract.svg" alt="" />
      <div class="About_cta_content">
        <h2 class="About_cta_title">
          <span>Together</span>, let's shape the future of digital innovation
        </h2>
        <p class="About_cta_text">
          Join us on this exciting learning journey and unlock your potential in design and
          development.
        </p>
      </div>
      <button class="About_cta_btn" type="button" popovertarget="signup">Join Now</button>
    </section>
  `},pricing:function(){return`
    <div class="Course_page_container">
      <h1 class="Left">Our Pricings</h1>
      <p class="Right">
        Welcome to SkillBridge's Pricing Plan page, where we offer two comprehensive options to cater
        to your needs: Free and Pro. We believe in providing flexible and affordable pricing options
        for our services. Whether you're an individual looking to enhance your skills or a business
        seeking professional development solutions, we have a plan that suits you. Explore our
        pricing options below and choose the one that best fits your requirements.
      </p>
    </div>

    <section class="Pricing">
            <div class="Pricing_tabs">
        <button class="Pricing_tab Pricing_tab_active" type="button" data-period="month">Monthly</button>
        <button class="Pricing_tab" type="button" data-period="year">Yearly</button>
      </div>

      <div class="Pricing_currency">
        <label class="Pricing_currency_label" for="currency">Currency</label>
        <select class="Pricing_select" id="currency">
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="CZK">CZK</option>
          <option value="UAH">UAH</option>
        </select>
        <p class="Pricing_status" role="status"></p>
      </div>

      <div class="Pricing_cards">
        <article class="Pricing_card">
          <h2 class="Pricing_name">Free Plan</h2>
          <p class="Pricing_price">
            <span class="Pricing_number">$0</span>
            <span class="Pricing_period">/month</span>
          </p>
          <div class="Pricing_features">
            <h3 class="Pricing_features_title">Available Features</h3>
            <ul class="Pricing_list">
              <li class="Pricing_feature">Access to selected free courses.</li>
              <li class="Pricing_feature">Limited course materials and resources.</li>
              <li class="Pricing_feature">Basic community support.</li>
              <li class="Pricing_feature">No certification upon completion.</li>
              <li class="Pricing_feature">Ad-supported platform.</li>
              <li class="Pricing_feature Pricing_feature_off">Access to exclusive Pro Plan community forums.</li>
              <li class="Pricing_feature Pricing_feature_off">Early access to new courses and updates.</li>
            </ul>
          </div>
          <button class="Pricing_btn" type="button" popovertarget="signup">Get Started</button>
        </article>

        <article class="Pricing_card">
          <h2 class="Pricing_name">Pro Plan</h2>
          <p class="Pricing_price">
            <span class="Pricing_number">$79</span>
            <span class="Pricing_period">/month</span>
          </p>
          <div class="Pricing_features">
            <h3 class="Pricing_features_title">Available Features</h3>
            <ul class="Pricing_list">
              <li class="Pricing_feature">Unlimited access to all courses.</li>
              <li class="Pricing_feature">Unlimited course materials and resources.</li>
              <li class="Pricing_feature">Priority support from instructors.</li>
              <li class="Pricing_feature">Course completion certificates.</li>
              <li class="Pricing_feature">Ad-free experience.</li>
              <li class="Pricing_feature">Access to exclusive Pro Plan community forums.</li>
              <li class="Pricing_feature">Early access to new courses and updates.</li>
            </ul>
          </div>
          <button class="Pricing_btn" type="button" popovertarget="signup">Get Started</button>
        </article>
      </div>
    </section>

    ${y()}
  `},contact:function(){return`
    <div class="Course_page_container">
      <h1 class="Left">Contact Us</h1>
      <p class="Right">
        Have a question about our courses, pricing or your account? Fill in the form below and our
        team will get back to you. You can also reach us by email, by phone or on social media.
      </p>
    </div>

    <section class="Contact">
      <form class="Contact_form" id="contact-form" action="#">
        <label class="Contact_label">
          First Name
          <input
            class="Contact_input"
            type="text"
            name="firstName"
            placeholder="Enter First Name"
            autocomplete="given-name"
            required
          />
        </label>
        <label class="Contact_label">
          Last Name
          <input
            class="Contact_input"
            type="text"
            name="lastName"
            placeholder="Enter Last Name"
            autocomplete="family-name"
            required
          />
        </label>
        <label class="Contact_label">
          Email
          <input
            class="Contact_input"
            type="email"
            name="email"
            placeholder="Enter your Email"
            autocomplete="email"
            required
          />
        </label>
        <label class="Contact_label">
          Phone
          <input
            class="Contact_input"
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            autocomplete="tel"
          />
        </label>
        <label class="Contact_label Contact_label_wide">
          Subject
          <input
            class="Contact_input"
            type="text"
            name="subject"
            placeholder="Enter your Subject"
            required
          />
        </label>
        <label class="Contact_label Contact_label_wide">
          Message
          <textarea
            class="Contact_input Contact_textarea"
            name="message"
            placeholder="Enter your Message here..."
            required
          ></textarea>
        </label>
        <button class="Contact_btn" type="submit">Send Your Message</button>
      </form>

      <div class="Contact_info">
        <a class="Contact_card" href="mailto:vala_ond@itstep.org">
          <span class="Contact_icon">
          <img src="./assets/icon/Icon6.svg" alt="">
          </span>
          vala_ond@itstep.org
        </a>
        <a class="Contact_card" href="tel:+420111222333">
          <span class="Contact_icon">
          <img src="./assets/icon/Icon7.svg" alt="">
          </span>
          +420111222333
        </a>
        <div class="Contact_card">
          <span class="Contact_icon">
            <img src="./assets/icon/Icon8.svg" alt="">
          </span>
          Opletalova 1418/23, 110 00 Praha 1-Nové Město
        </div>
        <div class="Contact_card">
          <div class="Contact_social">
            <a class="Contact_icon" href="https://facebook.com" target="_blank" rel="noopener">
              <img src="./assets/icon/Icon9.svg" alt="">
            </a>
            <a class="Contact_icon" href="https://instagram.com" target="_blank" rel="noopener">
              <img src="./assets/icon/instagram.png" alt="">
            </a>
            <a class="Contact_icon" href="https://linkedin.com" target="_blank" rel="noopener">
             <img src="./assets/icon/Icon10.svg" alt="">
            </a>
          </div>
          Social Profiles
        </div>
      </div>
    </section>
  `}},n=document.querySelector(`#app`);n.innerHTML=`
  
    <header class="Header">
        <!-- <div class="Top_banner">
          <p class="Top_banner_text">Free Courses 🌟 Sale Ends Soon, Get It Now</p>
          <img class="Top_banner_icon" src="./assets/icon/Icon.svg" alt="" />
        </div> -->
        <div class="Navbar">
          <a class="Navbar_conteiner_logo" href="./index.html">
            <img class="Navbar_conteiner_image" src="./assets/icon/shape-17.svg" alt="" />
          </a>
          <div class="Buttons_conteiner">
            <a class="Buttons_conteiner_button" href="./index.html">Home</a>
            <a class="Buttons_conteiner_button" href="./courses.html">Courses</a>
            <a class="Buttons_conteiner_button" href="./about.html">About Us</a>
            <a class="Buttons_conteiner_button" href="./pricing.html">Pricing</a>
            <a class="Buttons_conteiner_button" href="./contact.html">Contact</a>
          </div>
          <div class="Buttons_conteiner_2">
            <select class="Language_select" aria-label="Language">
              <option value="en">EN</option>
              <option value="uk">UA</option>
              <option value="cs">CZ</option>
            </select>
            <button class="Theme_btn" type="button" aria-label="Dark theme" aria-pressed="false">☾</button>
            <button class="Buttons_conteiner_text" popovertarget="signup">Sign Up</button>
            <button class="Buttons_conteiner_login" popovertarget="login">
              <span class="Button_login">Login</span>
            </button>
          </div>
          <button class="Burger" popovertarget="mobile-menu" aria-label="Menu">☰</button>
        </div>
      </header>
      <nav class="Mobile_menu" id="mobile-menu" popover>
        <button
          class="Mobile_menu_close"
          popovertarget="mobile-menu"
          popovertargetaction="hide"
          aria-label="Close"
        >
          ✕
        </button>
        <a class="Mobile_menu_link" href="./index.html">Home</a>
        <a class="Mobile_menu_link" href="./courses.html">Courses</a>
        <a class="Mobile_menu_link" href="./about.html">About Us</a>
        <a class="Mobile_menu_link" href="./pricing.html">Pricing</a>
        <a class="Mobile_menu_link" href="./contact.html">Contact</a>
        <button class="Mobile_menu_signup" popovertarget="signup">Sign Up</button>
      </nav>
  
  <main id="route-outlet"></main>
  
     <footer class="Footer" id="contact">
        <div class="Footer_container">
          <div class="Footer_sub_container">
            <div class="Footer_sub_container_logo">
              <a class="Footer_logo1" href="./index.html">
                <img src="./assets/icon/shape-17.svg" alt="" />
              </a>
            </div>
            <div class="Footer_sub_container_btn">
              <a class="Footer_contact" href="mailto:vala_ond@itstep.org">
                <img class="Footer_contact_icon" src="./assets/icon/Icon6.svg" alt="" />
                <span class="Footer_contact_text">vala_ond@itstep.org</span>
              </a>
            </div>
            <div class="Footer_sub_container_btn">
              <a class="Footer_contact" href="tel:+420111222333">
                <img class="Footer_contact_icon" src="./assets/icon/Icon7.svg" alt="" />
                <span class="Footer_contact_text">+420111222333</span>
              </a>
            </div>
            <div class="Footer_sub_container_btn">
              <a class="Footer_contact" href="#">
                <img class="Footer_contact_icon" src="./assets/icon/Icon8.svg" alt="" />
                <span class="Footer_contact_text"
                  >Opletalova 1418/23, 110 00<br />Praha 1-Nové Město</span
                >
              </a>
            </div>
          </div>
          <div class="Footer_map">
            <iframe
              class="Footer_map_frame"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2560.164048584855!2d14.42935181245951!3d50.08321537140541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470b94937363f49b%3A0x66749cf4dcb3e64c!2zT3BsZXRhbG92YSAxNDE4LzIzLCAxMTAgMDAgTm92w6kgTcSbc3RvLCDQp9C10YXRltGP!5e0!3m2!1suk!2sus!4v1795792102029!5m2!1suk!2sus"
              width="500"
              height="350"
              style="border: 0"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
            >
            </iframe>
          </div>
          <div class="Footer_sub_container_info">
            <div class="Footer_container_home">
              <h2 class="Footer_container_home1">Home</h2>
              <div class="Footer_container_home_btn">
                <a class="Footer_container_home_btn_text" href="./index.html#about">Benefits</a>
                <a class="Footer_container_home_btn_text" href="./courses.html">Our Courses</a>
                <a class="Footer_container_home_btn_text" href="./index.html#testimonials"
                  >Our Testimonials</a
                >
                <a class="Footer_container_home_btn_text" href="./index.html#faq">Our FAQ</a>
              </div>
            </div>
            <div class="Footer_container_home">
              <h2 class="Footer_container_home1">About Us</h2>
              <div class="Footer_container_home_btn">
                <a class="Footer_container_home_btn_text" href="./about.html">Company</a>
                <a class="Footer_container_home_btn_text" href="./about.html#achievements">Achievements</a>
                <a class="Footer_container_home_btn_text" href="./about.html#goals">Our Goals</a>
              </div>
            </div>
            <div class="Footer_container_home">
              <h2 class="Footer_container_home1">Social Profiles</h2>
              <div class="Footer_container_home_btn_icon">
                <a
                  class="Footer_container_home_btn_image"
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener"
                >
                  <img src="./assets/icon/Icon9.svg" alt="" />
                </a>
                <a
                  class="Footer_container_home_btn_image"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener"
                >
                  <img src="./assets/icon/instagram.png" alt="" />
                </a>
                <a
                  class="Footer_container_home_btn_image"
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener"
                >
                  <img src="./assets/icon/Icon10.svg" alt="" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="Footer_line">
          <img src="./assets/icon/LineFooter.png" alt="" />
        </div>
        <h3>© 2023 Skillbridge. All rights reserved.</h3>
      </footer>
    
  
    <div class="Popover" id="signup" popover>
        <form class="Popover_form" action="#">
          <button
            class="Popover_close"
            type="button"
            popovertarget="signup"
            popovertargetaction="hide"
          >
            ✕
          </button>
          <h2 class="Popover_title">Sign Up</h2>
          <label class="Popover_label">
            Name
            <input class="Popover_input" type="text" name="name" placeholder="Your name" required />
          </label>
          <label class="Popover_label">
            Email
            <input
              class="Popover_input"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label class="Popover_label">
            Password
            <input
              class="Popover_input"
              type="password"
              name="password"
              minlength="8"
              placeholder="Min. 8 characters"
              required
            />
          </label>
          <button class="Popover_submit" type="submit">Create Account</button>
          <p class="Popover_text">
            Already have an account?
            <button class="Popover_link" type="button" popovertarget="login">Login</button>
          </p>
        </form>
      </div>
      <div class="Popover" id="login" popover>
        <form class="Popover_form" action="#">
          <button
            class="Popover_close"
            type="button"
            popovertarget="login"
            popovertargetaction="hide"
          >
            ✕
          </button>
          <h2 class="Popover_title">Login</h2>
          <label class="Popover_label">
            Email
            <input
              class="Popover_input"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label class="Popover_label">
            Password
            <input
              class="Popover_input"
              type="password"
              name="password"
              placeholder="Your password"
              required
            />
          </label>
          <button class="Popover_submit" type="submit">Login</button>
          <p class="Popover_text">
            Don't have an account?
            <button class="Popover_link" type="button" popovertarget="signup">Sign Up</button>
          </p>
        </form>
      </div>
    
`,function(e){let t=document.querySelector(`#route-outlet`);if(!t)throw Error(`Елемент #route-outlet не знайдено`);t.innerHTML=e}((0,t[n.dataset.page])()),function(){let e=document.querySelector(`.Language_select`),t=localStorage.getItem(nn),n=rn.includes(t)?t:`en`;G.init({lng:n,fallbackLng:`en`,keySeparator:!1,nsSeparator:!1,initAsync:!1,resources:{en:{translation:{}},uk:{translation:en},cs:{translation:tn}}}),e.value=n,ln(n),e.addEventListener(`change`,async()=>{await G.changeLanguage(e.value),localStorage.setItem(nn,e.value),ln(e.value)})}(),function(){let e=function(){let e=localStorage.getItem(tr);return e===`light`||e===`dark`?e:window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}();nr(e),document.querySelector(`.Theme_btn`).addEventListener(`click`,()=>{e=e===`dark`?`light`:`dark`,localStorage.setItem(tr,e),nr(e)})}(),document.querySelectorAll(`form`).forEach(function(e){let t=[...e.querySelectorAll(`input, textarea`)];e.noValidate=!0,e.addEventListener(`submit`,n=>{n.preventDefault(),sr(e,``);let r=t.filter(e=>!or(e));r.length>0?r[0].focus():(e.reset(),sr(e,`Thank you! The form is filled in correctly.`))}),e.addEventListener(`input`,e=>{e.target.getAttribute(`aria-invalid`)===`true`&&or(e.target)})}),function(){let e=document.querySelector(`#currency`);if(!e)return;let t=document.querySelector(`.Pricing_status`);document.querySelectorAll(`.Pricing_tab`).forEach(e=>{e.addEventListener(`click`,()=>function(e){Y=e.dataset.period,document.querySelectorAll(`.Pricing_tab`).forEach(t=>{t.classList.toggle(`Pricing_tab_active`,t===e)}),er()}(e))}),e.addEventListener(`change`,()=>Q(e,t));let n=localStorage.getItem(un);n&&n!==`USD`&&(e.value=n,Q(e,t))}();