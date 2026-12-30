// Ponos Snacks — lógica de la página de pedidos
// Los productos y precios están en data/menu.js

const carrito = new Map(); // nombre del producto -> cantidad
const productos = new Map(); // nombre -> { precio, descripcion, imagen, emoji }

MENU.forEach((cat) => {
  cat.productos.forEach((p) => productos.set(p.nombre, { ...p, emoji: cat.emoji }));
});

const $ = (id) => document.getElementById(id);
const dinero = (n) => "$" + n.toLocaleString("es-MX");

// ---------- Encabezado ----------
$("nombre-negocio").textContent = NEGOCIO.nombre;
$("direccion").textContent = "📍 " + NEGOCIO.direccion;
$("horario").textContent = "🕑 " + NEGOCIO.horario;
$("pie").textContent = NEGOCIO.nombre + " · Instagram: @" + NEGOCIO.instagram;

// ---------- Navegación por categorías ----------
$("categorias").innerHTML = MENU.map(
  (cat) => `<a href="#cat-${cat.categoria}">${cat.emoji} ${cat.categoria}</a>`
).join("");

// ---------- Dibujar el menú ----------
function controlCantidad(nombre) {
  const cant = carrito.get(nombre) || 0;
  return `
    <div class="cantidad" data-producto="${nombre}">
      <button data-accion="menos" aria-label="Quitar uno">−</button>
      <span class="num">${cant}</span>
      <button data-accion="mas" aria-label="Agregar uno">+</button>
    </div>`;
}

function dibujarMenu(filtro = "") {
  const texto = filtro.trim().toLowerCase();
  $("menu").innerHTML = MENU.map((cat) => {
    const lista = cat.productos.filter((p) => p.nombre.toLowerCase().includes(texto));
    if (!lista.length) return "";
    return `
      <section class="categoria" id="cat-${cat.categoria}">
        <h2>${cat.emoji} ${cat.categoria}</h2>
        ${cat.nota ? `<p class="nota">${cat.nota}</p>` : ""}
        <div class="rejilla">
          ${lista
            .map(
              (p) => `
            <article class="tarjeta" data-detalle="${p.nombre}">
              <div class="foto">${p.imagen ? `<img src="${p.imagen}" alt="${p.nombre}" loading="lazy">` : cat.emoji}</div>
              <div class="info">
                <h3>${p.nombre}</h3>
                <p class="precio">${dinero(p.precio)}</p>
                ${controlCantidad(p.nombre)}
              </div>
            </article>`
            )
            .join("")}
        </div>
      </section>`;
  }).join("");
}

// ---------- Carrito ----------
function totalCarrito() {
  let total = 0, piezas = 0;
  carrito.forEach((cant, nombre) => {
    total += productos.get(nombre).precio * cant;
    piezas += cant;
  });
  return { total, piezas };
}

function actualizarBarra() {
  const { total, piezas } = totalCarrito();
  $("barra-carrito").hidden = piezas === 0;
  $("barra-texto").textContent = `Ver mi pedido (${piezas})`;
  $("barra-total").textContent = dinero(total);
}

function cambiarCantidad(nombre, delta) {
  const nueva = (carrito.get(nombre) || 0) + delta;
  if (nueva <= 0) carrito.delete(nombre);
  else carrito.set(nombre, nueva);
  document.querySelectorAll(`.cantidad[data-producto="${CSS.escape(nombre)}"] .num`).forEach(
    (el) => (el.textContent = carrito.get(nombre) || 0)
  );
  actualizarBarra();
  if (!$("fondo").hidden) dibujarPedido();
}

// Clics en + / − (sin abrir el detalle) y en la tarjeta (abre detalle)
document.addEventListener("click", (e) => {
  const boton = e.target.closest(".cantidad button");
  if (boton) {
    e.stopPropagation();
    const nombre = boton.closest(".cantidad").dataset.producto;
    cambiarCantidad(nombre, boton.dataset.accion === "mas" ? 1 : -1);
    return;
  }
  const tarjeta = e.target.closest("[data-detalle]");
  if (tarjeta) abrirDetalle(tarjeta.dataset.detalle);
});

// ---------- Detalle del producto (se expande al tocarlo) ----------
function abrirDetalle(nombre) {
  const p = productos.get(nombre);
  $("detalle-contenido").innerHTML = `
    <div class="foto-grande">${p.imagen ? `<img src="${p.imagen}" alt="${p.nombre}">` : p.emoji}</div>
    <h2>${p.nombre}</h2>
    <p class="descripcion">${p.descripcion || "Pregunta por los ingredientes al hacer tu pedido."}</p>
    <div class="fila">
      <span class="precio">${dinero(p.precio)}</span>
      ${controlCantidad(nombre)}
    </div>`;
  $("fondo-detalle").hidden = false;
}
$("cerrar-detalle").addEventListener("click", () => ($("fondo-detalle").hidden = true));
$("fondo-detalle").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) e.currentTarget.hidden = true;
});

// ---------- Panel del pedido ----------
function dibujarPedido() {
  const { total } = totalCarrito();
  $("lista-pedido").innerHTML =
    [...carrito.entries()]
      .map(([nombre, cant]) => {
        const p = productos.get(nombre);
        return `
        <div class="renglon">
          <span>${nombre}</span>
          ${controlCantidad(nombre)}
          <span class="subtotal">${dinero(p.precio * cant)}</span>
        </div>`;
      })
      .join("") || "<p>Tu pedido está vacío.</p>";
  $("total-pedido").textContent = dinero(total);
}

$("barra-carrito").addEventListener("click", () => {
  dibujarPedido();
  $("fondo").hidden = false;
});
$("cerrar-panel").addEventListener("click", () => ($("fondo").hidden = true));
$("fondo").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) e.currentTarget.hidden = true;
});

// Mostrar/ocultar dirección según entrega
document.querySelectorAll('input[name="entrega"]').forEach((radio) =>
  radio.addEventListener("change", () => {
    $("direccion-entrega").style.display =
      document.querySelector('input[name="entrega"]:checked').value === "domicilio" ? "" : "none";
  })
);

// ---------- Buscador ----------
$("buscar").addEventListener("input", (e) => dibujarMenu(e.target.value));

// ---------- Enviar por WhatsApp ----------
$("btn-whatsapp").addEventListener("click", () => {
  if (carrito.size === 0) return;
  const { total } = totalCarrito();
  const entrega = document.querySelector('input[name="entrega"]:checked').value;
  const lineas = [`Hola ${NEGOCIO.nombre}, quiero hacer un pedido:`, ""];
  carrito.forEach((cant, nombre) => {
    const p = productos.get(nombre);
    lineas.push(`• ${cant} x ${nombre} — ${dinero(p.precio * cant)}`);
  });
  lineas.push("", `Total: ${dinero(total)}`);
  lineas.push(entrega === "domicilio" ? "Entrega: a domicilio" : "Entrega: recoger en el local");
  const nombre = $("nombre").value.trim();
  const direccion = $("direccion-entrega").value.trim();
  const notas = $("notas").value.trim();
  if (nombre) lineas.push(`Nombre: ${nombre}`);
  if (entrega === "domicilio" && direccion) lineas.push(`Dirección: ${direccion}`);
  if (notas) lineas.push(`Notas: ${notas}`);
  const url = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(lineas.join("\n"))}`;
  window.open(url, "_blank");
});

dibujarMenu();
actualizarBarra();
