// Define mapas de muestra con coordenadas de las hojas incluidas.
// Las imágenes se cargan por ruta relativa y se integran en cada receta abierta.
namespace Tesela {
  type PackId = "tiny-town" | "tiny-dungeon" | "pixel-platformer";
  type PieceSpec = { nombre: string; x: number; y: number; categorias: string[] };
  type Mark = { pieza: string; x: number; y: number; escala?: number; voltear?: boolean };
  type ExampleLayer = { id: string; parallax: number; periodo?: number; fondo?: string; elementos: Obj[] };
  type ExampleSpec = { id: PackId; nombre: string; ruta: string; tile: number; piezas: Record<string, PieceSpec>; capas: ExampleLayer[] };
  const marks = (...items: Mark[]): Obj[] => items.map(item => ({ pieza: item.pieza, x: item.x, y: item.y, ...(item.escala ? { escala: item.escala } : {}), ...(item.voltear ? { voltear: true } : {}) }));
  // Pieza por casilla de la hoja (columna, fila) y colocación en una rejilla de celdas al doble de tamaño.
  const P = (nombre: string, c: number, r: number, t: number, ...categorias: string[]): PieceSpec => ({ nombre, x: c * t, y: r * t, categorias });
  const en = (pieza: string, c: number, r: number, celda: number): Mark => ({ pieza, x: c * celda, y: r * celda, escala: 2 });
  const fila = (pieza: string, c0: number, c1: number, r: number, celda: number): Mark[] => { const out: Mark[] = []; for (let c = c0; c <= c1; c += 1) out.push(en(pieza, c, r, celda)); return out; };
  const rellenar = (variantes: string[], c0: number, r0: number, cols: number, rows: number, celda: number): Mark[] => {
    const out: Mark[] = [];
    for (let r = r0; r < r0 + rows; r += 1) for (let c = c0; c < c0 + cols; c += 1) out.push(en(variantes[(c * 7 + r * 3) % variantes.length], c, r, celda));
    return out;
  };

  // Pueblo (Tiny Town, teselas de 16 px; en el mapa, celdas de 32 px).
  const T = 16, CT = 32;
  const townPieces: Record<string, PieceSpec> = {
    hierba: P("Hierba", 0, 0, T, "suelo", "naturaleza"), hierba_matas: P("Hierba con matas", 1, 0, T, "suelo", "naturaleza"), hierba_flores: P("Hierba con flores", 2, 0, T, "suelo", "naturaleza"),
    camino_arriba: P("Camino (borde superior)", 1, 1, T, "suelo", "camino"), camino_abajo: P("Camino (borde inferior)", 1, 3, T, "suelo", "camino"), losas: P("Losas", 7, 3, T, "suelo", "camino"),
    tejado_rojo_i: P("Tejado rojo (izq.)", 4, 4, T, "edificios"), tejado_rojo_c: P("Tejado rojo (centro)", 5, 4, T, "edificios"), tejado_rojo_d: P("Tejado rojo (der.)", 6, 4, T, "edificios"),
    alero_rojo_i: P("Alero rojo (izq.)", 4, 5, T, "edificios"), alero_rojo_c: P("Alero rojo (centro)", 5, 5, T, "edificios"), alero_rojo_d: P("Alero rojo (der.)", 6, 5, T, "edificios"),
    tejado_gris_i: P("Tejado gris (izq.)", 0, 4, T, "edificios"), tejado_gris_c: P("Tejado gris (centro)", 1, 4, T, "edificios"), tejado_gris_d: P("Tejado gris (der.)", 2, 4, T, "edificios"),
    alero_gris_i: P("Alero gris (izq.)", 0, 5, T, "edificios"), alero_gris_c: P("Alero gris (centro)", 1, 5, T, "edificios"), alero_gris_d: P("Alero gris (der.)", 2, 5, T, "edificios"),
    piedra_ventana: P("Pared de piedra con ventana", 4, 7, T, "edificios"), piedra_puerta: P("Pared de piedra con puerta", 5, 7, T, "edificios"),
    madera_ventana: P("Pared de madera con ventana", 0, 7, T, "edificios"), madera_puerta: P("Pared de madera con puerta", 1, 7, T, "edificios"),
    pino_copa: P("Pino alto (copa)", 4, 0, T, "naturaleza"), pino_tronco: P("Pino alto (tronco)", 4, 1, T, "naturaleza"),
    otono_copa: P("Árbol de otoño (copa)", 3, 0, T, "naturaleza"), otono_tronco: P("Árbol de otoño (tronco)", 3, 1, T, "naturaleza"),
    pino: P("Pino", 4, 2, T, "naturaleza"), otono: P("Árbol de otoño", 3, 2, T, "naturaleza"), arbusto: P("Arbusto", 5, 0, T, "naturaleza"), setas: P("Setas", 5, 2, T, "naturaleza", "decoración"),
    valla: P("Valla", 9, 6, T, "mobiliario"), cartel: P("Cartel", 11, 6, T, "mobiliario"), colmena: P("Colmena", 10, 7, T, "decoración"), pozo: P("Pozo", 8, 8, T, "mobiliario")
  };
  const casa = (c: number, color: "rojo" | "gris"): Mark[] => {
    const pared = color === "rojo" ? ["piedra_ventana", "piedra_puerta", "piedra_ventana"] : ["madera_ventana", "madera_puerta", "madera_ventana"];
    return [
      en(`tejado_${color}_i`, c, 3, CT), en(`tejado_${color}_c`, c + 1, 3, CT), en(`tejado_${color}_d`, c + 2, 3, CT),
      en(`alero_${color}_i`, c, 4, CT), en(`alero_${color}_c`, c + 1, 4, CT), en(`alero_${color}_d`, c + 2, 4, CT),
      en(pared[0], c, 5, CT), en(pared[1], c + 1, 5, CT), en(pared[2], c + 2, 5, CT), en("losas", c + 1, 6, CT)
    ];
  };
  const arbolAlto = (c: number, r: number, tipo: "pino" | "otono"): Mark[] => [en(`${tipo}_copa`, c, r, CT), en(`${tipo}_tronco`, c, r + 1, CT)];
  const town: ExampleSpec = {
    id: "tiny-town", nombre: "Pueblo", ruta: "ejemplos/tiny-town/tilemap_packed.png", tile: T, piezas: townPieces,
    capas: [
      { id: "suelo", parallax: 1, elementos: marks(...rellenar(["hierba", "hierba", "hierba", "hierba_matas", "hierba", "hierba_flores", "hierba"], 0, 0, 20, 12, CT), ...fila("camino_arriba", 0, 19, 7, CT), ...fila("camino_abajo", 0, 19, 8, CT)) },
      { id: "casas", parallax: 1, elementos: marks(...casa(2, "rojo"), ...casa(8, "gris"), ...casa(14, "rojo")) },
      { id: "naturaleza", parallax: 1, elementos: marks(
        ...arbolAlto(0, 0, "pino"), ...arbolAlto(6, 0, "otono"), ...arbolAlto(12, 0, "pino"), ...arbolAlto(18, 0, "otono"), ...arbolAlto(19, 3, "pino"),
        en("pino", 0, 3, CT), en("otono", 6, 3, CT), en("pino", 12, 4, CT), en("arbusto", 1, 5, CT), en("arbusto", 7, 5, CT), en("arbusto", 17, 5, CT), en("setas", 11, 6, CT),
        ...arbolAlto(18, 9, "otono"), ...arbolAlto(0, 9, "pino"), en("otono", 19, 10, CT)) },
      { id: "detalles", parallax: 1, elementos: marks(...fila("valla", 1, 5, 9, CT), en("cartel", 7, 9, CT), en("pozo", 10, 10, CT), en("colmena", 13, 9, CT), en("setas", 15, 10, CT), en("arbusto", 4, 10, CT)) }
    ]
  };

  // Mazmorra (Tiny Dungeon, 16 px; celdas de 32 px).
  const dungeonPieces: Record<string, PieceSpec> = {
    muro_borde: P("Remate del muro", 1, 3, T, "muros"), muro: P("Muro de piedra", 10, 4, T, "muros"), muro_b: P("Muro de piedra (variante)", 9, 4, T, "muros"), muro_c: P("Muro de piedra (otra variante)", 11, 4, T, "muros"),
    puerta_i: P("Puerta (izq.)", 10, 3, T, "muros", "puertas"), puerta_d: P("Puerta (der.)", 11, 3, T, "muros", "puertas"), estandarte: P("Estandarte", 5, 2, T, "decoración"), gargola: P("Gárgola", 7, 1, T, "decoración"),
    suelo: P("Suelo de arena", 0, 4, T, "suelo"), suelo_b: P("Suelo de arena (variante)", 1, 4, T, "suelo"), suelo_c: P("Suelo de arena (otra variante)", 2, 4, T, "suelo"),
    cofre: P("Cofre", 6, 7, T, "objetos"), mimico: P("Mímico", 8, 7, T, "objetos", "enemigos"), barril: P("Barril", 10, 6, T, "objetos"), estanteria: P("Estantería", 3, 5, T, "mobiliario"),
    mesa: P("Mesa", 0, 6, T, "mobiliario"), taburete: P("Taburete", 1, 6, T, "mobiliario"), lapida: P("Lápida", 5, 5, T, "decoración"),
    caballero: P("Caballero", 0, 8, T, "personajes"), mago: P("Mago", 0, 7, T, "personajes"), heroe: P("Aventurera", 3, 7, T, "personajes"),
    fantasma: P("Fantasma", 1, 10, T, "enemigos"), murcielago: P("Murciélago", 0, 10, T, "enemigos"), arana: P("Araña", 2, 10, T, "enemigos"), limo: P("Limo", 0, 9, T, "enemigos")
  };
  const dungeon: ExampleSpec = {
    id: "tiny-dungeon", nombre: "Mazmorra", ruta: "ejemplos/tiny-dungeon/tilemap_packed.png", tile: T, piezas: dungeonPieces,
    capas: [
      { id: "suelo", parallax: 1, fondo: "#1d1a24", elementos: marks(...rellenar(["suelo", "suelo", "suelo_b", "suelo", "suelo_c"], 0, 3, 20, 9, CT)) },
      { id: "muros", parallax: 1, elementos: marks(...fila("muro_borde", 0, 19, 0, CT), ...rellenar(["muro", "muro_b", "muro", "muro_c"], 0, 1, 20, 2, CT), en("puerta_i", 9, 2, CT), en("puerta_d", 10, 2, CT), en("estandarte", 4, 1, CT), en("estandarte", 15, 1, CT), en("gargola", 7, 1, CT), en("gargola", 12, 1, CT)) },
      { id: "muebles", parallax: 1, elementos: marks(en("barril", 1, 3, CT), en("barril", 2, 3, CT), en("estanteria", 18, 3, CT), en("estanteria", 17, 3, CT), en("taburete", 4, 6, CT), en("mesa", 5, 6, CT), en("taburete", 6, 6, CT), en("cofre", 16, 5, CT), en("lapida", 14, 9, CT), en("mimico", 3, 9, CT)) },
      { id: "personajes", parallax: 1, elementos: marks(en("caballero", 8, 6, CT), en("heroe", 9, 7, CT), en("mago", 10, 6, CT), en("fantasma", 15, 7, CT), en("murcielago", 5, 4, CT), en("arana", 12, 9, CT), en("limo", 17, 8, CT)) }
    ]
  };

  // Plataformas (Pixel Platformer, 18 px; celdas de 36 px).
  const PT = 18, CP = 36;
  const platformPieces: Record<string, PieceSpec> = {
    hierba_i: P("Hierba (borde izq.)", 1, 0, PT, "terreno"), hierba_c: P("Hierba", 2, 0, PT, "terreno"), hierba_d: P("Hierba (borde der.)", 3, 0, PT, "terreno"),
    tierra: P("Tierra", 2, 7, PT, "terreno"), tierra_b: P("Tierra (variante)", 1, 7, PT, "terreno"),
    puente_i: P("Puente (izq.)", 8, 2, PT, "plataformas"), puente_c: P("Puente", 9, 2, PT, "plataformas"), puente_d: P("Puente (der.)", 10, 2, PT, "plataformas"),
    bloque_premio: P("Bloque sorpresa", 10, 0, PT, "bloques"), bloque: P("Bloque", 9, 0, PT, "bloques"),
    moneda: P("Moneda", 11, 7, PT, "coleccionables"), gema: P("Gema", 7, 3, PT, "coleccionables"), corazon: P("Corazón", 4, 2, PT, "coleccionables"), llave: P("Llave", 7, 1, PT, "coleccionables"),
    brote: P("Brote", 4, 6, PT, "naturaleza"), brote_alto: P("Planta", 5, 6, PT, "naturaleza"), pino: P("Pino", 6, 6, PT, "naturaleza"), seta: P("Seta", 8, 6, PT, "naturaleza"), cartel: P("Cartel", 5, 4, PT, "objetos"),
    nube_i: P("Nube (izq.)", 13, 7, PT, "fondo"), nube_c: P("Nube", 14, 7, PT, "fondo"), nube_d: P("Nube (der.)", 15, 7, PT, "fondo")
  };
  const nube = (c: number, r: number): Mark[] => [en("nube_i", c, r, CP), en("nube_c", c + 1, r, CP), en("nube_d", c + 2, r, CP)];
  const platformer: ExampleSpec = {
    id: "pixel-platformer", nombre: "Nivel de plataformas", ruta: "ejemplos/pixel-platformer/tilemap_packed.png", tile: PT, piezas: platformPieces,
    capas: [
      { id: "cielo", parallax: 0.25, periodo: 360, fondo: "#67c7e8", elementos: marks(...nube(0, 1), ...nube(5, 2)) },
      { id: "terreno", parallax: 1, elementos: marks(
        ...fila("hierba_c", 0, 5, 8, CP), en("hierba_d", 6, 8, CP), en("hierba_i", 9, 8, CP), ...fila("hierba_c", 10, 17, 8, CP),
        ...rellenar(["tierra", "tierra_b"], 0, 9, 7, 1, CP), ...rellenar(["tierra", "tierra_b"], 9, 9, 9, 1, CP),
        en("puente_i", 2, 5, CP), en("puente_c", 3, 5, CP), en("puente_d", 4, 5, CP), en("puente_i", 11, 4, CP), en("puente_c", 12, 4, CP), en("puente_d", 13, 4, CP),
        en("bloque_premio", 7, 3, CP), en("bloque", 8, 3, CP)) },
      { id: "objetos", parallax: 1, elementos: marks(
        ...fila("moneda", 2, 4, 4, CP), ...fila("moneda", 11, 13, 3, CP), en("gema", 7, 2, CP), en("llave", 12, 2, CP), en("corazon", 15, 7, CP),
        en("pino", 1, 7, CP), en("brote", 4, 7, CP), en("brote_alto", 10, 7, CP), en("seta", 14, 7, CP), en("cartel", 16, 7, CP)) }
    ]
  };
  const packs: Record<PackId, ExampleSpec> = { "tiny-town": town, "tiny-dungeon": dungeon, "pixel-platformer": platformer };
  const loadImage = (source: string): Promise<HTMLImageElement> => new Promise((resolve, reject) => {
    const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error(`No se pudo cargar «${source}».`)); image.src = source;
  });
  const drawSheet = (image: HTMLImageElement): string => {
    const canvas = document.createElement("canvas"); canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d"); if (!context) throw new Error("No se pudo preparar la hoja de teselas.");
    context.imageSmoothingEnabled = false; context.drawImage(image, 0, 0); return canvas.toDataURL("image/png");
  };
  const makePackRecipe = (spec: ExampleSpec, imageData: string): Recipe => {
    const pieces: Record<string, Obj> = {};
    for (const [id, piece] of Object.entries(spec.piezas)) pieces[id] = { nombre: piece.nombre, hoja: spec.id, rect: [piece.x, piece.y, piece.x + spec.tile, piece.y + spec.tile], escala: 1, categorias: [...piece.categorias] };
    return { formato: "tesela-map", version: 1, perfil: "libre", nombre: spec.id.replace(/-/g, "_"), lienzo: { w: 640, h: 360 }, hojas: { [spec.id]: { imagen: imageData, fondo: [] } }, categorias_piezas: [...new Set(Object.values(spec.piezas).flatMap(piece => piece.categorias))], piezas: pieces, capas: clone(spec.capas), props: [] };
  };
  const openPack = async (id: PackId): Promise<void> => {
    const spec = packs[id]; const dialog = $("examplesDialog"); dialog.classList.add("hidden"); setStatus("Cargando ejemplo…");
    try {
      const image = await loadImage(spec.ruta); const data = drawSheet(image); const recipe = makePackRecipe(spec, data);
      embeddedImages[spec.id] = image; app.recipe = recipe; app.layer = spec.capas[0].id; app.piece = Object.keys(spec.piezas)[0]; app.pieceGroup = [app.piece]; app.selected = []; app.history = []; app.future = []; app.fileName = `${recipe.nombre}.json`; app.recipeHandle = null; freeMode = true; app.sheet = image; app.sheetName = spec.id; app.sheetUrl = spec.ruta;
      resizeCanvas(); refreshFreeLayerControls();
      const sheetCanvas = $("sheetCanvas") as HTMLCanvasElement; sheetCanvas.width = image.naturalWidth; sheetCanvas.height = image.naturalHeight; const context = sheetCanvas.getContext("2d"); if (context) { context.imageSmoothingEnabled = false; context.drawImage(image, 0, 0); }
      const tabs = $("sheetTabs"); tabs.innerHTML = ""; const tab = document.createElement("button"); tab.textContent = spec.id; tab.className = "active"; tabs.append(tab);
      renderAll(); renderPieceTags(); $("welcome").classList.add("hidden"); setStatus(`${tr("Ejemplo abierto:")} ${spec.nombre}.`);
    } catch (error) { setStatus(error instanceof Error ? error.message : "No se pudo abrir el ejemplo."); }
  };
  export const openExampleMenu = (): void => {
    const dialog = $("examplesDialog"); dialog.classList.remove("hidden");
    dialog.querySelectorAll<HTMLButtonElement>("button[data-pack]").forEach(button => { button.onclick = () => { const id = button.dataset.pack as PackId | undefined; if (id && id in packs) void openPack(id); }; });
    $("closeExamples").onclick = () => dialog.classList.add("hidden");
    dialog.onclick = event => { if (event.target === dialog) dialog.classList.add("hidden"); };
  };
  document.addEventListener("DOMContentLoaded", () => { $("welcomePacks").onclick = openExampleMenu; $("examplesBtn").onclick = openExampleMenu; });
}
