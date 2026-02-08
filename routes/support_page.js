const { registerAbsolute, ok, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'support', (req, res) => {
    html(res, 'support', JSON.stringify({ method: req.method, query: req.query, body: req.body }, null, 2));
  });
};
