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
      { nombre: "Hotdog Clásico", precio: 70, descripcion: "Pan de panadería, salchicha de pavo y tocino.", imagen: "/assets/aistudio/hotdog-clasico_2ef553fa.webp" },
      { nombre: "Hotdog Macho", precio: 95, descripcion: "Pan gourmet, salchicha de pavo y queso.", imagen: "/src/assets/images/hotdog_macho_1798597186143.jpg" },
      { nombre: "Hotdog Chilli", precio: 80, descripcion: "Salchicha envuelta en tocino con chilli beans.", imagen: "/assets/aistudio/hotdog-chilli_26f4cc34.webp" },
      { nombre: "Hotdog Buba", precio: 90, descripcion: "Pan de panadería, buba y tocino.", imagen: "/src/assets/images/hotdog_buba_1798597185180.jpg" },
      { nombre: "Hotdog 1/4 libra Costco", precio: 105, descripcion: "Salchicha de res 1/4 de libra, pan gourmet y tocino.", imagen: "/src/assets/images/hotdog_costco_cuarto_1798597184843.jpg" },
      { nombre: "Pipos", precio: 60, descripcion: "", imagen: "/src/assets/images/pipos_hotdog_1798597186584.jpg" },
      { nombre: "Pizza Dogs", precio: 130, descripcion: "Pepperoni, queso monterrey y salsa de tomate.", imagen: "/src/assets/images/pizza_dogs_1798597186631.jpg" },
      { nombre: "1/4 libra Estelar", precio: 135, descripcion: "Con papas, 3 boneless y 1 buba picada.", imagen: "/assets/aistudio/cuarto-libra-estelar_7795c996.webp" },
      { nombre: "Clásico Estelar", precio: 110, descripcion: "Hotdog clásico con boneless y bubas.", imagen: "/assets/aistudio/clasico-estelar_466730c5.webp" },
      { nombre: "Hawaiano Tropical", precio: 100, descripcion: "", imagen: "/src/assets/images/hawaiano_tropical_1798597188234.jpg" },
    ],
  },
  {
    categoria: "Hamburguesas",
    emoji: "🍔",
    nota: "Todas incluyen papas",
    productos: [
      { nombre: "Hamburguesa Clásica", precio: 105, descripcion: "Queso, tocino, rajas de chile California.", imagen: "/assets/aistudio/hamburguesa-clasica_e56e509e.webp" },
      { nombre: "Hamburguesa Crunch", precio: 135, descripcion: "Queso, tocino, BBQ y aros de cebolla.", imagen: "/src/assets/images/hamburguesa_crunch_1798593882305.jpg" },
      { nombre: "Hamburguesa Hawaiana", precio: 125, descripcion: "Queso, tocino, BBQ, piña y lechuga.", imagen: "/src/assets/images/hamburguesa_hawaiana_1798597205342.jpg" },
      { nombre: "Chilli Burger", precio: 125, descripcion: "Chilli beans, queso, tocino y aderezos.", imagen: "/src/assets/images/chilli_burger_1798597206577.jpg" },
      { nombre: "Hamburguesa de Boneless", precio: 125, descripcion: "Aderezo a elegir: buffalo, BBQ o chipotle.", imagen: "/src/assets/images/hamburguesa_boneless_1798597206532.jpg" },
      { nombre: "Hamburguesa Monster", precio: 220, descripcion: "3 carnes, 3 quesos, 2 panes y tocino.", imagen: "/assets/aistudio/hamburguesa-monster_4d598b13.webp" },
      { nombre: "Hamburguesa Estelar", precio: 150, descripcion: "Hamburguesa clásica con papas, 3 boneless y bubas.", imagen: "/src/assets/images/hamburguesa_estelar_1798593886554.jpg" },
      { nombre: "Hamburguesa Gourmet", precio: 160, descripcion: "", imagen: "/assets/aistudio/hamburguesa-gourmet_c03b2227.webp" },
      { nombre: "Hamburguesa Especial", precio: 140, descripcion: "", imagen: "/src/assets/images/hamburguesa_especial_1798597206759.jpg" },
      { nombre: "Hamburguesa Doble", precio: 160, descripcion: "Doble carne.", imagen: "/src/assets/images/hamburguesa_doble_v2_1798597235122.jpg" },
    ],
  },
  {
    categoria: "Sandwiches",
    emoji: "🥪",
    productos: [
      { nombre: "Sandwich de Boneless", precio: 130, descripcion: "Aderezos a elegir: buffalo, BBQ o chipotle.", imagen: "/src/assets/images/sandwich_boneless_1798597211093.jpg" },
      { nombre: "Sandwich de Pechuga", precio: 110, descripcion: "Pechuga guisada, aderezo a elegir.", imagen: "/src/assets/images/sandwich_pechuga_1798593651327.jpg" },
      { nombre: "Sandwich Americano", precio: 100, descripcion: "Jamón, queso amarillo y blanco, tocino.", imagen: "/src/assets/images/sandwich_americano_1798593650524.jpg" },
      { nombre: "Ensalada", precio: 100, descripcion: "", imagen: "/src/assets/images/ensalada_ponos_1798597207959.jpg" },
    ],
  },
  {
    categoria: "Entradas",
    emoji: "🍗",
    productos: [
      { nombre: "Aros de Cebolla", precio: 85, descripcion: "", imagen: "/src/assets/images/aros_de_cebolla_1798593884032.jpg" },
      { nombre: "Dedos de Queso", precio: 100, descripcion: "", imagen: "/assets/aistudio/dedos-de-queso_935034b4.webp" },
      { nombre: "Nachos", precio: 65, descripcion: "Con tocino y chilli beans.", imagen: "/src/assets/images/nachos_chilli_tocino_1798593884330.jpg" },
      { nombre: "Alitas (media)", precio: 110, descripcion: "", imagen: "/assets/aistudio/alitas_f31e7b4d.webp" },
      { nombre: "Alitas (orden)", precio: 170, descripcion: "", imagen: "/assets/aistudio/alitas_f31e7b4d.webp" },
      { nombre: "Boneless (media)", precio: 110, descripcion: "Aderezo a elegir: buffalo, BBQ o chipotle.", imagen: "/assets/aistudio/boneless_60c0e25a.webp" },
      { nombre: "Boneless (orden)", precio: 170, descripcion: "Aderezo a elegir: buffalo, BBQ o chipotle.", imagen: "/assets/aistudio/charola-boneless_ffb1d212.webp" },
      { nombre: "Boneless Gratinados", precio: 210, descripcion: "", imagen: "/src/assets/images/boneless_gratinados_1798597236451.jpg" },
      { nombre: "Nuggets", precio: 80, descripcion: "", imagen: "/src/assets/images/nuggets_ponos_1798597237173.jpg" },
      { nombre: "Bubas", precio: 95, descripcion: "", imagen: "/src/assets/images/bubas_studio_1798593650932.jpg" },
      { nombre: "Chicken Bake Costco", precio: 120, descripcion: "", imagen: "/src/assets/images/chicken_bake_costco_1798593649176.jpg" },
      { nombre: "Chicken Bake Estelar", precio: 170, descripcion: "Papas sazonadas, 3 boneless y chipotle.", imagen: "/src/assets/images/chicken_bake_estelar_1798593650594.jpg" },
      { nombre: "Cono Pono", precio: 220, descripcion: "", imagen: "/src/assets/images/cono_pono_1798597237241.jpg" },
    ],
  },
  {
    categoria: "Papas",
    emoji: "🍟",
    productos: [
      { nombre: "Papas a la Francesa (media)", precio: 60, descripcion: "", imagen: "/src/assets/images/papas_francesa_1798593885132.jpg" },
      { nombre: "Papas a la Francesa (grandes)", precio: 110, descripcion: "", imagen: "/src/assets/images/papas_francesa_1798593885132.jpg" },
      { nombre: "Papas Sazonadas Gajo (media)", precio: 90, descripcion: "", imagen: "/assets/aistudio/papas-gajo_e685bae8.webp" },
      { nombre: "Papas Sazonadas Gajo (grandes)", precio: 150, descripcion: "", imagen: "/assets/aistudio/papas-gajo_e685bae8.webp" },
      { nombre: "Salchipapas", precio: 85, descripcion: "Papas a la francesa con salchicha de pavo.", imagen: "/src/assets/images/salchipapas_1798597049084.jpg" },
      { nombre: "Salchipapas Jumbo", precio: 130, descripcion: "", imagen: "/src/assets/images/salchipapas_jumbo_1798597187564.jpg" },
      { nombre: "Chilli Cheese Fries", precio: 145, descripcion: "Carne de hamburguesa, papas a la francesa y queso.", imagen: "/src/assets/images/chilli_cheese_fries_1798593883321.jpg" },
      { nombre: "Papas Gratinadas Italianas", precio: 140, descripcion: "", imagen: "/assets/aistudio/papas-gratinadas_f3072733.webp" },
      { nombre: "Quesadilla Especial", precio: 60, descripcion: "", imagen: "/src/assets/images/quesadilla_especial_1798597048659.jpg" },
      { nombre: "Quesadilla Sencilla", precio: 35, descripcion: "", imagen: "/src/assets/images/quesadilla_sencilla_1798597050322.jpg" },
    ],
  },
  {
    categoria: "Bebidas",
    emoji: "🥤",
    productos: [
      { nombre: "Soda Coca", precio: 35, descripcion: "", imagen: "/src/assets/images/soda_coca_600_1798597044767.jpg" },
      { nombre: "Aguas", precio: 35, descripcion: "", imagen: "/src/assets/images/aguas_600_1798597048096.jpg" },
      { nombre: "Caprison", precio: 25, descripcion: "", imagen: "/src/assets/images/caprison_pouch_1798597236970.jpg" },
      { nombre: "Agua Natural", precio: 20, descripcion: "", imagen: "/src/assets/images/agua_natural_600_1798597235132.jpg" },
      { nombre: "Ponche Grande", precio: 70, descripcion: "", imagen: "/src/assets/images/ponche_grande_1l_1798597238587.jpg" },
      { nombre: "Té Grande", precio: 70, descripcion: "", imagen: "/src/assets/images/te_grande_1l_1798597047730.jpg" },
      { nombre: "Arizona", precio: 35, descripcion: "", imagen: "/src/assets/images/arizona_lata_1798597237651.jpg" },
    ],
  },
];
