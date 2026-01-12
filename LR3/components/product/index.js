export class ProductComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getBadgesHTML() {
    return `
      <div class="mb-2">
        <span class="badge bg-success me-1">В наличии</span>
        <span class="badge bg-info text-dark me-1">Доставка</span>
      </div>
    `;
  }

  getHTML(data) {
    return `
      <div class="card mb-3 mx-auto" style="max-width: 540px;">
        <div class="row g-0">
          <div class="col-md-5">
            <img src="${data.src}" class="img-fluid rounded-start" alt="${data.title}">
          </div>
          <div class="col-md-7">
            <div class="card-body">
              <h5 class="card-title">${data.title}</h5>
              ${this.getBadgesHTML()}
              <p class="card-text">${data.text}</p>
              <p class="card-text">
                <small class="text-muted">У нас все самое лучшее!</small>
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  render(data) {
    const html = this.getHTML(data);
    this.parent.insertAdjacentHTML('beforeend', html);
  }
}

