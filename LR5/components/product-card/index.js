export class ProductCardComponent {
  constructor(parent) {
    this.parent = parent;
  }

  addListeners(data, listener) {
    document
      .getElementById(`click-card-${data.id}`)
      .addEventListener('click', listener);
  }

  getHTML(data) {
    const category = data.category ? String(data.category) : '';
    const price =
      typeof data.price === 'number' && !Number.isNaN(data.price)
        ? `${data.price.toFixed(2)} ₽`
        : '';

    const categoryBadge = category
      ? `<span class="badge bg-secondary me-1">${category}</span>`
      : '';

    const priceBadge = price
      ? `<span class="badge bg-success">${price}</span>`
      : '';

    return `
      <div class="card" style="width: 300px;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${data.title}</h5>
          <p class="card-text flex-grow-1">${data.description || ''}</p>
          <div class="mb-2">
            ${categoryBadge}
            ${priceBadge}
          </div>
          <button
            class="btn btn-primary mt-auto"
            id="click-card-${data.id}"
            data-id="${data.id}"
            type="button"
          >
            Подробнее
          </button>
        </div>
      </div>
    `;
  }

  render(data, listener) {
    const html = this.getHTML(data);
    this.parent.insertAdjacentHTML('beforeend', html);
    this.addListeners(data, listener);
  }
}

