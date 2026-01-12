import { ProductCardComponent } from '../../components/product-card/index.js';
import { ProductPage } from '../product/index.js';

export class MainPage {
  constructor(parent) {
    this.parent = parent;
  }

  get pageRoot() {
    return document.getElementById('main-page');
  }

  getData() {
    return [
      {
        id: 1,
        src: './assets/фрукты.jpg',
        title: 'Свежие фрукты',
        text: 'Набор спелых фруктов.',
        badges: ['Хит продаж', 'Скидка']
      },
      {
        id: 2,
        src: './assets/хлеб.jpg',
        title: 'Белый хлеб.',
        text: 'Свежайший хлеб',
        badges: ['Скидка']
      },
      {
        id: 3,
        src: './assets/масло.jpg',
        title: 'Сливочное масло',
        text: 'Самое то для перекуса.',
        badges: ['Натуральный продукт', 'Скидка']
      }
    ];
  }

  getHTML() {
    return `
      <div class="container py-4">
        <div class="mb-4">
          <h1 class="h3 mb-1">Каталог продуктов</h1>
          <p class="text-muted mb-0">ЛР 3 — двухстраничное приложение на JavaScript</p>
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

  render() {
    this.parent.innerHTML = '';
    const html = this.getHTML();
    this.parent.insertAdjacentHTML('beforeend', html);

    const data = this.getData();
    data.forEach((item) => {
      const card = new ProductCardComponent(this.pageRoot);
      card.render(item, this.clickCard.bind(this));
    });
  }
}
