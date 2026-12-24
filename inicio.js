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

  // Colores de la tienda de ejemplo: recarga la demo en vivo con la paleta elegida
  const marca = document.getElementById("imgMarca");
  const botones = document.querySelectorAll(".paleta");
  function elegir(boton){
    if(!marca || boton.classList.contains("on")) return;
    botones.forEach(b => { const on = b === boton; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; });
    marca.src = `/demo-tienda?paleta=${encodeURIComponent(boton.dataset.paleta)}`;
  }
  botones.forEach((b, i) => {
    b.tabIndex = b.classList.contains("on") ? 0 : -1;
    b.addEventListener("click", () => elegir(b));
    // Grupo de opciones: flechas para moverse, como cualquier selector
    b.addEventListener("keydown", e => {
      const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if(!paso) return;
      e.preventDefault();
      const sig = botones[(i + paso + botones.length) % botones.length];
      sig.focus(); elegir(sig);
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


/* Demo de admin: cada vez que alguien entra desde la página principal empieza
   con los datos de ejemplo originales (lo que cambie un visitante no se conserva). */
(function(){
  document.querySelectorAll(".probar-card").forEach((a) => {
    a.addEventListener("click", () => {
      try { sessionStorage.removeItem("demo-admin-estado"); } catch (e) {}
    });
  });
})();
