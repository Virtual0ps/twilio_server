const { registerAbsolute, ok, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'billing', (req, res) => {
    html(res, 'billing', JSON.stringify({ method: req.method, query: req.query, body: req.body }, null, 2));
  });
};
