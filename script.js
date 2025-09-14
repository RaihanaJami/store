// Luxury Shopping Cart — script.js (نسخه با تصاویر لوکال انتخابی تو)
const PRODUCTS = [
  { id: 1, name: "MacBook Pro 14", price: 1999, image: "images/macbook.jpg" },
  { id: 2, name: "iPhone 14 Pro", price: 999, image: "images/iphone.jpg" },
  { id: 3, name: "AirPods Pro", price: 249, image: "images/airpods.jpg" },
  { id: 4, name: "Smart Watch", price: 199, image: "images/watch.jpg" },
  { id: 5, name: "Noise Cancelling Headphones", price: 329, image: "images/headphones.jpg" }
];

const LS_KEY = "lux_shopping_cart_v1";
let cart = JSON.parse(localStorage.getItem(LS_KEY)) || [];

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const fmt = num => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);

const productContainer = $("#products");
const cartItemsContainer = $("#cart-items");
const cartTotalEl = $("#cart-total");
const cartCountEl = $("#cart-count");
const searchInput = $("#search");
const toast = $("#toast");
const cartPanel = $("#cart-panel");
const cartToggle = $("#cart-toggle");
const clearCartBtn = $("#clear-cart");
const checkoutBtn = $("#checkout");

// Render Products
const renderProducts = (items = PRODUCTS) => {
  productContainer.innerHTML = items.map(p => `
    <article class="product" data-id="${p.id}">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-info">
        <h3 class="product-title">${p.name}</h3>
        <div class="product-price">${fmt(p.price)}</div>
      </div>
      <div class="controls">
        <button class="ghost-btn view-btn" data-id="${p.id}">جزئیات</button>
        <button class="primary-btn add-btn" data-id="${p.id}">افزودن</button>
      </div>
    </article>
  `).join("");
};

// Save to localStorage
const saveCart = () => localStorage.setItem(LS_KEY, JSON.stringify(cart));

// Toast notification
const showToast = (msg) => {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(()=> toast.classList.remove("show"), 2200);
};

// Render Cart
const renderCart = () => {
  if (!cart.length) {
    cartItemsContainer.innerHTML = '<p class="muted center">سبد خرید شما خالی است — محصولات را اضافه کنید.</p>';
    cartTotalEl.textContent = fmt(0);
    cartCountEl.textContent = 0;
    checkoutBtn.disabled = true;
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img class="cart-thumb" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <div style="display:flex; justify-content:space-between;">
          <strong>${item.name}</strong>
          <span class="muted">${fmt(item.price)}</span>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:8px;">
          <div class="qty-controls">
            <button class="small-btn dec" data-id="${item.id}">−</button>
            <div style="min-width:36px; text-align:center;">${item.quantity}</div>
            <button class="small-btn inc" data-id="${item.id}">+</button>
          </div>
          <div>
            <span class="muted">جمع: </span><strong>${fmt(item.price * item.quantity)}</strong>
            <button class="small-btn remove" data-id="${item.id}" style="margin-left:8px;">حذف</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  cartTotalEl.textContent = fmt(cart.reduce((s, it) => s + it.price * it.quantity, 0));
  cartCountEl.textContent = cart.reduce((s, it) => s + it.quantity, 0);
  checkoutBtn.disabled = false;
};

// Add to Cart
const addToCart = (id) => {
  const product = PRODUCTS.find(p => p.id === Number(id));
  const item = cart.find(i => i.id === product.id);
  if (item) item.quantity++; else cart.push({ ...product, quantity: 1 });
  saveCart(); renderCart(); showToast(`${product.name} به سبد اضافه شد.`);
};

// Change quantity
const changeQuantity = (id, delta) => {
  const item = cart.find(i => i.id === Number(id));
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(i => i.id !== item.id);
  saveCart(); renderCart();
  };

// Remove item
const removeFromCart = (id) => {
  cart = cart.filter(i => i.id !== Number(id));
  saveCart(); renderCart();
  showToast('محصول حذف شد.');
};

// Clear Cart
const clearCart = () => {
  cart = [];
  saveCart();
  renderCart();
  showToast('سبد خرید خالی شد.');
};

// Search
searchInput.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  renderProducts(PRODUCTS.filter(p => p.name.toLowerCase().includes(q)));
});

// Events
document.addEventListener('click', e => {
  if (e.target.closest('.add-btn')) addToCart(e.target.dataset.id);
  if (e.target.closest('.inc')) changeQuantity(e.target.dataset.id, 1);
  if (e.target.closest('.dec')) changeQuantity(e.target.dataset.id, -1);
  if (e.target.closest('.remove')) removeFromCart(e.target.dataset.id);
});
cartToggle.addEventListener('click', () => cartPanel.setAttribute('aria-hidden', 'false'));
clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', () => { showToast('پرداخت موفق بود!'); clearCart(); });

// Init
renderProducts();
renderCart();