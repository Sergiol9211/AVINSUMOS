EDICION RAPIDA DE LA TIENDA

1. PRODUCTOS
   Abre products.json. Cada producto es una sola línea con:
   name: nombre | category: categoría | description: descripción
   price: precio sin puntos ni símbolo $ | emoji: icono | color: color de fondo

2. WHATSAPP
   Abre script.js y cambia el número en esta línea:
   const WHATSAPP_NUMBER = '573001234567';
   Ejemplo para Colombia: 573001234567

3. COLORES Y DISEÑO
   Abre styles.css. Los colores principales están arriba, en la sección "Variables".
   El archivo está separado en encabezado, portada, productos, carrito y celular.

4. VER LA PAGINA
   Como los productos se leen desde products.json, no abras index.html con doble clic.
   En Visual Studio Code instala la extensión "Live Server", haz clic derecho en index.html
   y elige "Open with Live Server".
