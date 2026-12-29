// ============================================================
// admin.js — Panel de administración
// ============================================================

let categoriasCache = [];
let prendasCache = [];
let listenersRegistrados = false;

// ---------- SESIÓN ----------
async function revisarSesion(){
  const { data: { session } } = await supabaseClient.auth.getSession();
  if(session) mostrarPanel();
}

// ---------- LOGIN ----------
const $id = id => document.getElementById(id);
let captchaLogin = SIN_CAPTCHA, captchaOlvide = SIN_CAPTCHA;
let relojBloqueo;

activarOjos();
prepararCaptcha($id("captchaLogin")).then(c => { captchaLogin = c; });

// Mensaje al volver de restablecer la contraseña
if(new URLSearchParams(location.search).get("clave") === "ok"){
  $id("loginOk").textContent = "✓ Contraseña cambiada. Ya puedes entrar con la nueva.";
  history.replaceState(null, "", location.pathname);
}

// Si hay demasiados fallos, el botón queda bloqueado con cuenta regresiva
function mostrarBloqueo(){
  const btn = $id("loginBtn");
  const tick = () => {
    const seg = segundosBloqueo();
    if(seg <= 0){
      clearInterval(relojBloqueo);
      btn.disabled = false;
      $id("loginError").textContent = "";
      return;
    }
    btn.disabled = true;
    $id("loginError").textContent = `Demasiados intentos fallidos. Espera ${textoEspera(seg)} para volver a intentar.`;
  };
  clearInterval(relojBloqueo);
  tick();
  relojBloqueo = setInterval(tick, 1000);
}
if(segundosBloqueo() > 0) mostrarBloqueo();

$id("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if(segundosBloqueo() > 0){ mostrarBloqueo(); return; }

  const email    = $id("email").value.trim().toLowerCase();
  const password = $id("password").value;
  const errorBox = $id("loginError");
  const btn      = $id("loginBtn");
  $id("loginOk").textContent = "";
  if(!email || !password){ errorBox.textContent = "Escribe tu correo y tu contraseña."; return; }

  btn.disabled = true;
  const { error } = await supabaseClient.auth.signInWithPassword({
    email, password, options: { captchaToken: captchaLogin.token() }
  });
  captchaLogin.reiniciar();

  if(error){
    btn.disabled = false;
    $id("password").value = "";
    if(/invalid login|invalid credentials/i.test(error.message)){
      const espera = registrarFallo();
      if(espera > 0){ mostrarBloqueo(); return; }
    }
    errorBox.textContent = errorAmigable(error);
    return;
  }
  limpiarIntentos();
  errorBox.textContent = "";
  // Se recarga para que tema.js lea la tienda de este usuario
  location.reload();
});

// ---------- OLVIDÉ MI CONTRASEÑA ----------
function verOlvide(ver){
  $id("loginForm").hidden = ver;
  $id("olvideForm").hidden = !ver;
  if(ver){
    $id("olvideEmail").value = $id("email").value.trim();
    $id("olvideError").textContent = "";
    $id("olvideOk").textContent = "";
    if(captchaOlvide === SIN_CAPTCHA) prepararCaptcha($id("captchaOlvide")).then(c => { captchaOlvide = c; });
    $id("olvideEmail").focus();
  }else{
    $id("email").focus();
  }
}
$id("irOlvide").addEventListener("click", () => verOlvide(true));
$id("volverLogin").addEventListener("click", () => verOlvide(false));

$id("olvideForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $id("olvideEmail").value.trim().toLowerCase();
  const errorBox = $id("olvideError"), okBox = $id("olvideOk"), btn = $id("olvideBtn");
  errorBox.textContent = ""; okBox.textContent = "";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ errorBox.textContent = "Escribe un correo válido."; return; }

  btn.disabled = true;
  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: urlRestablecer(),
    captchaToken: captchaOlvide.token()
  });
  captchaOlvide.reiniciar();

  // Por seguridad, la respuesta es la misma exista o no el correo
  // (solo se muestran errores de límite de envíos, captcha o conexión)
  if(error && /rate limit|too many|security purposes|captcha|network|fetch/i.test(error.message)){
    btn.disabled = false;
    errorBox.textContent = errorAmigable(error);
    return;
  }
  okBox.textContent = "Si ese correo tiene una cuenta, te llegará un link en unos minutos. Revisa también la carpeta de spam. El link sirve una sola vez.";
  // Evita reenvíos seguidos
  setTimeout(() => { btn.disabled = false; }, 60000);
});

// ---------- CAMBIAR CONTRASEÑA (dentro del panel) ----------
const dialogo = $id("claveDialog");
function cerrarDialogo(){ if(dialogo.open) dialogo.close(); }

$id("cambiarClaveBtn").addEventListener("click", () => {
  $id("claveForm").reset();
  $id("claveError").textContent = "";
  pintarFuerza($id("claveFuerza"), "", "");
  activarOjos(dialogo);
  if(typeof dialogo.showModal === "function") dialogo.showModal(); else dialogo.setAttribute("open", "");
  $id("claveActual").focus();
});
$id("claveCerrar").addEventListener("click", cerrarDialogo);
dialogo.addEventListener("click", e => { if(e.target === dialogo) cerrarDialogo(); });

$id("claveNueva").addEventListener("input", async e => {
  const { data: { session } } = await supabaseClient.auth.getSession();
  pintarFuerza($id("claveFuerza"), e.target.value, session && session.user.email);
});

$id("claveForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errorBox = $id("claveError"), btn = $id("claveGuardar");
  const actual = $id("claveActual").value;
  const nueva = $id("claveNueva").value;
  const repetir = $id("claveRepetir").value;
  errorBox.textContent = "";

  const { data: { session } } = await supabaseClient.auth.getSession();
  if(!session){ location.reload(); return; }
  const correo = session.user.email;

  if(!actual){ errorBox.textContent = "Escribe tu contraseña actual."; return; }
  if(!contrasenaValida(nueva, correo)){ errorBox.textContent = "La contraseña nueva no cumple todos los requisitos."; return; }
  if(nueva !== repetir){ errorBox.textContent = "Las dos contraseñas nuevas no coinciden."; return; }
  if(nueva === actual){ errorBox.textContent = "La nueva debe ser distinta a la actual."; return; }

  btn.disabled = true;
  // 1) Confirmar que sabe la contraseña actual (si alguien encontró el panel abierto, no puede cambiarla)
  const { error: errActual } = await supabaseClient.auth.signInWithPassword({ email: correo, password: actual });
  if(errActual){
    btn.disabled = false;
    errorBox.textContent = /invalid/i.test(errActual.message) ? "La contraseña actual no es correcta." : errorAmigable(errActual);
    return;
  }
  // 2) Guardar la nueva
  const { error } = await supabaseClient.auth.updateUser({ password: nueva });
  if(error){ btn.disabled = false; errorBox.textContent = errorAmigable(error); return; }
  // 3) Cerrar las sesiones de otros dispositivos
  if($id("cerrarOtras").checked) await supabaseClient.auth.signOut({ scope: "others" });

  btn.disabled = false;
  cerrarDialogo();
  avisar("✓ Contraseña cambiada.");
});

// ---------- LOGOUT ----------
$id("logoutBtn").addEventListener("click", async () => {
  await supabaseClient.auth.signOut();
  location.reload();
});

// ---------- MOSTRAR PANEL ----------
async function mostrarPanel(){
  const tienda = await window.tiendaActual;
  // Falla de conexión: NO se cierra la sesión, solo se ofrece reintentar
  if(!tienda && window.tiendaFallo){
    if(confirm("No pudimos conectar con el servidor. Revisa tu internet.\n\n¿Reintentar ahora?")) location.reload();
    return;
  }
  if(!tienda){
    alert("Tu usuario no tiene una tienda asignada. Escríbele al administrador de la plataforma.");
    await supabaseClient.auth.signOut();
    location.reload();
    return;
  }
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("panel").style.display = "block";
  avisoSuscripcion(tienda);
  avisoPrimerosPasos();
  // Viene del botón 🔑 de otra página del panel
  if(location.hash === "#cambiar-clave"){
    history.replaceState(null, "", location.pathname);
    document.getElementById("cambiarClaveBtn").click();
  }
  await cargarPrendas();
}

// Aviso grande arriba solo si la tienda está apagada (vencida o suspendida)
function avisoSuscripcion(tienda){
  pintarPlan(tienda);
  const panel = document.getElementById("panel");
  if(!panel || tienda.activa || document.getElementById("avisoSuscripcion")) return;
  const aviso = document.createElement("p");
  aviso.id = "avisoSuscripcion";
  aviso.className = "aviso-suscripcion";
  aviso.textContent = tienda.estado === "suspendido"
    ? "Tu tienda está pausada: tus clientes no pueden verla. Escríbenos para reactivarla."
    : "Tu plan venció: tus clientes ya no pueden ver tu tienda. Renuévalo y se activa de inmediato.";
  panel.prepend(aviso);
}

// Cuenta regresiva del plan: días que quedan, fecha y barra (cambia de color al acercarse)
function pintarPlan(tienda){
  const caja = document.getElementById("planBox");
  if(!caja || !tienda) return;
  let dias = Number.isInteger(tienda.dias) ? tienda.dias : null;
  if(dias === null && tienda.vence){
    // Por si el servidor todavía no manda "dias": se calcula con la fecha de Colombia
    const hoy = new Date(new Date().toLocaleDateString("en-CA", { timeZone: "America/Bogota" }) + "T00:00:00");
    dias = Math.round((new Date(tienda.vence + "T00:00:00") - hoy) / 86400000);
  }
  if(dias === null) return;

  const pausada = tienda.estado === "suspendido";
  const vencida = !pausada && (dias < 0 || !tienda.activa);
  const nivel = pausada || vencida ? "mal" : dias <= 3 ? "mal" : dias <= 7 ? "aviso" : "ok";
  const fecha = new Date(tienda.vence + "T12:00:00").toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
  const grande = pausada ? "Pausada" : vencida ? "Vencido" : dias === 0 ? "Vence hoy" : `${dias} día${dias === 1 ? "" : "s"}`;
  const chico = pausada ? "Tu tienda no se está mostrando" : vencida ? `Venció el ${fecha}` : `Tu plan vence el ${fecha}`;
  const pct = pausada || vencida ? 0 : Math.max(3, Math.min(100, Math.round(dias / 30 * 100)));

  caja.className = "plan-box plan-" + nivel;
  caja.textContent = "";
  const k = document.createElement("span"); k.className = "plan-k"; k.textContent = "TU PLAN";
  const g = document.createElement("strong"); g.textContent = grande;
  if(!pausada && !vencida && dias > 0){ const q = document.createElement("small"); q.textContent = dias === 1 ? " restante" : " restantes"; g.appendChild(q); }
  const c = document.createElement("span"); c.className = "plan-fecha"; c.textContent = chico;
  const barra = document.createElement("div"); barra.className = "plan-barra";
  const i = document.createElement("i"); i.style.width = pct + "%"; barra.appendChild(i);
  caja.append(k, g, c, barra);

  // Cuando falta poco (o ya venció), botón para renovar por WhatsApp
  if(nivel !== "ok" && typeof EXHIBE_PRO !== "undefined"){
    const a = document.createElement("a");
    a.className = "plan-renovar";
    a.target = "_blank"; a.rel = "noopener";
    a.href = enlaceWhatsapp(EXHIBE_PRO.whatsapp, `Hola ${EXHIBE_PRO.nombre}, quiero renovar el plan de mi tienda "${tienda.nombre || tienda.slug}".`);
    a.textContent = pausada ? "Reactivar mi tienda" : "Renovar por WhatsApp";
    caja.appendChild(a);
  }
  caja.hidden = false;
}

// Tienda recién creada: le recuerda lo que falta para empezar a recibir pedidos
async function avisoPrimerosPasos(){
  const cfg = await window.configTienda;
  const panel = document.getElementById("panel");
  if(!cfg || !panel || document.getElementById("avisoPasos")) return;
  if(typeof numeroWhatsapp === "function" && numeroWhatsapp(cfg)) return;

  const aviso = document.createElement("div");
  aviso.id = "avisoPasos";
  aviso.className = "aviso-pasos";
  aviso.innerHTML = `<strong>Falta tu WhatsApp:</strong> sin él tus clientes no pueden enviarte pedidos.
    <a href="ajustes.html#sec-contacto">Configurarlo ahora →</a>`;
  const intro = panel.querySelector(".admin-intro");
  if(intro) intro.after(aviso); else panel.prepend(aviso);
}

// ---------- DATOS ----------
const esc = s => (typeof escapeHtml === "function" ? escapeHtml(s) : String(s ?? ""));
const pesos = n => "$" + Number(n || 0).toLocaleString("es-CO");
// " · 3 días": cuánto le queda a la promoción
function diasOferta(p){
  if(!p.oferta_hasta) return "";
  const d = Math.ceil((new Date(p.oferta_hasta).getTime() - Date.now()) / 86400000);
  return isNaN(d) ? "" : d <= 1 ? " · vence hoy" : ` · ${d} días`;
}
let filtroCategoria = "todas";   // "todas", "sin" o el id de la categoría
let textoBusqueda = "";

// Carga prendas y categorías de la tienda (las dos listas se usan en ambas pestañas)
async function cargarPrendas(){
  const cont = document.getElementById("listaPrendas");
  if(!cont) return;
  if(!prendasCache.length) cont.innerHTML = "<p class='lista-vacia'>Cargando productos…</p>";

  const tienda = await window.tiendaActual;
  if(!tienda) return;

  const [rPrendas, rCats] = await Promise.all([
    supabaseClient
      .from("prendas")
      .select(`*, tallas(id, talla, disponible)`)
      .eq("tienda_id", tienda.id)
      .order("creado_en", { ascending: false }),
    supabaseClient
      .from("categorias")
      .select("id, nombre, en_menu, orden")
      .eq("tienda_id", tienda.id)
      .order("orden").order("nombre")
  ]);

  if(rPrendas.error || rCats.error){
    console.error(rPrendas.error || rCats.error);
    cont.innerHTML = "<p class='lista-vacia error'>No se pudieron cargar los productos. Recarga la página.</p>";
    return;
  }
  prendasCache = rPrendas.data || [];
  categoriasCache = rCats.data || [];

  // Si se borró la categoría que estaba filtrada, vuelve a "Todas"
  if(filtroCategoria !== "todas" && filtroCategoria !== "sin" &&
     !categoriasCache.some(c => String(c.id) === filtroCategoria)) filtroCategoria = "todas";

  renderTodo();
}

function renderTodo(){
  document.getElementById("numPrendas").textContent = prendasCache.length;
  document.getElementById("numCategorias").textContent = categoriasCache.length;
  renderFiltros();
  renderPrendas();
  renderCategorias();
}

const nombreCategoria = id => (categoriasCache.find(c => c.id === id) || {}).nombre;
const prendasDe = idCat => prendasCache.filter(p => p.categoria_id === idCat);
const sinCategoria = () => prendasCache.filter(p => !p.categoria_id || !nombreCategoria(p.categoria_id));

// ---------- PRENDAS: filtros ----------
function renderFiltros(){
  const cont = document.getElementById("filtroCats");
  const chips = [["todas", "Todas", prendasCache.length]];
  categoriasCache.forEach(c => chips.push([String(c.id), c.nombre, prendasDe(c.id).length]));
  const sinCat = sinCategoria().length;
  if(sinCat) chips.push(["sin", "Sin categoría", sinCat]);

  cont.innerHTML = chips.map(([valor, texto, n]) => `
    <button type="button" class="chip-cat ${filtroCategoria === valor ? "activo" : ""}" data-filtro="${esc(valor)}">
      ${esc(texto)} <span>${n}</span>
    </button>`).join("");
}

// ---------- PRENDAS: lista ----------
function prendasVisibles(){
  const q = textoBusqueda.trim().toLowerCase();
  return prendasCache.filter(p => {
    const okCat = filtroCategoria === "todas" ||
      (filtroCategoria === "sin" ? (!p.categoria_id || !nombreCategoria(p.categoria_id)) : String(p.categoria_id) === filtroCategoria);
    return okCat && (!q || p.nombre.toLowerCase().includes(q));
  });
}

function renderPrendas(){
  const cont = document.getElementById("listaPrendas");
  if(!cont) return;

  if(!prendasCache.length){
    cont.innerHTML = "<p class='lista-vacia'>Todavía no has agregado ningún producto.</p>";
    registrarListenersLista();
    return;
  }

  const lista = prendasVisibles();
  cont.innerHTML = lista.length ? lista.map(p => {
    const cat = nombreCategoria(p.categoria_id);
    const precio = ofertaVigente(p)
      ? `<s>${pesos(p.precio)}</s> ${pesos(p.precio_oferta)} <em class="tag-oferta">OFERTA${diasOferta(p)}</em>`
      : Number(p.precio_oferta)
        ? `${pesos(p.precio)} <em class="tag-oferta tag-vencida" title="Edita el producto para ponerla otra vez">Oferta vencida</em>`
        : pesos(p.precio);
    const agotado = estaAgotado(p);
    return `
      <div class="admin-item ${agotado ? "agotado" : ""}">
        <img src="${safeUrl(p.imagen) || "img/placeholder.jpg"}" alt="${esc(p.nombre)}" loading="lazy" onerror="this.src='img/placeholder.jpg'">
        <div class="admin-item-body">
          <h3>${esc(p.nombre)}</h3>
          ${agotado ? `<p class="item-vendido">Vendido: ya no aparece en la tienda. Marca una opción para volver a publicarlo.</p>` : ""}
          <div class="item-meta">
            <span class="item-precio">${precio}</span>
            <span class="item-cat ${cat ? "" : "sin"}">${esc(cat || "Sin categoría")}</span>
            ${p.por_encargo ? `<span class="item-encargo" title="${esc(p.encargo_tiempo || "")}">📦 Bajo pedido</span>` : ""}
            ${typeof p.stock === "number" ? `<span class="item-stock${p.stock <= 3 ? " pocas" : ""}">Quedan <b>${p.stock}</b></span>` : ""}
            ${typeof p.stock === "number" ? `<button type="button" class="restar-btn" data-restar="${p.id}" ${p.stock <= 0 ? "disabled" : ""} title="Restar una unidad vendida">− 1 vendido</button>` : ""}
          </div>
          <div class="item-tallas">
            ${(p.tallas || []).sort((a, b) => a.id - b.id).map(t => `
              <label class="talla-chip" title="Marcada = disponible">
                <input type="checkbox" data-talla="${t.id}" ${t.disponible ? "checked" : ""}>
                ${esOpcionUnica(t.talla) ? "Disponible" : esc(t.talla)}
              </label>
            `).join("")}
          </div>
        </div>
        <div class="item-actions">
          <button type="button" class="vendido-btn" data-vendido="${p.id}" ${agotado ? "disabled" : ""} title="${agotado ? "Ya está vendido" : "Marcar como vendido"}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>
            ${agotado ? "Agotado" : "Vendido"}
          </button>
          <button type="button" class="compartir-btn" data-compartir="${p.id}" title="Compartir en WhatsApp, Facebook o Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>
            Compartir
          </button>
          <a href="editarPrenda.html?id=${p.id}" class="edit-link">Editar</a>
          <button type="button" class="delete-btn" data-prenda="${p.id}">Eliminar</button>
        </div>
      </div>`;
  }).join("")
  : `<p class='lista-vacia'>No hay productos ${textoBusqueda ? "que coincidan con la búsqueda" : "en esta categoría"}.</p>`;

  registrarListenersLista();
}

// ---------- VENDIDO ----------
// Una prenda está vendida/agotada cuando tiene opciones y ninguna está disponible (la tienda ya no la muestra)
const estaAgotado = p => (p.tallas || []).length > 0 && !(p.tallas || []).some(t => t.disponible);
function buscarTalla(id){
  for(const prenda of prendasCache){
    const t = (prenda.tallas || []).find(x => String(x.id) === String(id));
    if(t) return { prenda, t };
  }
  return null;
}
const nombreOpcion = t => esOpcionUnica(t.talla) ? "" : t.talla;

async function cambiarDisponible(t, disponible){
  const { error } = await supabaseClient.from("tallas").update({ disponible }).eq("id", t.id);
  if(error){ alert("No se pudo guardar: " + error.message); return false; }
  t.disponible = disponible;
  return true;
}

async function marcarVendido(p, t){
  if(!(await cambiarDisponible(t, false))) return;
  renderPrendas();
  const op = nombreOpcion(t);
  // Queda en el historial de ventas (pestaña Ventas) con el precio de ese momento
  const ventaId = window.Ventas ? await Ventas.registrar({
    prendaId: p.id, tallaId: t.id, producto: p.nombre, opcion: op, categoria: nombreCategoria(p.categoria_id),
    imagen: p.imagen, precio: precioVigente(p)
  }) : null;
  const texto = estaAgotado(p)
    ? `${p.nombre}${op ? " (" + op + ")" : ""}: vendido. Ya no aparece en la tienda.`
    : `${p.nombre}: talla ${op} vendida.`;
  avisar(texto, { texto: "Deshacer", fn: async () => {
    if(ventaId && window.Ventas) await Ventas.borrar(ventaId);
    if(await cambiarDisponible(t, true)){ renderPrendas(); avisar("Listo, volvió a la tienda."); }
  }});
}

// Si tiene varias opciones disponibles, se elige cuál se vendió
function elegirVendido(p, disponibles){
  let dlg = document.getElementById("dlgVendido");
  if(!dlg){
    dlg = document.createElement("div");
    dlg.id = "dlgVendido";
    dlg.className = "vendido-fondo";
    dlg.hidden = true;
    dlg.innerHTML = `
      <div class="vendido-dlg" role="dialog" aria-modal="true" aria-labelledby="vendidoT">
        <div class="vendido-cab"><img alt="" id="vendidoImg"><div><h2 id="vendidoT">¿Qué se vendió?</h2><p id="vendidoNombre"></p></div></div>
        <p class="vendido-ayuda">Toca la opción que vendiste. Las demás siguen en la tienda.</p>
        <div class="vendido-opciones" id="vendidoOpciones"></div>
        <button type="button" class="vendido-cancelar" data-cerrar-vendido>Cancelar</button>
      </div>`;
    document.body.appendChild(dlg);
    dlg.addEventListener("click", e => { if(e.target === dlg || e.target.closest("[data-cerrar-vendido]")) cerrarVendido(); });
    document.addEventListener("keydown", e => { if(e.key === "Escape" && !dlg.hidden) cerrarVendido(); });
  }
  document.getElementById("vendidoNombre").textContent = p.nombre;
  const img = document.getElementById("vendidoImg");
  img.src = safeUrl(p.imagen) || "img/placeholder.jpg";
  const cont = document.getElementById("vendidoOpciones");
  cont.innerHTML = disponibles.map(t => `<button type="button" class="vendido-op" data-op="${t.id}">${esc(t.talla)}</button>`).join("");
  cont.onclick = e => {
    const b = e.target.closest("[data-op]"); if(!b) return;
    const t = disponibles.find(x => String(x.id) === b.dataset.op);
    cerrarVendido();
    if(t) marcarVendido(p, t);
  };
  elegirVendido.antes = document.activeElement;
  dlg.hidden = false;
  document.body.classList.add("vendido-abierto");
  cont.querySelector("button")?.focus();
}
function cerrarVendido(){
  const dlg = document.getElementById("dlgVendido");
  if(!dlg) return;
  dlg.hidden = true;
  document.body.classList.remove("vendido-abierto");
  elegirVendido.antes?.focus?.();
}

// ---------- CATEGORÍAS ----------
function renderCategorias(){
  const cont = document.getElementById("listaCategorias");
  if(!cont) return;

  if(!categoriasCache.length){
    cont.innerHTML = "<p class='lista-vacia'>Aún no tienes categorías. Crea una arriba o al agregar un producto.</p>";
    return;
  }

  cont.innerHTML = categoriasCache.map(c => {
    const n = prendasDe(c.id).length;
    return `
      <div class="cat-fila" data-cat="${c.id}">
        <div class="cat-nombre">
          <input type="text" value="${esc(c.nombre)}" maxlength="40" aria-label="Nombre de la categoría" data-original="${esc(c.nombre)}">
          <button type="button" class="cat-guardar" data-accion="guardar" hidden>Guardar</button>
        </div>
        <div class="cat-info">
          <span class="cat-num">${n} ${n === 1 ? "producto" : "productos"}</span>
          <label class="cat-menu" title="Si la desmarcas, no sale en el menú de categorías de la tienda">
            <input type="checkbox" data-accion="menu" ${c.en_menu ? "checked" : ""}> En el menú
          </label>
        </div>
        <div class="cat-acciones">
          <button type="button" data-accion="ver" ${n ? "" : "disabled"}>Ver productos</button>
          <button type="button" class="cat-borrar" data-accion="borrar" ${n ? `disabled title="Primero mueve o elimina sus ${n} producto${n === 1 ? "" : "s"}"` : ""}>Eliminar</button>
        </div>
      </div>`;
  }).join("");
}

// Nombre válido: no vacío y sin repetir otra categoría de la tienda
function validarNombreCategoria(nombre, idActual){
  if(!nombre) return "Escribe un nombre.";
  if(nombre.length > 40) return "Máximo 40 letras.";
  const repetida = categoriasCache.some(c => c.id !== idActual && c.nombre.trim().toLowerCase() === nombre.toLowerCase());
  return repetida ? `Ya tienes una categoría llamada "${nombre}".` : "";
}

async function renombrarCategoria(fila){
  const id = Number(fila.dataset.cat);
  const input = fila.querySelector(".cat-nombre input");
  const nombre = input.value.trim().replace(/\s+/g, " ");
  const error = validarNombreCategoria(nombre, id);
  if(error){ alert(error); input.focus(); return; }

  const boton = fila.querySelector("[data-accion='guardar']");
  boton.disabled = true;
  const { data, error: err } = await supabaseClient.from("categorias").update({ nombre }).eq("id", id).select("id");
  boton.disabled = false;
  if(err || !data || !data.length){ alert("No se pudo cambiar el nombre" + (err ? ": " + err.message : ".")); return; }

  const cat = categoriasCache.find(c => c.id === id);
  if(cat) cat.nombre = nombre;
  renderTodo();
  avisar(`Categoría renombrada a "${nombre}".`);
}

async function cambiarEnMenu(fila, valor){
  const id = Number(fila.dataset.cat);
  const { data, error } = await supabaseClient.from("categorias").update({ en_menu: valor }).eq("id", id).select("id");
  if(error || !data || !data.length){
    alert("No se pudo guardar" + (error ? ": " + error.message : "."));
    fila.querySelector("[data-accion='menu']").checked = !valor;
    return;
  }
  const cat = categoriasCache.find(c => c.id === id);
  if(cat) cat.en_menu = valor;
  avisar(valor ? "Ahora sale en el menú de la tienda." : "Ya no sale en el menú (sus productos siguen en el catálogo).");
}

async function borrarCategoria(fila){
  const id = Number(fila.dataset.cat);
  const cat = categoriasCache.find(c => c.id === id);
  if(!cat) return;
  if(prendasDe(id).length){ alert("Esta categoría todavía tiene productos."); return; }
  if(!confirm(`¿Eliminar la categoría "${cat.nombre}"?`)) return;

  const { data, error } = await supabaseClient.from("categorias").delete().eq("id", id).select("id");
  if(error || !data || !data.length){ alert("No se pudo eliminar" + (error ? ": " + error.message : ".")); return; }
  categoriasCache = categoriasCache.filter(c => c.id !== id);
  renderTodo();
  avisar(`Categoría "${cat.nombre}" eliminada.`);
}

async function crearCategoria(e){
  e.preventDefault();
  const input = document.getElementById("nuevaCatNombre");
  const nombre = input.value.trim().replace(/\s+/g, " ");
  const error = validarNombreCategoria(nombre, null);
  if(error){ alert(error); input.focus(); return; }

  const { data, error: err } = await supabaseClient
    .from("categorias").insert({ nombre, en_menu: true }).select("id, nombre, en_menu, orden").single();
  if(err){ alert("No se pudo crear: " + err.message); return; }
  categoriasCache.push(data);
  input.value = "";
  renderTodo();
  avisar(`Categoría "${nombre}" creada.`);
}

// ---------- PESTAÑAS ----------
function mostrarPestana(cual){
  document.querySelectorAll(".admin-tab").forEach(t => {
    const on = t.dataset.tab === cual;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", on ? "true" : "false");
  });
  document.getElementById("tabPrendas").hidden = cual !== "prendas";
  document.getElementById("tabCategorias").hidden = cual !== "categorias";
  const ventas = document.getElementById("tabVentas");
  if(ventas){ ventas.hidden = cual !== "ventas"; if(cual === "ventas" && window.Ventas) Ventas.mostrar(); }
}

// Aviso corto abajo de la pantalla. accion (opcional): { texto: "Deshacer", fn }
let avisoTimer;
function avisar(texto, accion){
  let el = document.getElementById("avisoPanel");
  if(!el){
    el = document.createElement("div");
    el.id = "avisoPanel";
    el.className = "aviso-panel";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = "";
  const span = document.createElement("span"); span.textContent = texto; el.appendChild(span);
  el.classList.toggle("con-accion", !!accion);
  if(accion){
    const b = document.createElement("button");
    b.type = "button"; b.className = "aviso-accion"; b.textContent = accion.texto;
    b.addEventListener("click", () => { el.classList.remove("visible"); accion.fn(); }, { once: true });
    el.appendChild(b);
  }
  el.classList.add("visible");
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => el.classList.remove("visible"), accion ? 6000 : 2600);
}

// ---------- LISTENERS (una sola vez) ----------
function registrarListenersLista(){
  if(listenersRegistrados) return;
  listenersRegistrados = true;

  const cont = document.getElementById("listaPrendas");

  cont.addEventListener("change", async (e) => {
    if(e.target.matches("[data-talla]")){
      const { error } = await supabaseClient
        .from("tallas")
        .update({ disponible: e.target.checked })
        .eq("id", e.target.dataset.talla);
      if(error){
        alert("Error al actualizar: " + error.message);
        e.target.checked = !e.target.checked;
        return;
      }
      const talla = buscarTalla(e.target.dataset.talla);
      if(talla){
        const prenda = talla.prenda, antes = estaAgotado(prenda);
        talla.t.disponible = e.target.checked;
        if(antes !== estaAgotado(prenda)){
          renderPrendas();
          avisar(antes ? "Publicado de nuevo: ya aparece en la tienda." : "Sin opciones disponibles: ya no aparece en la tienda.");
        }
      }
    }
  });

  cont.addEventListener("click", async (e) => {
    // Compartir: link del producto con su foto y precio (WhatsApp, Facebook, historia de Instagram)
    const compartir = e.target.closest("[data-compartir]");
    if(compartir){
      const p = prendasCache.find(x => String(x.id) === compartir.dataset.compartir);
      const tienda = await window.tiendaActual;
      const cfg = await window.configTienda;
      if(!p || !tienda || typeof Compartir === "undefined") return;
      Compartir.abrir({
        url: Compartir.urlProducto(tienda.slug, p.id),
        nombre: p.nombre,
        precio: precioVigente(p),
        precioAntes: ofertaVigente(p) ? p.precio : 0,
        imagen: /^https?:\/\//i.test(p.imagen || "") ? p.imagen : "",
        tienda: (cfg && cfg.nombre_tienda) || tienda.nombre || "mi tienda"
      });
      return;
    }
    const restar = e.target.closest("[data-restar]");
    if(restar){
      const p = prendasCache.find(x => String(x.id) === restar.dataset.restar);
      if(!p || typeof p.stock !== "number" || p.stock <= 0) return;
      const nuevo = p.stock - 1;
      restar.disabled = true;
      const { error } = await supabaseClient.from("prendas").update({ stock: nuevo }).eq("id", p.id);
      if(error){ restar.disabled = false; avisar("No se pudo actualizar el stock: " + error.message); return; }
      p.stock = nuevo;
      renderPrendas();
      avisar("Stock actualizado: quedan " + nuevo + ".");
      return;
    }
    const vendido = e.target.closest("[data-vendido]");
    if(vendido){
      const p = prendasCache.find(x => String(x.id) === vendido.dataset.vendido);
      if(!p) return;
      const disponibles = (p.tallas || []).filter(t => t.disponible).sort((a, b) => a.id - b.id);
      if(!disponibles.length) return;
      if(disponibles.length === 1) marcarVendido(p, disponibles[0]);
      else elegirVendido(p, disponibles);
      return;
    }
    const btn = e.target.closest("[data-prenda]");
    if(btn){
      if(!confirm("¿Eliminar este producto? También se borran sus fotos y sus opciones.")) return;
      const prendaId = btn.dataset.prenda;

      // Fotos a borrar del almacenamiento cuando la prenda ya no exista
      const prenda = prendasCache.find(p => String(p.id) === String(prendaId));
      const { data: extras } = await supabaseClient.from("imagenes_prenda").select("url").eq("prenda_id", prendaId);
      const urls = [...new Set([prenda && prenda.imagen, ...(extras || []).map(x => x.url)].filter(Boolean))];

      await supabaseClient.from("imagenes_prenda").delete().eq("prenda_id", prendaId);
      await supabaseClient.from("tallas").delete().eq("prenda_id", prendaId);

      const { error } = await supabaseClient.from("prendas").delete().eq("id", prendaId);
      if(error){ alert("Error al eliminar: " + error.message); return; }
      // Solo se borran las que ninguna otra prenda usa
      const enUso = new Set(prendasCache.filter(p => String(p.id) !== String(prendaId)).map(p => p.imagen));
      urls.filter(u => !enUso.has(u)).forEach(u => borrarFotoPrenda(u));
      prendasCache = prendasCache.filter(p => String(p.id) !== String(prendaId));
      renderTodo();
      avisar("Producto eliminado.");
    }
  });

  // Filtro por categoría
  document.getElementById("filtroCats").addEventListener("click", e => {
    const chip = e.target.closest("[data-filtro]");
    if(!chip) return;
    filtroCategoria = chip.dataset.filtro;
    renderFiltros();
    renderPrendas();
  });

  // Buscador
  document.getElementById("buscarPrenda").addEventListener("input", e => {
    textoBusqueda = e.target.value;
    renderPrendas();
  });

  // Pestañas
  document.querySelectorAll(".admin-tab").forEach(t =>
    t.addEventListener("click", () => mostrarPestana(t.dataset.tab)));

  // Categorías
  const cats = document.getElementById("listaCategorias");
  cats.addEventListener("input", e => {
    // El botón Guardar aparece solo si el nombre cambió
    const input = e.target.closest(".cat-nombre input");
    if(!input) return;
    const cambio = input.value.trim() !== input.dataset.original;
    input.closest(".cat-fila").querySelector("[data-accion='guardar']").hidden = !cambio;
  });
  cats.addEventListener("keydown", e => {
    if(e.key === "Enter" && e.target.closest(".cat-nombre input")){
      e.preventDefault();
      renombrarCategoria(e.target.closest(".cat-fila"));
    }
  });
  cats.addEventListener("change", e => {
    if(e.target.matches("[data-accion='menu']")) cambiarEnMenu(e.target.closest(".cat-fila"), e.target.checked);
  });
  cats.addEventListener("click", e => {
    const btn = e.target.closest("button[data-accion]");
    if(!btn || btn.disabled) return;
    const fila = btn.closest(".cat-fila");
    if(btn.dataset.accion === "guardar") renombrarCategoria(fila);
    if(btn.dataset.accion === "borrar") borrarCategoria(fila);
    if(btn.dataset.accion === "ver"){
      filtroCategoria = fila.dataset.cat;
      textoBusqueda = "";
      document.getElementById("buscarPrenda").value = "";
      renderFiltros();
      renderPrendas();
      mostrarPestana("prendas");
      document.querySelector(".admin-tabs").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.getElementById("nuevaCatForm").addEventListener("submit", crearCategoria);
}

// ---------- BRAND ----------
window.configTienda.then(cfg => {
  if(!cfg){
    console.warn("configTienda devolvió null. Usando fallback para el brand.");
    // Fallback: al menos mostramos algo
    document.querySelectorAll(".brand-unificado").forEach(el => {
      if(!el.innerHTML.trim()){
        el.innerHTML = `<span class="brand-nombre">Mi tienda</span>`;
      }
    });
    return;
  }
  if(typeof pintarBrands === "function") pintarBrands(cfg);
});

// ---------- INIT ----------
revisarSesion();