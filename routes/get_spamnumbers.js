const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_spamnumbers.php', (req, res) => {
    ok(res, { endpoint: 'get_spamnumbers.php', method: req.method, query: req.query, body: req.body });
  });
};
