export class ProductComponent {
  constructor(parent) {
    this.parent = parent;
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
      <div class="card mb-3 mx-auto" style="max-width: 540px;">
        <div class="card-body">
          <h5 class="card-title mb-2">${data.title}</h5>
          <div class="mb-2">
            ${categoryBadge}
            ${priceBadge}
          </div>
          <p class="card-text">${data.description || ''}</p>
          <div class="d-flex gap-2 mt-3">
            <button
              id="edit-stock"
              class="btn btn-primary"
              type="button"
            >
              Редактировать
            </button>
            <button
              id="delete-stock"
              class="btn btn-danger"
              type="button"
            >
              Удалить
            </button>
          </div>
          <p class="card-text mt-3">
            <small class="text-muted">
              
            </small>
          </p>
        </div>
      </div>
    `;
  }

  render(data) {
    const html = this.getHTML(data);
    this.parent.insertAdjacentHTML('beforeend', html);
  }
}

