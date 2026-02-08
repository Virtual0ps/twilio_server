const { registerAbsolute, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'dialer/', (req, res) => {
    html(res, 'dialer', JSON.stringify({ method: req.method, query: req.query, body: req.body }, null, 2));
  });
  registerAbsolute(app, 'dialer', (req, res) => {
    html(res, 'dialer', JSON.stringify({ method: req.method, query: req.query, body: req.body }, null, 2));
  });
};
