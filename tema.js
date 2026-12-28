// tema.js: conecta los colores de TODAS las páginas a una sola paleta.
// Solo cambia colores de acento. Los fondos y grises de cada página no se tocan.

const PALETAS = {
    // ==========================================
  // PALETAS CLÁSICAS Y DE LUJO
  // ==========================================
  esmeralda_lujo: {
    acento:       "#059669", // Verde esmeralda
    acentoClaro:  "#10b981",
    acentoOscuro: "#064e3b",
    secundario:   "#fbbf24", // Dorado
    bg:           "#022c22", // Fondo verde muy oscuro
    bg2:          "#064e3b",
    card:         "#064e3b",
    texto:        "#ecfdf5",
    textoSuave:   "#a7f3d0",
    textoAcento:  "#ffffff",
    borde:        "#065f46"
  },
  borgona_oro: {
    acento:       "#9f1239", // Vino/Borgoña
    acentoClaro:  "#e11d48",
    acentoOscuro: "#4c0519",
    secundario:   "#d4af37", // Oro puro
    bg:           "#0c0002", 
    bg2:          "#1a0006",
    card:         "#26000b",
    texto:        "#fdf8f8",
    textoSuave:   "#d4a3ab",
    textoAcento:  "#ffffff",
    borde:        "#4c0519"
  },
  azul_marino_oro: {
    acento:       "#1e3a8a", // Azul marino clásico
    acentoClaro:  "#3b82f6",
    acentoOscuro: "#172554",
    secundario:   "#fbbf24", // Dorado
    bg:           "#0f172a",
    bg2:          "#1e293b",
    card:         "#1e293b",
    texto:        "#f8fafc",
    textoSuave:   "#94a3b8",
    textoAcento:  "#ffffff",
    borde:        "#334155"
  },
  marfil_minimal: {
    acento:       "#78350f", // Café oscuro / Chocolate
    acentoClaro:  "#b45309",
    acentoOscuro: "#451a03",
    secundario:   "#d97706",
    bg:           "#fafaf9", // Fondo marfil/beige
    bg2:          "#f5f5f4",
    card:         "#ffffff",
    texto:        "#1c1917", // Texto casi negro para contrastar
    textoSuave:   "#78716c",
    textoAcento:  "#ffffff",
    borde:        "#e7e5e4"
  },

  // ==========================================
  // PALETAS URBANAS Y DE ALTA COSTURA
  // ==========================================
  concreto_neon: {
    acento:       "#ea580c", // Naranja quemado urbano
    acentoClaro:  "#f97316",
    acentoOscuro: "#9a3412",
    secundario:   "#facc15",
    bg:           "#18181b", // Gris concreto
    bg2:          "#27272a",
    card:         "#27272a",
    texto:        "#fafafa",
    textoSuave:   "#a1a1aa",
    textoAcento:  "#ffffff",
    borde:        "#3f3f46"
  },
  cyberpunk_musico: {
    acento:       "#06b6d4", // Cyan brillante (estilo neón)
    acentoClaro:  "#22d3ee",
    acentoOscuro: "#0891b2",
    secundario:   "#d946ef", // Magenta neón
    bg:           "#000000", // Negro puro
    bg2:          "#09090b",
    card:         "#18181b",
    texto:        "#f4f4f5",
    textoSuave:   "#a1a1aa",
    textoAcento:  "#000000", // Texto negro sobre cyan para que se lea
    borde:        "#27272a"
  },
  blanco_negro: {
    acento:       "#000000", // Minimalismo total
    acentoClaro:  "#333333",
    acentoOscuro: "#000000",
    secundario:   "#666666",
    bg:           "#ffffff", 
    bg2:          "#f3f4f6",
    card:         "#ffffff",
    texto:        "#111827",
    textoSuave:   "#6b7280",
    textoAcento:  "#ffffff",
    borde:        "#e5e7eb"
  },

  // ==========================================
  // PALETAS FEMENINAS, DELICADAS Y MÍSTICAS
  // ==========================================
  rosa_pastel_crema: {
    acento:       "#f472b6", // Rosa suave
    acentoClaro:  "#fbcfe8",
    acentoOscuro: "#be185d",
    secundario:   "#fcd34d", // Amarillo suave
    bg:           "#fdf2f8", // Fondo rosa muy claro
    bg2:          "#ffffff",
    card:         "#ffffff",
    texto:        "#1f2937",
    textoSuave:   "#6b7280",
    textoAcento:  "#ffffff",
    borde:        "#fbcfe8"
  },
  menta_lavanda: {
    acento:       "#0d9488", // Verde menta
    acentoClaro:  "#2dd4bf",
    acentoOscuro: "#115e59",
    secundario:   "#c084fc", // Lavanda
    bg:           "#f0fdfa", // Fondo menta muy claro
    bg2:          "#ffffff",
    card:         "#ffffff",
    texto:        "#134e4a",
    textoSuave:   "#475569",
    textoAcento:  "#ffffff",
    borde:        "#ccfbf1"
  },
  amatista_mistico: {
    acento:       "#9333ea", // Púrpura místico
    acentoClaro:  "#c084fc",
    acentoOscuro: "#581c87",
    secundario:   "#f472b6", // Rosa vibrante
    bg:           "#09090b", 
    bg2:          "#18181b",
    card:         "#27272a",
    texto:        "#f4f4f5",
    textoSuave:   "#a1a1aa",
    textoAcento:  "#ffffff",
    borde:        "#3f3f46"
  },
  rosa: {
    acento:       "#ff1493",
    acentoClaro:  "#ff3ca7",
    acentoOscuro: "#b90069",
    secundario:   "#ffd400",
    bg:           "#070707",
    bg2:          "#0c0c0c",
    card:         "#121212",
    texto:        "#f7f7f7",
    textoSuave:   "#a9a9a9",
    textoAcento:  "#ffffff",  // color legible SOBRE el acento
    borde:        "#252525"
  },
  naranja: {
    acento:       "#f26a0f",
    acentoClaro:  "#ff8a3d",
    acentoOscuro: "#b84a00",
    secundario:   "#ffc233",
    bg:           "#0a0806",
    bg2:          "#100c07",
    card:         "#161210",
    texto:        "#f7f7f7",
    textoSuave:   "#a9a9a9",
    textoAcento:  "#111111",
    borde:        "#2a2318"
  },
  azul: {
    acento:       "#3b82f6",
    acentoClaro:  "#60a5fa",
    acentoOscuro: "#1d4ed8",
    secundario:   "#22d3ee",
    bg:           "#060a12",
    bg2:          "#0a1018",
    card:         "#0f1620",
    texto:        "#f7f7f7",
    textoSuave:   "#9aa4b3",
    textoAcento:  "#ffffff",
    borde:        "#1a2536"
  },
  morado: {
    acento:       "#8b5cf6",
    acentoClaro:  "#a78bfa",
    acentoOscuro: "#6d28d9",
    secundario:   "#f472b6",
    bg:           "#0b0812",
    bg2:          "#110d1a",
    card:         "#171224",
    texto:        "#f7f7f7",
    textoSuave:   "#a89bb8",
    textoAcento:  "#ffffff",
    borde:        "#271f3a"
  },
  verde: {
    acento:       "#16a34a",
    acentoClaro:  "#4ade80",
    acentoOscuro: "#166534",
    secundario:   "#facc15",
    bg:           "#050a07",
    bg2:          "#08120c",
    card:         "#0e1a12",
    texto:        "#f7f7f7",
    textoSuave:   "#9ab3a2",
    textoAcento:  "#ffffff",
    borde:        "#1a3020"
  },
  rojo: {
    acento:       "#e11d48",
    acentoClaro:  "#fb7185",
    acentoOscuro: "#9f1239",
    secundario:   "#fbbf24",
    bg:           "#0d0407",
    bg2:          "#12080b",
    card:         "#1a0d11",
    texto:        "#f7f7f7",
    textoSuave:   "#b3a0a5",
    textoAcento:  "#ffffff",
    borde:        "#2c1a1e"
  },

  // ==========================================
  // NUEVAS · OSCURAS
  // ==========================================
  noche_dorada: {
    acento:       "#d4af37", acentoClaro: "#f0d77a", acentoOscuro: "#9c7c1c",
    secundario:   "#f5f0e6",
    bg: "#0b0a08", bg2: "#13110d", card: "#1a1712",
    texto: "#f8f4ea", textoSuave: "#b5ab95", textoAcento: "#14110a", borde: "#2e281c"
  },
  liorelle_cafe: {
    acento:       "#d9a963", acentoClaro: "#ecc98f", acentoOscuro: "#a8783a",
    secundario:   "#e8b4b8",
    bg: "#1c130e", bg2: "#231912", card: "#2a1d16",
    texto: "#f5ece0", textoSuave: "#c9b8a6", textoAcento: "#1c130e", borde: "#4a3428"
  },
  grafito_lima: {
    acento:       "#a3e635", acentoClaro: "#bef264", acentoOscuro: "#65a30d",
    secundario:   "#22d3ee",
    bg: "#0c0d0f", bg2: "#121417", card: "#181b1f",
    texto: "#f4f6f2", textoSuave: "#9ca39a", textoAcento: "#0c0d0f", borde: "#262a2f"
  },
  oceano_coral: {
    acento:       "#fb7185", acentoClaro: "#fda4af", acentoOscuro: "#e11d48",
    secundario:   "#38bdf8",
    bg: "#07111f", bg2: "#0b1829", card: "#102035",
    texto: "#f1f6fd", textoSuave: "#93a7c0", textoAcento: "#1a0710", borde: "#1c3150"
  },
  cafe_caramelo: {
    acento:       "#e0a458", acentoClaro: "#f1c48a", acentoOscuro: "#a86b24",
    secundario:   "#f2e3c9",
    bg: "#140d09", bg2: "#1c130e", card: "#251a13",
    texto: "#fbf3e8", textoSuave: "#c0a690", textoAcento: "#1c120a", borde: "#3a2a1e"
  },
  aurora_boreal: {
    acento:       "#2dd4bf", acentoClaro: "#5eead4", acentoOscuro: "#0f766e",
    secundario:   "#a78bfa",
    bg: "#060b14", bg2: "#0a1220", card: "#0f1a2c",
    texto: "#eefbf8", textoSuave: "#8fa9b8", textoAcento: "#04201c", borde: "#1a2a40"
  },
  fucsia_neon: {
    acento:       "#e879f9", acentoClaro: "#f0abfc", acentoOscuro: "#a21caf",
    secundario:   "#facc15",
    bg: "#0d0612", bg2: "#140a1b", card: "#1c0f26",
    texto: "#fbf4ff", textoSuave: "#b49cc2", textoAcento: "#1f0a26", borde: "#33193f"
  },

  // ==========================================
  // NUEVAS · CLARAS
  // ==========================================
  perla_oro: {
    acento:       "#1c1917", acentoClaro: "#44403c", acentoOscuro: "#000000",
    secundario:   "#a17a1b",
    bg: "#faf8f3", bg2: "#ffffff", card: "#ffffff",
    texto: "#1c1917", textoSuave: "#6f675c", textoAcento: "#faf8f3", borde: "#ebe5d8"
  },
  arena_terracota: {
    acento:       "#c2410c", acentoClaro: "#ea580c", acentoOscuro: "#7c2d12",
    secundario:   "#4d7c0f",
    bg: "#faf5ef", bg2: "#fffdfa", card: "#ffffff",
    texto: "#2b1d14", textoSuave: "#7a6555", textoAcento: "#ffffff", borde: "#eddfd0"
  },
  cielo_limpio: {
    acento:       "#2563eb", acentoClaro: "#3b82f6", acentoOscuro: "#1e40af",
    secundario:   "#d97706",
    bg: "#f4f7fc", bg2: "#ffffff", card: "#ffffff",
    texto: "#0f172a", textoSuave: "#5b6577", textoAcento: "#ffffff", borde: "#dfe6f2"
  },
  salvia_natural: {
    acento:       "#4d7c0f", acentoClaro: "#65a30d", acentoOscuro: "#365314",
    secundario:   "#b45309",
    bg: "#f5f6f0", bg2: "#ffffff", card: "#ffffff",
    texto: "#1d2414", textoSuave: "#636b58", textoAcento: "#ffffff", borde: "#e1e5d6"
  },
  lavanda_suave: {
    acento:       "#7c3aed", acentoClaro: "#8b5cf6", acentoOscuro: "#5b21b6",
    secundario:   "#db2777",
    bg: "#f7f5fd", bg2: "#ffffff", card: "#ffffff",
    texto: "#1e1533", textoSuave: "#6b6280", textoAcento: "#ffffff", borde: "#e7e1f6"
  },
  durazno_fresco: {
    acento:       "#e8590c", acentoClaro: "#fd7e14", acentoOscuro: "#a63f06",
    secundario:   "#d6336c",
    bg: "#fff6f0", bg2: "#ffffff", card: "#ffffff",
    texto: "#2a1408", textoSuave: "#7d6252", textoAcento: "#ffffff", borde: "#f6e2d4"
  },
  // Innóvate Y&A (bolsos tejidos): negro, dorado y blanco
  innovate_lila: {
    acento:       "#1e1b1a", // Negro trapillo (botones)
    acentoClaro:  "#3a3533",
    acentoOscuro: "#0f0d0c",
    secundario:   "#c49a45", // Dorado herraje
    bg: "#faf7f2", bg2: "#ffffff", card: "#ffffff", // Blanco hilo
    texto: "#1e1b1a", textoSuave: "#5e5852", textoAcento: "#faf7f2",
    borde: "#e3ddf2"         // Toque lila del logo
  },
  innovate_cacao: {
    acento:       "#262321", // Carbón (botones)
    acentoClaro:  "#5b4335", // Cacao
    acentoOscuro: "#14110f",
    secundario:   "#b48a3e", // Oro viejo
    bg: "#f7f1e5", bg2: "#fffdf8", card: "#fffdf8", // Marfil
    texto: "#262321", textoSuave: "#6b625a", textoAcento: "#f7f1e5",
    borde: "#e6d9c2"         // Arena
  },
  innovate_noche: {
    acento:       "#c49a45", // Dorado herraje (botones)
    acentoClaro:  "#dcc08a",
    acentoOscuro: "#8a6a2b",
    secundario:   "#eadbb8", // Champaña
    bg: "#1e1b1a", bg2: "#24201e", card: "#2a2522", // Mismo negro del banner
    texto: "#faf7f2", textoSuave: "#c9c1b6", textoAcento: "#1e1b1a",
    borde: "#3a332c"
  },
  // Avora + Dúo Perfume (ropa premium y perfumería): blanco y dorado
  class_blanco: {
    acento:       "#111111", // Negro (botones), como el logo
    acentoClaro:  "#3a3a3a",
    acentoOscuro: "#000000",
    secundario:   "#a8916f", // Arena / madera de la tienda
    bg: "#f6f5f2", bg2: "#ecebe7", card: "#ffffff", // Blanco hueso
    texto: "#141414", textoSuave: "#6b6b6b", textoAcento: "#ffffff",
    borde: "#dddad3"
  },
  class_negro: {
    acento:       "#e9e6df", // Blanco hueso (botones)
    acentoClaro:  "#ffffff",
    acentoOscuro: "#cfc9bd",
    secundario:   "#a8916f", // Arena
    bg: "#121212", bg2: "#1a1a1a", card: "#1e1e1e", // Grafito
    texto: "#f2f2f2", textoSuave: "#9a9a9a", textoAcento: "#111111",
    borde: "#2c2c2c"
  },
  mia_coquetee: {
    acento:       "#d6618b", // Rosa moño (botones)
    acentoClaro:  "#f4a7c0",
    acentoOscuro: "#a8325f", // Rosa profundo (texto sobre claro)
    secundario:   "#e07a52", // Durazno/coral del "Coquetee"
    bg: "#fff5f8", bg2: "#ffffff", card: "#ffffff", // Blanco rosado
    texto: "#3b2a30", textoSuave: "#8a6b75", textoAcento: "#ffffff",
    borde: "#f6d5e1"
  },
  avora_oro: {
    acento:       "#c5a253", // Dorado champaña (botones)
    acentoClaro:  "#e3cd96",
    acentoOscuro: "#8a6d2c", // Dorado profundo (texto sobre blanco)
    secundario:   "#1a1712", // Negro de la etiqueta
    bg: "#fdfbf6", bg2: "#ffffff", card: "#ffffff", // Blanco cálido
    texto: "#1a1712", textoSuave: "#6e6557", textoAcento: "#1a1712",
    borde: "#efe5cf"
  },
  avora_marfil: {
    acento:       "#1a1712", // Negro (botones)
    acentoClaro:  "#3d372e",
    acentoOscuro: "#0d0b08",
    secundario:   "#c5a253", // Dorado champaña (detalles)
    bg: "#f8f3e8", bg2: "#fffdf8", card: "#fffdf8", // Marfil
    texto: "#1a1712", textoSuave: "#6e6557", textoAcento: "#f8f3e8",
    borde: "#e8dcc0"
  },
  // Dúo Perfume + Avora: sacada del banner (tienda oscura, rack dorado, foco cálido)
  duo_noche: {
    acento:       "#c9a45c", // Dorado del rack iluminado (botones)
    acentoClaro:  "#e2c98f", // Luz del foco
    acentoOscuro: "#8f733c",
    secundario:   "#efe3c4", // Champaña
    bg: "#110d09", bg2: "#17130e", card: "#1e1913", // Negro cálido del fondo
    texto: "#f6efe2", textoSuave: "#b3a68e", textoAcento: "#110d09",
    borde: "#2f281e"
  },
  claro: {
    // ✅ Paleta CLARA completa — antes era "blanco" y rompía todo
    acento:       "#ff1493",
    acentoClaro:  "#ff3ca7",
    acentoOscuro: "#b90069",
    secundario:   "#f59e0b",
    bg:           "#f7f7f7",
    bg2:          "#ffffff",
    card:         "#ffffff",
    texto:        "#111111",   // texto oscuro sobre fondo claro
    textoSuave:   "#555555",
    textoAcento:  "#ffffff",
    borde:        "#e5e5e5"
  },
  oscuro: {
    // ✅ Paleta OSCURA neutra (la que ya tienes por defecto)
    acento:       "#ff6a00",
    acentoClaro:  "#ff8a2a",
    acentoOscuro: "#c24800",
    secundario:   "#ffd400",
    bg:           "#070707",
    bg2:          "#0c0c0c",
    card:         "#121212",
    texto:        "#f7f7f7",
    textoSuave:   "#a9a9a9",
    textoAcento:  "#111111",
    borde:        "#252525"
  }
};






function hexARgb(hex){
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

/* ---------- Herramientas de color (contraste automático) ---------- */
const esHex = v => /^#[0-9a-f]{6}$/i.test(String(v || ""));
function rgbDe(hex){ const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function hexDe([r, g, b]){ return "#" + [r, g, b].map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join(""); }
// Mezcla a con b: t=0 → a, t=1 → b
function mezclar(a, b, t){ const A = rgbDe(a), B = rgbDe(b); return hexDe(A.map((x, i) => x + (B[i] - x) * t)); }
function luminancia(hex){
  return rgbDe(hex).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); })
    .reduce((acc, v, i) => acc + v * [.2126, .7152, .0722][i], 0);
}
function contraste(a, b){ const x = luminancia(a), y = luminancia(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
// Acerca un color al texto hasta que se lea bien sobre el fondo
function legibleSobre(color, fondo, texto, minimo){
  let c = color;
  for(let t = .1; contraste(c, fondo) < minimo && t <= 1; t += .1) c = mezclar(color, texto, t);
  return c;
}
// Blanco o casi negro: el que mejor se lea encima de un color
const textoSobre = color => contraste("#ffffff", color) >= contraste("#111111", color) ? "#ffffff" : "#111111";

/* ---------- Paleta personalizada: "personal:#acento:#secundario:oscuro|claro" ---------- */
function paletaPersonal(clave){
  const [, acento, secundario, modo] = String(clave).split(":");
  if(!esHex(acento) || !esHex(secundario)) return null;
  const oscuro = modo !== "claro";
  const base = oscuro
    ? { bg: mezclar("#09090b", acento, .05), bg2: mezclar("#0d0d10", acento, .07), card: mezclar("#141417", acento, .09),
        texto: "#f7f7f8", textoSuave: mezclar("#a3a3ad", acento, .12), borde: mezclar("#26262b", acento, .18) }
    : { bg: mezclar("#fafafa", acento, .035), bg2: "#ffffff", card: "#ffffff",
        texto: "#14141a", textoSuave: mezclar("#5f6170", acento, .1), borde: mezclar("#e6e6ea", acento, .14) };
  return {
    acento, secundario,
    acentoClaro: mezclar(acento, "#ffffff", .25),
    acentoOscuro: mezclar(acento, "#000000", .3),
    textoAcento: textoSobre(acento),
    ...base
  };
}

// Devuelve la paleta para una clave (de la lista o personalizada)
function obtenerPaleta(clave){
  if(String(clave || "").startsWith("personal:")) return paletaPersonal(clave) || PALETAS.rosa;
  return PALETAS[clave] || PALETAS.rosa;
}

function aplicarPaleta(clave){
  const p = obtenerPaleta(clave);
  const s = document.documentElement.style;

  // Colores de acento
  s.setProperty("--pink", p.acento);
  s.setProperty("--pink-light", p.acentoClaro);
  s.setProperty("--pink-dark", p.acentoOscuro);
  s.setProperty("--yellow", p.secundario);
  s.setProperty("--gold", p.secundario);

  // Fondos y textos
  s.setProperty("--black", p.bg);
  s.setProperty("--black-2", p.bg2);
  s.setProperty("--dark", p.card);
  s.setProperty("--dark-2", p.card);
  s.setProperty("--card", p.card);
  s.setProperty("--white", p.texto);
  s.setProperty("--soft-white", p.textoSuave);
  s.setProperty("--muted", p.textoSuave);
  s.setProperty("--line", p.borde);
  s.setProperty("--line-light", p.borde);

  // Colores RGBA
  s.setProperty("--pink-rgb", hexARgb(p.acento));
  s.setProperty("--yellow-rgb", hexARgb(p.secundario));
  s.setProperty("--bg-rgb", hexARgb(p.bg));
  s.setProperty("--texto-rgb", hexARgb(p.texto));

  // Derivados
  s.setProperty("--pink-soft", `rgba(${hexARgb(p.acento)}, .14)`);
  s.setProperty("--grad", `linear-gradient(100deg, ${p.acento} 0%, ${p.secundario} 100%)`);

  // Contraste automático: así ninguna paleta deja textos que no se leen
  //  --texto-acento     → letra ENCIMA del color principal (botones)
  //  --texto-secundario → letra ENCIMA del color secundario (botones al pasar el mouse)
  //  --acento-texto     → el color principal usado COMO letra sobre el fondo
  //  --secundario-texto → el color secundario usado COMO letra sobre el fondo
  const sobreAcento = contraste(p.textoAcento, p.acento) >= 3 ? p.textoAcento : textoSobre(p.acento);
  s.setProperty("--texto-acento", sobreAcento);
  s.setProperty("--texto-secundario", textoSobre(p.secundario));
  // Primero prueba los tonos de la misma paleta (más vivos); si ninguno se lee, lo acerca al texto
  const claroFondo = luminancia(p.bg) > .4;
  const tonos = claroFondo ? [p.acento, p.acentoOscuro] : [p.acento, p.acentoClaro];
  const tonoLegible = tonos.find(c => esHex(c) && contraste(c, p.bg) >= 4.5);
  s.setProperty("--acento-texto", tonoLegible || legibleSobre(claroFondo ? p.acentoOscuro : p.acentoClaro, p.bg, p.texto, 4.5));
  s.setProperty("--secundario-texto", legibleSobre(p.secundario, p.bg, p.texto, 4.5));

  // Compatibilidad con el viejo --orange
  s.setProperty("--orange", p.acento);

  // ¿Fondo claro u oscuro? style.css ajusta las partes que tenían negro fijo
  document.documentElement.dataset.fondo = claroFondo ? "claro" : "oscuro";
}

/* =========================================================
   ESTILOS DE LETRA
   Cada estilo = una letra para títulos + una para textos (Google Fonts).
   La tienda usa:  var(--font-titulo)  var(--font-texto)  var(--font-titulo-peso)
   ========================================================= */
const FUENTES = {
  moderno: { grupo: "urbana",
    nombre: "Moderna", descripcion: "Fuerte y llamativa",
    titulo: "'Bebas Neue', Impact, sans-serif", texto: "'Inter', system-ui, sans-serif", peso: 400,
    google: "family=Bebas+Neue&family=Inter:wght@400;500;600;700;800;900"
  },
  elegante: { grupo: "elegante",
    nombre: "Elegante", descripcion: "Fina, para marcas premium",
    titulo: "'Playfair Display', Georgia, serif", texto: "'Lato', system-ui, sans-serif", peso: 700,
    google: "family=Playfair+Display:wght@600;700;800&family=Lato:wght@400;700;900"
  },
  minimal: { grupo: "moderna",
    nombre: "Minimalista", descripcion: "Limpia y actual",
    titulo: "'Montserrat', system-ui, sans-serif", texto: "'Montserrat', system-ui, sans-serif", peso: 800,
    google: "family=Montserrat:wght@400;500;600;700;800;900"
  },
  urbano: { grupo: "urbana",
    nombre: "Urbana", descripcion: "Streetwear, deportiva",
    titulo: "'Anton', Impact, sans-serif", texto: "'Roboto', system-ui, sans-serif", peso: 400,
    google: "family=Anton&family=Roboto:wght@400;500;700;900"
  },
  clasico: { grupo: "elegante",
    nombre: "Clásica", descripcion: "Tradicional y confiable",
    titulo: "'Cormorant Garamond', Georgia, serif", texto: "'Nunito Sans', system-ui, sans-serif", peso: 700,
    google: "family=Cormorant+Garamond:wght@600;700&family=Nunito+Sans:wght@400;600;700;800;900"
  },
  divertido: { grupo: "divertida",
    nombre: "Divertida", descripcion: "Redondeada, para niños o regalos",
    titulo: "'Fredoka', system-ui, sans-serif", texto: "'Nunito', system-ui, sans-serif", peso: 600,
    google: "family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800;900"
  },
  delicado: { grupo: "femenina",
    nombre: "Delicada", descripcion: "Suave, para belleza o accesorios",
    titulo: "'Josefin Sans', system-ui, sans-serif", texto: "'Raleway', system-ui, sans-serif", peso: 700,
    google: "family=Josefin+Sans:wght@500;600;700&family=Raleway:wght@400;500;600;700;800;900"
  },
  lujo: { grupo: "elegante",
    nombre: "Lujo", descripcion: "Joyería, relojes, perfumes",
    titulo: "'Cinzel', Georgia, serif", texto: "'Lato', system-ui, sans-serif", peso: 700,
    google: "family=Cinzel:wght@600;700&family=Lato:wght@400;700;900"
  },
  editorial: { grupo: "elegante",
    nombre: "Editorial", descripcion: "Como revista de moda",
    titulo: "'DM Serif Display', Georgia, serif", texto: "'DM Sans', system-ui, sans-serif", peso: 400, mayusculas: false,
    google: "family=DM+Serif+Display&family=DM+Sans:wght@400;500;700;800;900"
  },
  tecnologica: { grupo: "moderna",
    nombre: "Tecnológica", descripcion: "Celulares, gadgets, gamer",
    titulo: "'Space Grotesk', system-ui, sans-serif", texto: "'Inter', system-ui, sans-serif", peso: 700,
    google: "family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700;800;900"
  },
  geometrica: { grupo: "moderna",
    nombre: "Geométrica", descripcion: "Redonda y moderna",
    titulo: "'Poppins', system-ui, sans-serif", texto: "'Poppins', system-ui, sans-serif", peso: 800,
    google: "family=Poppins:wght@400;500;600;700;800;900"
  },
  condensada: { grupo: "urbana",
    nombre: "Condensada", descripcion: "Deportes, tenis, gorras",
    titulo: "'Oswald', Impact, sans-serif", texto: "'Source Sans 3', system-ui, sans-serif", peso: 600,
    google: "family=Oswald:wght@500;600;700&family=Source+Sans+3:wght@400;600;700;800;900"
  },
  impacto: { grupo: "urbana",
    nombre: "Impacto", descripcion: "Gruesa, se ve desde lejos",
    titulo: "'Archivo Black', Impact, sans-serif", texto: "'Archivo', system-ui, sans-serif", peso: 400,
    google: "family=Archivo+Black&family=Archivo:wght@400;500;600;700;800;900"
  },
  artesanal: { grupo: "femenina",
    nombre: "Artesanal", descripcion: "Hecho a mano, postres, detalles",
    titulo: "'Pacifico', cursive", texto: "'Poppins', system-ui, sans-serif", peso: 400, mayusculas: false, deMano: true,
    google: "family=Pacifico&family=Poppins:wght@400;500;600;700;800;900"
  },
  suave: { grupo: "divertida",
    nombre: "Suave", descripcion: "Amable, bebés, mascotas",
    titulo: "'Quicksand', system-ui, sans-serif", texto: "'Quicksand', system-ui, sans-serif", peso: 700,
    google: "family=Quicksand:wght@500;600;700"
  },
  /* ---- Elegantes ---- */
  boutique: { grupo: "elegante",
    nombre: "Boutique", descripcion: "Fina y alargada, muy fashion",
    titulo: "'Italiana', Georgia, serif", texto: "'Jost', system-ui, sans-serif", peso: 400,
    google: "family=Italiana&family=Jost:wght@400;500;600;700;800;900"
  },
  vogue: { grupo: "elegante",
    nombre: "Vogue", descripcion: "Contraste alto, de revista",
    titulo: "'Bodoni Moda', Georgia, serif", texto: "'Jost', system-ui, sans-serif", peso: 700, mayusculas: false,
    google: "family=Bodoni+Moda:wght@600;700;800&family=Jost:wght@400;500;600;700;800;900"
  },
  sofisticada: { grupo: "elegante",
    nombre: "Sofisticada", descripcion: "Clásica y moderna a la vez",
    titulo: "'Marcellus', Georgia, serif", texto: "'Montserrat', system-ui, sans-serif", peso: 400,
    google: "family=Marcellus&family=Montserrat:wght@400;500;600;700;800;900"
  },
  chic: { grupo: "elegante",
    nombre: "Chic", descripcion: "Delicada con estilo francés",
    titulo: "'Gilda Display', Georgia, serif", texto: "'Lato', system-ui, sans-serif", peso: 400,
    google: "family=Gilda+Display&family=Lato:wght@400;700;900"
  },
  fashion: { grupo: "elegante",
    nombre: "Fashion", descripcion: "Gruesa con serifa, impactante",
    titulo: "'Abril Fatface', Georgia, serif", texto: "'Lato', system-ui, sans-serif", peso: 400, mayusculas: false,
    google: "family=Abril+Fatface&family=Lato:wght@400;700;900"
  },
  /* ---- Urbanas ---- */
  callejera: { grupo: "urbana",
    nombre: "Callejera", descripcion: "Bloque grueso, estilo street",
    titulo: "'Bungee', Impact, sans-serif", texto: "'Roboto', system-ui, sans-serif", peso: 400,
    google: "family=Bungee&family=Roboto:wght@400;500;700;900"
  },
  grafiti: { grupo: "urbana",
    nombre: "Grafiti", descripcion: "Como escrita con marcador",
    titulo: "'Permanent Marker', cursive", texto: "'Roboto', system-ui, sans-serif", peso: 400, deMano: true,
    google: "family=Permanent+Marker&family=Roboto:wght@400;500;700;900"
  },
  deportiva: { grupo: "urbana",
    nombre: "Deportiva", descripcion: "Veloz, para tenis y deportes",
    titulo: "'Russo One', Impact, sans-serif", texto: "'Roboto', system-ui, sans-serif", peso: 400,
    google: "family=Russo+One&family=Roboto:wght@400;500;700;900"
  },
  atletica: { grupo: "urbana",
    nombre: "Atlética", descripcion: "Alta y angosta, tipo camiseta",
    titulo: "'Teko', Impact, sans-serif", texto: "'Barlow', system-ui, sans-serif", peso: 600,
    google: "family=Teko:wght@500;600;700&family=Barlow:wght@400;500;600;700;800;900"
  },
  militar: { grupo: "urbana",
    nombre: "Militar", descripcion: "Estilo estampado, ropa urbana",
    titulo: "'Black Ops One', Impact, sans-serif", texto: "'Roboto', system-ui, sans-serif", peso: 400,
    google: "family=Black+Ops+One&family=Roboto:wght@400;500;700;900"
  },
  sport: { grupo: "urbana",
    nombre: "Sport", descripcion: "Condensada y gruesa",
    titulo: "'Barlow Condensed', Impact, sans-serif", texto: "'Barlow', system-ui, sans-serif", peso: 800,
    google: "family=Barlow+Condensed:wght@600;700;800;900&family=Barlow:wght@400;500;600;700;800;900"
  },
  /* ---- Modernas ---- */
  creativa: { grupo: "moderna",
    nombre: "Creativa", descripcion: "Ancha y con personalidad",
    titulo: "'Syne', system-ui, sans-serif", texto: "'Inter', system-ui, sans-serif", peso: 800,
    google: "family=Syne:wght@600;700;800&family=Inter:wght@400;500;600;700;800;900"
  },
  futurista: { grupo: "moderna",
    nombre: "Futurista", descripcion: "Redonda y ancha, muy actual",
    titulo: "'Unbounded', system-ui, sans-serif", texto: "'Inter', system-ui, sans-serif", peso: 700,
    google: "family=Unbounded:wght@500;600;700;800&family=Inter:wght@400;500;600;700;800;900"
  },
  fresca: { grupo: "moderna",
    nombre: "Fresca", descripcion: "Moderna y fácil de leer",
    titulo: "'Outfit', system-ui, sans-serif", texto: "'Outfit', system-ui, sans-serif", peso: 800,
    google: "family=Outfit:wght@400;500;600;700;800;900"
  },
  clara: { grupo: "moderna",
    nombre: "Clara", descripcion: "Súper legible, para todo",
    titulo: "'Lexend', system-ui, sans-serif", texto: "'Lexend', system-ui, sans-serif", peso: 800,
    google: "family=Lexend:wght@400;500;600;700;800;900"
  },
  /* ---- Femeninas y de mano ---- */
  caligrafia: { grupo: "femenina",
    nombre: "Caligrafía", descripcion: "Cursiva elegante, bodas y belleza",
    titulo: "'Great Vibes', cursive", texto: "'Lato', system-ui, sans-serif", peso: 400, mayusculas: false, deMano: true,
    google: "family=Great+Vibes&family=Lato:wght@400;700;900"
  },
  romantica: { grupo: "femenina",
    nombre: "Romántica", descripcion: "Cursiva alegre y femenina",
    titulo: "'Dancing Script', cursive", texto: "'Poppins', system-ui, sans-serif", peso: 700, mayusculas: false, deMano: true,
    google: "family=Dancing+Script:wght@600;700&family=Poppins:wght@400;500;600;700;800;900"
  },
  coqueta: { grupo: "femenina",
    nombre: "Coqueta", descripcion: "Cursiva suave, estilo coquette",
    titulo: "'Satisfy', cursive", texto: "'Quicksand', system-ui, sans-serif", peso: 400, mayusculas: false, deMano: true,
    google: "family=Satisfy&family=Quicksand:wght@500;600;700"
  },
  /* ---- Divertidas ---- */
  retro: { grupo: "divertida",
    nombre: "Retro", descripcion: "Cursiva gruesa de los 50",
    titulo: "'Lobster', cursive", texto: "'Poppins', system-ui, sans-serif", peso: 400, mayusculas: false, deMano: true,
    google: "family=Lobster&family=Poppins:wght@400;500;600;700;800;900"
  },
  vintage: { grupo: "divertida",
    nombre: "Vintage", descripcion: "Redonda estilo años 70",
    titulo: "'Righteous', system-ui, sans-serif", texto: "'Poppins', system-ui, sans-serif", peso: 400,
    google: "family=Righteous&family=Poppins:wght@400;500;600;700;800;900"
  },
  juguetona: { grupo: "divertida",
    nombre: "Juguetona", descripcion: "Gordita y alegre",
    titulo: "'Baloo 2', system-ui, sans-serif", texto: "'Nunito', system-ui, sans-serif", peso: 800,
    google: "family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800;900"
  },
  tierna: { grupo: "divertida",
    nombre: "Tierna", descripcion: "Redondita, dulces y detalles",
    titulo: "'Comfortaa', system-ui, sans-serif", texto: "'Nunito', system-ui, sans-serif", peso: 700,
    google: "family=Comfortaa:wght@500;600;700&family=Nunito:wght@400;600;700;800;900"
  }
};

// Grupos para mostrar los estilos ordenados en "Mi tienda"
const GRUPOS_FUENTE = {
  elegante: "Elegantes", urbana: "Urbanas y deportivas", moderna: "Modernas y limpias",
  femenina: "Femeninas y de mano", divertida: "Divertidas y suaves"
};

// Carga la letra desde Google Fonts (una sola vez por estilo) y la aplica a la página
function aplicarFuente(clave){
  const f = FUENTES[clave] || FUENTES.moderno;
  const id = "fuente-" + (FUENTES[clave] ? clave : "moderno");
  if(!document.getElementById(id)){
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?${f.google}&display=swap`;
    document.head.appendChild(link);
  }
  const raiz = document.documentElement.style;
  raiz.setProperty("--font-titulo", f.titulo);
  raiz.setProperty("--font-texto", f.texto);
  raiz.setProperty("--font-titulo-peso", String(f.peso));
  // Letras de mano o con serifa fina se ven mal en MAYÚSCULAS: esas van como se escriben
  raiz.setProperty("--titulo-transform", f.mayusculas === false ? "none" : "uppercase");
  // Letra cursiva de mano: solo en títulos; menús, botones y precios van con la letra normal (se leen mejor)
  document.documentElement.toggleAttribute("data-letra-mano", !!f.deMano);
}

/* =========================================================
   OPCIONES DE LOS PRODUCTOS
   Cada producto tiene opciones libres que escribe la tienda
   (ej. "S negro, M negro, XL azul" o "50 ml, 100 ml") y el comprador elige una.
   Si no escribe ninguna, el producto queda con una sola opción "Única"
   que no se muestra.
   ========================================================= */
const OPCION_UNICA = "Única";
function esOpcionUnica(valor){ return String(valor || "").trim().toLowerCase() === "única"; }

// Separa lo que escribió la tienda: por comas, saltos de línea o " - "
function separarOpciones(texto){
  const vistas = new Set();
  return String(texto || "")
    .split(/\s*(?:,|;|\n|\s[-–]\s)\s*/)
    .map(x => x.trim().replace(/\s+/g, " "))
    .filter(x => x && !vistas.has(x.toLowerCase()) && vistas.add(x.toLowerCase()));
}

/* =========================================================
   TIENDA ACTUAL (multi-tienda)
   ---------------------------------------------------------
   · Catálogo y pedido: la tienda sale del link  ?t=slug
   · Panel admin: la tienda sale del usuario logueado (no del link)
   Los demás scripts usan:
     await window.tiendaActual   → { id, slug, activa } o null
     await window.configTienda   → fila de "configuracion" o null
     linkTienda("pedido.html", { codigo }) → "pedido.html?t=slug&codigo=..."
     claveLocal("capCart")       → nombre para localStorage separado por tienda
   ========================================================= */

// Tienda que se abre cuando el link NO trae ?t= (para que los links viejos sigan funcionando).
// Déjalo en "" si prefieres que sin ?t= salga "Tienda no encontrada".
const TIENDA_POR_DEFECTO = "lookshop";

// Con o sin ".html": Cloudflare Pages muestra /admin en vez de /admin.html
const ES_PAGINA_ADMIN = /\/(admin|agregarPrenda|editarPrenda|ajustes|promociones)(\.html)?\/?$/i.test(location.pathname);

function limpiarSlug(valor){
  return String(valor || "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
}

// La tienda sale de ?t=slug (links de siempre) o de /slug (links limpios: el servidor deja window.TIENDA_SLUG)
const SLUG_URL = limpiarSlug(new URLSearchParams(location.search).get("t") || window.TIENDA_SLUG);

// localStorage es compartido por TODAS las tiendas (mismo dominio): cada clave lleva el slug
function leerLocal(clave){ try{ return localStorage.getItem(clave); }catch(e){ return null; } }
function guardarLocal(clave, valor){ try{ localStorage.setItem(clave, valor); }catch(e){} }

let SLUG_ACTUAL = ES_PAGINA_ADMIN
  ? (leerLocal("adminSlug") || SLUG_URL)          // en el panel: la última tienda que se abrió
  : (SLUG_URL || TIENDA_POR_DEFECTO);

function claveLocal(nombre){ return `${nombre}:${SLUG_ACTUAL || "_"}`; }

function linkTienda(pagina, extra){
  const params = new URLSearchParams();
  if(SLUG_ACTUAL) params.set("t", SLUG_ACTUAL);
  Object.entries(extra || {}).forEach(([k, v]) => params.set(k, v));
  const q = params.toString();
  return q ? `${pagina}?${q}` : pagina;
}

async function buscarTiendaPublica(slug){
  if(!slug) return null;
  const { data, error } = await supabaseClient.rpc("tienda_publica", { p_slug: slug });
  if(error){ console.error("No se pudo buscar la tienda:", error); return null; }
  return data && data.length ? { id: data[0].id, slug, activa: data[0].activa } : null;
}

window.tiendaActual = (async () => {
  try{
    if(ES_PAGINA_ADMIN){
      const { data: { session } } = await supabaseClient.auth.getSession();
      // Sin sesión (pantalla de login): si el link trae ?t=, se muestra la marca de esa tienda
      if(!session) return buscarTiendaPublica(SLUG_URL);

      // Hasta 3 intentos: un corte de señal o un token renovándose no debe sacar al usuario
      let data = null, error = null;
      for(let i = 0; i < 3; i++){
        ({ data, error } = await supabaseClient.rpc("mi_tienda_info"));
        if(!error) break;
        if(/jwt|token/i.test(error.message || "")) await supabaseClient.auth.refreshSession();
        await new Promise(r => setTimeout(r, 800 * (i + 1)));
      }
      if(error){ console.error("No se pudo leer tu tienda:", error); window.tiendaFallo = true; return null; }
      if(!data || !data.length) return null;          // usuario sin tienda asignada
      const t = data[0];
      SLUG_ACTUAL = t.slug;
      guardarLocal("adminSlug", t.slug);
      return t;                                       // { id, slug, nombre, activa, vence }
    }
    return buscarTiendaPublica(SLUG_ACTUAL);
  }catch(err){
    console.error(err);
    return null;
  }
})();

// Funciones extra que el superadmin le activó a esta tienda (sql/013):
//   await window.funcionesTienda → { promos: "2026-11-30", cupones: "...", cuenta: "..." } (fecha "hasta")
// Sin la migración o sin nada activo → {} y todo se ve como siempre.
window.funcionesTienda = window.tiendaActual
  .then(async tienda => {
    if(!tienda || tienda.activa === false) return {};
    const { data, error } = await supabaseClient.rpc("funciones_activas", { p_tienda: tienda.id });
    return error || !data || typeof data !== "object" ? {} : data;
  })
  .catch(() => ({}));

// Panel: la pestaña "Promociones" solo aparece si hay promos o cupones activos
if(ES_PAGINA_ADMIN){
  window.funcionesTienda.then(f => {
    if(!(f.promos || f.cupones)) return;
    const mostrar = () => document.querySelectorAll(".nav-promos").forEach(a => { a.hidden = false; });
    if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostrar); else mostrar();
  });
}

// 1) Aplica enseguida la paleta (y la letra) de la visita anterior a ESTA tienda (evita el parpadeo)
const paletaGuardada = leerLocal(claveLocal("tiendaPaleta"));
aplicarPaleta(paletaGuardada || "rosa");
if(!ES_PAGINA_ADMIN) aplicarFuente(leerLocal(claveLocal("tiendaFuente")) || "moderno");

// 2) Una sola consulta de configuración para toda la página.
//    Los demás scripts la reutilizan con:  const cfg = await window.configTienda;
window.configTienda = window.tiendaActual
  .then(async tienda => {
    if(!tienda) return null;
    const { data, error } = await supabaseClient
      .from("configuracion")
      .select("*")
      .eq("tienda_id", tienda.id)
      .maybeSingle();
    // Tienda vencida o suspendida: el servidor no devuelve su configuración
    if(error || !data){ if(error) console.error("No se pudo leer la configuración:", error); return null; }
    aplicarPaleta(data.paleta);
    guardarLocal(claveLocal("tiendaPaleta"), data.paleta);
    if(!ES_PAGINA_ADMIN){
      aplicarFuente(data.fuente);
      guardarLocal(claveLocal("tiendaFuente"), data.fuente || "moderno");
    }
    return data;
  })
  .catch(err => { console.error(err); return null; });

// 3) Primera visita sin paleta guardada: oculta la página hasta saber los colores
if(!paletaGuardada){
  const html = document.documentElement;
  html.style.visibility = "hidden";
  const mostrar = () => { html.style.visibility = ""; };
  window.configTienda.then(mostrar);
  setTimeout(mostrar, 1500);
}

// 4) Los links a index.html llevan a la tienda correcta (agrega ?t=slug)
window.tiendaActual.then(() => {
  const ajustarLinks = () => {
    document.querySelectorAll('a[href="index.html"], a[href^="index.html#"]').forEach(a => {
      const [pagina, ancla] = a.getAttribute("href").split("#");
      a.setAttribute("href", linkTienda(pagina) + (ancla ? "#" + ancla : ""));
    });
  };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", ajustarLinks);
  else ajustarLinks();
});


/* =========================================================
   CRÉDITO "Hecho con LinkTalogo" (pie de las tiendas y del pedido)
   Cambia aquí el WhatsApp donde te escriben los interesados.
   ========================================================= */
const EXHIBE_PRO = {
  nombre: "LinkTalogo",
  whatsapp: "573247348475"
};

function pintarCreditoExhibe(){
  document.querySelectorAll("[data-exhibe]").forEach(a => {
    const tienda = SLUG_ACTUAL ? ` (vi la tienda "${SLUG_ACTUAL}")` : "";
    const texto = `Hola ${EXHIBE_PRO.nombre}, quiero un catálogo como este para mi negocio${tienda}.`;
    a.href = `https://api.whatsapp.com/send?phone=${EXHIBE_PRO.whatsapp}&text=${encodeURIComponent(texto)}`;
    a.target = "_blank";
    a.rel = "noopener";
  });
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", pintarCreditoExhibe);
else pintarCreditoExhibe();
