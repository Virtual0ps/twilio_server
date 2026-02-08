const { registerAbsolute, ok, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'api/feedback-handler', (req, res) => {
    ok(res, { endpoint: 'api/feedback-handler', method: req.method, query: req.query, body: req.body });
  });
};
