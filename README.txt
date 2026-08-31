# AV INSUMOS
## Guía rápida para editar la tienda

Esta guía explica cómo realizar los cambios más comunes en **AV Insumos** sin necesidad de modificar toda la programación.

---

## 1. AGREGAR O EDITAR PRODUCTOS

Los productos se encuentran en:

**`products.json`**

Cada producto contiene la información que aparecerá automáticamente en la tienda.

### Datos de cada producto

```json
{
  "id": 1,
  "name": "Nombre del producto",
  "category": "Categoría",
  "description": "Descripción del producto",
  "price": 90000,
  "image": "imagenes/producto.png"
}
```

### ¿Qué significa cada dato?

**`id`**  
Número único del producto.

Ejemplo:

```json
"id": 1
```

Si agregas otro producto, utiliza otro número:

```json
"id": 2
```

**`name`**  
Nombre que verá el cliente.

```json
"name": "Cera Dermatológica Zinco Perla White x 800 ml"
```

**`category`**  
Categoría del producto.

```json
"category": "Depilación"
```

Ejemplos:

- Cejas
- Pestañas
- Depilación
- Insumos
- Cuidado facial
- Maquillaje

**`description`**  
Descripción breve del producto.

```json
"description": "Cera liposoluble de baja fusión, ideal para uso profesional."
```

**`price`**  
Precio en pesos colombianos.

⚠️ Escribir solamente el número, sin `$` ni puntos.

Correcto:

```json
"price": 90000
```

Incorrecto:

```json
"price": "$90.000"
```

**`image`**  
Ubicación de la fotografía del producto.

```json
"image": "imagenes/cera.png"
```

La imagen debe estar dentro de la carpeta:

**`imagenes`**

---

## 2. COLOR DE LAS TARJETAS DE PRODUCTOS

El color de fondo de las imágenes de los productos **NO se configura en `products.json`**.

El diseño utiliza un único color definido mediante una variable CSS.

Esto permite mantener toda la tienda uniforme y facilita cambiar el color desde un solo lugar.

El color se encuentra en:

**`variables.css`**

Por ejemplo:

```css
--color-producto: #f1e8d7;
```

Si quieres cambiar el color de todas las áreas de producto, solamente modifica ese valor.

Ejemplo:

```css
--color-producto: #ead8c5;
```

Todos los productos utilizarán automáticamente el nuevo color.

---

## 3. CAMBIAR EL NÚMERO DE WHATSAPP

El número utilizado para recibir los pedidos está en:

**`script.js`**

Busca:

```javascript
const WHATSAPP_NUMBER = '573001234567';
```

Coloca el número de WhatsApp de la tienda.

### Formato correcto

Para Colombia:

```javascript
const WHATSAPP_NUMBER = '573001234567';
```

No utilizar:

- `+`
- espacios
- guiones
- paréntesis

Ejemplo incorrecto:

```javascript
const WHATSAPP_NUMBER = '+57 300 123 4567';
```

Ejemplo correcto:

```javascript
const WHATSAPP_NUMBER = '573001234567';
```

Cuando el cliente pulse **"Confirmar pedido por WhatsApp"**, la tienda abrirá WhatsApp con el detalle del pedido.

---

# 4. COLORES Y DISEÑO

Los colores principales de AV Insumos están centralizados en:

**`variables.css`**

Esta es una de las ventajas de separar los estilos en varios archivos: en lugar de buscar un color por todo el código, se modifica una sola variable.

Ejemplo:

```css
:root {
  --color-texto: #26211d;
  --color-texto-suave: #6f6257;

  --color-fondo: #e4e2d0;
  --color-blanco: #fffdfa;

  --color-principal: #c85a36;
  --color-principal-oscuro: #a54325;
  --color-acento: #e2a16e;

  --color-producto: #f1e8d7;
}
```

### Archivos de estilos

La tienda está organizada de esta manera:

```text
styles.css
│
├── variables.css
├── base.css
├── components.css
├── header.css
├── hero.css
├── products.css
├── about.css
├── footer.css
├── terms.css
├── cart.css
└── responsive.css
```

### ¿Para qué sirve cada archivo?

**`variables.css`**  
Colores, sombras y valores generales.

**`base.css`**  
Configuración básica de la página.

**`components.css`**  
Elementos reutilizables como botones y textos destacados.

**`header.css`**  
Encabezado, logo, navegación y carrito.

**`hero.css`**  
Portada principal de la tienda.

**`products.css`**  
Catálogo, tarjetas, imágenes, precios y botones de productos.

**`about.css`**  
Sección "Nosotros".

**`footer.css`**  
Pie de página.

**`terms.css`**  
Términos, envíos, cambios y devoluciones.

**`cart.css`**  
Carrito lateral.

**`responsive.css`**  
Adaptación para celulares y pantallas pequeñas.

---

# 5. ARCHIVO PRINCIPAL DE ESTILOS

El archivo:

**`styles.css`**

es el encargado de conectar todos los archivos CSS.

Debe contener los `@import`:

```css
@import url("variables.css");
@import url("base.css");
@import url("components.css");
@import url("header.css");
@import url("hero.css");
@import url("products.css");
@import url("about.css");
@import url("footer.css");
@import url("terms.css");
@import url("cart.css");
@import url("responsive.css");
```

⚠️ Si creas un nuevo archivo CSS, recuerda conectarlo desde `styles.css`.

---

# 6. CAMBIAR LA PORTADA

La portada se encuentra en:

**`index.html`**

Busca la sección:

```html
<section class="hero" id="inicio">
```

Allí puedes modificar:

- Texto principal
- Descripción
- Botón
- Mensaje comercial

Por ejemplo:

```html
<p class="eyebrow">
  INSUMOS PARA PROFESIONALES DE LA BELLEZA
</p>

<h1>
  Todo lo que tu
  <br>
  <em>estudio necesita.</em>
</h1>
```

La portada está pensada especialmente para estudios de:

- Cejas
- Pestañas
- Depilación
- Cuidado facial
- Belleza profesional

---

# 7. IMÁGENES DE PRODUCTOS

Las imágenes deben estar dentro de:

```text
imagenes/
```

Ejemplo:

```text
imagenes/
├── cera.png
├── palitos100.png
├── producto3.png
└── producto4.png
```

Luego se indica la ruta en `products.json`:

```json
"image": "imagenes/producto3.png"
```

### Recomendación

Utiliza fotografías limpias y de buena calidad.

Es preferible mantener una presentación uniforme para que el catálogo conserve una apariencia profesional.

---

# 8. VER LA TIENDA CORRECTAMENTE

Como los productos se cargan desde:

```text
products.json
```

no se debe abrir `index.html` simplemente haciendo doble clic.

Debe utilizarse un servidor local.

### En Visual Studio Code

1. Abre la carpeta de **AV Insumos**.
2. Instala la extensión **Live Server**.
3. Abre `index.html`.
4. Haz clic derecho sobre `index.html`.
5. Selecciona:

**Open with Live Server**

El navegador abrirá la tienda mediante una dirección local.

---

# 9. ESTRUCTURA RECOMENDADA DE LA TIENDA

La carpeta debe conservar una estructura similar a esta:

```text
AV-INSUMOS/
│
├── index.html
├── styles.css
├── script.js
├── products.json
│
├── variables.css
├── base.css
├── components.css
├── header.css
├── hero.css
├── products.css
├── about.css
├── footer.css
├── terms.css
├── cart.css
├── responsive.css
│
└── imagenes/
    ├── cera.png
    ├── palitos100.png
    └── ...
```

---

# 10. REGLA IMPORTANTE

Para mantener la tienda ordenada:

### Productos
Modificar:

**`products.json`**

### WhatsApp
Modificar:

**`script.js`**

### Colores generales
Modificar:

**`variables.css`**

### Diseño del catálogo
Modificar:

**`products.css`**

### Portada
Modificar:

**`hero.css`** y el contenido correspondiente en **`index.html`**

### Carrito
Modificar:

**`cart.css`** y **`script.js`**

### Términos y condiciones
Modificar:

**`index.html`** y **`terms.css`**

### Celulares
Modificar:

**`responsive.css`**

---

# 11. ANTES DE MODIFICAR

Se recomienda hacer una copia de seguridad de la carpeta completa antes de realizar cambios importantes.

Especialmente antes de modificar:

- `index.html`
- `script.js`
- `products.json`
- `styles.css`

Un pequeño error en `products.json` o `script.js` puede impedir que los productos o el carrito funcionen correctamente.

---

# 12. RESUMEN RÁPIDO

| Quiero cambiar... | Archivo |
|---|---|
| Nombre del producto | `products.json` |
| Categoría | `products.json` |
| Descripción | `products.json` |
| Precio | `products.json` |
| Imagen | `products.json` + carpeta `imagenes` |
| Color de productos | `variables.css` |
| Colores generales | `variables.css` |
| WhatsApp | `script.js` |
| Portada | `index.html` / `hero.css` |
| Catálogo | `products.css` |
| Carrito | `cart.css` / `script.js` |
| Nosotros | `index.html` / `about.css` |
| Términos | `index.html` / `terms.css` |
| Pie de página | `index.html` / `footer.css` |
| Diseño celular | `responsive.css` |
| Conectar CSS | `styles.css` |

---

## PRINCIPIO DE LA ESTRUCTURA

La tienda está organizada para que cada parte tenga su lugar.

**Los datos viven en `products.json`.**  
**La lógica vive en `script.js`.**  
**Los colores viven en `variables.css`.**  
**El diseño se reparte entre los diferentes archivos CSS.**  
**La estructura y el contenido principal viven en `index.html`.**

Así, cuando llegue el momento de ampliar AV Insumos con más productos, categorías, fotografías o funciones, podremos hacerlo pieza por pieza, sin convertir nuevamente todo el proyecto en un solo archivo difícil de mantener.