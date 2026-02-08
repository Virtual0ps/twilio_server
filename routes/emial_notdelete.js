const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'emial_notdelete.php', (req, res) => {
    ok(res, { endpoint: 'emial_notdelete.php', method: req.method, query: req.query, body: req.body });
  });
};
