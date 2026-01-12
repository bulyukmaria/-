const BASE_URL = 'http://localhost:8000';

async function handleJson(res) {
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  return { data, status: res.status };
}

export async function getStocks(params) {
  let url = `${BASE_URL}/stocks`;
  if (params && params.q) {
    const encoded = encodeURIComponent(params.q);
    url += `?q=${encoded}`;
  }
  const res = await fetch(url);
  return handleJson(res);
}

export async function getStockById(id) {
  const res = await fetch(`${BASE_URL}/stocks/${id}`);
  return handleJson(res);
}

export async function createStock(payload) {
  const res = await fetch(`${BASE_URL}/stocks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handleJson(res);
}

export async function updateStock(id, payload) {
  const res = await fetch(`${BASE_URL}/stocks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handleJson(res);
}

export async function deleteStock(id) {
  const res = await fetch(`${BASE_URL}/stocks/${id}`, {
    method: 'DELETE'
  });
  return handleJson(res);
}

