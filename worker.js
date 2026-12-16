// Workers version: the files in public/ are served as they are, and this
// script answers /api/... using the same handlers as the Pages version.
import * as content from "./functions/api/content.js";
import * as unlock from "./functions/api/unlock.js";
import * as adminMw from "./functions/api/admin/_middleware.js";
import * as adminMe from "./functions/api/admin/me.js";
import * as adminContent from "./functions/api/admin/content.js";
import * as adminCodes from "./functions/api/admin/codes.js";
import * as adminLogin from "./functions/api/admin/login.js";
import * as adminLogout from "./functions/api/admin/logout.js";
import * as adminAi from "./functions/api/admin/ai.js";

const routes = {
  "/api/content": content,
  "/api/unlock": unlock,
  "/api/admin/me": adminMe,
  "/api/admin/content": adminContent,
  "/api/admin/codes": adminCodes,
  "/api/admin/login": adminLogin,
  "/api/admin/logout": adminLogout,
  "/api/admin/ai": adminAi,
};
const cap = m => m.charAt(0) + m.slice(1).toLowerCase();

function handlerFor(mod, method) {
  return mod["onRequest" + cap(method)] || mod.onRequest || null;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const mod = routes[path];
    if (!mod) {
      if (path.startsWith("/api/")) return new Response("Not found", { status: 404 });
      return env.ASSETS.fetch(request);
    }
    const fn = handlerFor(mod, request.method);
    if (!fn) return new Response("Method not allowed", { status: 405 });
    const base = { request, env, params: {}, data: {}, waitUntil: p => ctx.waitUntil(p) };
    const run = () => fn(Object.assign({}, base, { next: () => new Response("Not found", { status: 404 }) }));
    if (path.startsWith("/api/admin/")) {
      return adminMw.onRequest(Object.assign({}, base, { next: run }));
    }
    return run();
  },
};
