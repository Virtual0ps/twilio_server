const { registerAbsolute, ok, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'dialer/for_chrome.php', (req, res) => {
    html(res, 'dialer/for_chrome.php', `token=${req.query.token || ''}`);
  });
};
