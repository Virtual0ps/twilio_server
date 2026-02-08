const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_call_log.php', (req, res) => {
    ok(res, { endpoint: 'get_call_log.php', method: req.method, query: req.query, body: req.body });
  });
};
