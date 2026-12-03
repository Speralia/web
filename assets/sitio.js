// Respeta «reducir movimiento»: sin bucle automático, solo el póster.
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  var v = document.querySelector('.cabecera video'); if (v) { v.removeAttribute('autoplay'); v.pause(); }
}
