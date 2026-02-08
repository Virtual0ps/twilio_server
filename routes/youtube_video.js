const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'youtube_video.php', (req, res) => {
    ok(res, { endpoint: 'youtube_video.php', method: req.method, query: req.query, body: req.body });
  });
};
