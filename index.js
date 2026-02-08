const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

const routesDir = path.join(__dirname, 'routes');
for (const file of fs.readdirSync(routesDir)) {
  if (!file.endsWith('.js')) continue;
  if (file === '_helpers.js') continue;
  const register = require(path.join(routesDir, file));
  if (typeof register === 'function') {
    register(app);
  }
}

app.get('/', (req, res) => {
  res.json({ ok: true, service: 'twilioext dev server', routes: 'see server/routes' });
});

app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'not_found', path: req.path });
});

app.listen(PORT, () => {
  console.log(`Dev server listening on http://localhost:${PORT}`);
});
