// ============================================================
//  MENÚ DE PONOS SNACKS — AQUÍ SE EDITAN LOS PRECIOS
// ============================================================
//  Para cambiar un precio: cambia el número en "precio" y guarda.
//  Para agregar un producto: copia una línea completa y pégala.
//  Para poner foto a un producto: guarda la foto en la carpeta
//  "images" y escribe su nombre en "imagen" (ej. "images/bubas.webp").
//  Si "imagen" queda vacío (""), la tarjeta muestra un emoji.
//  La "descripcion" se ve al tocar el producto para expandirlo.
// ============================================================

const NEGOCIO = {
  nombre: "Ponos Snacks",
  direccion: "Av. Saturno 719, Valle de las Misiones, Mexicali",
  horario: "2:00 pm a 2:00 am · Martes cerrado",
  whatsapp: "526861403837", // número que recibe los pedidos (con lada 52)
  instagram: "ponos_snacks",
};

const MENU = [
  {
    categoria: "Hotdogs",
    emoji: "🌭",
    productos: [
      { nombre: "Hotdog Clásico", precio: 70, descripcion: "Pan de panadería, salchicha de pavo y tocino.", imagen: "" },
      { nombre: "Hotdog Macho", precio: 95, descripcion: "Pan gourmet, salchicha de pavo y queso.", imagen: "" },
      { nombre: "Hotdog Chilli", precio: 80, descripcion: "Salchicha envuelta en tocino con chilli beans.", imagen: "" },
      { nombre: "Hotdog Buba", precio: 90, descripcion: "Pan de panadería, buba y tocino.", imagen: "" },
      { nombre: "Hotdog 1/4 libra Costco", precio: 105, descripcion: "Salchicha de res 1/4 de libra, pan gourmet y tocino.", imagen: "" },
      { nombre: "Pipos", precio: 60, descripcion: "", imagen: "" },
      { nombre: "Pizza Dogs", precio: 130, descripcion: "Pepperoni, queso monterrey y salsa de tomate.", imagen: "" },
      { nombre: "1/4 libra Estelar", precio: 135, descripcion: "Con papas, 3 boneless y 1 buba picada.", imagen: "images/cuarto-libra-estelar.webp" },
      { nombre: "Clásico Estelar", precio: 110, descripcion: "Hotdog clásico con boneless y bubas.", imagen: "" },
      { nombre: "Hawaiano Tropical", precio: 100, descripcion: "", imagen: "" },
    ],
  },
  {
    categoria: "Hamburguesas",
    emoji: "🍔",
    nota: "Todas incluyen papas",
    productos: [
      { nombre: "Hamburguesa Clásica", precio: 105, descripcion: "Queso, tocino, rajas de chile California.", imagen: "" },
      { nombre: "Hamburguesa Crunch", precio: 135, descripcion: "Queso, tocino, BBQ y aros de cebolla.", imagen: "" },
      { nombre: "Hamburguesa Hawaiana", precio: 125, descripcion: "Queso, tocino, BBQ, piña y lechuga.", imagen: "" },
      { nombre: "Chilli Burger", precio: 125, descripcion: "Chilli beans, queso, tocino y aderezos.", imagen: "" },
      { nombre: "Hamburguesa de Boneless", precio: 125, descripcion: "Aderezo a elegir: buffalo, BBQ o chipotle.", imagen: "" },
      { nombre: "Hamburguesa Monster", precio: 220, descripcion: "3 carnes, 3 quesos, 2 panes y tocino.", imagen: "" },
      { nombre: "Hamburguesa Estelar", precio: 150, descripcion: "Hamburguesa clásica con papas, 3 boneless y bubas.", imagen: "" },
      { nombre: "Hamburguesa Gourmet", precio: 160, descripcion: "", imagen: "" },
      { nombre: "Hamburguesa Especial", precio: 140, descripcion: "", imagen: "" },
      { nombre: "Hamburguesa Doble", precio: 160, descripcion: "Doble carne.", imagen: "" },
    ],
  },
  {
    categoria: "Sandwiches",
    emoji: "🥪",
    productos: [
      { nombre: "Sandwich de Boneless", precio: 130, descripcion: "Aderezos a elegir: buffalo, BBQ o chipotle.", imagen: "" },
      { nombre: "Sandwich de Pechuga", precio: 110, descripcion: "Pechuga guisada, aderezo a elegir.", imagen: "images/sandwich-pechuga.webp" },
      { nombre: "Sandwich Americano", precio: 100, descripcion: "Jamón, queso amarillo y blanco, tocino.", imagen: "images/sandwich-americano.webp" },
      { nombre: "Ensalada", precio: 100, descripcion: "", imagen: "" },
    ],
  },
  {
    categoria: "Entradas",
    emoji: "🍗",
    productos: [
      { nombre: "Aros de Cebolla", precio: 85, descripcion: "", imagen: "" },
      { nombre: "Dedos de Queso", precio: 100, descripcion: "", imagen: "" },
      { nombre: "Nachos", precio: 65, descripcion: "Con tocino y chilli beans.", imagen: "" },
      { nombre: "Alitas (media)", precio: 110, descripcion: "", imagen: "" },
      { nombre: "Alitas (orden)", precio: 170, descripcion: "", imagen: "" },
      { nombre: "Boneless (media)", precio: 110, descripcion: "Aderezo a elegir: buffalo, BBQ o chipotle.", imagen: "" },
      { nombre: "Boneless (orden)", precio: 170, descripcion: "Aderezo a elegir: buffalo, BBQ o chipotle.", imagen: "" },
      { nombre: "Boneless Gratinados", precio: 210, descripcion: "", imagen: "" },
      { nombre: "Nuggets", precio: 80, descripcion: "", imagen: "" },
      { nombre: "Bubas", precio: 95, descripcion: "", imagen: "images/bubas.webp" },
      { nombre: "Chicken Bake Costco", precio: 120, descripcion: "", imagen: "images/chicken-bake.webp" },
      { nombre: "Chicken Bake Estelar", precio: 170, descripcion: "Papas sazonadas, 3 boneless y chipotle.", imagen: "images/chicken-bake-estelar.webp" },
      { nombre: "Cono Pono", precio: 220, descripcion: "", imagen: "" },
    ],
  },
  {
    categoria: "Papas",
    emoji: "🍟",
    productos: [
      { nombre: "Papas a la Francesa (media)", precio: 60, descripcion: "", imagen: "" },
      { nombre: "Papas a la Francesa (grandes)", precio: 110, descripcion: "", imagen: "" },
      { nombre: "Papas Sazonadas Gajo (media)", precio: 90, descripcion: "", imagen: "" },
      { nombre: "Papas Sazonadas Gajo (grandes)", precio: 150, descripcion: "", imagen: "" },
      { nombre: "Salchipapas", precio: 85, descripcion: "Papas a la francesa con salchicha de pavo.", imagen: "" },
      { nombre: "Salchipapas Jumbo", precio: 130, descripcion: "", imagen: "" },
      { nombre: "Chilli Cheese Fries", precio: 145, descripcion: "Carne de hamburguesa, papas a la francesa y queso.", imagen: "" },
      { nombre: "Papas Gratinadas Italianas", precio: 140, descripcion: "", imagen: "" },
      { nombre: "Quesadilla Especial", precio: 60, descripcion: "", imagen: "" },
      { nombre: "Quesadilla Sencilla", precio: 35, descripcion: "", imagen: "" },
    ],
  },
  {
    categoria: "Bebidas",
    emoji: "🥤",
    productos: [
      { nombre: "Soda Coca", precio: 35, descripcion: "", imagen: "" },
      { nombre: "Aguas", precio: 35, descripcion: "", imagen: "" },
      { nombre: "Caprison", precio: 25, descripcion: "", imagen: "" },
      { nombre: "Agua Natural", precio: 20, descripcion: "", imagen: "" },
      { nombre: "Ponche Grande", precio: 70, descripcion: "", imagen: "" },
      { nombre: "Té Grande", precio: 70, descripcion: "", imagen: "" },
      { nombre: "Arizona", precio: 35, descripcion: "", imagen: "" },
    ],
  },
];
