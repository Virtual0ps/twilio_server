const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'user_actions.php', (req, res) => {
    ok(res, { endpoint: 'user_actions.php', method: req.method, query: req.query, body: req.body });
  });
};
