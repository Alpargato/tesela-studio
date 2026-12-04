// Permite crear etiquetas para piezas y filtrar el catálogo personal del mapa.
// Incluye un ejemplo generado en Canvas para explorar TESELA sin imágenes externas.
namespace Tesela {
  const categories = (): string[] => { const raw = app.recipe.categorias_piezas; return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === "string") : []; };
  const tagsOf = (piece: Obj): string[] => Array.isArray(piece.categorias) ? piece.categorias.filter((v): v is string => typeof v === "string") : [];
  const fillTagFilter = (): void => {
    const filter = $("tagFilter") as HTMLSelectElement; const selected = filter.value; filter.replaceChildren(new Option(tr("Todas las categorías"), ""));
    for (const tag of categories()) filter.add(new Option(tag, tag)); filter.value = selected;
  };
  export const renderPieceTags = (): void => {
    const host = $("tagEditor"); host.replaceChildren(); const input = $("newTag") as HTMLInputElement; input.value = "";
    const add = $("addTag") as HTMLButtonElement; add.onclick = () => { const name = input.value.trim(); if (!name) return; remember(); if (!categories().includes(name)) app.recipe.categorias_piezas = [...categories(), name]; const piece = asObj(app.recipe.piezas[app.piece]); const tags = tagsOf(piece); if (!tags.includes(name)) piece.categorias = [...tags, name]; renderPieceTags(); renderPieces(); setStatus(tr("Categoría asignada a la pieza.")); };
    const piece = asObj(app.recipe.piezas[app.piece]); for (const tag of tagsOf(piece)) { const chip = document.createElement("button"); chip.className = "tag-chip"; chip.textContent = `${tag} ×`; chip.title = tr("Quitar categoría"); chip.onclick = () => { remember(); piece.categorias = tagsOf(piece).filter(item => item !== tag); renderPieceTags(); renderPieces(); }; host.append(chip); }
    fillTagFilter();
  };
  export const renderTagFilter = fillTagFilter;
  export const tagFilterValue = (): string => ($( "tagFilter") as HTMLSelectElement).value;
  export const drawGameText = (g: CanvasRenderingContext2D, text: string, x: number, y: number, scale: number, fill: string): void => { g.imageSmoothingEnabled = false; g.fillStyle = fill; g.font = `${Math.max(8, Math.round(scale * 6))}px monospace`; g.textBaseline = "top"; g.fillText(text, Math.round(x), Math.round(y)); };
  export const makeExample = async (): Promise<void> => {
    const sheet = document.createElement("canvas"); sheet.width = 96; sheet.height = 32; const g = sheet.getContext("2d"); if (!g) return; g.imageSmoothingEnabled = false;
    const colors = ["#ff8a5c", "#19c4df", "#e3a72d", "#8298b2", "#74bd83", "#b28ad2"];
    colors.forEach((value, i) => { const x = i * 16; g.fillStyle = value; g.fillRect(x, 0, 16, 16); g.fillStyle = "#0d1320"; g.fillRect(x + 3, 3, 10, 10); g.fillStyle = value; g.fillRect(x + 5, 5, 6, 6); g.fillRect(x, 16, 16, 16); g.fillStyle = "#0d1320"; g.fillRect(x + 2, 18, 12, 12); });
    const data = sheet.toDataURL("image/png"); app.recipe = { formato: "tesela-map", version: 1, perfil: "libre", nombre: "ejemplo_tesela", lienzo: { w: 320, h: 180 }, hojas: { ejemplo: { imagen: data, fondo: [] } }, categorias_piezas: ["Suelo", "Detalles"], piezas: {}, capas: [{ id: "fondo", elementos: [], parallax: 0.4 }, { id: "escenario", elementos: [], parallax: 1 }, { id: "primer_plano", elementos: [], parallax: 1.2 }], props: [] } as Recipe;
    embeddedImages.ejemplo = await new Promise<HTMLImageElement>((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error(tr("No se pudo crear el ejemplo."))); image.src = data; });
    app.recipe.piezas = {}; for (let i = 0; i < colors.length; i++) app.recipe.piezas[`pieza_${i + 1}`] = { hoja: "ejemplo", rect: [(i % 6) * 16, i < 3 ? 0 : 16, (i % 6 + 1) * 16, i < 3 ? 16 : 32], escala: 1, categorias: [i < 3 ? "Suelo" : "Detalles"] };
    app.recipe.capas[0].elementos.push({ pieza: "pieza_1", x: 0, y: 120, escala: 1 }); app.recipe.capas[0].elementos.push({ pieza: "pieza_2", x: 16, y: 120, escala: 1 });
    app.recipe.capas[1].elementos.push({ pieza: "pieza_4", x: 80, y: 80, escala: 2 }); app.recipe.capas[1].elementos.push({ pieza: "pieza_5", x: 180, y: 60, escala: 2 });
    app.recipe.capas[2].elementos.push({ pieza: "pieza_6", x: 140, y: 130, escala: 1 }); app.layer = "escenario"; app.piece = "pieza_1"; app.fileName = ""; app.recipeHandle = null; freeMode = true; app.sheetName = "ejemplo"; app.sheet = embeddedImages.ejemplo; resizeCanvas(); const sheetCanvas = $("sheetCanvas") as HTMLCanvasElement; sheetCanvas.width = 96; sheetCanvas.height = 32; sheetCanvas.getContext("2d")?.drawImage(embeddedImages.ejemplo, 0, 0); renderAll(); renderPieceTags(); setStatus(tr("Ejemplo listo. Prueba las herramientas y edita el mapa.")); $("welcome").classList.add("hidden");
  };
  document.addEventListener("DOMContentLoaded", () => { const filter = $("tagFilter") as HTMLSelectElement; filter.onchange = renderPieces; renderTagFilter(); });
}
