const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'license/check_test_code_license.php', (req, res) => {
    ok(res, { endpoint: 'license/check_test_code_license.php', method: req.method, query: req.query, body: req.body });
  });
};
