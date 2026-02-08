const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_single_msg.php', (req, res) => {
    ok(res, { endpoint: 'get_single_msg.php', method: req.method, query: req.query, body: req.body });
  });
};
