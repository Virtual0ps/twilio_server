const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_stripe_license.php', (req, res) => {
    ok(res, { endpoint: 'get_stripe_license.php', method: req.method, query: req.query, body: req.body });
  });
};
