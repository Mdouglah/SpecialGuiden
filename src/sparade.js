import { finns } from "./oversikt.js";

// ─── SPARADE LEKTIONER ────────────────────────────────────────────────────────
// En sparad lektion är "ämne/moment|årskurs". Listan finns bara i webbläsaren.
export const SPARAPLATS = "specialguiden-sparade";
export const sparId = (nyckel, stadium) => `${nyckel}|${stadium}`;
export const delaId = (id) => id.split("|");
const giltig = (id) => { if (typeof id !== "string") return false; const [n, s] = delaId(id); return finns(n, s); };
export function lagringFinns() { try { localStorage.getItem(SPARAPLATS); return true; } catch { return false; } }
export function lasSparade() { try { const v = JSON.parse(localStorage.getItem(SPARAPLATS) || "[]"); return Array.isArray(v) ? [...new Set(v.filter(giltig))] : []; } catch { return []; } }
export function skrivSparade(lista) { try { localStorage.setItem(SPARAPLATS, JSON.stringify(lista)); return true; } catch { return false; } }
