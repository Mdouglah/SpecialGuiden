// Kopierar text. Svarar true om det gick, annars false.
export async function kopieraText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* prova det äldre sättet */ }
  const ruta = document.createElement("textarea");
  ruta.value = text; ruta.style.cssText = "position:fixed;opacity:0"; document.body.append(ruta); ruta.select();
  try { return document.execCommand("copy"); } catch { return false; } finally { ruta.remove(); }
}
