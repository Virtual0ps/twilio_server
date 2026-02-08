const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'salesforce_oauth.php', (req, res) => {
    ok(res, { endpoint: 'salesforce_oauth.php', method: req.method, query: req.query, body: req.body });
  });
};
