export function renderHero(data) {
  return `
  <div class="hero container">
    <div class="shape-circle"></div>
    <div class="shape-rect"></div>

    <h1>
      ${data.headline.replace(
        data.highlight,
        `<span class="gradient-text">${data.highlight}</span>`
      )}
    </h1>

    <p>${data.subheadline}</p>
    <button class="btn">${data.cta}</button>
  </div>
  `;
}

export function renderFeatures(data) {
  return `
    <div class="features container">

      <h2>
        ${data.title.replace(
          data.highlight,
          `<span class="gradient-text">${data.highlight}</span>`
        )}
      </h2>

      <p>${data.subtitle}</p>

      <div class="carousel">
        <button id="prev">&#10094;</button>

        <div class="carousel-track">
          ${data.products.map(p => `
            <div class="card">
              <img src="${p.image}" alt="${p.title}">
              <h3>${p.title}</h3>
            </div>
          `).join("")}
        </div>

        <button id="next">&#10095;</button>
      </div>
    </div>
  `;
}