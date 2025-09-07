import 'kleur/colors';
import { h as decodeKey } from './chunks/astro/server_CWZ_xRy1.mjs';
import 'clsx';
import 'cookie';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_DO_Ns5WE.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///Users/sousheel/code/web/market/","cacheDir":"file:///Users/sousheel/code/web/market/node_modules/.astro/","outDir":"file:///Users/sousheel/code/web/market/dist/","srcDir":"file:///Users/sousheel/code/web/market/src/","publicDir":"file:///Users/sousheel/code/web/market/public/","buildClientDir":"file:///Users/sousheel/code/web/market/dist/client/","buildServerDir":"file:///Users/sousheel/code/web/market/dist/server/","adapterName":"@astrojs/node","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"about/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/?$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"products/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/products","isIndex":false,"type":"page","pattern":"^\\/products\\/?$","segments":[[{"content":"products","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/products.astro","pathname":"/products","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"purchase/checkout/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/purchase/checkout","isIndex":false,"type":"page","pattern":"^\\/purchase\\/checkout\\/?$","segments":[[{"content":"purchase","dynamic":false,"spread":false}],[{"content":"checkout","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/purchase/checkout.astro","pathname":"/purchase/checkout","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"purchase/checkout-return/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/purchase/checkout-return","isIndex":false,"type":"page","pattern":"^\\/purchase\\/checkout-return\\/?$","segments":[[{"content":"purchase","dynamic":false,"spread":false}],[{"content":"checkout-return","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/purchase/checkout-return.astro","pathname":"/purchase/checkout-return","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/Users/sousheel/code/web/market/src/pages/products/[productpage].astro",{"propagation":"none","containsHead":true}],["/Users/sousheel/code/web/market/src/pages/products.astro",{"propagation":"none","containsHead":true}],["/Users/sousheel/code/web/market/src/pages/about.astro",{"propagation":"none","containsHead":true}],["/Users/sousheel/code/web/market/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000noop-actions":"_noop-actions.mjs","\u0000@astro-page:src/pages/about@_@astro":"pages/about.astro.mjs","\u0000@astro-page:src/pages/products/[productpage]@_@astro":"pages/products/_productpage_.astro.mjs","\u0000@astro-page:src/pages/products@_@astro":"pages/products.astro.mjs","\u0000@astro-page:src/pages/purchase/checkout@_@astro":"pages/purchase/checkout.astro.mjs","\u0000@astro-page:src/pages/purchase/checkout-return@_@astro":"pages/purchase/checkout-return.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_iFd4Rrkk.mjs","/Users/sousheel/code/web/market/node_modules/unstorage/drivers/fs-lite.mjs":"chunks/fs-lite_COtHaKzy.mjs","/Users/sousheel/code/web/market/src/pages/purchase/checkout.astro?astro&type=script&index=0&lang.ts":"_astro/checkout.astro_astro_type_script_index_0_lang.r-ajuLBF.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/Users/sousheel/code/web/market/src/pages/purchase/checkout.astro?astro&type=script&index=0&lang.ts","var f=\"basil\",E=function(e){return e===3?\"v3\":e},S=\"https://js.stripe.com\",w=\"\".concat(S,\"/\").concat(f,\"/stripe.js\"),j=/^https:\\/\\/js\\.stripe\\.com\\/v3\\/?(\\?.*)?$/,L=/^https:\\/\\/js\\.stripe\\.com\\/(v3|[a-z]+)\\/stripe\\.js(\\?.*)?$/;var g=function(e){return j.test(e)||L.test(e)},P=function(){for(var e=document.querySelectorAll('script[src^=\"'.concat(S,'\"]')),r=0;r<e.length;r++){var n=e[r];if(g(n.src))return n}return null},p=function(e){var r=\"\",n=document.createElement(\"script\");n.src=\"\".concat(w).concat(r);var t=document.head||document.body;if(!t)throw new Error(\"Expected document.body not to be null. Stripe.js requires a <body> element.\");return t.appendChild(n),n},R=function(e,r){!e||!e._registerWrapper||e._registerWrapper({name:\"stripe-js\",version:\"7.2.0\",startTime:r})},a=null,u=null,l=null,y=function(e){return function(r){e(new Error(\"Failed to load Stripe.js\",{cause:r}))}},T=function(e,r){return function(){window.Stripe?e(window.Stripe):r(new Error(\"Stripe.js not available\"))}},b=function(e){return a!==null?a:(a=new Promise(function(r,n){if(typeof window>\"u\"||typeof document>\"u\"){r(null);return}if(window.Stripe){r(window.Stripe);return}try{var t=P();if(!(t&&e)){if(!t)t=p(e);else if(t&&l!==null&&u!==null){var o;t.removeEventListener(\"load\",l),t.removeEventListener(\"error\",u),(o=t.parentNode)===null||o===void 0||o.removeChild(t),t=p(e)}}l=T(r,n),u=y(n),t.addEventListener(\"load\",l),t.addEventListener(\"error\",u)}catch(c){n(c);return}}),a.catch(function(r){return a=null,Promise.reject(r)}))},I=function(e,r,n){if(e===null)return null;var t=r[0],o=t.match(/^pk_test/),c=E(e.version),d=f;o&&c!==d&&console.warn(\"Stripe.js@\".concat(c,\" was loaded on the page, but @stripe/stripe-js@\").concat(\"7.2.0\",\" expected Stripe.js@\").concat(d,\". This may result in unexpected behavior. For more information, see https://docs.stripe.com/sdks/stripejs-versioning\"));var v=e.apply(void 0,r);return R(v,n),v},s,m=!1,h=function(){return s||(s=b(null).catch(function(e){return s=null,Promise.reject(e)}),s)};Promise.resolve().then(function(){return h()}).catch(function(i){m||console.warn(i)});var x=function(){for(var e=arguments.length,r=new Array(e),n=0;n<e;n++)r[n]=arguments[n];m=!0;var t=Date.now();return h().then(function(o){return I(o,r,t)})};const U=document.querySelector(\"#checkout\"),{clientSecret:_,stripeKey:C}=U.dataset,V=await x(C),k=await V.initEmbeddedCheckout({fetchClientSecret:()=>Promise.resolve(_)});k.mount(\"#checkout\");"]],"assets":["/_astro/about.D92Rsclk.css","/favicon.svg","/about/index.html","/products/index.html","/purchase/checkout/index.html","/purchase/checkout-return/index.html","/index.html"],"buildFormat":"directory","checkOrigin":true,"serverIslandNameMap":[],"key":"bJBHu7Ymscvmvc6PrnZYvZMzPfUMvfMmJkUDpLwOxZg=","sessionConfig":{"driver":"fs-lite","options":{"base":"/Users/sousheel/code/web/market/node_modules/.astro/sessions"}}});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = () => import('./chunks/fs-lite_COtHaKzy.mjs');

export { manifest };
