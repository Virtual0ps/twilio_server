const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'privacy_policy.php', (req, res) => {
    ok(res, { endpoint: 'privacy_policy.php', method: req.method, query: req.query, body: req.body });
  });
};
