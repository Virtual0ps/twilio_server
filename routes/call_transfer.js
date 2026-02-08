const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'call_transfer.php', (req, res) => {
    ok(res, { endpoint: 'call_transfer.php', method: req.method, query: req.query, body: req.body });
  });
};
