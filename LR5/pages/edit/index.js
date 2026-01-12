import { BackButtonComponent } from '../../components/back-button/index.js';
import { MainPage } from '../main/index.js';
import { ajax } from '../../modules/ajax.js';
import { stockUrls } from '../../modules/stockUrls.js';

export class EditPage {
  constructor(parent, id) {
    this.parent = parent;
    this.id = id || null;
  }

  get pageRoot() {
    return document.getElementById('edit-page');
  }

  getHTML() {
    const title = this.id ? 'Редактирование продукта' : 'Создание продукта';

    return `
      <div class="container py-4">
        <div id="edit-page">
          <h1 class="h4 mb-3">${title}</h1>
          <form id="stock-form" class="mb-3">
            <div class="mb-3">
              <label for="field-title" class="form-label">Название</label>
              <input id="field-title" class="form-control" type="text" required>
            </div>
            <div class="mb-3">
              <label for="field-description" class="form-label">Описание</label>
              <textarea id="field-description" class="form-control" rows="3"></textarea>
            </div>
            <div class="mb-3">
              <label for="field-category" class="form-label">Категория</label>
              <input id="field-category" class="form-control" type="text" placeholder="фрукты / хлеб / масло">
            </div>
            <div class="mb-3">
              <label for="field-price" class="form-label">Цена</label>
              <input id="field-price" class="form-control" type="number" step="0.01" min="0">
            </div>
            <div class="d-flex gap-2">
              <button class="btn btn-primary" type="submit">
                Сохранить
              </button>
              <button id="cancel-edit" class="btn btn-secondary" type="button">
                Отмена
              </button>
            </div>
          </form>
          <p class="text-muted mb-0">
          </p>
        </div>
      </div>
    `;
  }

  fillForm(data) {
    const titleInput = document.getElementById('field-title');
    const descriptionInput = document.getElementById('field-description');
    const categoryInput = document.getElementById('field-category');
    const priceInput = document.getElementById('field-price');

    if (titleInput) titleInput.value = data.title || '';
    if (descriptionInput) descriptionInput.value = data.description || '';
    if (categoryInput) categoryInput.value = data.category || '';
    if (priceInput && typeof data.price === 'number') {
      priceInput.value = data.price;
    }
  }

  loadData() {
    if (!this.id) return;

    ajax.get(stockUrls.getStockById(this.id), (data, status) => {
      if (status === 200 && data) {
        this.fillForm(data);
      }
    });
  }

  handleSubmit(e) {
    e.preventDefault();

    const titleInput = document.getElementById('field-title');
    const descriptionInput = document.getElementById('field-description');
    const categoryInput = document.getElementById('field-category');
    const priceInput = document.getElementById('field-price');

    const payload = {
      title: titleInput.value,
      description: descriptionInput.value,
      category: categoryInput.value,
      price: priceInput.value ? Number(priceInput.value) : null
    };

    const callback = (_data, status) => {
      if (status === 200 || status === 201) {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
      }
    };

    if (this.id) {
      ajax.patch(stockUrls.updateStockById(this.id), payload, callback);
    } else {
      ajax.post(stockUrls.createStock(), payload, callback);
    }
  }

  addListeners() {
    const form = document.getElementById('stock-form');
    const cancelBtn = document.getElementById('cancel-edit');

    if (form) {
      form.addEventListener('submit', this.handleSubmit.bind(this));
    }

    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
      });
    }
  }

  render() {
    this.parent.innerHTML = '';
    const html = this.getHTML();
    this.parent.insertAdjacentHTML('beforeend', html);

    const backButton = new BackButtonComponent(this.pageRoot);
    backButton.render(() => {
      const mainPage = new MainPage(this.parent);
      mainPage.render();
    });

    this.addListeners();
    this.loadData();
  }
}
