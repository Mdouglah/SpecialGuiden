import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { LEKTIONER } from "./src/lektioner.js";
import { STADIER, forArskurs, passar } from "./src/arskurser.js";
import { harEgen, egenLektion } from "./src/lag/index.js";

// Räknar fram den lilla listan som startsidan behöver (src/oversikt.js). Starta om "npm run dev" om en rubrik ändras.
export function oversikt() {
  const ID = "virtual:oversikt";
  return {
    name: "oversikt",
    resolveId: (id) => id === ID ? "\0" + ID : null,
    load(id) {
      if (id !== "\0" + ID) return null;
      const lista = { antal: new Set(Object.values(LEKTIONER).map(l => l.id)).size };
      for (const [nyckel, l] of Object.entries(LEKTIONER)) {
        const rad = lista[nyckel] = l.stadium ? { stadium: l.stadium } : {};
        for (const { id: s } of STADIER) if (passar(nyckel, l, s)) {
          const v = harEgen(l.id, s) ? egenLektion(l, forArskurs(nyckel, l, s).gor, s) : l;
          rad[s] = [v.rubrik, v.bild, v.minuter];
        }
      }
      return `export default ${JSON.stringify(lista)}`;
    },
  };
}

export default defineConfig({ plugins: [react(), oversikt()] });
