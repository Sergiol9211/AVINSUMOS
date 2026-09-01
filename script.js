/* =========================================================
   AV INSUMOS
   JAVASCRIPT PRINCIPAL
   ========================================================= */


/* =========================================================
   1. CONFIGURACIÓN
   ========================================================= */

// Número de WhatsApp de AV Insumos.
// Código de país + número, sin +, espacios ni guiones.
const WHATSAPP_NUMBER = '573135048789';
// Valor fijo del envío cuando el cliente decide incluirlo en el pago.
const SHIPPING_COST = 26000;


/* =========================================================
   2. ESTADO DE LA TIENDA
   ========================================================= */

let products = [];
let cart = [];


/* =========================================================
   3. FORMATO DE DINERO
   ========================================================= */

const money = value =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(value);


/* =========================================================
   4. CARGAR PRODUCTOS
   ========================================================= */

async function loadProducts() {

  try {

    const response = await fetch('products.json');

    if (!response.ok) {
      throw new Error('No se pudo leer products.json');
    }

    products = await response.json();

    renderProducts();
    renderCart();

  } catch (error) {

    document.getElementById('product-grid').innerHTML = `
      <p>
        No se pudieron cargar los productos.
        Abre la página con Live Server en VS Code.
      </p>
    `;

    console.error(error);
  }
}


/* =========================================================
   5. MOSTRAR PRODUCTOS
   ========================================================= */

function renderProducts() {

  const productGrid = document.getElementById('product-grid');

  productGrid.innerHTML = products.map(product => `

    <article class="product-card">

      <!-- Imagen del producto -->
      <div class="product-image">

        <img
          src="${product.image}"
          alt="${product.name}"
        >

      </div>


      <!-- Información del producto -->
      <div class="product-body">

        <!-- Categoría -->
        <span class="tag">
          ${product.category}
        </span>


        <!-- Nombre -->
        <h3>
          ${product.name}
        </h3>


        <!-- Descripción -->
        <p>
          ${product.description}
        </p>


        <!-- Precio y botón -->
        <div class="product-bottom">

          <span class="price">
            ${money(product.price)}
          </span>

          <button
            class="add"
            onclick="addToCart(${product.id})"
          >
            Agregar +
          </button>

        </div>

      </div>

    </article>

  `).join('');
}


/* =========================================================
   6. AGREGAR PRODUCTO AL CARRITO
   ========================================================= */

function addToCart(id) {

  const item = cart.find(item => item.id === id);

  if (item) {

    item.quantity++;

  } else {

    cart.push({
      id: id,
      quantity: 1
    });

  }

  saveAndRender();

  showToast('Producto agregado al carrito');
}


/* =========================================================
   7. CAMBIAR CANTIDAD
   ========================================================= */

function changeQuantity(id, amount) {

  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {

    cart = cart.filter(item => item.id !== id);

  }

  saveAndRender();
}


/* =========================================================
   8. ACTUALIZAR CARRITO
   ========================================================= */

function saveAndRender() {

  renderCart();

}


/* =========================================================
   9. MOSTRAR CARRITO
   ========================================================= */

function renderCart() {

  /* ---------------------------------------------------------
     Calcular total
     --------------------------------------------------------- */

  const productsTotal = cart.reduce((sum, item) => {
    const product = products.find(
      product => product.id === item.id
    );

    return product
      ? sum + product.price * item.quantity
      : sum;

  }, 0);

  const shippingPayment = document.querySelector(
    'input[name="shipping-payment"]:checked'
  );

  const shippingCost =
    shippingPayment?.value === 'Incluido en el pago'
      ? SHIPPING_COST
      : 0;

  const total = productsTotal + shippingCost;




  /* ---------------------------------------------------------
     Cantidad total de productos
     --------------------------------------------------------- */

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  document.getElementById('cart-count').textContent = cartCount;


  /* ---------------------------------------------------------
     Mostrar total
     --------------------------------------------------------- */

  document.getElementById('cart-total').textContent =
    money(total);


  /* ---------------------------------------------------------
     Mostrar productos
     --------------------------------------------------------- */

  const cartItems = document.getElementById('cart-items');


  /* Carrito vacío */

  if (!cart.length) {

    cartItems.innerHTML = `
      <p class="empty">
        Tu carrito está vacío.
        <br>
        Agrega los productos que necesitas.
      </p>
    `;

    return;
  }


  /* Carrito con productos */

  cartItems.innerHTML = cart.map(item => {

    const product = products.find(
      product => product.id === item.id
    );

    if (!product) return '';


    return `

      <div class="cart-item">

        <!-- Imagen -->
        <div class="cart-icon">

          <img
            src="${product.image}"
            alt="${product.name}"
          >

        </div>


        <!-- Información -->
        <div>

          <h3>
            ${product.name}
          </h3>

          <p>
            ${money(product.price)} c/u
          </p>


          <!-- Cantidad -->
          <div class="quantity">

            <button
              onclick="changeQuantity(${product.id}, -1)"
              aria-label="Disminuir cantidad"
            >
              −
            </button>

            <span>
              ${item.quantity}
            </span>

            <button
              onclick="changeQuantity(${product.id}, 1)"
              aria-label="Aumentar cantidad"
            >
              +
            </button>

          </div>

        </div>


        <!-- Quitar -->
        <button
          class="remove"
          onclick="changeQuantity(${product.id}, -${item.quantity})"
        >
          Quitar
        </button>

      </div>

    `;

  }).join('');
}

/* =========================================================
10. DATOS DEL CLIENTE
========================================================= */

function getShippingData() {

  const name = document
    .getElementById('customer-name')
    .value
    .trim();

  const identification = document
    .getElementById('customer-id')
    .value
    .trim();

  const phone = document
    .getElementById('customer-phone')
    .value
    .trim();

  const city = document
    .getElementById('customer-city')
    .value
    .trim();

  const address = document
    .getElementById('customer-address')
    .value
    .trim();

  const shippingPayment = document.querySelector(
    'input[name="shipping-payment"]:checked'
  );

  return {
    name,
    identification,
    phone,
    city,
    address,
    shippingPayment: shippingPayment
      ? shippingPayment.value
      : ''
  };
}
/* =========================================================
11. VALIDAR DATOS DEL CLIENTE
========================================================= */

function validateShippingData(data) {

  if (!data.name) {
    showToast('Escribe tu nombre completo');
    return false;
  }

  if (!data.identification) {
    showToast('Escribe tu número de identificación');
    return false;
  }

  if (!data.phone) {
    showToast('Escribe tu número de teléfono');
    return false;
  }

  if (!data.city) {
    showToast('Escribe la ciudad de entrega');
    return false;
  }

  if (!data.address) {
    showToast('Escribe la dirección de entrega');
    return false;
  }

  if (!data.shippingPayment) {
    showToast('Selecciona cómo pagarás el envío');
    return false;
  }

  return true;
}



/* =========================================================
   10. NOTIFICACIÓN
   ========================================================= */

function showToast(message) {

  const toast = document.getElementById('toast');

  toast.textContent = message;

  toast.classList.add('show');

  setTimeout(() => {

    toast.classList.remove('show');

  }, 1800);
}


/* =========================================================
   11. ABRIR Y CERRAR CARRITO
   ========================================================= */

function openCart() {

  document.body.classList.add('cart-open');

}


function closeCart() {

  document.body.classList.remove('cart-open');

}


/* =========================================================
   12. EVENTOS DEL CARRITO
   ========================================================= */

document.getElementById('open-cart').onclick = openCart;

document.getElementById('close-cart').onclick = closeCart;

document.getElementById('overlay').onclick = closeCart;

document.querySelectorAll(
  'input[name="shipping-payment"]'
).forEach(radio => {
  radio.addEventListener('change', renderCart);
});


/* =========================================================
12. CONFIRMAR PEDIDO POR WHATSAPP
========================================================= */

document.getElementById('checkout').onclick = () => {

  /* ---------------------------------------------------------
  Verificar que haya productos
  --------------------------------------------------------- */

  if (!cart.length) {

    showToast(
      'Primero agrega productos al carrito'
    );

    return;
  }


  /* ---------------------------------------------------------
  Obtener datos del cliente
  --------------------------------------------------------- */

  const shippingData = getShippingData();


  /* ---------------------------------------------------------
  Validar datos del cliente
  --------------------------------------------------------- */

  if (!validateShippingData(shippingData)) {
    return;
  }


  /* ---------------------------------------------------------
  Crear detalle de productos
  --------------------------------------------------------- */

  const detail = cart.map(item => {

    const product = products.find(
      product => product.id === item.id
    );

    return `• ${product.name} x${item.quantity} — ${money(
      product.price * item.quantity
    )}`;

  }).join('\n');


  /* ---------------------------------------------------------
Calcular total de productos
--------------------------------------------------------- */

  const productsTotal = cart.reduce((sum, item) => {

    const product = products.find(
      product => product.id === item.id
    );

    return sum + product.price * item.quantity;

  }, 0);


  /* ---------------------------------------------------------
  Calcular costo del envío
  --------------------------------------------------------- */

  const shippingCost =
    shippingData.shippingPayment === 'Incluido en el pago'
      ? SHIPPING_COST
      : 0;


  /* ---------------------------------------------------------
  Total final
  --------------------------------------------------------- */

  const total = productsTotal + shippingCost;


  /* ---------------------------------------------------------
  Crear mensaje de WhatsApp
  --------------------------------------------------------- */

const text = `¡Hola! Quiero confirmar este pedido de AV Insumos.
PRODUCTOS
${ detail }

TOTAL PRODUCTOS: ${ money(productsTotal) }
ENVÍO: ${
shippingCost > 0
? money(shippingCost)
: 'Pago contraentrega'
}

TOTAL A PAGAR: ${ money(total) }

DATOS DE ENTREGA
Nombre: ${ shippingData.name }
Número de identificación: ${ shippingData.identification }
Teléfono: ${ shippingData.phone }
Ciudad: ${ shippingData.city }
Dirección: ${ shippingData.address }

PAGO DEL ENVÍO
${ shippingData.shippingPayment }
━━━━━━━━━━━━━━━━━━━━
MEDIOS DE PAGO — AV STUDIO
Bancolombia — Cuenta de ahorros
28522060609
Nequi
3135048789
Llave
@3135048789
━━━━━━━━━━━━━━━━━━━━
IMPORTANTE
Realiza el pago únicamente después de que confirmemos la disponibilidad de todos los productos de tu pedido.
Una vez confirmado el stock, te indicaremos cuándo puedes realizar el pago.`;

  /* ---------------------------------------------------------
  Abrir WhatsApp
  --------------------------------------------------------- */

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  window.open(
    whatsappURL,
    '_blank'
  );

};


/* =========================================================
   14. INICIAR TIENDA
   ========================================================= */

loadProducts();