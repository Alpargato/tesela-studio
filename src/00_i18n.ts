// Guarda el idioma elegido y centraliza los textos visibles de la interfaz.
// Los documentos de mapa siguen siendo independientes del idioma de TESELA.
namespace Tesela {
  const dictionary: Record<string, { es: string; en: string }> = {
    "Editor de escenarios 2D": { es: "Editor de escenarios 2D", en: "2D scene editor" },
    "Ejemplos / Examples": { es: "Ejemplos / Examples", en: "Examples / Ejemplos" },
    "Pueblo / Town": { es: "Pueblo / Town", en: "Town / Pueblo" },
    "Mazmorra / Dungeon": { es: "Mazmorra / Dungeon", en: "Dungeon / Mazmorra" },
    "Plataformas / Platformer": { es: "Plataformas / Platformer", en: "Platformer / Plataformas" },
    "Los ejemplos usan «Tiny Town», «Tiny Dungeon» y «Pixel Platformer» de Kenney (www.kenney.nl), licencia CC0.": { es: "Los ejemplos usan «Tiny Town», «Tiny Dungeon» y «Pixel Platformer» de Kenney (www.kenney.nl), licencia CC0.", en: "Examples use \"Tiny Town\", \"Tiny Dungeon\" and \"Pixel Platformer\" by Kenney (www.kenney.nl), CC0 license." },
    "Cargando ejemplo…": { es: "Cargando ejemplo…", en: "Loading example…" },
    "Ejemplo abierto:": { es: "Ejemplo abierto:", en: "Example opened:" },
    "Nuevo escenario": { es: "Nuevo escenario", en: "New map" },
    "Abrir mapa": { es: "Abrir mapa", en: "Open map" },
    "Lienzo de prueba": { es: "Lienzo de prueba", en: "Test canvas" },
    "Nuevo": { es: "Nuevo", en: "New" }, "Abrir": { es: "Abrir", en: "Open" }, "Guardar": { es: "Guardar", en: "Save" },
    "Guardar como": { es: "Guardar como", en: "Save as" }, "Deshacer": { es: "Deshacer", en: "Undo" }, "Rehacer": { es: "Rehacer", en: "Redo" },
    "Zoom": { es: "Zoom", en: "Zoom" }, "Rejilla": { es: "Rejilla", en: "Grid" }, "Guías": { es: "Guías", en: "Guides" },
    "Ver junta": { es: "Ver junta", en: "View seam" }, "Probar desplazamiento": { es: "Probar desplazamiento", en: "Preview scrolling" }, "Validar": { es: "Validar", en: "Validate" },
    "HOJAS": { es: "HOJAS", en: "SHEETS" }, "＋ Abrir hoja": { es: "＋ Abrir hoja", en: "＋ Open sheet" },
    "Abre una hoja y arrastra para recortar una pieza.": { es: "Abre una hoja y arrastra para recortar una pieza.", en: "Open a sheet and drag to crop a piece." },
    "PIEZAS": { es: "PIEZAS", en: "PIECES" }, "Todas las categorías": { es: "Todas las categorías", en: "All categories" },
    "Categorías propias": { es: "Categorías propias", en: "Custom categories" }, "Nueva categoría…": { es: "Nueva categoría…", en: "New category…" }, "＋ Crear y asignar": { es: "＋ Crear y asignar", en: "＋ Create and assign" },
    "Pincel": { es: "Pincel", en: "Brush" }, "Seleccionar": { es: "Seleccionar", en: "Select" }, "Goma": { es: "Goma", en: "Eraser" },
    "Banda": { es: "Banda", en: "Strip" }, "Esparcir": { es: "Esparcir", en: "Scatter" }, "Rect": { es: "Rect", en: "Rectangle" },
    "Degradado": { es: "Degradado", en: "Gradient" }, "Texto": { es: "Texto", en: "Text" }, "Halo": { es: "Halo", en: "Glow" }, "Cuentagotas": { es: "Cuentagotas", en: "Eyedropper" },
    "Capas": { es: "Capas", en: "Layers" }, "＋ Añadir capa": { es: "＋ Añadir capa", en: "＋ Add layer" }, "Nuevo mapa": { es: "Nuevo mapa", en: "New map" },
    "Exportar": { es: "Exportar", en: "Export" }, "Composición PNG": { es: "Composición PNG", en: "Composite PNG" }, "Capas PNG": { es: "Capas PNG", en: "Layer PNGs" }, "Tiled (.tmj)": { es: "Tiled (.tmj)", en: "Tiled (.tmj)" },
    "PROPIEDADES": { es: "PROPIEDADES", en: "PROPERTIES" }, "Selecciona una capa, una pieza o un elemento.": { es: "Selecciona una capa, una pieza o un elemento.", en: "Select a layer, piece, or object." },
    "Props dinámicos": { es: "Props dinámicos", en: "Dynamic props" }, "JSON del mapa": { es: "JSON del mapa", en: "Map JSON" }, "Listo.": { es: "Listo.", en: "Ready." },
    "← RawProyect": { es: "← RawProyect", en: "← RawProyect" }, "TESELA Studio · una herramienta gratuita de RawProyect": { es: "TESELA Studio · una herramienta gratuita de RawProyect", en: "TESELA Studio · a free RawProyect tool" },
    "Vista de repetición": { es: "Vista de repetición", en: "Seam preview" }, "Cerrar": { es: "Cerrar", en: "Close" }, "Dos copias del mapa con el límite señalado.": { es: "Dos copias del mapa con el límite señalado.", en: "Two map copies with the seam marked." },
    "Prueba de desplazamiento": { es: "Prueba de desplazamiento", en: "Scrolling preview" }, "Detener": { es: "Detener", en: "Stop" }, "Vista previa del mapa en movimiento.": { es: "Vista previa del mapa en movimiento.", en: "Preview the map in motion." },
    "Ejemplo listo. Prueba las herramientas y edita el mapa.": { es: "Ejemplo listo. Prueba las herramientas y edita el mapa.", en: "Example ready. Try the tools and edit the map." }, "No se pudo crear el ejemplo.": { es: "No se pudo crear el ejemplo.", en: "Could not create the example." },
    "Categoría asignada a la pieza.": { es: "Categoría asignada a la pieza.", en: "Category assigned to the piece." }, "Quitar categoría": { es: "Quitar categoría", en: "Remove category" }, "pieza(s) para Banda/Esparcir.": { es: "pieza(s) para Banda/Esparcir.", en: "piece(s) for Strip/Scatter." },
    "Nombre de la pieza (sin espacios)": { es: "Nombre de la pieza (sin espacios)", en: "Piece name (no spaces)" }, "Escenario libre listo. Añade una hoja para empezar.": { es: "Escenario libre listo. Añade una hoja para empezar.", en: "Blank map ready. Add a sheet to begin." },
     "Mapa descargado:": { es: "Mapa descargado:", en: "Map downloaded:" }, "No se pudo guardar el archivo.": { es: "No se pudo guardar el archivo.", en: "Could not save the file." },
    "¿Crear un mapa vacío? Los cambios sin guardar se perderán.": { es: "¿Crear un mapa vacío? Los cambios sin guardar se perderán.", en: "Create a blank map? Unsaved changes will be lost." }, "Mapa nuevo listo.": { es: "Mapa nuevo listo.", en: "New map ready." },
    "Visibilidad": { es: "Visibilidad", en: "Visibility" }, "Bloquear": { es: "Bloquear", en: "Lock" }, "Oscurecer": { es: "Oscurecer", en: "Darken" }, "Borrar pieza": { es: "Borrar pieza", en: "Delete piece" },
    "Hay elementos que usan esta pieza. ¿Borrarla igualmente?": { es: "Hay elementos que usan esta pieza. ¿Borrarla igualmente?", en: "Some objects use this piece. Delete it anyway?" }, "JSON del objeto": { es: "JSON del objeto", en: "Object JSON" }, "Aplicar JSON": { es: "Aplicar JSON", en: "Apply JSON" }, "Validar mapa": { es: "Validar mapa", en: "Validate map" },
    "＋ Añadir prop": { es: "＋ Añadir prop", en: "＋ Add prop" }, "Nombre": { es: "Nombre", en: "Name" }, "Pieza": { es: "Pieza", en: "Piece" }, "cada_px [mínimo, máximo]": { es: "cada_px [mínimo, máximo]", en: "every_px [minimum, maximum]" }, "pared": { es: "pared", en: "wall" }, "frente": { es: "frente", en: "foreground" },
    "Falta la lista de capas.": { es: "Falta la lista de capas.", en: "Layer list is missing." }, "Falta el catálogo de piezas.": { es: "Falta el catálogo de piezas.", en: "Piece list is missing." }, "tipo no reconocido": { es: "tipo no reconocido", en: "unrecognized type" }, "falta la pieza": { es: "falta la pieza", en: "piece is missing" },
    "No se pudo abrir esa imagen.": { es: "No se pudo abrir esa imagen.", en: "Could not open that image." }, "Abre una hoja primero.": { es: "Abre una hoja primero.", en: "Open a sheet first." }, "Elige una pieza en la lista antes de usar esta herramienta.": { es: "Elige una pieza en la lista antes de usar esta herramienta.", en: "Choose a piece from the list before using this tool." },
    "Texto del rótulo": { es: "Texto del rótulo", en: "Label text" }, "Mapas recientes": { es: "Mapas recientes", en: "Recent maps" }, "Nombre del escenario": { es: "Nombre del escenario", en: "Map name" }, "Ancho del lienzo en píxeles": { es: "Ancho del lienzo en píxeles", en: "Canvas width in pixels" }, "Alto del lienzo en píxeles": { es: "Alto del lienzo en píxeles", en: "Canvas height in pixels" },
    "Rejilla…": { es: "Rejilla…", en: "Grid…" }, "Ancho de tesela": { es: "Ancho de tesela", en: "Tile width" }, "Alto de tesela": { es: "Alto de tesela", en: "Tile height" }, "Margen": { es: "Margen", en: "Margin" }, "Separación": { es: "Separación", en: "Spacing" }, "No hay piezas que coincidan con esos filtros.": { es: "No hay piezas que coincidan con esos filtros.", en: "No pieces match these filters." },
    "Renombrar": { es: "Renombrar", en: "Rename" }, "Eliminar": { es: "Eliminar", en: "Delete" }, "Subir capa": { es: "Subir capa", en: "Move layer up" }, "Bajar capa": { es: "Bajar capa", en: "Move layer down" }, "Parallax": { es: "Parallax", en: "Parallax" }, "Periodo (vacío = sin repetición)": { es: "Periodo (vacío = sin repetición)", en: "Period (blank = no repeat)" }, "Nombre de la capa": { es: "Nombre de la capa", en: "Layer name" }, "Debe quedar al menos una capa.": { es: "Debe quedar al menos una capa.", en: "At least one layer must remain." }, "Mapa abierto:": { es: "Mapa abierto:", en: "Map opened:" },  "No se pudo abrir el mapa.": { es: "No se pudo abrir el mapa.", en: "Could not open the map." }, "No se pudo guardar el mapa.": { es: "No se pudo guardar el mapa.", en: "Could not save the map." }, "Hoja cargada:": { es: "Hoja cargada:", en: "Sheet loaded:" }, "Hoja integrada en el mapa:": { es: "Hoja integrada en el mapa:", en: "Sheet added to the map:" }, "Rejilla creada:": { es: "Rejilla creada:", en: "Grid created:" }, "columnas por": { es: "columnas por", en: "columns by" }
  };
  export let language: "es" | "en" = "es";
  export const tr = (spanish: string): string => {
    let result = dictionary[spanish]?.[language] ?? spanish;
    for (const [key, value] of Object.entries(dictionary)) if (key !== spanish && key.length > 4 && result.includes(key)) result = result.split(key).join(value[language]);
    return result;
  };
  const applyLanguage = (refreshEditor = false): void => {
    document.documentElement.lang = language;
    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach(el => { const key = el.dataset.i18n ?? ""; const shortcut = el.querySelector("kbd"); if (shortcut && el.firstChild?.nodeType === Node.TEXT_NODE) el.firstChild.textContent = `${tr(key)} `; else el.textContent = tr(key); });
    document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]").forEach(el => { el.placeholder = tr(el.dataset.i18nPlaceholder ?? ""); });
    const select = document.getElementById("language") as HTMLSelectElement | null; if (select) select.value = language;
    if (refreshEditor && typeof renderAll === "function") {
      renderAll(); renderTagFilter(); renderPieceTags(); refreshFreeLayerControls(); showBottom(typeof app === "object" ? app.tab : "props");
    }
  };
  document.addEventListener("DOMContentLoaded", () => {
    try { const saved = localStorage.getItem("tesela_idioma"); if (saved === "es" || saved === "en") language = saved; } catch { /* Preferencia opcional. */ }
    const select = document.getElementById("language") as HTMLSelectElement | null;
    select?.addEventListener("change", () => { language = select.value === "en" ? "en" : "es"; try { localStorage.setItem("tesela_idioma", language); } catch { /* Preferencia opcional. */ } applyLanguage(true); });
    applyLanguage();
  });
}

