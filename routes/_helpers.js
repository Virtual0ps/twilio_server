const BASE_PATHS = [
  '/twilioid/twilio_call_ext_server',
  '/twilio_call_ext_server',
];

function registerPhpEndpoint(app, relativePath, handler) {
  for (const base of BASE_PATHS) {
    const fullPath = `${base}/${relativePath}`.replace(/\/+/g, '/');
    app.all(fullPath, handler);
  }
}

function registerAbsolute(app, absolutePath, handler) {
  const fullPath = `/${absolutePath}`.replace(/\/+/g, '/');
  app.all(fullPath, handler);
}

function ok(res, payload = {}) {
  res.json({ ok: true, ...payload });
}

function html(res, title, body) {
  res.set('content-type', 'text/html; charset=utf-8');
  res.send(`<!doctype html><html><head><meta charset="utf-8" />` +
    `<title>${title}</title></head><body>` +
    `<h1>${title}</h1><pre>${body || ''}</pre></body></html>`);
}

module.exports = { registerPhpEndpoint, registerAbsolute, ok, html };
