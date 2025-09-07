import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_BAVAGem2.mjs';
import { manifest } from './manifest_iFd4Rrkk.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/about.astro.mjs');
const _page1 = () => import('./pages/products/_productpage_.astro.mjs');
const _page2 = () => import('./pages/products.astro.mjs');
const _page3 = () => import('./pages/purchase/checkout.astro.mjs');
const _page4 = () => import('./pages/purchase/checkout-return.astro.mjs');
const _page5 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["src/pages/about.astro", _page0],
    ["src/pages/products/[productpage].astro", _page1],
    ["src/pages/products.astro", _page2],
    ["src/pages/purchase/checkout.astro", _page3],
    ["src/pages/purchase/checkout-return.astro", _page4],
    ["src/pages/index.astro", _page5]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./_noop-actions.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "mode": "standalone",
    "client": "file:///Users/sousheel/code/web/market/dist/client/",
    "server": "file:///Users/sousheel/code/web/market/dist/server/",
    "host": false,
    "port": 4321,
    "assets": "_astro"
};
const _exports = createExports(_manifest, _args);
const handler = _exports['handler'];
const startServer = _exports['startServer'];
const options = _exports['options'];
const _start = 'start';
if (_start in serverEntrypointModule) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { handler, options, pageMap, startServer };
