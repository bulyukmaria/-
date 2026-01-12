import { BackButtonComponent } from '../../components/back-button/index.js';
import { MainPage } from '../main/index.js';
import { getStockById, createStock, updateStock } from '../../modules/api.js';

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

  async fillForm() {
    if (!this.id) return;

    const { data, status } = await getStockById(this.id);
    if (status !== 200 || !data) return;

    document.getElementById('field-title').value = data.title || '';
    document.getElementById('field-description').value =
      data.description || '';
    document.getElementById('field-category').value = data.category || '';

    if (typeof data.price === 'number') {
      document.getElementById('field-price').value = data.price;
    }
  }

  async handleSubmit(e) {
    e.preventDefault();

    const payload = {
      title: document.getElementById('field-title').value,
      description: document.getElementById('field-description').value,
      category: document.getElementById('field-category').value,
      price: document.getElementById('field-price').value
        ? Number(document.getElementById('field-price').value)
        : null
    };

    let status;
    if (this.id) {
      ({ status } = await updateStock(this.id, payload));
    } else {
      ({ status } = await createStock(payload));
    }

    if (status === 200 || status === 201) {
      const mainPage = new MainPage(this.parent);
      mainPage.render();
    } else {
      alert('Не удалось сохранить карточку');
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
    this.fillForm();
  }
}
