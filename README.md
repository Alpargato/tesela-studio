# TESELA Studio

## Español

TESELA Studio es un editor gratuito de mapas 2D por capas. Funciona en el navegador, sin cuenta ni servicios externos. Las hojas de imágenes y los mapas se abren desde el ordenador.

### Uso

1. Abre `index.html` en Chrome, Edge, Firefox o Safari, o sirve esta carpeta desde un servidor web estático. «Abrir carpeta» requiere Chrome o Edge; en Firefox y Safari se guarda mediante descarga.
2. Elige **Nuevo escenario**, **Abrir mapa** o **Lienzo de prueba**.
3. Usa **Ejemplos / Examples** para abrir los mapas listos de pueblo, mazmorra y plataformas.
4. Pulsa **＋ Abrir hoja** o arrastra imágenes a la ventana. Arrastra sobre una hoja para recortar una pieza; **Rejilla…** separa la hoja en teselas.
5. Selecciona piezas y pinta en el mapa. Las categorías que crees se guardan en el propio JSON y permiten filtrar la lista.
6. Guarda como JSON. Las hojas cargadas se integran en el archivo para que el mapa sea portátil.

Incluye capas editables, parallax, periodo de repetición, propiedades y JSON editable, historial, diez herramientas, vista de junta, vista de desplazamiento y exportación de PNG compuesto, PNG por capa y Tiled (`.tmj`). La exportación a Tiled descarga también un PNG por pieza; conserva esos PNG junto al `.tmj`.

### Compilar

Se necesita Node.js. Ejecuta `npm install` una vez y después `npm run build`. El comando genera `js/` a partir de `src/`. En Windows también puedes ejecutar `compilar.bat`.

### Formato del mapa

El JSON usa `formato: "tesela-map"`, `version`, `perfil: "libre"`, `nombre`, `lienzo` (`w`, `h`), `hojas`, `categorias_piezas`, `piezas`, `capas` y `props`. Las imágenes de las hojas se guardan como URL de datos PNG dentro de `hojas`. Cada pieza guarda la hoja, el rectángulo de recorte, su escala y las categorías asignadas. Cada capa incluye nombre, elementos, parallax y periodo opcional. Se conservan las propiedades JSON desconocidas al editar un mapa.

### Exportación a Tiled

**Tiled (.tmj)** genera un mapa JSON de Tiled con grupos de objetos y una colección de teselas. TESELA Studio descarga un PNG recortado por pieza: deja esos archivos en la misma carpeta que el `.tmj` para que Tiled pueda encontrarlos. Los elementos que no son piezas se conservan como objetos con sus propiedades.

### Créditos

Los ejemplos usan «Tiny Town», «Tiny Dungeon» y «Pixel Platformer» de Kenney (www.kenney.nl), licencia CC0.

## English

TESELA Studio is a free layered 2D map editor. It runs in your browser without an account or external services. Image sheets and maps are opened from your computer.

### Getting started

1. Open `index.html` in Chrome, Edge, Firefox, or Safari, or serve this folder from a static web server. **Open folder** requires Chrome or Edge; Firefox and Safari save by download.
2. Choose **New map**, **Open map**, or **Test canvas**.
3. Use **Examples / Ejemplos** to open ready-made town, dungeon, and platformer maps.
4. Select **＋ Open sheet** or drop images into the window. Drag over a sheet to crop a piece; **Grid…** splits it into tiles.
5. Select pieces and paint on the map. Custom categories are stored in the JSON file and can filter the piece list.
6. Save as JSON. Loaded sheets are embedded in the file so the map stays portable.

Features include editable layers, parallax, optional repeat periods, properties and editable JSON, undo and redo, ten tools, seam and scrolling previews, and exports for a composite PNG, per-layer PNGs, and Tiled (`.tmj`). Tiled export also downloads one PNG per piece; keep those PNG files beside the `.tmj` file.

### Build

Node.js is required. Run `npm install` once, then `npm run build`. The command generates `js/` from `src/`. On Windows, you can also run `compilar.bat`.

### Map format

The JSON uses `formato: "tesela-map"`, `version`, `perfil: "libre"`, `nombre`, `lienzo` (`w`, `h`), `hojas`, `categorias_piezas`, `piezas`, `capas`, and `props`. Sheet images are stored as PNG data URLs in `hojas`. Each piece stores its sheet, crop rectangle, scale, and assigned categories. Each layer has a name, objects, parallax, and an optional repeat period. Unknown JSON properties are preserved when editing a map.

### Tiled export

**Tiled (.tmj)** creates a Tiled JSON map with object layers and an image collection tileset. TESELA Studio downloads one cropped PNG per piece; keep these files in the same folder as the `.tmj` so Tiled can find them. Non-piece elements remain objects with their properties.

### Credits

Examples use "Tiny Town", "Tiny Dungeon" and "Pixel Platformer" by Kenney (www.kenney.nl), CC0 license.

## Apoya el proyecto · Support the project

Es gratuito. Si te resulta útil, puedes apoyar su desarrollo. · It is free. If you find it useful, you can support its development.

**PayPal:** [paypal.me/RawProyect](https://paypal.me/RawProyect)

| Moneda · Coin | Dirección · Address |
|---|---|
| <img src="https://rawproyect.xyz/images/apoyo/btc.svg" width="16" height="16" alt=""> Bitcoin | `bc1q008mpavxdx005pw7t7qkpkmvffz7yjpjrjsx67` |
| <img src="https://rawproyect.xyz/images/apoyo/eth.svg" width="16" height="16" alt=""> Ethereum · EVM | `0xC622259FC22Ed46E528d1705f4366B168F36be53` |
| <img src="https://rawproyect.xyz/images/apoyo/sol.svg" width="16" height="16" alt=""> Solana | `GHXavsS35pqH6Z8wVwVd9J7HBuvSsU7efKRxr15hJKjp` |
| <img src="https://rawproyect.xyz/images/apoyo/qrl.png" width="16" height="16" alt=""> QRL | `Q010500509ffa9f4a58232a472d74bd5db908ff864d6f5988e0f2ac548ff20831fb6b90d10053d4` |

Más herramientas gratuitas · More free tools: [rawproyect.xyz](https://rawproyect.xyz)
