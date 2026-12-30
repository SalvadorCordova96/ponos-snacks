// Ponos Snacks — experiencia móvil primero con carrusel, Mi pedido y ubicación GPS
// Los productos y precios están en data/menu.js

const STORAGE_KEY = "ponos_snacks_estado_v3";

// Renglones del carrito: { id, nombre, cantidad, nota }
let carrito = [];
const productos = new Map();

let categoriaActiva = MENU[0]?.categoria || "Hotdogs";
let toastTimer = null;
let itemModalEstado = null; // { nombre, editId, cantidad }
let ubicacionGPS = null; // { lat, lng } | null
let pasoPedido = "resumen"; // "resumen" | "entrega"

MENU.forEach((cat) => {
  cat.productos.forEach((p) => {
    productos.set(p.nombre, { ...p, emoji: cat.emoji, categoria: cat.categoria });
  });
});

const $ = (id) => document.getElementById(id);
const dinero = (n) => "$" + Number(n || 0).toLocaleString("es-MX");

function generarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizar(str) {
  return String(str ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function mostrarToast(texto) {
  const el = $("toast");
  if (!el) return;
  el.textContent = texto;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2400);
}

function cantidadProducto(nombre) {
  return carrito.reduce((sum, item) => (item.nombre === nombre ? sum + item.cantidad : sum), 0);
}

function totalCarrito() {
  let total = 0;
  let piezas = 0;
  carrito.forEach((item) => {
    const prod = productos.get(item.nombre);
    if (!prod) return;
    total += prod.precio * item.cantidad;
    piezas += item.cantidad;
  });
  return { total, piezas };
}

function esEscritorio() {
  return window.matchMedia("(min-width: 1080px)").matches;
}

// ---------- Persistencia local ----------
function guardarEstado() {
  try {
    const entregaEl = document.querySelector('input[name="entrega"]:checked');
    const data = {
      carrito,
      entrega: entregaEl ? entregaEl.value : "domicilio",
      nombre: $("nombre").value,
      direccion: $("direccion-entrega").value,
      refs: $("direccion-refs").value,
      notas: $("notas").value,
      ubicacionGPS,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Almacenamiento no disponible
  }
}

function cargarEstado() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("ponos_snacks_estado_v2");
    if (!raw) return;
    const data = JSON.parse(raw);
    if (Array.isArray(data.carrito)) {
      carrito = data.carrito
        .filter((item) => item && productos.has(item.nombre) && Number(item.cantidad) > 0)
        .map((item) => ({
          id: typeof item.id === "string" && item.id ? item.id : generarId(),
          nombre: item.nombre,
          cantidad: Math.max(1, Math.floor(Number(item.cantidad))),
          nota: typeof item.nota === "string" ? item.nota.trim() : "",
        }));
    }
    if (data.entrega === "recoger" || data.entrega === "domicilio") {
      const radio = document.querySelector(`input[name="entrega"][value="${data.entrega}"]`);
      if (radio) radio.checked = true;
    }
    if (typeof data.nombre === "string") {
      $("nombre").value = data.nombre;
      $("nombre-inicial").value = data.nombre;
    }
    if (typeof data.direccion === "string") $("direccion-entrega").value = data.direccion;
    if (typeof data.refs === "string") $("direccion-refs").value = data.refs;
    if (typeof data.notas === "string") $("notas").value = data.notas;
    if (data.ubicacionGPS && typeof data.ubicacionGPS.lat === "number" && typeof data.ubicacionGPS.lng === "number") {
      ubicacionGPS = data.ubicacionGPS;
    }
  } catch {
    carrito = [];
  }
}

// ---------- Info del negocio y saludo inicial ----------
function inicializarInfoNegocio() {
  $("nombre-topbar").textContent = NEGOCIO.nombre;
  $("nombre-negocio").textContent = NEGOCIO.nombre;
  $("horario").textContent = NEGOCIO.horario;
  $("footer-nombre").textContent = NEGOCIO.nombre;
  $("footer-direccion").textContent = NEGOCIO.direccion;
  $("footer-horario").textContent = NEGOCIO.horario;

  const igUrl = `https://instagram.com/${encodeURIComponent(NEGOCIO.instagram)}`;
  $("nav-instagram").href = igUrl;
  $("footer-instagram").href = igUrl;
  $("footer-instagram").textContent = "@" + NEGOCIO.instagram;
}

function sincronizarSaludoNombre() {
  const nombre = $("nombre").value.trim();
  if (nombre) {
    $("greet-name").textContent = nombre;
    $("welcome-ask").hidden = true;
    $("welcome-greet").hidden = false;
  } else {
    $("welcome-ask").hidden = false;
    $("welcome-greet").hidden = true;
  }
}

$("form-nombre-inicial").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = $("nombre-inicial").value.trim();
  if (!val) {
    $("nombre-inicial").focus();
    return;
  }
  $("nombre").value = val;
  sincronizarSaludoNombre();
  actualizarVistaPrevia();
  guardarEstado();
  mostrarToast(`¡Hola, ${val}!`);
});

$("nombre-inicial").addEventListener("input", (e) => {
  $("nombre").value = e.target.value;
  actualizarVistaPrevia();
  guardarEstado();
});

$("btn-cambiar-nombre").addEventListener("click", () => {
  $("nombre-inicial").value = $("nombre").value;
  $("welcome-greet").hidden = true;
  $("welcome-ask").hidden = false;
  $("nombre-inicial").focus();
  $("nombre-inicial").select();
});

// ---------- Render seguro de fotos ----------
function renderFoto(p) {
  if (!p.imagen) {
    return `<div class="img-fallback" aria-hidden="true">${escapeHtml(p.emoji)}</div>`;
  }
  return `<img src="${escapeHtml(p.imagen)}" alt="${escapeHtml(p.nombre)}" loading="lazy" referrerpolicy="no-referrer" data-fallback-emoji="${escapeHtml(p.emoji)}">`;
}

document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    if (!img.dataset.fallbackEmoji) return;
    const fallback = document.createElement("div");
    fallback.className = "img-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = img.dataset.fallbackEmoji;
    img.replaceWith(fallback);
  },
  true
);

// Etiquetas cortas solo para la barra inferior del celular para que quepan las 6 (incluyendo Bebidas)
const DOCK_LABELS = {
  Hamburguesas: "Burgers",
  Sandwiches: "Sándwich",
};

// ---------- Navegación de categorías (dock móvil + tabs escritorio) ----------
function dibujarNavegacionCategorias() {
  $("bottom-dock").innerHTML = MENU.map(
    (cat) => `
      <button type="button" class="dock-tab${cat.categoria === categoriaActiva ? " active" : ""}" data-categoria="${escapeHtml(cat.categoria)}" aria-label="${escapeHtml(cat.categoria)}">
        <span class="dock-emoji" aria-hidden="true">${escapeHtml(cat.emoji)}</span>
        <span class="dock-label">${escapeHtml(DOCK_LABELS[cat.categoria] || cat.categoria)}</span>
      </button>`
  ).join("");

  $("categorias-desktop").innerHTML = MENU.map(
    (cat) => `
      <button type="button" class="cat-tab${cat.categoria === categoriaActiva ? " active" : ""}" data-categoria="${escapeHtml(cat.categoria)}">
        ${escapeHtml(cat.categoria)}
      </button>`
  ).join("");
}

function seleccionarCategoria(nombreCat) {
  categoriaActiva = nombreCat;
  $("buscar").value = "";
  $("limpiar-busqueda").hidden = true;
  $("search-results").hidden = true;
  $("carousel-section").hidden = false;
  $("menu").hidden = false;
  dibujarNavegacionCategorias();
  dibujarCarrusel();
  dibujarGridEscritorio();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Carrusel deslizable de la categoría activa ----------
function dibujarCarrusel() {
  const cat = MENU.find((c) => c.categoria === categoriaActiva) || MENU[0];
  if (!cat) return;

  $("carousel-cat-titulo").textContent = cat.categoria;
  if (cat.nota) {
    $("carousel-cat-nota").textContent = cat.nota;
    $("carousel-cat-nota").hidden = false;
  } else {
    $("carousel-cat-nota").hidden = true;
  }

  $("carousel-track").innerHTML = cat.productos
    .map((p) => {
      const full = { ...p, emoji: cat.emoji, categoria: cat.categoria };
      const cant = cantidadProducto(p.nombre);
      const safeName = escapeHtml(p.nombre);
      const btnLabel = cant > 0 ? `Agregar otro (${cant} en pedido)` : "Agregar";
      return `
        <article class="slide-card${cant > 0 ? " en-carrito" : ""}" data-detalle="${safeName}" tabindex="0" role="button" aria-label="Ver ${safeName}">
          <div class="slide-media${p.imagen ? "" : " sin-foto"}">${renderFoto(full)}</div>
          <div class="slide-body">
            <div class="slide-top-meta">
              <span class="slide-cat">${escapeHtml(cat.categoria)}</span>
              <span class="slide-price">${dinero(p.precio)}</span>
            </div>
            <h3>${safeName}</h3>
            <p class="slide-desc">${escapeHtml(p.descripcion || "Preparado al momento. Toca para agregar una nota o personalizarlo.")}</p>
            <button type="button" class="btn-slide-add${cant > 0 ? " agregado" : ""}" data-abrir-producto="${safeName}">${btnLabel}</button>
          </div>
        </article>`;
    })
    .join("");

  $("carousel-dots").innerHTML = cat.productos
    .map((_, idx) => `<span class="carousel-dot${idx === 0 ? " active" : ""}"></span>`)
    .join("");

  $("carousel-track").scrollLeft = 0;
  actualizarEstadoCarrusel();
}

function obtenerIndiceCarrusel() {
  const track = $("carousel-track");
  const slides = [...track.querySelectorAll(".slide-card")];
  if (!slides.length) return 0;
  const center = track.scrollLeft + track.clientWidth / 2;
  let bestIdx = 0;
  let bestDist = Infinity;
  slides.forEach((slide, idx) => {
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    const dist = Math.abs(slideCenter - center);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

function actualizarEstadoCarrusel() {
  const track = $("carousel-track");
  const total = track.querySelectorAll(".slide-card").length;
  if (!total) return;
  const idx = obtenerIndiceCarrusel();
  $("carousel-counter").textContent = `${idx + 1} / ${total}`;
  $("carousel-dots").querySelectorAll(".carousel-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === idx);
  });
}

function moverCarrusel(delta) {
  const track = $("carousel-track");
  const slides = [...track.querySelectorAll(".slide-card")];
  if (!slides.length) return;
  const targetIdx = Math.max(0, Math.min(slides.length - 1, obtenerIndiceCarrusel() + delta));
  slides[targetIdx].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}

$("carousel-track").addEventListener("scroll", () => {
  requestAnimationFrame(actualizarEstadoCarrusel);
});
$("carousel-prev").addEventListener("click", () => moverCarrusel(-1));
$("carousel-next").addEventListener("click", () => moverCarrusel(1));

// ---------- Cuadrícula completa en escritorio ----------
function renderTarjetaMenu(p) {
  const cant = cantidadProducto(p.nombre);
  const safeName = escapeHtml(p.nombre);
  const btnText = cant > 0 ? `Agregar (${cant})` : "Agregar";
  return `
    <article class="tarjeta${cant > 0 ? " en-carrito" : ""}" data-detalle="${safeName}" tabindex="0" role="button" aria-label="Ver ${safeName}">
      <div class="tarjeta-top">
        <div class="tarjeta-text">
          <h3>${safeName}</h3>
          ${p.descripcion ? `<p class="tarjeta-desc">${escapeHtml(p.descripcion)}</p>` : ""}
        </div>
        ${p.imagen ? `<div class="tarjeta-thumb">${renderFoto(p)}</div>` : ""}
      </div>
      <div class="tarjeta-foot">
        <span class="precio">${dinero(p.precio)}</span>
        <button type="button" class="btn-agregar${cant > 0 ? " agregado" : ""}" data-abrir-producto="${safeName}">${btnText}</button>
      </div>
    </article>`;
}

function dibujarGridEscritorio() {
  const cat = MENU.find((c) => c.categoria === categoriaActiva) || MENU[0];
  if (!cat) return;
  $("menu").innerHTML = `
    <div class="grid-heading">
      <h2>Todos en ${escapeHtml(cat.categoria)}</h2>
      <span>${cat.productos.length} opciones</span>
    </div>
    <div class="rejilla">
      ${cat.productos.map((p) => renderTarjetaMenu({ ...p, emoji: cat.emoji, categoria: cat.categoria })).join("")}
    </div>`;
}

// ---------- Búsqueda global ----------
function dibujarResultadosBusqueda(query) {
  const texto = normalizar(query.trim());
  if (!texto) {
    $("search-results").hidden = true;
    $("carousel-section").hidden = false;
    $("menu").hidden = false;
    return;
  }

  $("carousel-section").hidden = true;
  $("menu").hidden = true;
  $("search-results").hidden = false;

  const matches = [...productos.values()].filter(
    (p) =>
      normalizar(p.nombre).includes(texto) ||
      normalizar(p.descripcion).includes(texto) ||
      normalizar(p.categoria).includes(texto)
  );

  if (!matches.length) {
    $("search-results").innerHTML = `
      <div class="empty-state">
        <h3>Sin resultados</h3>
        <p>No encontramos productos que coincidan con "${escapeHtml(query.trim())}".</p>
        <button type="button" class="btn-secondary" id="btn-reset-busqueda">Limpiar búsqueda</button>
      </div>`;
    $("btn-reset-busqueda").addEventListener("click", () => {
      $("buscar").value = "";
      $("limpiar-busqueda").hidden = true;
      dibujarResultadosBusqueda("");
    });
    return;
  }

  $("search-results").innerHTML = `
    <p class="search-results-title">${matches.length} ${matches.length === 1 ? "resultado" : "resultados"}</p>
    <div class="rejilla">
      ${matches.map(renderTarjetaMenu).join("")}
    </div>`;
}

// ---------- Sincronización de botones en tarjetas y carrusel ----------
function sincronizarControlesProducto(nombre) {
  const cant = cantidadProducto(nombre);
  const enCarrito = cant > 0;
  const sel = CSS.escape(nombre);

  document.querySelectorAll(`[data-detalle="${sel}"]`).forEach((card) => {
    card.classList.toggle("en-carrito", enCarrito);
  });

  document.querySelectorAll(`.btn-slide-add[data-abrir-producto="${sel}"]`).forEach((btn) => {
    btn.classList.toggle("agregado", enCarrito);
    btn.textContent = enCarrito ? `Agregar otro (${cant} en pedido)` : "Agregar";
  });

  document.querySelectorAll(`.btn-agregar[data-abrir-producto="${sel}"]`).forEach((btn) => {
    btn.classList.toggle("agregado", enCarrito);
    btn.textContent = enCarrito ? `Agregar (${cant})` : "Agregar";
  });
}

// ---------- Construcción del mensaje WhatsApp en vivo ----------
function construirDireccionTexto() {
  const calle = $("direccion-entrega").value.trim();
  const refs = $("direccion-refs").value.trim();
  const partes = [];
  if (calle) partes.push(calle);
  if (refs) partes.push(refs);
  return partes.join(", ");
}

function construirMensaje({ paraPreview = false } = {}) {
  const nombreCliente = $("nombre").value.trim();
  const entregaChecked = document.querySelector('input[name="entrega"]:checked');
  const entrega = entregaChecked ? entregaChecked.value : "domicilio";
  const dirTexto = construirDireccionTexto();
  const notaGeneral = $("notas").value.trim();
  const { total } = totalCarrito();

  const nombreMostrar = nombreCliente || (paraPreview ? "___" : "");
  const lineas = [];

  if (nombreMostrar) {
    lineas.push(`Hola, mi nombre es ${nombreMostrar}.`);
  } else {
    lineas.push(`Hola ${NEGOCIO.nombre}.`);
  }

  if (entrega === "domicilio") {
    lineas.push("Voy a querer el siguiente pedido a domicilio:");
  } else {
    lineas.push("Voy a querer el siguiente pedido para pasar al local:");
  }

  if (carrito.length === 0) {
    lineas.push("• (Aún no has agregado productos)");
  } else {
    carrito.forEach((item) => {
      const p = productos.get(item.nombre);
      if (!p) return;
      const notaParte = item.nota ? ` (${item.nota})` : "";
      lineas.push(`• ${item.cantidad} x ${item.nombre}${notaParte} — ${dinero(p.precio * item.cantidad)}`);
    });
  }

  lineas.push("");
  if (entrega === "domicilio") {
    if (dirTexto) {
      lineas.push(`Dirección: ${dirTexto}`);
    } else if (paraPreview && !ubicacionGPS) {
      lineas.push("Dirección: ___");
    }
    if (ubicacionGPS) {
      lineas.push(`Ubicación GPS: https://maps.google.com/?q=${ubicacionGPS.lat.toFixed(6)},${ubicacionGPS.lng.toFixed(6)}`);
    }
  }

  lineas.push(`Total: ${dinero(total)}`);

  if (notaGeneral) {
    lineas.push(`Nota general: ${notaGeneral}`);
  }

  return lineas.join("\n");
}

function actualizarVistaPrevia() {
  const preview = construirMensaje({ paraPreview: true });
  $("pedido-preview").textContent = preview;
  $("pedido-preview-final").textContent = preview;

  const { piezas } = totalCarrito();
  const hayItems = piezas > 0;

  $("btn-copiar-resumen").disabled = !hayItems;
  $("btn-copiar-pedido").disabled = !hayItems;
  $("btn-ir-finalizar").disabled = !hayItems;

  const btnWa = $("btn-whatsapp");
  btnWa.classList.toggle("disabled", !hayItems);
  btnWa.setAttribute("aria-disabled", hayItems ? "false" : "true");
  if (hayItems) {
    btnWa.href = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(construirMensaje({ paraPreview: false }))}`;
  } else {
    btnWa.href = "#";
  }
}

function actualizarIndicadores() {
  const { total, piezas } = totalCarrito();
  $("topbar-count").textContent = String(piezas);
  $("topbar-total").textContent = dinero(total);
  $("pedido-resumen").textContent = `${piezas} ${piezas === 1 ? "producto" : "productos"}`;
  $("btn-vaciar").hidden = piezas === 0;
  actualizarVistaPrevia();
}

function dibujarPedido(resaltarId = null) {
  const { total } = totalCarrito();

  if (carrito.length === 0) {
    $("lista-pedido").innerHTML = `<p class="carrito-vacio">Tu pedido está vacío. Desliza los productos y toca "Agregar" para añadir tu nota y confirmarlos.</p>`;
  } else {
    $("lista-pedido").innerHTML = carrito
      .map((item) => {
        const p = productos.get(item.nombre);
        if (!p) return "";
        const resaltado = item.id === resaltarId ? " recien-agregado" : "";
        return `
          <div class="renglon${resaltado}" data-item-id="${escapeHtml(item.id)}">
            <div class="renglon-main">
              <div class="renglon-info">
                <div class="renglon-nombre">${escapeHtml(item.cantidad)} × ${escapeHtml(item.nombre)}</div>
                ${p.descripcion ? `<div class="renglon-desc">${escapeHtml(p.descripcion)}</div>` : ""}
                ${item.nota ? `<div class="renglon-nota">Nota: ${escapeHtml(item.nota)}</div>` : ""}
              </div>
              <span class="subtotal">${dinero(p.precio * item.cantidad)}</span>
            </div>
            <div class="renglon-actions">
              <div class="cantidad cantidad-sm">
                <button type="button" data-item-accion="menos" data-item-id="${escapeHtml(item.id)}" aria-label="Quitar uno">−</button>
                <span class="num">${item.cantidad}</span>
                <button type="button" data-item-accion="mas" data-item-id="${escapeHtml(item.id)}" aria-label="Agregar uno">+</button>
              </div>
              <div class="renglon-links">
                <button type="button" class="btn-item-action" data-item-accion="editar" data-item-id="${escapeHtml(item.id)}">Editar nota</button>
                <button type="button" class="btn-item-action danger" data-item-accion="quitar" data-item-id="${escapeHtml(item.id)}">Quitar</button>
              </div>
            </div>
          </div>`;
      })
      .join("");
  }

  $("total-pedido").textContent = dinero(total);
  actualizarIndicadores();
}

// ---------- Acciones sobre renglones ----------
function actualizarCantidadItem(id, delta) {
  const idx = carrito.findIndex((i) => i.id === id);
  if (idx === -1) return;
  const item = carrito[idx];
  const nueva = item.cantidad + delta;
  if (nueva <= 0) carrito.splice(idx, 1);
  else item.cantidad = nueva;
  sincronizarControlesProducto(item.nombre);
  dibujarPedido();
  guardarEstado();
}

function quitarItem(id) {
  const idx = carrito.findIndex((i) => i.id === id);
  if (idx === -1) return;
  const [removido] = carrito.splice(idx, 1);
  sincronizarControlesProducto(removido.nombre);
  dibujarPedido();
  guardarEstado();
}

// ---------- Pasos del panel Mi pedido ----------
function mostrarPasoPedido(paso) {
  pasoPedido = paso;
  $("pedido-step-resumen").hidden = paso !== "resumen";
  $("pedido-step-entrega").hidden = paso !== "entrega";
  $("form-error").hidden = true;
  actualizarVistaPrevia();
}

// ---------- Modal de producto (descripción + nota + Confirmar) ----------
function actualizarSubtotalModal() {
  if (!itemModalEstado) return;
  const p = productos.get(itemModalEstado.nombre);
  if (!p) return;
  const qtyEl = $("modal-qty-num");
  const btnEl = $("btn-confirmar-modal");
  if (qtyEl) qtyEl.textContent = String(itemModalEstado.cantidad);
  if (btnEl) {
    const accion = itemModalEstado.editId ? "Guardar cambios" : "Confirmar";
    btnEl.textContent = `${accion} · ${dinero(p.precio * itemModalEstado.cantidad)}`;
  }
}

function abrirModalProducto(nombre, editId = null) {
  const p = productos.get(nombre);
  if (!p) return;

  const existente = editId ? carrito.find((i) => i.id === editId) : null;
  itemModalEstado = {
    nombre,
    editId: existente ? existente.id : null,
    cantidad: existente ? existente.cantidad : 1,
  };
  const notaInicial = existente ? existente.nota : "";

  $("detalle-contenido").innerHTML = `
    <div class="foto-grande${p.imagen ? "" : " sin-foto"}">${renderFoto(p)}</div>
    <p class="detalle-cat">${escapeHtml(p.categoria)}</p>
    <h2>${escapeHtml(p.nombre)}</h2>

    <div class="detalle-contiene">
      <span class="detalle-label">Qué contiene</span>
      <p class="descripcion">${escapeHtml(p.descripcion || "Preparado al momento. Puedes indicar abajo si lo quieres sin algún ingrediente o con alguna indicación especial.")}</p>
    </div>

    <div class="modal-nota-campo">
      <label for="modal-nota">Nota para este producto (opcional)</label>
      <textarea id="modal-nota" rows="3" placeholder="Ej. sin cebolla, sin tomate, salsa aparte...">${escapeHtml(notaInicial)}</textarea>
    </div>

    <div class="modal-footer-bar">
      <div class="modal-qty-group">
        <span class="precio">${dinero(p.precio)}</span>
        <div class="cantidad">
          <button type="button" id="modal-qty-menos" aria-label="Quitar uno">−</button>
          <span class="num" id="modal-qty-num">${itemModalEstado.cantidad}</span>
          <button type="button" id="modal-qty-mas" aria-label="Agregar uno">+</button>
        </div>
      </div>
      <button type="button" class="btn-confirmar" id="btn-confirmar-modal">
        ${existente ? "Guardar cambios" : "Confirmar"} · ${dinero(p.precio * itemModalEstado.cantidad)}
      </button>
    </div>`;

  $("fondo-detalle").hidden = false;
  actualizarScrollLock();

  $("modal-qty-menos").addEventListener("click", () => {
    if (!itemModalEstado || itemModalEstado.cantidad <= 1) return;
    itemModalEstado.cantidad -= 1;
    actualizarSubtotalModal();
  });

  $("modal-qty-mas").addEventListener("click", () => {
    if (!itemModalEstado) return;
    itemModalEstado.cantidad += 1;
    actualizarSubtotalModal();
  });

  $("btn-confirmar-modal").addEventListener("click", confirmarModalProducto);
  if (esEscritorio()) $("modal-nota").focus();
}

function confirmarModalProducto() {
  if (!itemModalEstado) return;
  const { nombre, editId, cantidad } = itemModalEstado;
  if (!productos.has(nombre)) return;

  const notaInput = $("modal-nota");
  const nota = notaInput ? notaInput.value.trim() : "";
  let itemIdResaltado = null;

  if (editId) {
    const item = carrito.find((i) => i.id === editId);
    if (item) {
      item.cantidad = cantidad;
      item.nota = nota;
      itemIdResaltado = item.id;
    }
    mostrarToast(`${nombre} actualizado`);
  } else {
    const igual = carrito.find(
      (i) => i.nombre === nombre && normalizar(i.nota) === normalizar(nota)
    );
    if (igual) {
      igual.cantidad += cantidad;
      itemIdResaltado = igual.id;
    } else {
      const nuevo = { id: generarId(), nombre, cantidad, nota };
      carrito.push(nuevo);
      itemIdResaltado = nuevo.id;
    }
    mostrarToast(nota ? `Agregado: ${nombre} (${nota})` : `Agregado: ${nombre}`);
  }

  cerrarDetalle();
  sincronizarControlesProducto(nombre);
  dibujarPedido(itemIdResaltado);
  guardarEstado();
}

// ---------- Modales y scroll lock ----------
function actualizarScrollLock() {
  const detalleAbierto = !$("fondo-detalle").hidden;
  const pedidoAbierto = !$("fondo").hidden && !esEscritorio();
  document.body.classList.toggle("modal-open", detalleAbierto || pedidoAbierto);
}

function abrirPedido() {
  dibujarPedido();
  if (esEscritorio()) {
    $("panel-pedido").scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }
  mostrarPasoPedido("resumen");
  $("fondo").hidden = false;
  actualizarScrollLock();
}

function cerrarPedido() {
  $("fondo").hidden = true;
  actualizarScrollLock();
}

function cerrarDetalle() {
  $("fondo-detalle").hidden = true;
  itemModalEstado = null;
  actualizarScrollLock();
}

// ---------- Ubicación automática (GPS del celular) ----------
function sincronizarUIUbicacion() {
  const btn = $("btn-ubicacion");
  const label = $("btn-ubicacion-label");
  const status = $("gps-status");
  const quitar = $("btn-quitar-gps");

  if (ubicacionGPS) {
    btn.classList.add("listo");
    label.textContent = "Ubicación actual agregada";
    quitar.hidden = false;
    status.className = "gps-status";
    status.textContent = "Se incluirá un enlace de Google Maps con tu ubicación en el mensaje. Agrega calle o referencias abajo si quieres ser más específico.";
    status.hidden = false;
  } else {
    btn.classList.remove("listo");
    label.textContent = "Usar mi ubicación actual";
    quitar.hidden = true;
    status.hidden = true;
  }
}

$("btn-ubicacion").addEventListener("click", () => {
  const status = $("gps-status");
  const label = $("btn-ubicacion-label");

  if (!navigator.geolocation) {
    status.className = "gps-status error";
    status.textContent = "Tu navegador no permite obtener la ubicación automática. Escribe tu dirección abajo.";
    status.hidden = false;
    return;
  }

  label.textContent = "Obteniendo ubicación...";
  status.hidden = true;

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      ubicacionGPS = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      };
      sincronizarUIUbicacion();
      actualizarVistaPrevia();
      guardarEstado();
      mostrarToast("Ubicación agregada");
    },
    () => {
      label.textContent = "Usar mi ubicación actual";
      status.className = "gps-status error";
      status.textContent = "No se pudo obtener tu ubicación. Escribe tu calle y número abajo.";
      status.hidden = false;
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
});

$("btn-quitar-gps").addEventListener("click", () => {
  ubicacionGPS = null;
  sincronizarUIUbicacion();
  actualizarVistaPrevia();
  guardarEstado();
});

// ---------- Entrega y campos en vivo ----------
function sincronizarEntrega() {
  const checked = document.querySelector('input[name="entrega"]:checked');
  const esDomicilio = !checked || checked.value === "domicilio";
  $("campo-direccion").hidden = !esDomicilio;
  actualizarVistaPrevia();
  guardarEstado();
}

document.querySelectorAll('input[name="entrega"]').forEach((radio) =>
  radio.addEventListener("change", sincronizarEntrega)
);

["nombre", "direccion-entrega", "direccion-refs", "notas"].forEach((id) => {
  $(id).addEventListener("input", () => {
    $("form-error").hidden = true;
    if (id === "nombre") {
      $("nombre-inicial").value = $("nombre").value;
      sincronizarSaludoNombre();
    }
    actualizarVistaPrevia();
    guardarEstado();
  });
});

// ---------- Copiar mensaje ----------
async function copiarMensajeActual() {
  if (carrito.length === 0) return;
  const texto = construirMensaje({ paraPreview: false });
  try {
    await navigator.clipboard.writeText(texto);
    mostrarToast("Mensaje copiado");
  } catch {
    const area = document.createElement("textarea");
    area.value = texto;
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      mostrarToast("Mensaje copiado");
    } catch {
      mostrarToast("Selecciona el texto para copiarlo");
    }
    area.remove();
  }
}

$("btn-copiar-resumen").addEventListener("click", copiarMensajeActual);
$("btn-copiar-pedido").addEventListener("click", copiarMensajeActual);

// ---------- Validar antes de abrir WhatsApp ----------
function mostrarError(msg) {
  const el = $("form-error");
  el.textContent = msg;
  el.hidden = false;
}

$("btn-ir-finalizar").addEventListener("click", () => {
  if (carrito.length === 0) return;
  mostrarPasoPedido("entrega");
});

$("btn-volver-resumen").addEventListener("click", () => {
  mostrarPasoPedido("resumen");
});

$("btn-whatsapp").addEventListener("click", (e) => {
  if (carrito.length === 0) {
    e.preventDefault();
    mostrarError("Agrega al menos un producto antes de enviar tu pedido.");
    return;
  }

  const entrega = document.querySelector('input[name="entrega"]:checked').value;
  const nombre = $("nombre").value.trim();
  const dirTexto = construirDireccionTexto();

  if (!nombre) {
    e.preventDefault();
    mostrarError("Escribe tu nombre para que aparezca en el pedido.");
    $("nombre").focus();
    return;
  }

  if (entrega === "domicilio" && !dirTexto && !ubicacionGPS) {
    e.preventDefault();
    mostrarError("Escribe tu dirección o usa tu ubicación actual, o elige pasar al local.");
    $("direccion-entrega").focus();
    return;
  }

  $("form-error").hidden = true;
  $("btn-whatsapp").href = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(construirMensaje({ paraPreview: false }))}`;
});

// ---------- Delegación global de clics y teclado ----------
document.addEventListener("click", (e) => {
  const abrirBtn = e.target.closest("[data-abrir-producto]");
  if (abrirBtn) {
    e.stopPropagation();
    abrirModalProducto(abrirBtn.dataset.abrirProducto);
    return;
  }

  const itemBtn = e.target.closest("[data-item-accion]");
  if (itemBtn) {
    const id = itemBtn.dataset.itemId;
    const accion = itemBtn.dataset.itemAccion;
    if (accion === "mas") actualizarCantidadItem(id, 1);
    else if (accion === "menos") actualizarCantidadItem(id, -1);
    else if (accion === "quitar") quitarItem(id);
    else if (accion === "editar") {
      const item = carrito.find((i) => i.id === id);
      if (item) abrirModalProducto(item.nombre, item.id);
    }
    return;
  }

  const catBtn = e.target.closest("[data-categoria]");
  if (catBtn) {
    seleccionarCategoria(catBtn.dataset.categoria);
    return;
  }

  const tarjeta = e.target.closest("[data-detalle]");
  if (tarjeta) {
    abrirModalProducto(tarjeta.dataset.detalle);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!$("fondo-detalle").hidden) cerrarDetalle();
    else if (!$("fondo").hidden && !esEscritorio()) cerrarPedido();
    return;
  }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-detalle]")) {
    e.preventDefault();
    abrirModalProducto(e.target.dataset.detalle);
  }
});

window.addEventListener("resize", actualizarScrollLock);

$("btn-abrir-carrito").addEventListener("click", abrirPedido);
$("cerrar-panel").addEventListener("click", cerrarPedido);
$("cerrar-panel-2").addEventListener("click", cerrarPedido);
$("fondo").addEventListener("click", (e) => {
  if (e.target === e.currentTarget && !esEscritorio()) cerrarPedido();
});

$("cerrar-detalle").addEventListener("click", cerrarDetalle);
$("fondo-detalle").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) cerrarDetalle();
});

$("btn-vaciar").addEventListener("click", () => {
  const nombres = [...new Set(carrito.map((i) => i.nombre))];
  carrito = [];
  nombres.forEach(sincronizarControlesProducto);
  dibujarPedido();
  guardarEstado();
  mostrarToast("Pedido vaciado");
});

$("buscar").addEventListener("input", (e) => {
  const val = e.target.value;
  $("limpiar-busqueda").hidden = val.length === 0;
  dibujarResultadosBusqueda(val);
});

$("limpiar-busqueda").addEventListener("click", () => {
  $("buscar").value = "";
  $("limpiar-busqueda").hidden = true;
  dibujarResultadosBusqueda("");
  $("buscar").focus();
});

// ---------- Inicialización ----------
cargarEstado();
inicializarInfoNegocio();
sincronizarSaludoNombre();
sincronizarUIUbicacion();
sincronizarEntrega();
dibujarNavegacionCategorias();
dibujarCarrusel();
dibujarGridEscritorio();
dibujarPedido();
