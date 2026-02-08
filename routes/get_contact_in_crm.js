const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_contact_in_crm.php', (req, res) => {
    ok(res, { endpoint: 'get_contact_in_crm.php', method: req.method, query: req.query, body: req.body });
  });
};
