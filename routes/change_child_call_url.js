const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'change_child_call_url.php', (req, res) => {
    ok(res, { endpoint: 'change_child_call_url.php', method: req.method, query: req.query, body: req.body });
  });
};
