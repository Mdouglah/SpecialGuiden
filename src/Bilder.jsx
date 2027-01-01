// ─── BILDER ───────────────────────────────────────────────────────────────────
// Egna ritade bilder till bildkort och bildscheman. Rutan är 64 × 64.
// Korten är alltid vita med mörka linjer, så att de ser likadana ut i nattläge och utskrift.
const M = "#16332c", G = "#8fbfa6", GUL = "#f2c94c", ROD = "#d9694f", BLA = "#7fb2d9", LILA = "#b9a9d6", BRUN = "#b98a5e", HUD = "#d9a77c", GRA = "#dfe4de";

const person = (x, y, farg = G, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-11 26c0-9 4-14 11-14s11 5 11 14z" fill={farg} /><circle cx="0" cy="3" r="7.5" fill={HUD} />
  </g>
);
const pil = (d) => <path d={d} strokeWidth="3.4" />;
const dag = (farg, bokstav) => (
  <><rect x="9" y="12" width="46" height="43" rx="5" fill={farg} /><path d="M9 23h46M21 7v9M43 7v9" />
    <text x="32" y="47" textAnchor="middle" fontSize="21" fontWeight="700" fontFamily="'DM Sans',Arial,sans-serif" fill={farg === "#8a5a36" || farg === "#2f6fb0" || farg === "#c8372d" || farg === "#3c8a4e" ? "#fff" : M} stroke="none">{bokstav}</text></>
);
const vecka3 = (aktiv) => (
  <>{[0, 1, 2].map(i => <rect key={i} x={5 + i * 19} y="20" width="16" height="22" rx="3" fill={i === aktiv ? GUL : "#fff"} strokeWidth={i === aktiv ? 3.2 : 1.8} />)}</>
);
const hand = (x, y, r = 0, f = HUD) => <path transform={`translate(${x} ${y}) rotate(${r})`} d="M-8 12V0a2.6 2.6 0 0 1 5 0v-7a2.6 2.6 0 0 1 5 0v0a2.6 2.6 0 0 1 5 0v3a2.5 2.5 0 0 1 5 0v10c0 7-4 11-9 11s-8-3-11-5z" fill={f} />;
const trumma = <><path d="M14 27v17c0 5 8 8 18 8s18-3 18-8V27" fill={ROD} /><ellipse cx="32" cy="27" rx="18" ry="7.5" fill="#fff" /><path d="M14 36l9 14 9-12 9 12 9-14" strokeWidth="1.8" /></>;
const not = (x, y, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M5 18V0l13-3v17" /><ellipse cx="1" cy="18" rx="5" ry="3.8" fill={M} /><ellipse cx="14" cy="14" rx="5" ry="3.8" fill={M} /></g>;
const korg = <><path d="M10 30h44l-5 24H15z" fill={G} /><path d="M18 30c0-22 28-22 28 0M22 36l2 13M32 36v13M42 36l-2 13" /></>;
const ansikte = (mun, f = GUL) => <><circle cx="32" cy="32" r="21" fill={f} /><circle cx="24.5" cy="27" r="2" fill={M} /><circle cx="39.5" cy="27" r="2" fill={M} /><path d={mun} /></>;

const B = {
  mjolk: <><path d="M20 24l5-11h14l5 11v32H20z" fill="#fff" /><path d="M20 24h24M25 13V8h14v5" /><path d="M20 35h24v12H20z" fill={BLA} /></>,
  brod: <><path d="M10 29c-6-12 8-15 22-15s28 3 22 15l-3 2v20H13V31z" fill={BRUN} /><path d="M24 21l-3 6M34 20l-3 6M44 21l-3 6" /></>,
  apple: <><path d="M32 22c-5-5-19-4-19 11 0 12 8 22 14 22 2 0 3-1 5-1s3 1 5 1c6 0 14-10 14-22 0-15-14-16-19-11z" fill={ROD} /><path d="M32 22c0-6 1-10 4-13" /><path d="M36 15c3-5 8-6 12-5-1 5-6 8-12 5z" fill={G} /></>,
  banan: <path d="M14 15c1 21 13 33 35 32 3 0 4 3 2 5-5 5-18 6-28 0C11 45 7 32 9 17c0-4 5-5 5-2z" fill={GUL} />,
  ost: <><path d="M7 36L44 15c8 3 12 10 13 21z" fill="#f7dc83" /><path d="M7 36h50v16H7z" fill={GUL} /><circle cx="21" cy="44" r="3.5" fill="#fff" /><circle cx="41" cy="45" r="4.5" fill="#fff" /><circle cx="39" cy="28" r="3" fill="#fff" /></>,
  juice: <><path d="M17 22h30l-3 34H20z" fill="#fff" /><path d="M18.300 33h27.400l-2 23H20z" fill="#f0a24a" /><path d="M35 33L41 8h8" /></>,
  lista: <><rect x="14" y="8" width="36" height="48" rx="4" fill="#fff" /><path d="M20 20l3 3 5-6M20 33l3 3 5-6M33 21h11M33 34h11M33 47h11" /><rect x="20" y="43" width="7" height="7" rx="1" /></>,
  korg,
  ikorg: <>{korg}<circle cx="32" cy="9" r="6" fill={ROD} />{pil("M32 17v20M26 31l6 7 6-7")}</>,
  leta: <><path d="M6 14h52M6 56h52M6 35h52" /><rect x="10" y="20" width="8" height="15" fill={BLA} /><circle cx="27" cy="29" r="5.500" fill={ROD} /><rect x="10" y="42" width="12" height="14" fill={BRUN} /><circle cx="42" cy="34" r="11" fill="#ffffffcc" /><path d="M50 42l9 10" strokeWidth="5" /></>,
  betala: <><rect x="25" y="25" width="29" height="32" rx="4" fill={GRA} /><rect x="30" y="31" width="19" height="8" fill={G} /><path d="M31 46h3M38 46h3M45 46h3M31 51h3M38 51h3M45 51h3" /><g transform="rotate(-14 22 18)"><rect x="7" y="9" width="30" height="19" rx="3" fill={LILA} /><path d="M7 15h30" strokeWidth="4" /></g></>,
  pase: <><path d="M13 24h38l3 33H10z" fill={LILA} /><path d="M23 30V17c0-11 18-11 18 0v13" /></>,
  hjalp: <><path d="M8 9h48v31H33L21 52V40H8z" fill={GUL} /><path d="M25.500 20c1-7 13.500-7 13.500.5 0 5-6.500 4.500-6.500 9.500" strokeWidth="3.400" /><circle cx="32.300" cy="34.500" r="1.800" fill={M} /></>,
  vanta: <><path d="M17 8h30M17 56h30" strokeWidth="3.600" /><path d="M20 8c0 14 9 18 12 24-3 6-12 10-12 24M44 8c0 14-9 18-12 24 3 6 12 10 12 24" fill="#fff" /><path d="M25 19h14l-7 10zM22 55c1-8 7-10 10-10s9 2 10 10z" fill={GUL} strokeWidth="1.500" /></>,
  klar: <><circle cx="32" cy="32" r="23" fill={G} /><path d="M20 33l9 9 16-19" strokeWidth="5" /></>,
  mintur: <>{person(32, 25, GUL, 1.300)}{pil("M32 3v14M25 11l7 7 7-7")}</>,
  dintur: <>{person(16, 24, GRA, .95)}{person(48, 24, GUL, 1.150)}{pil("M17 14c6-8 17-9 25-3M43 3l0 9-9 0")}</>,
  lyssna: <><path d="M21 27c0-22 29-20 26 1-1 9-9 10-10 19-1 11-15 11-16 1" fill={HUD} /><path d="M28 28c0-10 13-9 12 0-1 5-7 5-7 11" /><path d="M14 20c-3 5-3 11 0 16M7 15c-5 8-5 18 0 26" /></>,
  fraga: <><path d="M8 9h48v34H30L18 55V43H8z" fill={BLA} /><path d="M25 21c1-8 15-8 15 .5 0 5.500-7.500 5-7.500 10.500" strokeWidth="3.600" /><circle cx="32.500" cy="37.500" r="1.900" fill={M} /></>,
  gillar: ansikte("M21 36c4 10 18 10 22 0", GUL),
  gillarinte: ansikte("M22 43c4-8 16-8 20 0", BLA),
  musik: not(21, 24, 1.500),
  djur: <><path d="M14 24L12 9l11 7h18l11-7-2 15c4 16-6 29-18 29S10 40 14 24z" fill={BRUN} /><circle cx="25" cy="30" r="2.200" fill={M} /><circle cx="39" cy="30" r="2.200" fill={M} /><path d="M29 38h6l-3 3.500zM32 41.500v3M14 38L4 36M14 42L5 45M50 38l10-2M50 42l9 3" /></>,
  mat: <><circle cx="32" cy="34" r="16" fill="#fff" /><circle cx="32" cy="34" r="9" fill={G} /><path d="M8 12v12c0 5 6 5 6 0V12M11 12v42M55 54V12c-6 4-7 14-5 22h5" /></>,
  spel: <><path d="M19 20h26c10 0 14 27 8 29-5 2-8-7-12-7H23c-4 0-7 9-12 7-6-2-2-29 8-29z" fill={LILA} /><path d="M21 26v9M16.500 30.500h9" strokeWidth="3.400" /><circle cx="41" cy="33" r="2.400" fill={ROD} /><circle cx="46" cy="27" r="2.400" fill={GUL} /></>,
  mer: <><rect x="9" y="9" width="46" height="46" rx="10" fill={G} /><path d="M32 19v26M19 32h26" strokeWidth="5" /></>,
  hej: <>{person(23, 23, G, 1.250)}<path d="M35 43l11-11" strokeWidth="4" />{hand(48, 19, 12)}<path d="M36 9l-3-4M59 9l3-4" /></>,
  valj: <><rect x="6" y="9" width="22" height="26" rx="4" fill="#fff" /><rect x="36" y="9" width="22" height="26" rx="4" fill={GUL} /><circle cx="17" cy="22" r="5" fill={BLA} /><path d="M41 27l6-11 6 11z" fill={ROD} /><path d="M44 57c-5-4-9-8-7-10 1-2 4 0 6 2V37c0-4 6-4 6 0v8c5 0 9 1 9 5 0 3-1 5-2 7z" fill={HUD} /></>,
  boll: <><circle cx="32" cy="32" r="22" fill={ROD} /><path d="M32 10c-10 12-10 32 0 44M32 10c10 12 10 32 0 44M10 32h44" /></>,
  kasta: <>{person(18, 26, G, 1.100)}<path d="M26 42l10-14" strokeWidth="4" /><circle cx="50" cy="12" r="7.500" fill={ROD} /><path d="M37 20l4-3M41 26l6-3" /></>,
  fanga: <>{person(46, 26, BLA, 1.100)}<path d="M36 44L23 37M37 50L24 49" strokeWidth="4" /><circle cx="15" cy="41" r="8" fill={ROD} />{pil("M6 12c6 2 10 7 11 15M11 23l6 5 5-6")}</>,
  rulla: <><path d="M5 52h54" strokeWidth="3.400" /><circle cx="22" cy="38" r="13.500" fill={ROD} /><path d="M12 29c8 3 16 11 19 19" />{pil("M39 32h17M49 25l8 7-8 7")}</>,
  titta: <><path d="M5 32c13-21 41-21 54 0-13 21-41 21-54 0z" fill="#fff" /><circle cx="32" cy="32" r="11" fill={BLA} /><circle cx="32" cy="32" r="4.500" fill={M} /></>,
  redo: <>{person(32, 12, G, 1.250)}<path d="M20 40c-8 3-9 12-2 14M44 40c8 3 9 12 2 14" strokeWidth="4" /><circle cx="22" cy="54" r="4" fill={HUD} /><circle cx="42" cy="54" r="4" fill={HUD} /></>,
  stopp: <><path d="M22 7h20l15 15v20L42 57H22L7 42V22z" fill={ROD} />{hand(30, 30, 0, "#fff")}</>,
  byt: <>{pil("M10 24h38M39 13l11 11-11 11")}{pil("M54 43H16M25 32L14 43l11 11")}</>,
  paus: <><circle cx="32" cy="32" r="23" fill={LILA} /><path d="M25 22v20M39 22v20" strokeWidth="6" /></>,
  varmupp: <><circle cx="32" cy="14" r="7.500" fill={HUD} /><path d="M32 22v17M32 26L14 13M32 26l18-13M32 39L21 57M32 39l11 18" strokeWidth="4" /><path d="M7 21c-1-4 0-8 3-11M57 21c1-4 0-8-3-11" /></>,
  hamta: <><circle cx="47" cy="45" r="9" fill={ROD} /><circle cx="17" cy="14" r="7" fill={HUD} /><path d="M18 21l5 15 13 7M23 36L12 44l2 12M23 36l6 9-3 11" strokeWidth="4" /></>,
  // Dagfärgerna är de vanliga i Sverige: grön, blå, vit, brun, gul, rosa, röd
  man: dag("#3c8a4e", "må"), tis: dag("#2f6fb0", "ti"), ons: dag("#ffffff", "on"), tor: dag("#8a5a36", "to"), fre: dag("#f6d33c", "fr"), lor: dag("#f2a7c3", "lö"), son: dag("#c8372d", "sö"),
  vecka: <>{["#3c8a4e", "#2f6fb0", "#ffffff", "#8a5a36", "#f6d33c", "#f2a7c3", "#c8372d"].map((f, i) => <rect key={i} x={4 + i * 8} y="18" width="8" height="28" fill={f} strokeWidth="1.800" />)}{pil("M24 4v9M19.500 9l4.500 5 4.500-5")}</>,
  igar: <>{vecka3(0)}{pil("M51 52H14M21 46l-8 6 8 6")}</>,
  idag: <>{vecka3(1)}{pil("M32 3v11M26 9l6 6 6-6")}</>,
  imorgon: <>{vecka3(2)}{pil("M13 52h37M43 46l8 6-8 6")}</>,
  skola: <><path d="M7 27h50v28H7z" fill={ROD} /><path d="M17 27l15-13 15 13z" fill={BRUN} /><path d="M32 14V4h10v6H32" fill={GUL} /><rect x="27" y="40" width="10" height="15" fill="#fff" /><path d="M13 34h7v7h-7zM44 34h7v7h-7z" fill="#fff" /></>,
  ledig: <><path d="M5 40h50v10H5z" fill={G} /><path d="M8 40V27c0-5 7-5 7 0v8h31v-8c0-5 8-5 8 0v13M10 50v6M50 50v6" /><circle cx="32" cy="14" r="6" fill={GUL} /><path d="M32 3v2M21 14h2M41 14h2M24 6l1.500 1.500M40 6l-1.500 1.500" /></>,
  aktivitet: <><rect x="7" y="7" width="50" height="50" rx="6" fill="#fff" strokeDasharray="5 4" /><path d="M32 16l5 10 11 1.500-8 8 2 11-10-5-10 5 2-11-8-8L27 26z" fill={GUL} /></>,
  spela: <>{trumma}<path d="M22 24L10 6M42 24L54 6" strokeWidth="3.400" /><circle cx="22" cy="23" r="2.600" fill={BRUN} /><circle cx="42" cy="23" r="2.600" fill={BRUN} /></>,
  tyst: <><circle cx="32" cy="32" r="22" fill={BLA} /><circle cx="24" cy="26" r="2" fill={M} /><circle cx="40" cy="26" r="2" fill={M} /><path d="M25 41h14" /><path d="M29 61V35c0-4 6-4 6 0v26" fill={HUD} /></>,
  starkt: <><path d="M6 25h10l15-13v40L16 39H6z" fill={ROD} /><path d="M38 24c4 5 4 11 0 16M45 17c8 9 8 21 0 30M52 10c12 13 12 31 0 44" strokeWidth="3.400" /></>,
  svagt: <><path d="M14 25h10l15-13v40L24 39H14z" fill={G} /><path d="M46 27c2 3 2 7 0 10" strokeWidth="3.400" /></>,
  trumma,
  maracas: <><g transform="rotate(-28 24 32)"><ellipse cx="22" cy="20" rx="9.500" ry="12" fill={ROD} /><path d="M22 32v23" strokeWidth="4.500" /><path d="M13 20h18" /></g><g transform="rotate(28 40 32)"><ellipse cx="42" cy="20" rx="9.500" ry="12" fill={GUL} /><path d="M42 32v23" strokeWidth="4.500" /><path d="M33 20h18" /></g></>,
  triangel: <><path d="M43 50H9l21-36 17 29" strokeWidth="4" /><path d="M30 14V5" /><path d="M57 22L41 37" strokeWidth="3.600" /></>,
  klockspel: <><path d="M6 18l52 8M6 50l52-8" strokeWidth="2" />{[ROD, GUL, G, BLA, LILA].map((f, i) => <rect key={i} x={9 + i * 9.600} y={14 + i * 2} width="7.500" height={40 - i * 4} rx="2" fill={f} />)}<path d="M58 6L42 17" strokeWidth="3" /><circle cx="41" cy="18" r="3.200" fill={BRUN} /></>,
  tillsammans: <>{person(13, 23, G, .95)}{person(51, 23, BLA, .95)}{person(32, 18, GUL, 1.200)}</>,
};

export const harBild = (id) => id in B;

export default function Bild({ id, alt = "", storlek = 64 }) {
  return (
    <svg viewBox="0 0 64 64" width={storlek} height={storlek} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}
      fill="none" stroke={M} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{B[id] || null}</svg>
  );
}
