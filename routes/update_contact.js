const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'update_contact.php', (req, res) => {
    ok(res, { endpoint: 'update_contact.php', method: req.method, query: req.query, body: req.body });
  });
};
