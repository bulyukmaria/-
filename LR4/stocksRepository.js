const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'stocks.json');

function readAll() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }

  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(stocks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(stocks, null, 2), 'utf-8');
}

function getNextId(stocks) {
  if (!stocks.length) return 1;
  return Math.max(...stocks.map((s) => s.id || 0)) + 1;
}

function filterStocks(stocks, query) {
  let result = stocks;

  if (query.q) {
    const q = String(query.q).toLowerCase();
    result = result.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        (s.description && s.description.toLowerCase().includes(q))
    );
  }

  if (query.category) {
    const category = String(query.category).toLowerCase();
    result = result.filter(
      (s) => s.category && s.category.toLowerCase() === category
    );
  }

  if (query.minPrice) {
    const min = Number(query.minPrice);
    if (!Number.isNaN(min)) {
      result = result.filter((s) => typeof s.price === 'number' && s.price >= min);
    }
  }

  if (query.maxPrice) {
    const max = Number(query.maxPrice);
    if (!Number.isNaN(max)) {
      result = result.filter((s) => typeof s.price === 'number' && s.price <= max);
    }
  }

  return result;
}

function getAll(query = {}) {
  const stocks = readAll();
  return filterStocks(stocks, query);
}

function getById(id) {
  const stocks = readAll();
  return stocks.find((s) => s.id === id) || null;
}

function create(data) {
  const stocks = readAll();
  const id = getNextId(stocks);

  const stock = {
    id,
    title: String(data.title || '').trim(),
    description: String(data.description || '').trim(),
    category: data.category ? String(data.category).trim() : null,
    price: data.price != null ? Number(data.price) : null
  };

  stocks.push(stock);
  writeAll(stocks);
  return stock;
}

function update(id, data) {
  const stocks = readAll();
  const index = stocks.findIndex((s) => s.id === id);
  if (index === -1) return null;

  const existing = stocks[index];

  const updated = {
    ...existing,
    ...(data.title !== undefined ? { title: String(data.title).trim() } : {}),
    ...(data.description !== undefined
      ? { description: String(data.description).trim() }
      : {}),
    ...(data.category !== undefined
      ? { category: data.category ? String(data.category).trim() : null }
      : {}),
    ...(data.price !== undefined
      ? { price: data.price != null ? Number(data.price) : null }
      : {})
  };

  stocks[index] = updated;
  writeAll(stocks);
  return updated;
}

function remove(id) {
  const stocks = readAll();
  const index = stocks.findIndex((s) => s.id === id);
  if (index === -1) return false;

  stocks.splice(index, 1);
  writeAll(stocks);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};

