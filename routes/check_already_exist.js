const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'check_already_exist.php', (req, res) => {
    ok(res, { endpoint: 'check_already_exist.php', method: req.method, query: req.query, body: req.body });
  });
};
