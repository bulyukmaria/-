import { ProductCardComponent } from '../../components/product-card/index.js';
import { ProductPage } from '../product/index.js';
import { EditPage } from '../edit/index.js';
import { getStocks } from '../../modules/api.js';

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
            <p class="text-muted mb-0">ЛР 6 — fetch и промисы</p>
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

  clickCard(id) {
    const page = new ProductPage(this.parent, id);
    page.render();
  }

  clickCreate() {
    const editPage = new EditPage(this.parent);
    editPage.render();
  }

  addListeners() {
    const filterInput = document.getElementById('filter-title');
    const createButton = document.getElementById('create-stock');

    if (filterInput) {
      filterInput.addEventListener('input', async (e) => {
        this.filter = e.target.value || '';
        await this.getData();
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

  async getData() {
    this.pageRoot.innerHTML = '<p class="text-muted">Загрузка...</p>';
    try {
      const params = this.filter ? { q: this.filter } : undefined;
      const { data, status } = await getStocks(params);
      if (status !== 200 || !Array.isArray(data)) {
        this.pageRoot.innerHTML =
          '<p class="text-danger">Не удалось загрузить данные</p>';
        return;
      }
      this.renderData(data);
    } catch {
      this.pageRoot.innerHTML =
        '<p class="text-danger">Ошибка при загрузке данных</p>';
    }
  }

  render() {
    this.parent.innerHTML = '';
    const html = this.getHTML();
    this.parent.insertAdjacentHTML('beforeend', html);
    this.addListeners();
    this.getData();
  }
}
