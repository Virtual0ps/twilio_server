const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'freshsales_write_crm_notes.php', (req, res) => {
    ok(res, { endpoint: 'freshsales_write_crm_notes.php', method: req.method, query: req.query, body: req.body });
  });
};
