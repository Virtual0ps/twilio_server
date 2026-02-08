const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_access_token.php', (req, res) => {
    ok(res, { endpoint: 'get_access_token.php', method: req.method, query: req.query, body: req.body });
  });
};
