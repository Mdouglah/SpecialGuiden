// Lektionerna skrivna om för årskurs 4–6. Samma kortskrift som i lag/mall.js.
import { bygg } from "../lag/mall.js";
const VISAR = {
  T: ["Börjar själv eller ber om mer", "Är med när du väntar", "Vänder sig bort. Byt sak, plats eller person, eller gör det kortare"],
  G: ["Gör det själv med bilderna", "Gör det när du påminner", "Fastnar. Ta bort ett steg och gör det tillsammans"],
  U: ["Gör det på egen hand och kan förklara hur", "Gör det med en checklista", "Tröttnar eller gissar. Ge ett kortare uppdrag och följ upp"],
};
const MINSKA = { T: "Vänta tio sekunder innan du hjälper till.", G: "Peka på nästa bild i stället för att säga vad som kommer.", U: "Låt en kompis vara den som hjälper i stället för du." };
export const m = (...rader) => bygg(rader, VISAR, MINSKA);
