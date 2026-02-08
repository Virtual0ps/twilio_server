const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'podio_access_token.php', (req, res) => {
    ok(res, { endpoint: 'podio_access_token.php', method: req.method, query: req.query, body: req.body });
  });
};
