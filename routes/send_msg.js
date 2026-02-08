const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'send_msg.php', (req, res) => {
    ok(res, { endpoint: 'send_msg.php', method: req.method, query: req.query, body: req.body });
  });
};
