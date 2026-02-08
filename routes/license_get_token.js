const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'license/get_token.php', (req, res) => {
    ok(res, { endpoint: 'license/get_token.php', method: req.method, query: req.query, body: req.body });
  });
};
