const { registerAbsolute, ok, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'feedback', (req, res) => {
    html(res, 'feedback', JSON.stringify({ method: req.method, query: req.query, body: req.body }, null, 2));
  });
};
