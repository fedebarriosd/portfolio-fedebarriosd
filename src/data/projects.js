// Projects shown on the /projects page, grouped by category.
// A project with `img` renders as a card with a picture and a `cta` link;
// one without renders as a compact, fully-clickable card.
// `img` files live in /public. `tech` is a ' · ' separated list.
export const categories = [
  {
    name: "Sitios web",
    projects: [
      {
        title: "Progheads_PY",
        desc: "Página de rock progresivo con posts, reviews y noticias.",
        img: "/Progheads.webp",
        href: "https://www.progheads.org/",
        cta: "Ver en vivo",
        tech: "React · Vite · Bootstrap",
      },
      {
        title: "Teresa Galeano — Psicóloga",
        desc: "Página web profesional de la psicóloga Teresa Galeano.",
        img: "/Teresa-logo.svg",
        href: "https://teresagaleano.net/",
        cta: "Ver sitio",
        tech: "React · Vite · Bootstrap",
      },
      {
        title: "Novacare",
        desc: "Plataforma que conecta pacientes, profesionales e instituciones médicas con soluciones de financiamiento.",
        img: "/Novacare-logo.webp",
        href: "https://novacare.com.py/",
        cta: "Ver sitio",
        tech: "React · Vite · Tailwind",
      },
      {
        title: "Portfolio Personal",
        desc: "Mi portfolio con proyectos, habilidades y contacto.",
        img: "/Portfolio.webp",
        href: "https://www.fedebarriosd.com/",
        cta: "Ver sitio",
        tech: "React · Vite · Tailwind",
      },
      {
        title: "CSLUA",
        desc: "Club de Software Libre de la Universidad Americana",
        img: "/CSLUA.png",
        href: "https://cslua-website.vercel.app",
        cta: "Ver sitio",
        tech: "MERN",
      },
    ],
  },
  {
    name: "Entretenimiento & Juegos",
    projects: [
      {
        title: "Ajedrez en C",
        desc: "Juego de ajedrez completo programado en C usando Raylib.",
        img: "/Chess.webp",
        href: "https://github.com/Fedebarriosd/chess-c",
        cta: "Ver en GitHub",
        tech: "C · Raylib · CMake",
      },
      {
        title: "ASCII Cam",
        desc: "Filtro de webcam de ASCII art en tiempo real para OBS Studio en Windows.",
        img: "/AsciiCam.png",
        href: "https://github.com/Fedebarriosd/ASCII-cam",
        cta: "Ver en GitHub",
        tech: "Python · OBS Studio",
      },
      {
        title: "WT Rangefinder",
        desc: "Herramienta para estimar distancias en el minimapa de War Thunder a mano.",
        img: "/wt-rangefinder.webp",
        href: "https://github.com/Fedebarriosd/wt-rangefinder",
        cta: "Ver en GitHub",
        tech: "C++ · SDL2 · Dear ImGui · CMake",
      },
    ],
  },
  {
    name: "Herramientas",
    projects: [
      {
        title: "QR Generator",
        desc: "Generador de QR offline desde el navegador. Soporta URLs, texto, contactos vCard y WhatsApp.",
        href: "https://github.com/Fedebarriosd/qr-generator",
        tech: "HTML · JavaScript · QRious",
      },
      {
        title: "Automatools",
        desc: "Herramientas para trabajar con autómatas finitos deterministas y no deterministas.",
        href: "https://github.com/Fedebarriosd/Automatools",
        tech: "C · Graphviz",
      },
      {
        title: "face",
        desc: "Utilidades Bash: copia emoticones ASCII al portapapeles y gestiona el clipboard en Wayland, X11 y macOS.",
        href: "https://github.com/Fedebarriosd/face",
        tech: "Bash",
      },
      {
        title: "Full Page Screenshot",
        desc: "Captura fotografías de páginas web enteras. Nadie necesita saber.",
        href: "https://github.com/Fedebarriosd/Full-Page-Screenshot",
        tech: "JavaScript · Chrome Extension",
      },
    ],
  },
];
