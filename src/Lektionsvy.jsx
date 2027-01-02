// Laddas först när en lektion öppnas. Hämtar texterna och skickar dem till FardigLektion.
import { LEKTIONER } from "./lektioner.js";
import { forArskurs } from "./arskurser.js";
import FardigLektion from "./FardigLektion.jsx";
export default function Lektionsvy({ nyckel, arskurs, ...rest }) {
  const l = LEKTIONER[nyckel];
  return <FardigLektion l={l} arskurs={arskurs} anpassning={forArskurs(nyckel, l, arskurs)} {...rest} />;
}
