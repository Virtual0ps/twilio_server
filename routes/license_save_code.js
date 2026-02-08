const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'license/save_code.php', (req, res) => {
    ok(res, { endpoint: 'license/save_code.php', method: req.method, query: req.query, body: req.body });
  });
};
