// PERSONALIZA: escribe tu WhatsApp con código de país y sin +, espacios ni guiones.
const WHATSAPP_NUMBER = '573135048789';
let products = [];
let cart = [];

const money = value => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

async function loadProducts() {
  try {
    const response = await fetch('products.json');
    if (!response.ok) throw new Error('No se pudo leer products.json');
    products = await response.json();
    renderProducts();
    renderCart();
  } catch (error) {
    document.getElementById('product-grid').innerHTML = '<p>No se pudieron cargar los productos. Abre la página con Live Server en VS Code.</p>';
    console.error(error);
  }
}

function renderProducts() {

  document.getElementById('product-grid').innerHTML = products.map(p => `

    <article class="product-card">

      <!-- Imagen del producto -->
      <div
        class="product-image"
        style="--color-producto:${p.color || '#f5f5f5'}"
      >
        <img
          src="${p.image}"
          alt="${p.name}"
        >
      </div>


      <!-- Información del producto -->
      <div class="product-body">

        <!-- Categoría -->
        <span class="tag">
          ${p.category}
        </span>


        <!-- Nombre -->
        <h3>
          ${p.name}
        </h3>


        <!-- Descripción -->
        <p>
          ${p.description}
        </p>


        <!-- Precio y botón -->
        <div class="product-bottom">

          <span class="price">
            ${money(p.price)}
          </span>

          <button
  class="add"
  onclick="addToCart(${p.id})"
>
  Agregar al carrito
</button>

        </div>

      </div>

    </article>

  `).join('');
}
function addToCart(id) { const item = cart.find(i => i.id === id); item ? item.quantity++ : cart.push({ id, quantity: 1 }); saveAndRender(); showToast('Producto agregado al carrito'); }
function changeQuantity(id, amount) { const item = cart.find(i => i.id === id); item.quantity += amount; if (item.quantity <= 0) cart = cart.filter(i => i.id !== id); saveAndRender(); }
function saveAndRender() {
  renderCart();
}

function renderCart() {

  // Calcular total
  const total = cart.reduce((sum, item) => {

    const p = products.find(p => p.id === item.id);

    return p
      ? sum + p.price * item.quantity
      : sum;

  }, 0);


  // Cantidad total de productos
  document.getElementById('cart-count').textContent =
    cart.reduce((sum, item) => sum + item.quantity, 0);


  // Mostrar total
  document.getElementById('cart-total').textContent =
    money(total);


  // Mostrar productos
  document.getElementById('cart-items').innerHTML = !cart.length

    ? `
      <p class="empty">
        Tu carrito está vacío.
        <br>
        Agrega los productos que necesitas.
      </p>
    `

    : cart.map(item => {

      const p = products.find(
        p => p.id === item.id
      );


      return `
          <div class="cart-item">

            <!-- Imagen del producto -->
            <div
              class="cart-icon"
              style="background:${p.color}"
            >
              <img
                src="${p.image}"
                alt="${p.name}"
              >
            </div>


            <!-- Información -->
            <div>

              <h3>
                ${p.name}
              </h3>

              <p>
                ${money(p.price)} c/u
              </p>


              <!-- Cantidad -->
              <div class="quantity">

                <button
                  onclick="changeQuantity(${p.id}, -1)"
                >
                  −
                </button>

                <span>
                  ${item.quantity}
                </span>

                <button
                  onclick="changeQuantity(${p.id}, 1)"
                >
                  +
                </button>

              </div>

            </div>


            <!-- Quitar -->
            <button
              class="remove"
              onclick="changeQuantity(${p.id}, -${item.quantity})"
            >
              Quitar
            </button>

          </div>
        `;

    }).join('');
}
function showToast(message) { const toast = document.getElementById('toast'); toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); }
function openCart() { document.body.classList.add('cart-open'); }
function closeCart() { document.body.classList.remove('cart-open'); }
document.getElementById('open-cart').onclick = openCart;
document.getElementById('close-cart').onclick = closeCart;
document.getElementById('overlay').onclick = closeCart;
document.getElementById('checkout').onclick = () => {
  if (!cart.length) return showToast('Primero agrega productos al carrito');
  const detail = cart.map(item => { const p = products.find(p => p.id === item.id); return `• ${p.name} x${item.quantity} — ${money(p.price * item.quantity)}`; }).join('\n');
  const total = cart.reduce((sum, item) => sum + products.find(p => p.id === item.id).price * item.quantity, 0);
  const text = `¡Hola! Quiero confirmar este pedido de Esencia:\n\n${detail}\n\nTotal: ${money(total)}\n\nMi nombre es: `;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
};
loadProducts();
