const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_available_twilio_numbers.php', (req, res) => {
    ok(res, { endpoint: 'get_available_twilio_numbers.php', method: req.method, query: req.query, body: req.body });
  });
};
