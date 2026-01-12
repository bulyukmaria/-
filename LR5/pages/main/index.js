import { ProductCardComponent } from '../../components/product-card/index.js';
import { ProductPage } from '../product/index.js';
import { EditPage } from '../edit/index.js';
import { ajax } from '../../modules/ajax.js';
import { stockUrls } from '../../modules/stockUrls.js';

export class MainPage {
  constructor(parent) {
    this.parent = parent;
    this.filter = '';
  }

  get pageRoot() {
    return document.getElementById('main-page');
  }

  getHTML() {
    return `
      <div class="container py-4">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h1 class="h3 mb-1">Каталог продуктов</h1>
            <p class="text-muted mb-0">ЛР 5 — работа с API (XHR)</p>
          </div>
          <button id="create-stock" class="btn btn-success" type="button">
            Добавить продукт
          </button>
        </div>
        <div class="mb-3">
          <input
            id="filter-title"
            class="form-control"
            type="text"
            placeholder="Фильтр по названию"
            value="${this.filter}"
          >
        </div>
        <div id="main-page" class="d-flex flex-wrap gap-3"></div>
      </div>
    `;
  }

  clickCard(e) {
    const cardId = e.target.dataset.id;
    if (!cardId) return;

    const productPage = new ProductPage(this.parent, Number(cardId));
    productPage.render();
  }

  clickCreate() {
    const editPage = new EditPage(this.parent);
    editPage.render();
  }

  addListeners() {
    const filterInput = document.getElementById('filter-title');
    const createButton = document.getElementById('create-stock');

    if (filterInput) {
      filterInput.addEventListener('input', (e) => {
        this.filter = e.target.value || '';
        this.getData();
      });
    }

    if (createButton) {
      createButton.addEventListener('click', () => {
        this.clickCreate();
      });
    }
  }

  renderData(items) {
    this.pageRoot.innerHTML = '';
    items.forEach((item) => {
      const card = new ProductCardComponent(this.pageRoot);
      card.render(item, this.clickCard.bind(this));
    });
  }

  getData() {
    const params = this.filter ? { q: this.filter } : undefined;
    ajax.get(stockUrls.getStocks(params), (data, status) => {
      if (status !== 200 || !Array.isArray(data)) {
        this.pageRoot.innerHTML =
          '<p class="text-danger">Не удалось загрузить данные</p>';
        return;
      }
      this.renderData(data);
    });
  }

  render() {
    this.parent.innerHTML = '';
    const html = this.getHTML();
    this.parent.insertAdjacentHTML('beforeend', html);
    this.addListeners();
    this.getData();
  }
}
