const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'license/checkLicenseExpiry_inDB.php', (req, res) => {
    ok(res, { endpoint: 'license/checkLicenseExpiry_inDB.php', method: req.method, query: req.query, body: req.body });
  });
};
