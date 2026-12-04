// Define las recetas, capas y piezas que usa el editor.
// Mantiene las claves personalizadas al editar y guardar.
namespace Tesela {
  export type Obj = Record<string, unknown>;
  export type Elem = Obj;
  export type Layer = Obj & { id: string; elementos: Elem[] };
  export type Recipe = Obj & { formato: string; version: number; nombre: string; lienzo: Obj; piezas: Record<string, Obj>; capas: Layer[]; props: Obj[] };
  export type Tool = "pincel" | "seleccionar" | "goma" | "banda" | "esparcir" | "rect" | "degradado" | "texto" | "halo" | "cuentagotas";
  export const embeddedImages: Record<string, HTMLImageElement> = {};
  export let freeMode = false;
  export const $ = (id: string): HTMLElement => { const el = document.getElementById(id); if (!el) throw new Error(`Falta el elemento #${id}`); return el; };
  export const asObj = (v: unknown): Obj => v !== null && typeof v === "object" && !Array.isArray(v) ? v as Obj : {};
  export const str = (v: unknown, fallback = ""): string => typeof v === "string" ? v : fallback;
  export const num = (v: unknown, fallback = 0): number => typeof v === "number" && Number.isFinite(v) ? v : fallback;
  export const bool = (v: unknown, fallback: boolean): boolean => typeof v === "boolean" ? v : fallback;
  export const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
  export const makeEmpty = (): Recipe => ({ formato: "tesela-map", version: 1, perfil: "libre", nombre: "mi_escenario", lienzo: { w: 640, h: 360 }, hojas: {}, categorias_piezas: [], piezas: {}, capas: [{ id: "fondo", elementos: [], parallax: 1 }], props: [] });
  export const layerOf = (r: Recipe, id: string): Layer | undefined => r.capas.find(l => l.id === id);
  export const elementKey = (e: Elem): string => ["pieza", "banda", "esparcir", "rect", "degradado", "texto", "halo"].find(k => k in e) ?? "";
  export const color = (v: unknown, fallback = "#26394d"): string => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
  export const setStatus = (message: string): void => { $("status").textContent = tr(message); };
  export const defaultsForPiece = (category: string): Obj => ({ escala: 0.5, quitar_fondo: !["suelo", "pared", "borde", "lejano"].includes(category) });
}
