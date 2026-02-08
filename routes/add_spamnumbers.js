const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'add_spamnumbers.php', (req, res) => {
    ok(res, { endpoint: 'add_spamnumbers.php', method: req.method, query: req.query, body: req.body });
  });
};
