const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'license/show_agent_settings.php', (req, res) => {
    ok(res, { endpoint: 'license/show_agent_settings.php', method: req.method, query: req.query, body: req.body });
  });
};
