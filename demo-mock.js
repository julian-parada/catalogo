/* Demo de tienda: reemplaza Supabase por datos de ejemplo en memoria.
   Solo se carga en demo-tienda.html. Nada se guarda ni se envía a ningún lado:
   al recargar, todo vuelve a como estaba. */
(() => {
  const TIENDA = "demo";

  // Foto de ejemplo: bloque de color con el emoji del producto (se cambia por fotos reales)
  const foto = (color, emoji, texto) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
      <rect width="600" height="750" fill="${color}"/>
      <text x="300" y="380" font-size="220" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="640" font-size="34" font-family="Arial" fill="#333" text-anchor="middle">${texto}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };

  const CFG = {
    tienda_id: TIENDA,
    nombre_tienda: "Boutique Luna",
    paleta: "duo_noche",
    fuente: "moderno",
    logo_url: null,
    banner_url: null,
    mostrar_nombre: true,
    quitar_logo: false,
    quitar_banner: false,
    portada_titulo: "Nueva colección",
    portada_subtitulo: "Ropa, accesorios y perfumes para tu día a día",
    portada_boton: "Ver catálogo",
    portada_velo: true,
    portada_encuadre: "centro",
    whatsapp: "573000000000",
    instagram_url: "https://instagram.com",
    tiktok_url: "",
    facebook_url: "",
    footer_texto: "Boutique Luna · Ocaña, Norte de Santander",
    footer_direccion: "Calle 10 # 12-34, Ocaña",
    footer_horario: "Lunes a sábado, 9 a. m. a 7 p. m.",
    footer_mapa_url: "",
    pago_datafono: true,
    pago_addi: false,
    pago_sistecredito: false
  };

  const CATS = [
    { id: 1, nombre: "Ropa", en_menu: true, orden: 1, tienda_id: TIENDA },
    { id: 2, nombre: "Accesorios", en_menu: true, orden: 2, tienda_id: TIENDA },
    { id: 3, nombre: "Perfumes", en_menu: true, orden: 3, tienda_id: TIENDA },
    { id: 4, nombre: "Calzado", en_menu: true, orden: 4, tienda_id: TIENDA }
  ];
  const catPorId = Object.fromEntries(CATS.map((c) => [c.id, c]));

  // Productos de ejemplo: [nombre, categoría, precio, precio oferta, emoji, color, tallas]
  const LISTA = [
    ["Perfume floral rosa 100 ml", 3, 120000, null, "🌺", "#FBE9F3", ["100 ml"], "perfume-floral.jpg"],
    ["Perfume fresco masculino 100 ml", 3, 135000, null, "🧴", "#E6EEF7", ["100 ml"], "perfume-fresco.jpg"],
    ["Set de joyas corazón", 2, 65000, null, "💎", "#FFF4D6", ["Única"], "joyas-corazon.jpg"],
    ["Anillo solitario dorado", 2, 58000, null, "💍", "#FFF4D6", ["6", "7", "8"], "anillo-solitario.jpg"],
    ["Pantalón chino negro", 1, 85000, null, "👖", "#ECEBEF", ["30", "32", "34", "36"], "pantalon-chino.jpg"],
    ["Pantalón wide negro", 1, 79000, 69000, "👖", "#ECEBEF", ["S", "M", "L"], "pantalon-wide.jpg"],
    ["Chaqueta acolchada gris", 1, 120000, null, "🧥", "#E7E9EE", ["S", "M", "L", "XL"], "chaqueta-gris.jpg"],
    ["Body negro de encaje", 1, 35000, null, "🖤", "#ECEBEF", ["S", "M", "L"]],
    ["Blusa rosa básica", 1, 28000, 24000, "🌸", "#FCE4EC", ["S", "M", "L"]],
    ["Jean wide de tiro alto", 1, 65000, null, "👖", "#DDEBF7", ["8", "10", "12", "14"]],
    ["Vestido verde", 1, 55000, 46000, "💚", "#E2F5EA", ["S", "M"]],
    ["Chaqueta acolchada negra con capucha", 1, 135000, null, "🧥", "#ECEBEF", ["S", "M", "L"], "chaqueta-negra.jpg"],
    ["Tenis blancos con suela gris", 4, 95000, null, "👟", "#F2F2F7", ["36", "37", "38", "39"], "tenis-blancos.jpg"],
    ["Gorra beige bordada", 2, 45000, null, "🧢", "#F3EBDD", ["Única"], "gorra-beige.jpg"],
    ["Gorra negra con calavera", 2, 52000, null, "🧢", "#EEEEEE", ["Única"], "gorra-negra.jpg"]
  ];
  const PRENDAS = LISTA.map(([nombre, cat, precio, oferta, emoji, color, tallas, photo], i) => {
    const id = i + 1;
    return {
      id,
      tienda_id: TIENDA,
      nombre,
      descripcion: "Producto de ejemplo para conocer cómo se ve tu catálogo.",
      precio,
      precio_oferta: oferta,
      oferta_hasta: null,
      categoria_id: cat,
      categorias: { nombre: catPorId[cat].nombre },
      imagen: photo ? "img/demo/" + photo : foto(color, emoji, nombre),
      creado_en: new Date(Date.UTC(2026, 10, 1 + i)).toISOString(),
      por_encargo: false,
      encargo_tiempo: "",
      tallas: tallas.map((t, j) => ({ id: id * 100 + j, talla: t, disponible: true })),
      imagenes_prenda: [{ url: photo ? "img/demo/" + photo : foto(color, emoji, nombre + " (2)"), orden: 1 }]
    };
  });

  const TABLAS = { configuracion: [CFG], categorias: CATS, prendas: PRENDAS, promociones: [], promo_ajustes: [], cupones: [] };

  // Consulta encadenable: .select().eq().order()... devuelve {data, error} al hacer await
  function consulta(tabla) {
    let filas = (TABLAS[tabla] || []).slice();
    let modo = "lista";
    const q = new Proxy({}, {
      get(_, metodo) {
        if (metodo === "then") {
          const res = { data: modo === "lista" ? filas : (filas[0] || null), error: null };
          return (ok, err) => Promise.resolve(res).then(ok, err);
        }
        if (metodo === "maybeSingle" || metodo === "single") return () => { modo = "una"; return q; };
        if (metodo === "eq") return (c, v) => { filas = filas.filter((f) => f[c] === v); return q; };
        if (metodo === "order") return (c, o) => {
          const asc = !(o && o.ascending === false);
          filas.sort((a, b) => ((a[c] > b[c]) - (a[c] < b[c])) * (asc ? 1 : -1));
          return q;
        };
        if (metodo === "limit") return (n) => { filas = filas.slice(0, n); return q; };
        return () => q;   // select, in, gt, lt, etc.: no cambian los datos de ejemplo
      }
    });
    return q;
  }

  let ultimoPedido = 0;
  const rpc = async (nombre, args = {}) => {
    switch (nombre) {
      case "tienda_publica":
        return { data: [{ id: TIENDA, activa: true }], error: null };
      case "funciones_activas":
        return { data: { promos: "2030-12-31", cupones: "2030-12-31", cuenta: "2030-12-31" }, error: null };
      case "validar_cupon": {
        const ok = String(args.p_codigo || "").toUpperCase() === "DEMO10";
        return ok
          ? { data: { ok: true, codigo: "DEMO10", tipo: "pct", valor: 10, minimo: 0 }, error: null }
          : { data: { ok: false, motivo: "Ese cupón no existe en esta demo. Prueba con DEMO10." }, error: null };
      }
      case "crear_pedido":
        ultimoPedido += 1;
        return { data: "DEMO-" + String(1000 + ultimoPedido), error: null };
      case "obtener_pedido":
        return { data: null, error: null };
      default:
        return { data: null, error: { message: "No disponible en la demo" } };
    }
  };

  const archivos = {
    upload: async () => ({ data: null, error: { message: "Demo: no se suben archivos" } }),
    getPublicUrl: () => ({ data: { publicUrl: "" } }),
    remove: async () => ({ data: null, error: null })
  };

  const cliente = {
    from: (tabla) => consulta(tabla),
    rpc,
    storage: { from: () => archivos },
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      refreshSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } })
    },
    channel: () => ({ on() { return this; }, subscribe() { return this; } }),
    removeChannel: () => {}
  };

  // supabase-js ya cargó (defer): cambiamos solo createClient, así supabaseConfig.js usa la demo
  // Siempre reemplazamos la librería: así la demo no depende de la red para cargar
  window.supabase = { createClient: () => cliente };
})();
