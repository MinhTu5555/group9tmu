// Tokusatsu Shop: danh sach san pham, chi tiet, gio hang va checkout demo.
const PRODUCTS = [
  { id: "gao-king", name: "DX Gao King 2001 - Bandai", price: 3500000, image: "images/gaoking.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Hyakujuu Sentai Gaoranger." },
  { id: "gao-elephant", name: "DX Gao Elephant 2001 - Bandai", price: 1000000, image: "images/gaoelephant.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Hyakujuu Sentai Gaoranger." },
  { id: "gao-muscle", name: "DX Gao Muscle 2001 - Bandai", price: 5500000, image: "images/gaomuscle.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Hyakujuu Sentai Gaoranger." },
  { id: "gao-hunter", name: "DX Gao Hunter 2001 - Bandai", price: 4250000, image: "images/gaohunter.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Hyakujuu Sentai Gaoranger." },
  { id: "gao-icarus", name: "DX Gao Icarus 2001 - Bandai", price: 10000000, image: "images/gaoicarus.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Hyakujuu Sentai Gaoranger." },
  { id: "gao-god", name: "DX Gao God 2001 - Bandai", price: 10000000, image: "images/gaogod.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Hyakujuu Sentai Gaoranger." },
  { id: "senpuujin", name: "DX Senpuujin 2002 - Bandai", price: 2500000, image: "images/senpuujin.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Ninpuu Sentai Hurricanger." },
  { id: "gouraijin", name: "DX Gouraijin 2002 - Bandai", price: 2500000, image: "images/gouraijin.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Ninpuu Sentai Hurricanger." },
  { id: "furaimaru", name: "DX Furai Maru 2002 - Bandai", price: 800000, image: "images/furaimaru.png", category: "Super Sentai", description: "This is a robot gattai of Japanese Super Hero - Ninpuu Sentai Hurricanger." },
];
const CART_KEY = "tokusatsu_cart_v1";

function formatMoney(value) {
  return new Intl.NumberFormat("vi-VN").format(value) + " VND";
}
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (error) { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll("#cart-count").forEach(el => el.textContent = count);
}
function addToCart(id, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const cart = getCart();
  const found = cart.find(item => item.id === id);
  if (found) found.quantity += quantity;
  else cart.push({ id, quantity });
  saveCart(cart);
  alert("Added " + product.name + " on cart.");
}
function cartProducts() {
  return getCart().map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return product ? { ...product, quantity: item.quantity, subtotal: product.price * item.quantity } : null;
  }).filter(Boolean);
}
function totalPrice() {
  return cartProducts().reduce((sum, item) => sum + item.subtotal, 0);
}
function renderProducts(keyword = "") {
  const root = document.getElementById("product-list");
  if (!root) return;
  const normalized = keyword.trim().toLowerCase();
  const category = (root.dataset.category || "").trim().toLowerCase();
  const result = PRODUCTS.filter(p =>
    (!category || p.category.toLowerCase() === category) &&
    p.name.toLowerCase().includes(normalized)
  );
  root.innerHTML = result.map(p => `
    <div class="pro">
      <a href="product-detail.html?id=${encodeURIComponent(p.id)}">
        <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/400x400?text=No+image'">
      </a>
      <div class="des">
        <h4>${p.name}</h4>
        <h5>${formatMoney(p.price)}</h5>
      </div>
      <div class="product-actions">
        <a class="shop-btn secondary" href="product-detail.html?id=${encodeURIComponent(p.id)}">Detail</a>
        <button class="shop-btn" onclick="addToCart('${p.id}')"><i class="fa-solid fa-cart-plus"></i> Add</button>
      </div>
    </div>
  `).join("");
  const empty = document.getElementById("no-results");
  if (empty) empty.hidden = result.length > 0;
}
function renderDetail() {
  const root = document.getElementById("detail-content");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) {
    document.getElementById("detail-error").hidden = false;
    return;
  }
  root.innerHTML = `
    <div class="detail-image"><img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/600x600?text=No+image'"></div>
    <div class="detail-info">
      <p>${p.category.toUpperCase()} COLLECTION</p>
      <h1>${p.name}</h1>
      <div class="detail-price">${formatMoney(p.price)}</div>
      <p>${p.description}</p>
      <p style="margin-top:15px;color:#088178"><i class="fa-solid fa-circle-check"></i> Products in the list</p>
      <div class="quantity-row"><label>Amount: <input id="detail-quantity" type="number" min="1" max="99" value="1"></label></div>
      <button class="shop-btn" id="add-detail"><i class="fa-solid fa-cart-plus"></i> Add to cart</button>
      <button class="shop-btn secondary" id="buy-now">Buy now</button>
    </div>`;
  const quantity = () => Math.max(1, Math.min(99, Number(document.getElementById("detail-quantity").value) || 1));
  document.getElementById("add-detail").addEventListener("click", () => addToCart(p.id, quantity()));
  document.getElementById("buy-now").addEventListener("click", () => {
    addToCart(p.id, quantity());
    location.href = "cart.html";
  });
}
function changeQuantity(id, change) {
  const cart = getCart();
  const item = cart.find(row => row.id === id);
  if (!item) return;
  item.quantity += change;
  saveCart(cart.filter(row => row.quantity > 0));
  renderCart();
  renderCheckoutSummary();
}
function removeItem(id) {
  saveCart(getCart().filter(item => item.id !== id));
  renderCart();
  renderCheckoutSummary();
}
function renderCart() {
  const root = document.getElementById("cart-content");
  if (!root) return;
  const items = cartProducts();
  if (!items.length) {
    root.innerHTML = `<div class="cart-box no-results"><p>Your cart is empty.</p><br><a class="shop-btn" href="product.html">Continue shopping</a></div>`;
    return;
  }
  root.innerHTML = `
    <div class="cart-layout">
      <div class="cart-box">
        ${items.map(p => `
          <div class="cart-row">
            <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/150x150?text=No+image'">
            <div><h3>${p.name}</h3><p>${formatMoney(p.price)}</p><button class="remove-btn" onclick="removeItem('${p.id}')">Delete</button></div>
            <div class="qty-control">
              <button onclick="changeQuantity('${p.id}',-1)" aria-label="Giảm">-</button>
              <span>${p.quantity}</span>
              <button onclick="changeQuantity('${p.id}',1)" aria-label="Tăng">+</button>
            </div>
            <strong class="line-total">${formatMoney(p.subtotal)}</strong>
          </div>`).join("")}
      </div>
      <aside class="summary-box">
        <h2>Cart totals</h2>
        <div class="summary-line"><span>Provisional</span><strong>${formatMoney(totalPrice())}</strong></div>
        <div class="summary-line"><span>Shipping</span><span>Contact for confirmation</span></div>
        <div class="summary-line summary-total"><span>Total amount</span><strong>${formatMoney(totalPrice())}</strong></div>
        <a class="shop-btn" href="checkout.html">Proceed to checkout</a>
      </aside>
    </div>`;
}
function renderCheckoutSummary() {
  const root = document.getElementById("checkout-summary");
  if (!root) return;
  const items = cartProducts();
  const submit = document.querySelector("#checkout-form button[type=submit]");
  if (!items.length) {
    root.innerHTML = `<p>Shopping cart is empty. <a href="product.html">Back to products</a>.</p>`;
    if (submit) submit.disabled = true;
    return;
  }
  root.innerHTML = items.map(p => `<div class="summary-line"><span>${p.name} × ${p.quantity}</span><strong>${formatMoney(p.subtotal)}</strong></div>`).join("")
    + `<div class="summary-line summary-total"><span>Total amount</span><strong>${formatMoney(totalPrice())}</strong></div>`;
}
function escapeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
}
function setupCheckout() {
  const form = document.getElementById("checkout-form");
  if (!form) return;
  renderCheckoutSummary();
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!cartProducts().length) { alert("Shopping cart is empty."); return; }
    const customer = Object.fromEntries(new FormData(form).entries());
    const order = {
      code: "TS" + Date.now().toString().slice(-8),
      customer,
      products: cartProducts(),
      total: totalPrice(),
      createdAt: new Date().toISOString()
    };
    const orders = JSON.parse(localStorage.getItem("tokusatsu_orders") || "[]");
    orders.push(order);
    localStorage.setItem("tokusatsu_orders", JSON.stringify(orders));
    localStorage.removeItem(CART_KEY);
    updateCartCount();
    form.hidden = true;
    const result = document.getElementById("order-result");
    result.hidden = false;
    result.innerHTML = `<h2>Order placed successfully!</h2>
      <p>Order Code: <strong>${order.code}</strong></p>
      <p>Thank you ${escapeText(customer.name)}. This order is only saved in your browser; the store has not yet received a notification.</p>
      <p>Total amount: <strong>${formatMoney(order.total)}</strong></p>
      <a class="shop-btn" href="product.html">Continue shopping</a>`;
  });
}
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderProducts();
  renderDetail();
  renderCart();
  renderCheckoutSummary();
  setupCheckout();
  const search = document.getElementById("searchInput");
  if (search) search.addEventListener("input", () => renderProducts(search.value));
});
