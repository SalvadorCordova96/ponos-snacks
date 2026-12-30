# Ponos Snacks — Página de pedidos

Página web para que los clientes elijan su pedido y lo envíen por WhatsApp.

## Estructura del repositorio

```
ponos-snacks-web/
├── index.html          ← la página principal
├── css/
│   └── estilos.css     ← colores y diseño
├── js/
│   └── app.js          ← carrito, buscador y botón de WhatsApp
├── data/
│   └── menu.js         ← ⭐ AQUÍ se editan productos y PRECIOS
└── images/
    ├── logo.png        ← logo del local
    └── *.webp          ← fotos de productos
```

## Cómo cambiar un precio

1. Abre `data/menu.js`.
2. Busca el producto y cambia el número en `precio`.
3. Guarda y sube el cambio a GitHub. La página se actualiza sola.

Ahí mismo puedes cambiar descripciones, agregar productos nuevos
(copia una línea completa) y cambiar el número de WhatsApp que
recibe los pedidos (`whatsapp` en la parte de arriba del archivo).

## Cómo poner foto a un producto

1. Guarda la foto en la carpeta `images/` (ej. `images/hotdog-clasico.jpg`).
2. En `data/menu.js`, en ese producto, escribe `imagen: "images/hotdog-clasico.jpg"`.

Al tocar un producto en la página, se expande y muestra su foto
grande y su descripción.

## Cómo publicarla en GitHub Pages (gratis)

1. Crea un repositorio nuevo en GitHub (ej. `ponos-snacks`).
2. Sube **todo el contenido** de esta carpeta al repositorio
   (el `index.html` debe quedar en la raíz del repo).
3. En el repo ve a **Settings → Pages**.
4. En "Branch" elige `main` y carpeta `/ (root)`, y guarda.
5. En un par de minutos la página queda en
   `https://TU-USUARIO.github.io/ponos-snacks/`

Ese enlace es el que se comparte en Facebook, Instagram y WhatsApp.
