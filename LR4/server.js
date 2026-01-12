const http = require('http');
const url = require('url');

const {
  getAll,
  getById,
  create,
  update,
  remove
} = require('./stocksRepository');

const HOST = 'localhost';
const PORT = 8000;

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET,POST,PATCH,DELETE,OPTIONS'
  );
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Access-Control-Request-Headers, Access-Control-Request-Method'
  );
}

function sendJson(res, statusCode, data) {
  setCors(res);
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        const json = JSON.parse(body);
        resolve(json);
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const handler = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const { pathname, query } = parsedUrl;
  const method = req.method || 'GET';

  if (pathname && pathname.startsWith('/stocks') && method === 'OPTIONS') {
    setCors(res);
    res.writeHead(200);
    res.end();
    return;
  }

  if (pathname === '/stocks' && method === 'GET') {
    const stocks = getAll(query);
    sendJson(res, 200, stocks);
    return;
  }

  if (pathname === '/stocks' && method === 'POST') {
    try {
      const body = await parseBody(req);
      if (!body.title) {
        sendJson(res, 400, { error: 'Поле title обязательно' });
        return;
      }
      const stock = create(body);
      sendJson(res, 201, stock);
    } catch {
      sendJson(res, 400, { error: 'Некорректный JSON в теле запроса' });
    }
    return;
  }

  if (pathname && pathname.startsWith('/stocks/')) {
    const idPart = pathname.replace('/stocks/', '');
    const id = Number(idPart);
    if (!Number.isInteger(id) || id <= 0) {
      sendJson(res, 400, { error: 'Некорректный идентификатор' });
      return;
    }

    if (method === 'GET') {
      const stock = getById(id);
      if (!stock) {
        sendJson(res, 404, { error: 'Запись не найдена' });
        return;
      }
      sendJson(res, 200, stock);
      return;
    }

    if (method === 'PATCH') {
      try {
        const body = await parseBody(req);
        const updated = update(id, body);
        if (!updated) {
          sendJson(res, 404, { error: 'Запись не найдена' });
          return;
        }
        sendJson(res, 200, updated);
      } catch {
        sendJson(res, 400, { error: 'Некорректный JSON в теле запроса' });
      }
      return;
    }

    if (method === 'DELETE') {
      const ok = remove(id);
      if (!ok) {
        sendJson(res, 404, { error: 'Запись не найдена' });
        return;
      }
      sendJson(res, 204, {});
      return;
    }
  }

  sendJson(res, 404, { error: 'Маршрут не найден' });
};

const server = http.createServer((req, res) => {
  handler(req, res).catch((err) => {
    console.error('Unexpected error:', err);
    sendJson(res, 500, { error: 'Внутренняя ошибка сервера' });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Сервер запущен по адресу http://${HOST}:${PORT}`);
});
