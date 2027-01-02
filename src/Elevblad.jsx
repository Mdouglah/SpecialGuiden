import Bild from "./Bilder.jsx";

export const SYMBOL = { T: ["cirkel", "●"], G: ["fyrkant", "■"], U: ["triangel", "▲"] };
const FORM = { T: <circle cx="12" cy="12" r="9" />, G: <rect x="3.5" y="3.5" width="17" height="17" />, U: <path d="M12 3l10 18H2z" /> };

const MONSTER = { c: FORM.T, f: FORM.G, t: FORM.U, r: <rect x="1.5" y="6" width="21" height="12" /> };
const Form = ({ f }) => <svg className="eb-form" viewBox="0 0 24 24" role="img" aria-label={{ c: "cirkel", f: "fyrkant", t: "triangel", r: "avlång fyrkant" }[f]} fill="none" stroke="#16332c" strokeWidth="2" strokeLinejoin="round">{MONSTER[f]}</svg>;
// "@id" i en tabellcell är en bild och "#c" är en form
const cell = (t = "") => t[0] === "@" ? <span className={`eb-cell eb-cell-${t[2] === ":" ? t[1] : "b"}`}><Bild id={t.slice(1)} /></span> : t[0] === "#" ? <Form f={t[1]} /> : t;

// ─── STEGEN ÖVERST PÅ BLADET ──────────────────────────────────────────────────
// Allmänna steg räknas fram ur uppgifterna, så att de alltid stämmer. Steg som är skrivna för just ett blad behålls,
// men "Klistra" tas bort om inget ska klistras, och "Ringa in" eller "Kryssa" läggs till om det saknas.
const STEG = {
  klistra: ["lim", "Klistra"], ringa: ["penna", "Ringa in"], valj: ["penna", "Ringa in"], prickar: ["penna", "Ringa in"], kryss: ["ja", "Kryssa"], racker: ["ja", "Kryssa"], gora: ["ja", "Kryssa det du har gjort"],
  tabell: ["penna", "Fyll i"], skriv: ["penna", "Skriv"], fyll: ["penna", "Skriv"], rita: ["rita", "Rita"], monster: ["rita", "Rita"], streck: ["linjal", "Mät"], text: ["bok", "Läs eller lyssna"], info: ["bok", "Läs eller lyssna"],
};
const ALLMANNA = ["Klistra|Gör", "Klistra eller ringa in|Gör", "Välj|Gör|Visa", "Välj|Gör|Visa eller berätta", "Läs eller lyssna|Gör uppgiften|Berätta"];
export function stegFor(blad, s) {
  const typer = [...new Set(blad.delar.map(d => d.typ))], ord = blad.gor.map(g => g[1]);
  if (s === "T") return [["titta", "Titta"], ["hand", "Visa vad du väljer"], ...typer.filter(t => t !== "valj" && t !== "ringa").map(t => STEG[t])].slice(0, 4);
  const behovs = typer.map(t => STEG[t]).filter((x, i, a) => a.findIndex(y => y[1] === x[1]) === i);
  if (ALLMANNA.includes(ord.filter(o => o !== "Titta").join("|"))) return behovs[0][0] === "bok" ? behovs.slice(0, 4) : [["titta", "Titta"], ...behovs].slice(0, 4);
  const kvar = blad.gor.filter(([, o]) => !(o.startsWith("Klistra") && !typer.includes("klistra"))), text = kvar.map(g => g[1]).join(" ").toLowerCase();
  const saknas = behovs.filter(([, o]) => (o === "Ringa in" && !/ringa/.test(text)) || (o === "Klistra" && !/klistra|lim|lägg/.test(text)) || (o === "Kryssa" && !/kryss|räcker/.test(text)));
  return [...kvar.slice(0, 4 - saknas.length), ...saknas];
}

function Del({ d }) {
  const rubrik = d.fraga && <h4 className="eb-fraga">{d.fraga}</h4>;
  if (d.typ === "valj") return <>{rubrik}<div className={`eb-valj${d.bilder.length > 2 ? " eb-fler" : ""}`} style={{ gridTemplateColumns: `repeat(${d.bilder.length},minmax(0,1fr))` }}>{d.bilder.map(([id, ord]) => <figure key={id + ord}><Bild id={id} />{ord && <figcaption>{ord}</figcaption>}</figure>)}</div></>;
  if (d.typ === "gora") return <>{rubrik}<div className="eb-gora" style={{ gridTemplateColumns: `repeat(${d.bilder.length},minmax(0,1fr))` }}>{d.bilder.map(([id, ord]) => <figure key={id + ord}><Bild id={id} /><figcaption>{ord}</figcaption><i /></figure>)}</div></>;
  if (d.typ === "klistra") return (
    <>{rubrik}<div className="eb-rutor" style={{ gridTemplateColumns: `repeat(${d.rutor.length},minmax(0,1fr))` }}>{d.rutor.map(r => <div key={r}><strong>{r}</strong></div>)}</div>
      <div className={`eb-klipp${d.rutor.length > 3 || d.kort.length > 3 ? " eb-sma" : ""}`}><span aria-hidden="true">✂</span>{d.kort.map(([id, ord]) => <figure key={id + ord}><Bild id={id} />{ord && <figcaption>{ord}</figcaption>}</figure>)}</div></>
  );
  if (d.typ === "kryss") return <>{rubrik}<table className="eb-tabell eb-kryss"><thead><tr><th><span className="eb-gomd">Påstående</span></th>{d.kol.map(k => <th key={k}>{k}</th>)}</tr></thead><tbody>{d.rader.map(r => <tr key={r}><td>{r}</td>{d.kol.map(k => <td key={k}><i /></td>)}</tr>)}</tbody></table></>;
  if (d.typ === "racker") return <>{rubrik}<table className="eb-tabell eb-racker"><thead><tr><th>Jag vill köpa</th><th>Jag har</th><th>Ja</th><th>Nej</th></tr></thead><tbody>{d.rader.map(([id, pris, har]) => <tr key={id}><td><Bild id={id} /><strong>{pris}</strong></td><td>{har.map(h => <Bild key={h} id={h} />)}</td><td><i /></td><td><i /></td></tr>)}</tbody></table></>;
  if (d.typ === "ringa") return <>{rubrik}{d.rader.map(([f, val]) => <div key={f} className="eb-ringa"><strong>{f}</strong>{val.map(([id, ord]) => <figure key={id + ord} className={id[1] === ":" ? "eb-stor" : undefined}><Bild id={id} />{ord && <figcaption>{ord}</figcaption>}</figure>)}</div>)}</>;
  if (d.typ === "text") return <div className="eb-text"><Bild id={d.bild} /><div>{d.stycken.map(([r, t]) => <p key={r}><strong>{r}</strong>{t}</p>)}</div></div>;
  if (d.typ === "fyll") return <>{rubrik}{d.bank.length > 0 && <p className="eb-bank">{d.bank.map(b => <span key={b}>{b}</span>)}</p>}{d.rader.map(r => <p key={r} className="eb-fyll">{r.split("___").map((x, i) => <span key={i}>{i > 0 && <u />}{x}</span>)}</p>)}</>;
  if (d.typ === "tabell") return <>{rubrik}<table className={`eb-tabell eb-fri${d.lag ? " eb-lag" : ""}`}><thead><tr>{d.kol.map(k => <th key={k}>{k}</th>)}</tr></thead><tbody>{d.rader.map((r, i) => { const c = [].concat(r); return <tr key={i}>{d.kol.map((k, j) => <td key={k}>{cell(c[j])}</td>)}</tr>; })}</tbody></table></>;
  if (d.typ === "skriv") return <>{rubrik}<div className={d.kort ? "eb-skriv eb-rad" : "eb-skriv"}>{d.rader.map(r => <div key={r}><strong>{r}</strong>{Array.from({ length: d.antal }, (_, i) => <span key={i} />)}</div>)}</div></>;
  if (d.typ === "rita") return <>{rubrik}<div className="eb-rita" style={{ gridTemplateColumns: `repeat(${d.rutor.length},minmax(0,1fr))` }}>{d.rutor.map(r => <div key={r}><strong>{r}</strong></div>)}</div></>;
  if (d.typ === "prickar") return <>{rubrik}{d.rader.map(n => <div key={n} className="eb-prickar" role="img" aria-label={`${n} cirklar`}>{Array.from({ length: n }, (_, i) => <i key={i} />)}</div>)}</>;
  if (d.typ === "monster") return <>{rubrik}{d.rader.map(r => <div key={r} className="eb-monster">{[...r].map((f, i) => f === "_" ? <i key={i} /> : <Form key={i} f={f} />)}</div>)}</>;
  if (d.typ === "streck") return <>{rubrik}{d.rader.map(cm => <div key={cm} className="eb-streck"><b style={{ "--cm": cm }} /><span><u /> cm</span></div>)}</>;
  if (d.typ === "info") return <p className="eb-info">{d.text}</p>;
  return null;
}

// Ett elevblad. Eleven ser symbolen, aldrig nivåns namn.
export default function Elevblad({ rubrik, mal, blad, s }) {
  return (
    <div className={`eb eb-${s}${blad.larare ? " eb-omr" : blad.tat ? " eb-tat" : ""}`}>
      <header><div><h3>{rubrik}</h3><p>{mal}</p></div><svg viewBox="0 0 24 24" aria-label={SYMBOL[s][0]} role="img" fill="none" stroke="#16332c" strokeWidth="2.5" strokeLinejoin="round">{FORM[s]}</svg></header>
      <ol className="eb-gor">{stegFor(blad, s).map(([id, t], i) => <li key={t}><b>{i + 1}</b><Bild id={id} /><span>{t}</span></li>)}</ol>
      {blad.delar.map((d, i) => <section key={i}><Del d={d} /></section>)}
      <footer>{s === "T"
        ? [["mer", "mer"], ["klar", "klar"]].map(([id, ord]) => <span key={id}><Bild id={id} />{ord}</span>)
        : <><strong>Jag kan det här:</strong>{["Ja", "Nästan", "Inte än"].map(t => <span key={t}><i />{t}</span>)}</>}</footer>
      {blad.larare && <aside className="eb-larare"><strong>Till läraren: så visade eleven</strong><p>{blad.larare.map(t => <span key={t}><i />{t}</span>)}</p><u /><small>Skriv inte elevens namn här.</small></aside>}
    </div>
  );
}
