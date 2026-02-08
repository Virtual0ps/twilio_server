const { registerAbsolute, ok, html } = require('./_helpers');

module.exports = function register(app) {
  registerAbsolute(app, 'twilio_call_ext_server/payment/', (req, res) => {
    html(res, 'payment', JSON.stringify({ method: req.method, query: req.query }, null, 2));
  });
};
