const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'get_latest_voice_mail_record.php', (req, res) => {
    ok(res, { endpoint: 'get_latest_voice_mail_record.php', method: req.method, query: req.query, body: req.body });
  });
};
