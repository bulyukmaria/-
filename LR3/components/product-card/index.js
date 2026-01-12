export class ProductCardComponent {
  constructor(parent) {
    this.parent = parent;
  }

  addListeners(data, listener) {
    document
      .getElementById(`click-card-${data.id}`)
      .addEventListener('click', listener);
  }

  getBadgesHTML(data) {
    if (!data.badges || !data.badges.length) {
      return '';
    }

    const items = data.badges
      .map((badge) => `<span class="badge bg-primary me-1">${badge}</span>`)
      .join('');

    return `<div class="mb-2">${items}</div>`;
  }

  getHTML(data) {
    return `
      <div class="card" style="width: 300px;">
        <img class="card-img-top" src="${data.src}" alt="${data.title}">
        <div class="card-body">
          <h5 class="card-title">${data.title}</h5>
          <p class="card-text">${data.text}</p>
          ${this.getBadgesHTML(data)}
          <button
            class="btn btn-primary"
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

