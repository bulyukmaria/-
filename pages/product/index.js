import { ProductComponent } from '../../components/product/index.js';
import { BackButtonComponent } from '../../components/back-button/index.js';
import { MainPage } from '../main/index.js';
import { EditPage } from '../edit/index.js';
import { getStockById, deleteStock } from '../../modules/api.js';

export class ProductPage {
  constructor(parent, id) {
    this.parent = parent;
    this.id = id;
  }

  get pageRoot() {
    return document.getElementById('product-page');
  }

  getHTML() {
    return `
      <div class="container py-4">
        <div id="product-page"></div>
      </div>
    `;
  }

  clickBack() {
    const mainPage = new MainPage(this.parent);
    mainPage.render();
  }

  attachActionButtons() {
    const editBtn = document.getElementById('edit-stock');
    const deleteBtn = document.getElementById('delete-stock');

    if (editBtn) {
      editBtn.addEventListener('click', () => {
        const editPage = new EditPage(this.parent, this.id);
        editPage.render();
      });
    }

    if (deleteBtn) {
      deleteBtn.addEventListener('click', async () => {
        const { status } = await deleteStock(this.id);
        if (status === 204 || status === 200) {
          const mainPage = new MainPage(this.parent);
          mainPage.render();
        } else {
          alert('Не удалось удалить карточку');
        }
      });
    }
  }

  async getData() {
    this.pageRoot.insertAdjacentHTML(
      'beforeend',
      '<p class="text-muted">Загрузка...</p>'
    );
    const { data, status } = await getStockById(this.id);
    this.pageRoot.innerHTML = '';

    if (status !== 200 || !data) {
      this.pageRoot.innerHTML =
        '<p class="text-danger">Карточка не найдена</p>';
      return;
    }

    const product = new ProductComponent(this.pageRoot);
    product.render(data);
    this.attachActionButtons();
  }

  render() {
    this.parent.innerHTML = '';
    const html = this.getHTML();
    this.parent.insertAdjacentHTML('beforeend', html);

    const backButton = new BackButtonComponent(this.pageRoot);
    backButton.render(this.clickBack.bind(this));

    this.getData();
  }
}

