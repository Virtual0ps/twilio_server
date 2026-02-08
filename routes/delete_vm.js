const { registerPhpEndpoint, ok } = require('./_helpers');

module.exports = function register(app) {
  registerPhpEndpoint(app, 'delete_vm.php', (req, res) => {
    ok(res, { endpoint: 'delete_vm.php', method: req.method, query: req.query, body: req.body });
  });
};
