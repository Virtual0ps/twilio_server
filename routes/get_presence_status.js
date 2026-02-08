const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_presence_status.php', (req, res) => {
    ok(res, { endpoint: 'get_presence_status.php', method: req.method, query: req.query, body: req.body });
  });
};
