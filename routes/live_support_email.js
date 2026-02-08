const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'live_support_email.php', (req, res) => {
    ok(res, { endpoint: 'live_support_email.php', method: req.method, query: req.query, body: req.body });
  });
};
