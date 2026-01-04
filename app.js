
const catalogEl = document.getElementById('catalogo');
const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartCount');
const yearEl = document.getElementById('year');
const checkoutBtn = document.getElementById('checkoutBtn');

let cart = JSON.parse(localStorage.getItem('cart') || '[]');

function renderCatalog(){
  catalogEl.innerHTML = PRODUCTS.map(p => `
    <article class=\"card\">
      <img src=\"${p.image}\" alt=\"${p.title}\">
      <div class=\"content\">
        <h4>${p.title}</h4>
        <div class=\"price\">
          <div>
            <strong>€${p.price.toFixed(2)}</strong>
            <span style=\"color:#9ca3af;text-decoration:line-through;margin-left:.5rem\">€${p.compareAt.toFixed(2)}</span>
          </div>
          <button class=\"btn primary\" data-id=\"${p.id}\">Adicionar</button>
        </div>
        <small class=\"fineprint\">Entrega estimada: ${p.shippingEtaDays[0]}–${p.shippingEtaDays[1]} dias</small>
        <a class=\"btn outline\" href=\"${p.supplierUrl}\" target=\"_blank\" rel=\"noopener\">Ver no fornecedor</a>
      </div>
    </article>
  `).join('');
  catalogEl.querySelectorAll('button[data-id]').forEach(btn => {
    btn.addEventListener('click', () => addToCart(btn.dataset.id));
  });
}

function addToCart(id){
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  const existing = cart.find(x => x.id === id);
  if(existing){ existing.qty += 1; }
  else { cart.push({ id: p.id, title: p.title, price: p.price, qty: 1 }); }
  persistCart();
  renderCart();
}

function removeFromCart(id){
  cart = cart.filter(x => x.id !== id);
  persistCart();
  renderCart();
}

function persistCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart(){
  cartItemsEl.innerHTML = cart.map(item => `
    <li>
      <span>${item.title} × ${item.qty}</span>
      <span>€${(item.price * item.qty).toFixed(2)}</span>
      <button class=\"btn\" aria-label=\"Remover\" onclick=\"removeFromCart('${item.id}')\">Remover</button>
    </li>
  `).join('');
  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  cartTotalEl.textContent = `€${total.toFixed(2)}`;
  cartCountEl.textContent = cart.reduce((acc, i) => acc + i.qty, 0);
}

function toggleCart(show){
  cartPanel.classList.toggle('hidden', !show);
  cartPanel.setAttribute('aria-hidden', show ? 'false' : 'true');
}

cartBtn.addEventListener('click', () => toggleCart(true));
closeCart.addEventListener('click', () => toggleCart(false));

checkoutBtn.addEventListener('click', () => {
  alert('Checkout demonstração. Para pagamentos reais, integrar Stripe/PayPal.');
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Obrigado pela mensagem! Entraremos em contacto em breve.');
});

yearEl.textContent = new Date().getFullYear();

renderCatalog();
renderCart();
