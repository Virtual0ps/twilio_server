const { registerAbsolute, ok, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'twilioid/TwilioCall_help/help.php', (req, res) => {
    html(res, 'twilioid/TwilioCall_help/help.php', JSON.stringify({ method: req.method, query: req.query, body: req.body }, null, 2));
  });
};
