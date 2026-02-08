const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'dynamic_crm_api.php', (req, res) => {
    ok(res, { endpoint: 'dynamic_crm_api.php', method: req.method, query: req.query, body: req.body });
  });
};
