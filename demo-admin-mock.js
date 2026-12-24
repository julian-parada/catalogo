/* Demo del panel de administración: simula Supabase en la memoria de la página.
   Se usa solo en demo-admin/*.html. Todo lo que cambies (productos, precios,
   categorías, promociones, cupones, ajustes) vive en la memoria de la página:
   al recargar o cerrar sesión, vuelve a como estaba. */
(() => {
  const TIENDA = "demo";
  const img = (f) => "/img/demo/" + f;
  const ahora = () => new Date().toISOString();

  const PRODUCTOS = [
    ["Perfume floral rosa 100 ml", 3, 120000, null, "perfume-floral.jpg", ["100 ml"]],
    ["Perfume fresco masculino 100 ml", 3, 135000, null, "perfume-fresco.jpg", ["100 ml"]],
    ["Set de joyas corazón", 2, 65000, null, "joyas-corazon.jpg", ["Única"]],
    ["Anillo solitario dorado", 2, 58000, null, "anillo-solitario.jpg", ["6", "7", "8"]],
    ["Pantalón chino negro", 1, 85000, null, "pantalon-chino.jpg", ["30", "32", "34", "36"]],
    ["Pantalón wide negro", 1, 79000, 69000, "pantalon-wide.jpg", ["S", "M", "L"]],
    ["Chaqueta acolchada gris", 1, 120000, null, "chaqueta-gris.jpg", ["S", "M", "L", "XL"]],
    ["Chaqueta acolchada negra con capucha", 1, 135000, null, "chaqueta-negra.jpg", ["S", "M", "L"]],
    ["Tenis blancos con suela gris", 4, 95000, null, "tenis-blancos.jpg", ["36", "37", "38", "39"]],
    ["Gorra beige bordada", 2, 45000, null, "gorra-beige.jpg", ["Única"]],
    ["Gorra negra con calavera", 2, 52000, null, "gorra-negra.jpg", ["Única"]]
  ];

  const DB = {
    configuracion: [{
      id: 1, tienda_id: TIENDA, nombre_tienda: "TiendaXY", paleta: "duo_noche", fuente: "moderno",
      logo_url: "https://linktalogo.com/img/demo/logo-tiendaxy.png",
      banner_url: "https://linktalogo.com/img/demo/banner-tiendaxy.jpg",
      mostrar_nombre: true, quitar_logo: false, quitar_banner: false,
      portada_titulo: "Nueva colección", portada_subtitulo: "Ropa, accesorios y perfumes para tu día a día",
      portada_boton: "Ver catálogo", portada_velo: true, portada_encuadre: "centro",
      whatsapp: "573001234567", instagram_url: "", tiktok_url: "", facebook_url: "",
      footer_texto: "TiendaXY · Ocaña, Norte de Santander", footer_direccion: "Calle 10 # 12-34, Ocaña",
      footer_horario: "Lunes a sábado, 9 a. m. a 7 p. m.", footer_mapa_url: "",
      pago_datafono: true, pago_addi: false, pago_sistecredito: false
    }],
    categorias: [
      { id: 1, tienda_id: TIENDA, nombre: "Ropa", en_menu: true, orden: 1 },
      { id: 2, tienda_id: TIENDA, nombre: "Accesorios", en_menu: true, orden: 2 },
      { id: 3, tienda_id: TIENDA, nombre: "Perfumes", en_menu: true, orden: 3 },
      { id: 4, tienda_id: TIENDA, nombre: "Calzado", en_menu: true, orden: 4 }
    ],
    prendas: PRODUCTOS.map(([nombre, cat, precio, oferta, foto], i) => ({
      id: i + 1, tienda_id: TIENDA, nombre, descripcion: "Producto de ejemplo.",
      precio, precio_oferta: oferta, oferta_hasta: null, categoria_id: cat,
      imagen: img(foto), creado_en: new Date(Date.UTC(2026, 10, 1 + i)).toISOString(),
      por_encargo: false, encargo_tiempo: ""
    })),
    tallas: [],
    imagenes_prenda: [],
    promo_ajustes: [],
    promociones: [],
    cupones: [],
    ventas: []
  };
  // Tallas e imágenes extra a partir de cada producto
  let idTalla = 1;
  PRODUCTOS.forEach((p, i) => {
    p[5].forEach((t) => DB.tallas.push({ id: idTalla++, prenda_id: i + 1, talla: t, disponible: true }));
    DB.imagenes_prenda.push({ id: i + 1, prenda_id: i + 1, url: img(p[4]), orden: 1 });
  });

  // Estado compartido entre las páginas del panel: se guarda en sessionStorage
  // (vive mientras la pestaña esté abierta). Al cerrar sesión se borra.
  const CLAVE = "demo-admin-estado";
  const ARCHIVOS = new Map();
  const guardar = () => {
    try { sessionStorage.setItem(CLAVE, JSON.stringify({ DB, ARCHIVOS: Object.fromEntries(ARCHIVOS) })); } catch (e) {}
  };
  try {
    const previo = JSON.parse(sessionStorage.getItem(CLAVE) || "null");
    if (previo) {
      Object.keys(previo.DB).forEach((k) => { DB[k] = previo.DB[k]; });
      Object.entries(previo.ARCHIVOS || {}).forEach(([k, v]) => ARCHIVOS.set(k, v));
    }
  } catch (e) {}

  // Relaciones que se unen al leer (select con paréntesis)
  const HIJOS = { tallas: "prenda_id", imagenes_prenda: "prenda_id" };

  const siguienteId = (tabla) => DB[tabla].reduce((m, f) => Math.max(m, Number(f.id) || 0), 0) + 1;
  const igual = (a, b) => String(a) === String(b);
  const copia = (f) => ({ ...f });

  function unir(fila, relaciones, tabla) {
    relaciones.forEach((r) => {
      if (r === "categorias") {
        const c = DB.categorias.find((x) => igual(x.id, fila.categoria_id));
        fila.categorias = c ? { nombre: c.nombre, id: c.id } : null;
      } else if (HIJOS[r]) {
        fila[r] = DB[r].filter((x) => igual(x[HIJOS[r]], fila.id)).map(copia);
      }
    });
    return fila;
  }

  class Consulta {
    constructor(tabla) {
      this.tabla = tabla; this.op = "select"; this.filtros = []; this.orden = [];
      this.limite = null; this.modo = "lista"; this.carga = null; this.campos = "*";
      this.conflicto = null; this.devolver = false;
    }
    select(campos) { this.campos = campos || "*"; this.devolver = true; return this; }
    insert(v) { this.op = "insert"; this.carga = v; return this; }
    update(v) { this.op = "update"; this.carga = v; return this; }
    upsert(v, o) { this.op = "upsert"; this.carga = v; this.conflicto = o && o.onConflict; return this; }
    delete() { this.op = "delete"; return this; }
    eq(c, v) { this.filtros.push((f) => igual(f[c], v)); return this; }
    neq(c, v) { this.filtros.push((f) => !igual(f[c], v)); return this; }
    in(c, arr) { this.filtros.push((f) => arr.some((v) => igual(f[c], v))); return this; }
    is(c, v) { this.filtros.push((f) => f[c] === v); return this; }
    gt(c, v) { this.filtros.push((f) => f[c] > v); return this; }
    gte(c, v) { this.filtros.push((f) => f[c] >= v); return this; }
    lt(c, v) { this.filtros.push((f) => f[c] < v); return this; }
    lte(c, v) { this.filtros.push((f) => f[c] <= v); return this; }
    order(c, o) { this.orden.push([c, !(o && o.ascending === false)]); return this; }
    limit(n) { this.limite = n; return this; }
    single() { this.modo = "una"; return this; }
    maybeSingle() { this.modo = "una_o_nula"; return this; }
    then(ok, err) { return this.correr().then(ok, err); }

    correr() {
      try { return Promise.resolve(this.ejecutar()); }
      catch (e) { return Promise.resolve({ data: null, error: { message: e.message } }); }
    }

    ejecutar() {
      const T = DB[this.tabla];
      if (!T) return { data: null, error: { message: "Tabla no disponible en la demo: " + this.tabla } };
      const cumple = (f) => this.filtros.every((fn) => fn(f));
      let filas;

      if (this.op === "insert") {
        const lista = Array.isArray(this.carga) ? this.carga : [this.carga];
        filas = lista.map((x) => {
          // Como en la base real: la tienda se asigna sola al insertar
          const extra = T[0] && "tienda_id" in T[0] ? { tienda_id: TIENDA } : {};
          const nueva = { id: siguienteId(this.tabla), creado_en: ahora(), ...extra, ...x };
          T.push(nueva); return nueva;
        });
      } else if (this.op === "upsert") {
        const claves = this.conflicto ? this.conflicto.split(",").map((s) => s.trim()) : ["id"];
        const lista = Array.isArray(this.carga) ? this.carga : [this.carga];
        filas = lista.map((x) => {
          const hallada = T.find((f) => claves.every((c) => igual(f[c], x[c])));
          if (hallada) { Object.assign(hallada, x); return hallada; }
          const nueva = { id: siguienteId(this.tabla), ...x }; T.push(nueva); return nueva;
        });
      } else if (this.op === "update") {
        filas = T.filter(cumple);
        filas.forEach((f) => Object.assign(f, this.carga));
      } else if (this.op === "delete") {
        filas = T.filter(cumple);
        filas.forEach((f) => T.splice(T.indexOf(f), 1));
      } else {
        filas = T.filter(cumple);
      }

      if (this.op !== "select") guardar();

      // Orden, límite y relaciones solo cuando hay que devolver filas
      if (this.op === "select" || this.devolver) {
        this.orden.slice().reverse().forEach(([c, asc]) =>
          filas.sort((a, b) => ((a[c] > b[c]) - (a[c] < b[c])) * (asc ? 1 : -1)));
        if (this.limite != null) filas = filas.slice(0, this.limite);
        const relaciones = [...this.campos.matchAll(/(\w+)\s*\(/g)].map((m) => m[1]);
        filas = filas.map((f) => unir(copia(f), relaciones, this.tabla));
      } else {
        filas = null;
      }

      if (this.modo === "una" || this.modo === "una_o_nula") {
        const primera = Array.isArray(filas) ? filas[0] || null : filas;
        if (this.modo === "una" && !primera) return { data: null, error: { message: "No se encontró la fila" } };
        return { data: primera, error: null };
      }
      return { data: filas, error: null };
    }
  }

  // Archivos: se guardan como data URL para que sobrevivan a cambiar de página
  const leerComoUrl = (archivo) => new Promise((ok, err) => {
    const lector = new FileReader();
    lector.onload = () => ok(lector.result);
    lector.onerror = err;
    lector.readAsDataURL(archivo);
  });
  const almacen = {
    from: () => ({
      upload: async (ruta, archivo) => {
        ARCHIVOS.set(ruta, await leerComoUrl(archivo));
        guardar();
        return { data: { path: ruta }, error: null };
      },
      getPublicUrl: (ruta) => ({ data: { publicUrl: ARCHIVOS.get(ruta) || "" } }),
      remove: async (rutas) => { (rutas || []).forEach((r) => ARCHIVOS.delete(r)); guardar(); return { data: null, error: null }; }
    })
  };

  const sesion = () => ({ user: { id: "demo", email: "demo@tiendaxy.com" }, access_token: "demo", expires_at: 4102444800 });

  const RPC = {
    mi_tienda_info: async () => ({ data: [{ id: TIENDA, slug: "demo", nombre: "TiendaXY", activa: true, vence: "2030-12-31" }], error: null }),
    funciones_activas: async () => ({ data: { promos: "2030-12-31", cupones: "2030-12-31", cuenta: "2030-12-31" }, error: null }),
    tienda_publica: async () => ({ data: [{ id: TIENDA, activa: true }], error: null })
  };

  const auth = {
    getSession: async () => ({ data: { session: sesion() }, error: null }),
    refreshSession: async () => ({ data: { session: sesion() }, error: null }),
    signInWithPassword: async () => ({ data: { session: sesion() }, error: null }),
    resetPasswordForEmail: async () => ({ data: {}, error: null }),
    updateUser: async () => ({ data: { user: { id: "demo" } }, error: null }),
    signOut: async () => { try { sessionStorage.removeItem(CLAVE); } catch (e) {} setTimeout(() => location.reload(), 50); return { error: null }; },
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } })
  };

  const cliente = {
    from: (tabla) => new Consulta(tabla),
    rpc: async (nombre, args) => (RPC[nombre] ? RPC[nombre](args) : { data: null, error: { message: "No disponible en la demo" } }),
    storage: almacen,
    auth,
    channel: () => { const c = { on() { return c; }, subscribe() { return c; } }; return c; },
    removeChannel: () => {}
  };

  window.supabase = { createClient: () => cliente };
})();
