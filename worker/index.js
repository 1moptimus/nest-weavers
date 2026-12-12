// Worker entry. Static files in `dist` are served by Workers Static Assets before this runs;
// only /api/* (see `run_worker_first` in wrangler.jsonc) reaches here.
// The handlers keep the Pages Functions signature, so they are called with { request, env }.
import { onRequest as auth } from '../functions/api/auth.js';
import { onRequest as callback } from '../functions/api/callback.js';

const routes = {
  '/api/auth': auth,
  '/api/callback': callback,
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const handler = routes[pathname.replace(/\/$/, '')];
    if (handler) return handler({ request, env });
    return env.ASSETS.fetch(request);
  },
};
