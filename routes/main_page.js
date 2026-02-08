const { registerAbsolute, ok, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'main-page', (req, res) => {
    html(res, 'main-page', JSON.stringify({ method: req.method, query: req.query, body: req.body }, null, 2));
  });
  registerAbsolute(app, 'main-page/', (req, res) => {
    html(res, 'main-page', JSON.stringify({ method: req.method, query: req.query, body: req.body }, null, 2));
  });
};
