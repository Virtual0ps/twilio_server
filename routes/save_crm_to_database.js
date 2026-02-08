const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'save_crm_to_database.php', (req, res) => {
    ok(res, { endpoint: 'save_crm_to_database.php', method: req.method, query: req.query, body: req.body });
  });
};
