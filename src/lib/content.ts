/* ------------------------------------------------------------------ */
/*  ESTADO FIT — contenido centralizado                                 */
/*  Cafetería fitness: postres saludables, altos en proteína y sin      */
/*  azúcar refinada. Hero réplica Kafoska + secciones estilo Loafly.    */
/*  Edita aquí textos, datos e imágenes.                                */
/* ------------------------------------------------------------------ */

export const site = {
  name: "ESTADO FIT",
  logoTop: "ESTADO",
  logoBottom: "FIT",
  tagline: "CAFETERÍA FITNESS",
  heroWord: "ESTADO",
  heroSubtitle: "Postres fit horneados cada mañana",
  heroSince: "Desde 2024",
  reserveLabel: "RESERVAR",
  concept:
    "Postres que se sienten como un premio y se digieren como una promesa cumplida: sin azúcar refinada, altos en proteína y con todo el sabor.",
  city: "Lima, Perú",
};

/* --------------------------- CONTACTO -------------------------- */
export const contact = {
  email: "hola@estadofit.pe",
  whatsapp: "51999999999",
  whatsappLabel: "+51 999 999 999",
  whatsappMsg: "¡Hola Estado Fit! Quiero reservar / pedir postres fit 💪",
};

export function whatsappUrl(
  message = contact.whatsappMsg,
  number = contact.whatsapp,
) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/* --------------------------- NAV ------------------------------- */
export const nav = [
  { label: "Categorías", href: "#categorias" },
  { label: "Carta", href: "#carta" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Galería", href: "#galeria" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

/* --------------------------- CATEGORÍAS ------------------------ */
export type Category = {
  id: string;
  name: string;
  count: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: "cuchareables",
    name: "Cuchareables",
    count: "6 sabores",
    image: "images/menu-cuch-lucuma.jpg",
  },
  {
    id: "cheesecakes",
    name: "Cheesecakes",
    count: "4 sabores",
    image: "images/menu-cheesecake-frio.jpg",
  },
  {
    id: "bowls",
    name: "Bowls",
    count: "3 sabores",
    image: "images/menu-bowl-tiramisu.jpg",
  },
  {
    id: "tortas",
    name: "Tortas Fit",
    count: "5 sabores",
    image: "images/menu-carrot-cake.jpg",
  },
];

/** Fotos del menú para el marquee de "Lo fresco de la semana". */
export const marqueeImages = [
  { src: "images/menu-cuch-sexy-fit.jpg", alt: "Cuchareable Sexy Fit" },
  { src: "images/menu-lucuma.jpg", alt: "Tentación de Lúcuma" },
  { src: "images/menu-red-velvet.jpg", alt: "Red Velvet" },
  { src: "images/menu-cheesecake-pistacho.jpg", alt: "Cheesecake de Pistacho" },
  { src: "images/menu-bowl-3-leches.jpg", alt: "Bowl 3 Leches" },
  { src: "images/menu-chocotorta.jpg", alt: "Chocotorta" },
  { src: "images/menu-pye-limon.jpg", alt: "Pye de Limón" },
  { src: "images/menu-cuch-tres-leches.jpg", alt: "Cuchareable Tres Leches" },
];

/* --------------------------- PRODUCTOS -------------------------- */
export type Product = {
  id: string;
  name: string;
  category: string;
  desc: string;
  price: string;
  image: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "sexy-fit",
    name: "Cuchareable Sexy Fit",
    category: "Cuchareables",
    desc: "Capas de bizcocho de cacao, crema proteica y crocante de almendras.",
    price: "S/ 15",
    image: "images/menu-cuch-sexy-fit.jpg",
    badge: "Best seller",
  },
  {
    id: "lucuma",
    name: "Tentación de Lúcuma",
    category: "Tortas Fit",
    desc: "Lúcuma peruana, base de avena y dátiles. Dulzor 100 % natural.",
    price: "S/ 18",
    image: "images/menu-lucuma.jpg",
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    category: "Tortas Fit",
    desc: "Clásico red velvet en versión fit: betarraga, cacao y frosting de yogur griego.",
    price: "S/ 16",
    image: "images/menu-red-velvet.jpg",
  },
  {
    id: "pistacho",
    name: "Cheesecake de Pistacho",
    category: "Cheesecakes",
    desc: "Cremoso de queso light y pistachos tostados sobre base de granola.",
    price: "S/ 19",
    image: "images/menu-cheesecake-pistacho.jpg",
    badge: "Nuevo",
  },
  {
    id: "bowl-3-leches",
    name: "Bowl 3 Leches",
    category: "Bowls",
    desc: "Tres leches vegetales, bizcocho de avena y canela. Alto en proteína.",
    price: "S/ 17",
    image: "images/menu-bowl-3-leches.jpg",
  },
  {
    id: "pye-limon",
    name: "Pye de Limón",
    category: "Cuchareables",
    desc: "Curd de limón real con merengue ligero y base de galleta integral.",
    price: "S/ 14",
    image: "images/menu-pye-limon.jpg",
  },
];

/* --------------------------- NOSOTROS --------------------------- */
export const about = {
  eyebrow: "Nosotros",
  title: "Sin culpa. Sin azúcar refinada. Sin renunciar al antojo.",
  body: [
    "Estado Fit nació de una pregunta simple: ¿por qué un postre tiene que sabotear tu progreso? Empezamos horneando cuchareables proteicos en una cocina familiar y hoy somos la cafetería fitness donde el antojo y la disciplina se sientan en la misma mesa.",
    "Cada receta se endulza con frutas y dátiles, se hornea cada mañana y se mide en macros reales. Lo que no cambia nunca: el sabor va primero.",
  ],
  stats: [
    { value: 0, suffix: "%", label: "azúcar refinada" },
    { value: 20, suffix: "g+", label: "proteína por porción" },
    { value: 18, suffix: "", label: "recetas propias" },
  ],
  imageMain: "images/nosotros-main.jpg",
  imageDetail: "images/nosotros-detail.jpg",
};

/* --------------------------- TESTIMONIOS ------------------------ */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "El Cuchareable Sexy Fit me arruinó los postres normales. Cero pesadez, puro sabor y encima cuadra con mis macros.",
    name: "Valeria M.",
    role: "Atleta de crossfit",
    avatar: "images/avatar-1.jpg",
  },
  {
    quote:
      "Pedí la Tentación de Lúcuma sin esperar mucho… y ahora es mi cheat meal oficial de cada domingo. Excepto que no es cheat.",
    name: "Diego R.",
    role: "Corredor amateur",
    avatar: "images/avatar-2.jpg",
  },
  {
    quote:
      "Soy nutricionista y recomiendo Estado Fit a mis pacientes. Postres honestos: ingredientes reales y macros claros en la carta.",
    name: "Andrea S.",
    role: "Nutricionista deportiva",
    avatar: "images/avatar-3.jpg",
  },
  {
    quote:
      "El cheesecake de pistacho no tiene nada que envidiarle a uno tradicional. Volví tres veces la misma semana.",
    name: "Marco T.",
    role: "Entrenador personal",
    avatar: "images/avatar-4.jpg",
  },
];

/* --------------------------- GALERÍA ---------------------------- */
export const gallery = [
  { src: "images/prod-sexy-fit.jpg", alt: "Texturas de chocolate", tall: true },
  { src: "images/cat-bowls.jpg", alt: "Smoothie bowl de frutas" },
  { src: "images/gal-pan.jpg", alt: "Pan artesanal de masa madre" },
  { src: "images/cat-cheesecakes.jpg", alt: "Cheesecake con arándanos", tall: true },
  { src: "images/gal-granos.jpg", alt: "Granos de café tostados" },
  { src: "images/prod-pye-limon.jpg", alt: "Pye de limón artesanal" },
  { src: "images/nosotros-detail.jpg", alt: "Parfait de yogur y granola", tall: true },
  { src: "images/prod-3-leches.jpg", alt: "Torta tres leches" },
  { src: "images/cat-cuchareables.jpg", alt: "Verrines de postre" },
];

/* --------------------------- HORARIOS --------------------------- */
export const hours = [
  { day: "Lunes – Viernes", time: "8:00 a. m. – 9:00 p. m." },
  { day: "Sábado", time: "9:00 a. m. – 10:00 p. m." },
  { day: "Domingo", time: "9:00 a. m. – 6:00 p. m." },
];

/* --------------------------- REDES ------------------------------ */
export const socials = [
  { label: "Instagram", href: "https://instagram.com/estadofit" },
  { label: "TikTok", href: "https://tiktok.com/@estadofit" },
  { label: "Facebook", href: "https://facebook.com/estadofit" },
];
