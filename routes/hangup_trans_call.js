const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'hangup_trans_call.php', (req, res) => {
    ok(res, { endpoint: 'hangup_trans_call.php', method: req.method, query: req.query, body: req.body });
  });
};
