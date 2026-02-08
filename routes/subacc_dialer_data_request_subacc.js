const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'subacc_dialer/data_request_subacc.php', (req, res) => {
    ok(res, { endpoint: 'subacc_dialer/data_request_subacc.php', method: req.method, query: req.query, body: req.body });
  });
};
