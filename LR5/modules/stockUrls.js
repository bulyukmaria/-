class StockUrls {
  constructor() {
    this.baseUrl = 'http://localhost:8000';
  }

  getStocks(params) {
    let url = `${this.baseUrl}/stocks`;
    if (params && params.q) {
      const encoded = encodeURIComponent(params.q);
      url += `?q=${encoded}`;
    }
    return url;
  }

  getStockById(id) {
    return `${this.baseUrl}/stocks/${id}`;
  }

  createStock() {
    return `${this.baseUrl}/stocks`;
  }

  removeStockById(id) {
    return `${this.baseUrl}/stocks/${id}`;
  }

  updateStockById(id) {
    return `${this.baseUrl}/stocks/${id}`;
  }
}

export const stockUrls = new StockUrls();

