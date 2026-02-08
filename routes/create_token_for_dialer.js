const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'create_token_for_dialer.php', (req, res) => {
    ok(res, { endpoint: 'create_token_for_dialer.php', method: req.method, query: req.query, body: req.body });
  });
};
