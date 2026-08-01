const http = require('http');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = __dirname;
const DEFAULT_DB = path.join(__dirname, 'db.json');
const PORT = Number(process.env.PORT) || 3000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
};

function dbPath() {
  return process.env.DB_FILE || DEFAULT_DB;
}

function loadDB() {
  try {
    return JSON.parse(fs.readFileSync(dbPath(), 'utf8'));
  } catch (e) {
    return {};
  }
}

function saveDB(db) {
  fs.writeFileSync(dbPath(), JSON.stringify(db, null, 2));
}

function sendJSON(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(function (req, res) {
  const url = req.url.split('?')[0];

  if (url === '/api/data' && req.method === 'GET') {
    sendJSON(res, 200, loadDB());
    return;
  }

  const m = url.match(/^\/api\/data\/(.+)$/);
  if (m) {
    const key = decodeURIComponent(m[1]);
    if (req.method === 'GET') {
      const db = loadDB();
      if (!(key in db)) { sendJSON(res, 404, { error: 'not found' }); return; }
      sendJSON(res, 200, { key: key, value: db[key] });
      return;
    }
    if (req.method === 'PUT' || req.method === 'POST') {
      let body = '';
      req.on('data', function (c) { body += c; });
      req.on('end', function () {
        try {
          const parsed = JSON.parse(body || '{}');
          const db = loadDB();
          db[key] = parsed.value;
          saveDB(db);
          sendJSON(res, 200, { ok: true });
        } catch (e) {
          sendJSON(res, 400, { error: 'bad request' });
        }
      });
      return;
    }
    if (req.method === 'DELETE') {
      const db = loadDB();
      delete db[key];
      saveDB(db);
      sendJSON(res, 200, { ok: true });
      return;
    }
    sendJSON(res, 405, { error: 'method not allowed' });
    return;
  }

  if (url === '/api' || url === '/api/') {
    sendJSON(res, 200, { name: 'parking-sync', ok: true });
    return;
  }

  let filePath = path.normalize(path.join(PUBLIC_DIR, url === '/' ? 'index.html' : decodeURIComponent(url)));
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) {
    sendJSON(res, 403, { error: 'forbidden' });
    return;
  }
  fs.readFile(filePath, function (err, data) {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

if (require.main === module) {
  server.listen(PORT, function () {
    console.log('Parking system running at http://localhost:' + PORT);
    console.log('Open from other devices on your network using this machine IP, port ' + PORT);
  });
}

module.exports = { server, loadDB, saveDB, dbPath, PORT };
