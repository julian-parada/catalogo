// LinkTalogo — página de ventas (inicio.html)
(function(){
  "use strict";

  const WHATSAPP = "573247348475";
  // Mensaje que llega a tu WhatsApp según el botón que tocaron (así sabes de dónde viene)
  const MENSAJES = {
    portada:  "Hola, vi LinkTalogo y quiero probar la página 15 días gratis para mi almacén.",
    precio:   "Hola, quiero empezar mi prueba gratis de 15 días de LinkTalogo.",
    cierre:   "Hola, quiero que me muestres cómo quedaría la página de mi almacén con LinkTalogo.",
    barra:    "Hola, quiero información sobre LinkTalogo para mi almacén.",
    flotante: "Hola, quiero probar LinkTalogo 15 días gratis."
  };
  const enlace = texto => `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(texto)}`;
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = enlace(MENSAJES[a.dataset.wa] || MENSAJES.barra);
  });

  // Colores de la tienda de ejemplo: cambia la captura
  const img = document.getElementById("imgMarca");
  const botones = document.querySelectorAll(".paleta");
  // Se descargan cuando la sección se acerca, para que el cambio sea inmediato
  let precargadas = false;
  const precargar = () => {
    if(precargadas) return; precargadas = true;
    botones.forEach(b => { const i = new Image(); i.src = `img/exhibe/${b.dataset.img}.webp`; });
  };
  if(img && "IntersectionObserver" in window){
    const io = new IntersectionObserver(e => { if(e.some(x => x.isIntersecting)){ precargar(); io.disconnect(); } }, { rootMargin: "400px" });
    io.observe(img);
  }
  function elegir(boton){
    if(!img || boton.classList.contains("on")) return;
    botones.forEach(b => { const on = b === boton; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; });
    const src = `img/exhibe/${boton.dataset.img}.webp`;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(quieto){ img.src = src; return; }
    img.classList.add("cambiando");
    setTimeout(() => {
      const listo = () => img.classList.remove("cambiando");
      img.onload = listo; img.onerror = listo;
      img.src = src;
      if(img.complete) listo();
    }, 160);
  }
  botones.forEach((b, i) => {
    b.tabIndex = b.classList.contains("on") ? 0 : -1;
    b.addEventListener("click", () => { precargar(); elegir(b); });
    // Grupo de opciones: flechas para moverse, como cualquier selector
    b.addEventListener("keydown", e => {
      const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if(!paso) return;
      e.preventDefault();
      const sig = botones[(i + paso + botones.length) % botones.length];
      sig.focus(); precargar(); elegir(sig);
    });
  });

  // Barra superior con borde al bajar · botón fijo en el celular después de la portada
  const barra = document.getElementById("barra");
  const flotante = document.getElementById("flotante");
  const portada = document.querySelector(".portada");
  const cierre = document.querySelector(".cierre");
  let pasoPortada = false, enCierre = false;
  const pintar = () => {
    barra.classList.toggle("con-borde", scrollY > 8);
    flotante.classList.toggle("visible", pasoPortada && !enCierre);
  };
  if("IntersectionObserver" in window){
    new IntersectionObserver(([e]) => { pasoPortada = !e.isIntersecting && e.boundingClientRect.top < 0; pintar(); }).observe(portada);
    new IntersectionObserver(([e]) => { enCierre = e.isIntersecting; pintar(); }, { threshold: .2 }).observe(cierre);
  }
  addEventListener("scroll", pintar, { passive: true });
  pintar();
})();

/* Contadores de la portada: suben al verse, sin animación si el visitante la desactiva */
(() => {
  const cifras = document.querySelectorAll("[data-contar]");
  if (!cifras.length || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, meta = +el.dataset.contar, t0 = performance.now();
      const paso = (t) => {
        const k = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(meta * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(paso);
        else el.textContent = el.dataset.mas ? "1k+" : meta;
      };
      requestAnimationFrame(paso);
    });
  }, { threshold: .5 });
  cifras.forEach((c) => io.observe(c));
})();

/* Demo interactiva: agrega productos y arma el mensaje de WhatsApp */
(() => {
  const cont = document.getElementById("demoProductos");
  if (!cont) return;
  const productos = [
    { n: "Body negro", p: 35000, e: "🖤", c: "#E8E8E8" },
    { n: "Blusa rosa", p: 28000, e: "🌸", c: "#FCE4EC" },
    { n: "Jean wide", p: 65000, e: "👖", c: "#DDEBF7" },
    { n: "Chaleco", p: 42000, e: "🧶", c: "#FFF4D6" }
  ];
  const carrito = {};
  const dinero = (n) => "$" + n.toLocaleString("es-CO");
  const badge = document.getElementById("demoCont");
  const resumen = document.getElementById("demoResumen");
  const enviar = document.getElementById("demoEnviar");

  function actualizar() {
    const items = Object.entries(carrito).filter(([, q]) => q > 0);
    const cant = items.reduce((s, [, q]) => s + q, 0);
    const total = items.reduce((s, [n, q]) => s + q * productos.find((p) => p.n === n).p, 0);
    badge.textContent = "🛒 " + cant;
    if (!cant) {
      resumen.textContent = "Toca “Agregar” para armar un pedido.";
      enviar.setAttribute("aria-disabled", "true");
      enviar.href = "https://api.whatsapp.com/send?phone=573247348475";
      return;
    }
    resumen.innerHTML = items.map(([n, q]) => q + " × " + n).join("<br>") + "<br><b>Total: " + dinero(total) + "</b>";
    const texto = "Hola, quiero este pedido:\n" + items.map(([n, q]) => "- " + q + " x " + n).join("\n") + "\nTotal: " + dinero(total);
    enviar.href = "https://api.whatsapp.com/send?phone=573247348475&text=" + encodeURIComponent(texto);
    enviar.removeAttribute("aria-disabled");
  }

  productos.forEach((p, i) => {
    const d = document.createElement("div");
    d.className = "demo-prod";
    d.style.transitionDelay = (i * 90) + "ms";
    d.innerHTML = '<div class="demo-foto" style="background:' + p.c + '">' + p.e + '</div><b>' + p.n + '</b><small>' + dinero(p.p) + '</small><button type="button" class="demo-add" aria-label="Agregar ' + p.n + '">Agregar</button>';
    d.querySelector("button").addEventListener("click", () => {
      carrito[p.n] = (carrito[p.n] || 0) + 1;
      actualizar();
    });
    cont.appendChild(d);
    requestAnimationFrame(() => setTimeout(() => d.classList.add("on"), 60));
  });
  actualizar();
})();

/* Demo del panel: prender o apagar productos y subir uno nuevo */
(() => {
  const lista = document.getElementById("admLista");
  if (!lista) return;
  const total = document.getElementById("admTotal");
  const disp = document.getElementById("admDisp");
  const aviso = document.getElementById("admGuardado");
  const subir = document.getElementById("admSubir");
  const dinero = (n) => "$" + n.toLocaleString("es-CO");
  let siguiente = 1;
  const productos = [
    { n: "Body negro", p: 35000, e: "🖤", c: "#E8E8E8", on: true },
    { n: "Blusa rosa", p: 28000, e: "🌸", c: "#FCE4EC", on: true },
    { n: "Jean wide", p: 65000, e: "👖", c: "#DDEBF7", on: true },
    { n: "Chaleco", p: 42000, e: "🧶", c: "#FFF4D6", on: true }
  ];

  function contar() {
    total.textContent = lista.children.length;
    disp.textContent = productos.filter((p) => p.on).length;
  }

  function flash(texto) {
    aviso.textContent = texto;
    clearTimeout(flash.t);
    flash.t = setTimeout(() => (aviso.textContent = ""), 1600);
  }

  function pintar(p, nuevo) {
    const li = document.createElement("li");
    li.className = "adm-item" + (nuevo ? " nuevo" : "") + (p.on ? "" : " apagado");
    li.innerHTML =
      '<div class="adm-foto" style="background:' + p.c + '">' + p.e + '</div>' +
      '<div class="adm-info"><b>' + p.n + '</b><small>' + dinero(p.p) + '</small></div>' +
      '<button type="button" class="adm-switch" aria-pressed="' + p.on + '">' + (p.on ? "Disponible" : "Agotado") + '</button>';
    li.querySelector("button").addEventListener("click", (ev) => {
      p.on = !p.on;
      li.classList.toggle("apagado", !p.on);
      const b = ev.currentTarget;
      b.textContent = p.on ? "Disponible" : "Agotado";
      b.setAttribute("aria-pressed", String(p.on));
      contar();
      flash("Guardado ✓");
    });
    lista.appendChild(li);
  }

  productos.forEach((p) => pintar(p, false));
  contar();

  subir.addEventListener("click", () => {
    const p = { n: "Producto nuevo " + siguiente++, p: 45000, e: "🛍️", c: "#EDE9FE", on: true };
    productos.push(p);
    pintar(p, true);
    contar();
    lista.scrollTop = lista.scrollHeight;
    flash("Producto subido ✓");
  });
})();
