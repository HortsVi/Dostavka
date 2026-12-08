const fmt = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Карточка товара для сетки */
function productCard(p) {
  return `
    <article class="card">
      <a href="product-${p.id}.html" class="card-image">
        <img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy">
      </a>
      <div class="card-body">
        <a href="product-${p.id}.html" class="card-title">${esc(p.name)}</a>
        <div class="card-price">${fmt(p.price)}</div>
        <button class="btn btn-primary" data-add="${p.id}">В корзину</button>
      </div>
    </article>`;
}

/* Большой блок товара для страницы товара */
function renderProductPage(p) {
  const cat = getCategory(p.categoryId);
  return `
    <a href="category-${cat.id}.html" class="back">← ${esc(cat.name)}</a>
    <div class="product">
      <div class="gallery">
        <div class="gallery-main">
          <button class="gal-btn prev" id="gal-prev" aria-label="Назад">‹</button>
          <img id="gal-img" src="${p.images[0]}" alt="${esc(p.name)}">
          <button class="gal-btn next" id="gal-next" aria-label="Вперёд">›</button>
        </div>
        <div class="dots" id="gal-dots">
          ${p.images.map((_, i) =>
            `<button class="dot ${i === 0 ? 'active' : ''}" data-dot="${i}"></button>`).join('')}
        </div>
      </div>
      <div class="product-info">
        <h1>${esc(p.name)}</h1>
        <div class="product-price">${fmt(p.price)}</div>
        <p class="desc">${esc(p.description)}</p>
        <button class="btn btn-primary btn-lg" data-add="${p.id}">Добавить в корзину</button>
        <a href="cart.html" class="btn btn-lg">Перейти в корзину</a>
      </div>
    </div>`;
}

/* Карусель фото на странице товара */
function bindGallery(p) {
  let idx = 0;
  const img  = document.getElementById('gal-img');
  const dots = [...document.querySelectorAll('.dot')];
  const show = i => {
    idx = (i + p.images.length) % p.images.length;
    img.src = p.images[idx];
    dots.forEach((d, k) => d.classList.toggle('active', k === idx));
  };
  document.getElementById('gal-prev').onclick = () => show(idx - 1);
  document.getElementById('gal-next').onclick = () => show(idx + 1);
  dots.forEach(d => d.onclick = () => show(Number(d.dataset.dot)));
}

/* Глобальная реакция на кнопки "В корзину" (работает на любой странице) */
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  addToCart(Number(btn.dataset.add));
  const old = btn.textContent;
  btn.textContent = 'Добавлено ✓';
  btn.disabled = true;
  setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 900);
});