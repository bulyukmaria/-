import { ProductComponent } from '../../components/product/index.js';
import { BackButtonComponent } from '../../components/back-button/index.js';
import { MainPage } from '../main/index.js';

export class ProductPage {
  constructor(parent, id) {
    this.parent = parent;
    this.id = id;
  }

  getData() {
    const all = [
      {
        id: 1,
        src: './assets/vegetables.jpg',
        title: 'Свежие фрукты',
        text: 'В набор входят яблоки, киви, апельсины, виноград и т.д.'
      },
      {
        id: 2,
        src: './assets/fruits.jpg',
        title: 'Белый хлеб',
        text: 'Белый хлеб может быть включён в сбалансированный рацион при умеренном потреблении и достаточной физической активности. В нём содержатся легкоусвояемые углеводы и растительный белок — это источник энергии.'
      },
      {
        id: 3,
        src: './assets/nuts.jpg',
        title: 'Сливочное масло',
        text: 'Сливочное масло — ценнейший источник витамина А, ответственного за остроту зрения и состояние слизистых и кожи, содержит много необходимых организму фосфатидов, 150 различных жирных кислот, среди которых 20 незаменимых, жиро- и водорастворимые витамины A, D, Е, Р-каротин, B1, B2 и С, которые участвуют в обмене кальция и фосфора, необходимых для костной и нервной тканей, а также в синтезе половых гормонов.'
      }
    ];

    return all.find((item) => item.id === this.id) || all[0];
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

  render() {
    this.parent.innerHTML = '';
    const html = this.getHTML();
    this.parent.insertAdjacentHTML('beforeend', html);

    const backButton = new BackButtonComponent(this.pageRoot);
    backButton.render(this.clickBack.bind(this));

    const data = this.getData();
    const product = new ProductComponent(this.pageRoot);
    product.render(data);
  }
}
