const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'record_set.php', (req, res) => {
    ok(res, { endpoint: 'record_set.php', method: req.method, query: req.query, body: req.body });
  });
};
