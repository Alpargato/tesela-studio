// Ofrece vistas generales para revisar la continuidad y el movimiento del mapa.
// Estas previsualizaciones no alteran las capas ni guardan datos por sí solas.
namespace Tesela {
  let previewFrame = 0;
  const openSeam = (): void => {
    const w = num(app.recipe.lienzo.w, 640); const h = num(app.recipe.lienzo.h, 360);
    const overlay = document.createElement("div"); overlay.className = "tesela-overlay";
    overlay.innerHTML = `<section class="preview-window"><header><strong>${tr("Vista de repetición")}</strong><button data-close>${tr("Cerrar")}</button></header><p>${tr("Dos copias del mapa con el límite señalado.")}</p><div class="seam-scroll"><canvas width="${w * 2}" height="${h}"></canvas></div></section>`;
    const out = overlay.querySelector("canvas") as HTMLCanvasElement; const g = out.getContext("2d");
    if (g) { g.imageSmoothingEnabled = false; renderMap(); g.drawImage(canvas(), 0, 0); g.drawImage(canvas(), w, 0); g.strokeStyle = "#ff8a5c"; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(w, 0); g.lineTo(w, h); g.stroke(); }
    overlay.querySelector("[data-close]")?.addEventListener("click", () => overlay.remove());
    overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); }); document.body.append(overlay);
  };
  const drawMoving = (g: CanvasRenderingContext2D, distance: number): void => {
    const w = num(app.recipe.lienzo.w, 640); const h = num(app.recipe.lienzo.h, 360); g.imageSmoothingEnabled = false; g.fillStyle = "#101722"; g.fillRect(0, 0, w, h);
    for (const layer of app.recipe.capas) { if (!bool(layer.visible, true)) continue; const bg = color(layer.fondo, ""); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } const factor = num(layer.parallax, 1); const period = Math.max(0, num(layer.periodo, 0)); g.globalAlpha = 1 - num(layer.oscurecer, 0); g.save(); g.translate(-(distance * factor % (period || w)), 0); for (let i = 0; i < layer.elementos.length; i++) { const e = layer.elementos[i]; if (elementKey(e) === "pieza") drawPiece(g, str(e.pieza), num(e.x), num(e.y), num(e.escala, 1), bool(e.voltear, false)); else if (elementKey(e) === "rect" && Array.isArray(e.rect)) { const a = e.rect.map(num); g.fillStyle = color(e.color); g.fillRect(a[0], a[1], a[2] - a[0], a[3] - a[1]); } else if (elementKey(e) === "texto") drawGameText(g, str(e.texto), num(e.x), num(e.y), num(e.escala, 1), color(e.color, "#e5edf5")); } g.restore(); g.globalAlpha = 1; }
  };
  const startPreview = (): void => {
    const w = num(app.recipe.lienzo.w, 640); const h = num(app.recipe.lienzo.h, 360); const overlay = document.createElement("div"); overlay.className = "tesela-overlay";
    overlay.innerHTML = `<section class="preview-window"><header><strong>${tr("Prueba de desplazamiento")}</strong><button data-close>${tr("Detener")}</button></header><p>${tr("Vista previa del mapa en movimiento.")}</p><canvas width="${w}" height="${h}"></canvas></section>`;
    const g = (overlay.querySelector("canvas") as HTMLCanvasElement).getContext("2d"); const close = (): void => { cancelAnimationFrame(previewFrame); overlay.remove(); };
    overlay.querySelector("[data-close]")?.addEventListener("click", close); overlay.addEventListener("click", event => { if (event.target === overlay) close(); }); document.body.append(overlay); if (!g) return;
    let start = 0; const frame = (time: number): void => { if (!overlay.isConnected) return; if (!start) start = time; drawMoving(g, Math.max(0, time - start) * 0.06); previewFrame = requestAnimationFrame(frame); }; previewFrame = requestAnimationFrame(frame);
  };
  document.addEventListener("DOMContentLoaded", () => { $("seamBtn").addEventListener("click", openSeam); $("previewBtn").addEventListener("click", startPreview); });
}
