const visor = document.createElement("dialog");
visor.className = "foto";
visor.setAttribute("aria-labelledby", "titulo-foto");
visor.innerHTML = `<div class="barra"><strong id="titulo-foto"></strong>
<button type="button" aria-label="Reducir zoom">−</button>
<button type="button" aria-label="Aumentar zoom">+</button>
<button type="button" aria-label="Cerrar foto" autofocus>×</button></div>
<div class="vista"><img alt=""></div>`;
document.body.append(visor);
const vista = visor.querySelector(".vista");
const foto = vista.querySelector("img");
const [menos, mas, cerrar] = visor.querySelectorAll("button");
let zoom = 1;

function ajustar(nivel) {
  if (!visor.open || !foto.naturalWidth) return;
  const ancho = vista.clientWidth;
  const alto = vista.clientHeight;
  const centroX = (vista.scrollLeft + ancho / 2) / Math.max(ancho, foto.clientWidth);
  const centroY = (vista.scrollTop + alto / 2) / Math.max(alto, foto.clientHeight);
  zoom = nivel;
  const base = Math.min(ancho, alto * foto.naturalWidth / foto.naturalHeight);
  foto.style.width = base * zoom + "px";
  vista.scrollLeft = centroX * foto.clientWidth - ancho / 2;
  vista.scrollTop = centroY * foto.clientHeight - alto / 2;
  menos.disabled = zoom <= 1;
  mas.disabled = zoom >= 4;
}
mas.onclick = () => ajustar(Math.min(4, zoom + 0.5));
menos.onclick = () => ajustar(Math.max(1, zoom - 0.5));
cerrar.onclick = () => visor.close();
foto.onload = () => ajustar(1);
window.addEventListener("resize", () => ajustar(zoom));
document.querySelectorAll('a[href$=".jpg"]').forEach(enlace => {
  enlace.addEventListener("click", evento => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    evento.preventDefault();
    const nombre = enlace.innerText.trim();
    visor.querySelector("strong").textContent = nombre;
    foto.alt = nombre;
    foto.src = enlace.href;
    visor.showModal();
    ajustar(1);
  });
});
