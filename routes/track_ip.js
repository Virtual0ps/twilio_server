const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'track_ip.php', (req, res) => {
    ok(res, { endpoint: 'track_ip.php', method: req.method, query: req.query, body: req.body });
  });
};
