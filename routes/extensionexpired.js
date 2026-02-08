const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'extensionexpired.php', (req, res) => {
    ok(res, { endpoint: 'extensionexpired.php', method: req.method, query: req.query, body: req.body });
  });
};
