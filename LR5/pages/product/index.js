import { ProductComponent } from '../../components/product/index.js';
import { BackButtonComponent } from '../../components/back-button/index.js';
import { MainPage } from '../main/index.js';
import { EditPage } from '../edit/index.js';
import { ajax } from '../../modules/ajax.js';
import { stockUrls } from '../../modules/stockUrls.js';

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
      deleteBtn.addEventListener('click', () => {
        ajax.delete(stockUrls.removeStockById(this.id), (_data, status) => {
          if (status === 204 || status === 200) {
            const mainPage = new MainPage(this.parent);
            mainPage.render();
          }
        });
      });
    }
  }

  renderData(item) {
    const product = new ProductComponent(this.pageRoot);
    product.render(item);
    this.attachActionButtons();
  }

  getData() {
    ajax.get(stockUrls.getStockById(this.id), (data, status) => {
      if (status !== 200 || !data) {
        this.pageRoot.innerHTML =
          '<p class="text-danger">Карточка не найдена</p>';
        return;
      }
      this.renderData(data);
    });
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

