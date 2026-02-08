const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'remove_spamnumbers.php', (req, res) => {
    ok(res, { endpoint: 'remove_spamnumbers.php', method: req.method, query: req.query, body: req.body });
  });
};
