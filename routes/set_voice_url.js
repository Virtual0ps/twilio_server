const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'set_voice_url.php', (req, res) => {
    ok(res, { endpoint: 'set_voice_url.php', method: req.method, query: req.query, body: req.body });
  });
};
