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

// Korta hjälpare för enkla former
const P = (d, f, w) => <path d={d} fill={f} strokeWidth={w} />;
const C = (x, y, r, f) => <circle cx={x} cy={y} r={r} fill={f} />;
const Q = (x, y, w, h, r, f) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} />;
const prick = (x, y, r = 2) => <circle cx={x} cy={y} r={r} fill={M} />;
const figur = (x, y, d) => <>{C(x, y, 7, HUD)}<path d={d} strokeWidth="4" /></>;
const text = (t, x = 32, y = 41, s = 24, f = M) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="700" fontFamily="'DM Sans',Arial,sans-serif" fill={f} stroke="none">{t}</text>;
const siffra = (t, f) => <>{C(32, 32, 22, f)}{text(t, 32, 42, 30)}</>;
const troja = P("M22 10l-16 9 6 13 7-3v26h26V29l7 3 6-13-16-9c-4 7-16 7-20 0z", BLA);
const mobil = <>{Q(18, 5, 28, 54, 5, "#fff")}{Q(22, 11, 20, 36, 1, BLA)}{prick(32, 53)}</>;
const droppe = (x, y, s = 1) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-10C6-2 9 2 9 7A9 9 0 0 1-9 7C-9 2-6-2 0-10z" fill={BLA} />;
const trad = (f) => <>{P("M28 60V36h8v24z", BRUN)}{C(32, 24, 19, f)}</>;
const ansikteB = (f, ogon, mun) => <>{C(32, 32, 22, f)}<path d={ogon} /><path d={mun} /></>;
const mapp = <>{P("M5 14l18-6 18 6 18-6v42l-18 6-18-6-18 6z", "#f4ecd6")}<path d="M23 8v42M41 14v42" /></>;
const skyltpil = (d) => <>{Q(6, 10, 52, 44, 6, BLA)}<path d={d} strokeWidth="5" /></>;
const flagga = (f, k, inre) => <>{Q(5, 14, 54, 36, 1, f)}<path d="M24 14v36M5 32h54" stroke={k} strokeWidth="9" strokeLinecap="butt" />{inre && <path d="M24 14v36M5 32h54" stroke={inre} strokeWidth="4.500" strokeLinecap="butt" />}{Q(5, 14, 54, 36, 1, "none")}</>;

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
  olja: <><path d="M26 6h12v12c0 5 9 7 9 15v22c0 3-2 4-4 4H21c-2 0-4-1-4-4V33c0-8 9-10 9-15z" fill="#fff" /><path d="M17 36h30v19c0 3-2 4-4 4H21c-2 0-4-1-4-4z" fill={GUL} /><path d="M25 6h14v6H25z" fill={G} /></>,
  samma: <><circle cx="18" cy="32" r="13" fill={G} /><circle cx="46" cy="32" r="13" fill={G} /></>,
  flest: <><rect x="4" y="8" width="18" height="48" rx="4" fill="#fff" /><circle cx="13" cy="46" r="4.500" fill={BLA} /><rect x="28" y="8" width="32" height="48" rx="4" fill={GUL} strokeWidth="3.600" />{[16, 27, 38, 49].map(y => [37, 51].map(x => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={BLA} />))}</>,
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
  // ── Kläder och hygien
  troja, byxor: P("M17 7h30l4 50H37L32 25l-5 32H13z", BLA), strumpor: <>{P("M12 7h14v28l8 9c5 6-4 14-10 9L12 41z", LILA)}{P("M34 7h14v28l8 9c5 6-4 14-10 9L34 41z", LILA)}<path d="M12 14h14M34 14h14" /></>,
  skor: <>{P("M8 20h14l6 12 22 7c7 2 8 12 6 12H8z", ROD)}<path d="M8 45h49M25 28l6-4M30 34l6-4" /></>,
  jacka: <>{P("M22 9L7 18l5 27 7-2v13h26V43l7 2 5-27-15-9-10 6z", ROD)}<path d="M32 15v41M19 43V27M45 43V27M36 30h4" /></>,
  mossa: <>{P("M12 40c0-33 40-33 40 0z", LILA)}{Q(9, 39, 46, 12, 5, GUL)}{C(32, 11, 5, GUL)}</>,
  nej: <>{C(32, 32, 23, ROD)}<path d="M23 23l18 18M41 23L23 41" strokeWidth="5" /></>, ja: <>{C(32, 32, 23, G)}<path d="M20 33l9 9 16-19" strokeWidth="5" /></>,
  vatten: <>{P("M8 14h24c9 0 12 6 12 14h-9c0-4-1-5-5-5H8zM17 14V6M10 6h14", GRA)}{droppe(40, 45, .9)}</>,
  tval: <>{Q(7, 32, 42, 22, 10, LILA)}<path d="M18 43h20" />{C(44, 21, 7, "#fff")}{C(55, 11, 4, "#fff")}{C(31, 20, 4, "#fff")}</>,
  gnugga: <>{hand(22, 34, 28)}{hand(42, 34, -28, "#c98f63")}{C(14, 14, 4, "#fff")}{C(50, 13, 5, "#fff")}{C(33, 10, 3, "#fff")}</>,
  handduk: <><path d="M6 10h52" strokeWidth="4" />{P("M16 10h32v45H16z", BLA)}<path d="M16 41h32M16 47h32" /></>,
  tandborste: <>{Q(5, 32, 54, 8, 4, G)}{P("M8 32V19h17v13z", "#fff")}<path d="M14 19v13M20 19v13" /></>,
  tandkram: <>{P("M12 20l34-6v36l-34-6z", "#fff")}{P("M46 26h8v12h-8z", ROD)}<path d="M12 17v30M20 27l18-3M20 37l18 3" /></>,
  spegel: <><ellipse cx="32" cy="24" rx="17" ry="19" fill={BLA} /><path d="M32 43v15M22 58h20M24 27l11-13M31 31l8-10" /></>,
  toalett: <>{Q(13, 6, 20, 20, 3, "#fff")}{P("M12 29h40c0 11-7 17-16 18l2 11H20l-1-15c-5-3-7-8-7-14z", "#fff")}<path d="M12 29h40" strokeWidth="4" /></>,
  dorr: <>{Q(15, 5, 34, 54, 2, BRUN)}{prick(42, 33, 2.6)}<path d="M8 59h48" /></>,
  papper: <>{P("M22 13h26v28H22z", "#fff")}<ellipse cx="22" cy="27" rx="8" ry="14" fill="#fff" /><ellipse cx="22" cy="27" rx="2.500" ry="5" fill={BRUN} />{P("M48 27v30l-5-3-5 3-5-3-5 3V41", "#fff")}</>,
  spola: <>{Q(10, 12, 44, 40, 6, GRA)}{C(25, 32, 9, G)}{C(43, 32, 5, BLA)}<path d="M25 28v8M21 32h8" /></>,
  kam: <>{Q(6, 15, 52, 13, 4, LILA)}<path d="M11 28v20M18 28v20M25 28v20M32 28v20M39 28v20M46 28v20M53 28v20" /></>,
  har: <>{C(32, 35, 15, HUD)}{P("M15 46C9 10 27 6 33 6c11 0 23 9 16 40-3-7-4-14-8-20-6 3-15 4-20 2-2 5-3 12-6 18z", BRUN)}{prick(27, 37)}{prick(38, 37)}</>,
  hand: <g transform="translate(-32 -38) scale(2)" strokeWidth="1.400">{hand(32, 33, 0)}</g>, fot: P("M18 7c0 14 1 20-3 31-3 11 4 19 15 18 13 0 23-5 22-11-2-6-16-4-19-12-2-7-1-16-1-26z", HUD),
  kropp: figur(32, 12, "M32 20v20M32 25L16 36M32 25l16 11M32 40L21 58M32 40l11 18"),
  // ── Mat och hushåll
  ata: <>{C(25, 32, 21, GUL)}{prick(18, 25)}{prick(32, 25)}<ellipse cx="25" cy="40" rx="9" ry="7" fill={ROD} /><path d="M61 30L40 39" strokeWidth="4" /><ellipse cx="36" cy="40" rx="6" ry="4" fill="#fff" transform="rotate(-22 36 40)" /></>,
  dricka: <>{P("M17 12h30l-4 44H21z", "#fff")}{P("M18.500 28h27L43 56H21z", BLA)}</>, glas: P("M17 9h30l-4 47H21z", BLA),
  tallrik: <>{C(32, 32, 24, "#fff")}{C(32, 32, 14, GRA)}</>, gaffel: <path d="M22 6v14c0 12 20 12 20 0V6M32 6v52M32 29v29" strokeWidth="4" />, kniv: <>{P("M28 6c12 4 13 20 11 30H28z", "#fff")}{Q(28, 36, 9, 23, 4, BRUN)}</>,
  sked: <><ellipse cx="32" cy="17" rx="10" ry="13" fill="#fff" /><path d="M32 30v28" strokeWidth="5" /></>,
  skal: P("M6 28h52c0 15-10 25-26 25S6 43 6 28z", LILA),
  diska: <>{P("M6 30h52l-5 26H11z", BLA)}{C(23, 24, 11, "#fff")}{C(42, 20, 5, "#fff")}{C(50, 27, 4, "#fff")}{C(36, 30, 4, "#fff")}<path d="M6 36h52" /></>,
  torka: <>{P("M10 24l34-8 8 21-35 10z", GUL)}<path d="M8 56h48M18 29l24-6M21 36l24-7" /></>,
  recept: <>{Q(11, 6, 42, 52, 4, "#fff")}<path d="M18 39h28M18 46h28M18 53h17" />{P("M20 24h24v4c0 8-24 8-24 0zM44 24h6", ROD)}<path d="M26 18c0-4 3-3 3-7M34 18c0-4 3-3 3-7" /></>,
  skara: <>{Q(5, 42, 54, 12, 4, BRUN)}{C(19, 32, 10, ROD)}{P("M38 8h9v30c-7 0-9-5-9-10z", "#fff")}<path d="M42.500 8V2" strokeWidth="5" /></>,
  blanda: <>{P("M7 30h50c0 16-9 26-25 26S7 46 7 30z", G)}<path d="M33 38L50 6" strokeWidth="5" />{pil("M16 20c5-9 15-10 21-5M37 7v9h-9")}</>,
  halla: <>{P("M8 10h27l-3 26H12zM35 15c9 0 8 14-2 14", BLA)}{P("M37 40h20l-3 18H40z", "#fff")}<path d="M35 12c9 4 12 12 12 24" strokeWidth="4" /></>,
  varmt: <>{P("M10 34h38v8c0 10-7 14-19 14s-19-4-19-14zM48 37c11-2 10 12-2 11", ROD)}<path d="M20 27c-5-7 5-9 0-17M30 27c-5-7 5-9 0-17M40 27c-5-7 5-9 0-17" /></>,
  fyll: <>{Q(8, 20, 48, 38, 5, "#fff")}{C(32, 40, 13, BLA)}{pil("M32 2v22M25 18l7 8 7-8")}</>,
  medel: <>{P("M17 19h30v38H17z", LILA)}{P("M24 8h16v11H24z", GUL)}{Q(22, 28, 20, 18, 2, "#fff")}{droppe(32, 38, .6)}</>,
  tvattmaskin: <>{Q(9, 5, 46, 54, 4, "#fff")}{C(32, 37, 15, GRA)}{C(32, 37, 10, BLA)}<path d="M9 17h46" />{prick(17, 11)}<path d="M38 11h10" /></>,
  dammsugare: <>{Q(5, 38, 30, 16, 8, ROD)}{C(13, 55, 4, GRA)}{C(28, 55, 4, GRA)}<path d="M33 42c8-4 2-30 12-30 7 0 8 20 9 40M46 56h15" strokeWidth="4" /></>,
  knapp: <>{C(32, 32, 24, GRA)}{C(32, 32, 16, G)}<path d="M32 24v16M24 32h16" strokeWidth="4" /></>, av: <>{C(32, 32, 23, ROD)}<path d="M32 17v14M24 22c-11 8-6 24 8 24s19-16 8-24" strokeWidth="4" /></>,
  hang: <><path d="M3 11c20 6 38 6 58 0" />{P("M14 14h16v32H14z", BLA)}{P("M35 15h16v23H35z", GUL)}<path d="M18 9v9M26 10v9M39 11v9M47 10v9" strokeWidth="3.500" /></>,
  // ── Källsortering
  papperatervinn: <>{Q(13, 7, 36, 48, 2, "#fff")}{Q(18, 13, 26, 12, 1, GRA)}<path d="M18 32h26M18 39h26M18 46h17" /></>, plast: <>{P("M24 15h16v8c8 5 8 9 8 14v20H16V37c0-5 0-9 8-14z", LILA)}{Q(25, 6, 14, 9, 2, GUL)}<path d="M16 38h32M16 47h32" /></>,
  glasflaska: P("M27 5h10v16c9 5 11 10 11 17v20H16V38c0-7 2-12 11-17z", G), metall: <>{P("M14 14v36c0 9 36 9 36 0V14", GRA)}<ellipse cx="32" cy="14" rx="18" ry="6" fill="#fff" /><path d="M14 27c0 7 36 7 36 0M14 38c0 7 36 7 36 0" /></>,
  pant: <>{P("M15 15h7v9c5 3 5 6 5 10v23H10V34c0-4 0-7 5-10z", BLA)}{Q(15, 7, 7, 8, 1, ROD)}{C(46, 40, 12, GUL)}{text("kr", 46, 45, 13)}</>,
  slang: <>{P("M14 24h36l-4 35H18z", GRA)}<path d="M10 24h44M25 31l1 21M39 31l-1 21" />{pil("M32 2v14M26 11l6 6 6-6")}</>,
  atervinn: <g strokeWidth="5">{<path d="M21 21l11-15 11 15M46 27l11 19-17 3M31 50H11l9-17" />}<path d="M43 11v10H33M36 42l4 7-5 7M11 36l9-3 5 8" strokeWidth="4" /></g>,
  // ── Kommunikation
  vill: <>{person(25, 28, GUL, 1.100)}<path d="M37 46l10-9" strokeWidth="4" />{P("M49 15c-4-6-12-1-8 5l8 8 8-8c4-6-4-11-8-5z", ROD)}</>,
  bildkort: <>{Q(8, 8, 36, 44, 4, "#fff")}{C(26, 25, 8, GUL)}<path d="M15 43h22" /><path d="M54 59c-9-2-13-10-15-15-1-4 4-5 6-2l5 7V27c0-4 6-4 6 0v14" fill={HUD} /></>,
  tecken: <>{hand(20, 36, -14)}{hand(45, 27, 16)}<path d="M8 17c0-5 3-8 7-9M58 45c0 5-3 8-7 9" /></>,
  platta: <>{Q(5, 11, 54, 42, 5, "#fff")}{Q(11, 17, 13, 13, 2, GUL)}{Q(27, 17, 13, 13, 2, BLA)}{Q(11, 33, 13, 13, 2, G)}{Q(27, 33, 13, 13, 2, LILA)}{prick(51, 32)}</>,
  hejda: <>{hand(32, 30, 14)}<path d="M8 21c-3 8-2 15 2 21M56 18c3 8 2 15-2 21M15 54c10 6 24 6 34 0" /></>, prata: <>{P("M7 9h50v32H31L18 54V41H7z", G)}{prick(21, 25, 2.800)}{prick(32, 25, 2.800)}{prick(43, 25, 2.800)}</>,
  ut: <>{Q(8, 6, 28, 52, 2, GUL)}{figur(33, 20, "M33 28v13M33 31l10 7M33 41l-7 14M33 41l8 14")}{pil("M44 21h15M53 15l6 6-6 6")}</>,
  bok: <>{P("M32 15C24 8 13 9 6 11v41c8-2 18-2 26 4 8-6 18-6 26-4V11c-7-2-18-3-26 4z", "#fff")}<path d="M32 15v41M13 21c5-1 9 0 13 2M13 30c5-1 9 0 13 2M38 23c4-2 8-3 13-2M38 32c4-2 8-3 13-2" /></>,
  ord: <>{Q(4, 17, 56, 30, 5, "#fff")}{text("Abc", 32, 41, 25)}</>, person: person(32, 15, G, 1.450),
  plats: <>{P("M32 59C20 42 13 33 13 23a19 19 0 0 1 38 0c0 10-7 19-19 36z", ROD)}{C(32, 23, 8, "#fff")}</>,
  penna: <>{P("M9 55l4-15L44 9l11 11-31 31z", GUL)}<path d="M13 40l11 11M38 15l11 11" /></>, tangent: <>{Q(4, 16, 56, 33, 5, GRA)}<path d="M12 25h3M21 25h3M30 25h3M39 25h3M48 25h3M12 33h3M21 33h3M30 33h3M39 33h3M48 33h3M20 42h24" strokeWidth="4" /></>,
  skicka: P("M5 30L59 7 44 56 30 38zM30 38L59 7", BLA), mobil, privat: <>{Q(13, 28, 38, 29, 5, GUL)}<path d="M21 28V18c0-15 22-15 22 0v10" />{prick(32, 40, 3.500)}<path d="M32 41v8" strokeWidth="4" /></>,
  foto: <>{P("M6 18h13l5-8h16l5 8h13v36H6z", LILA)}{C(32, 35, 12, "#fff")}{C(32, 35, 6, BLA)}</>, film: <>{Q(6, 23, 52, 33, 4, GRA)}{P("M6 22L54 8l3 9L9 31z", "#fff")}<path d="M18 19l5 8M32 15l5 8M45 11l5 8" />{P("M27 33l14 8-14 8z", G)}</>,
  ett: siffra("1", GUL), tva: siffra("2", G), tre: siffra("3", LILA),
  glad: ansikteB(GUL, "M24 26v3M40 26v3", "M20 37c5 12 19 12 24 0z"), ledsen: ansikteB(BLA, "M24 27v3M40 27v3M19 22l7-3M45 22l-7-3", "M23 45c4-8 14-8 18 0"),
  arg: ansikteB(ROD, "M24 29v3M40 29v3M18 20l11 6M46 20l-11 6", "M23 44h18"), radd: <>{C(32, 32, 22, LILA)}{C(24, 27, 4.500, "#fff")}{C(40, 27, 4.500, "#fff")}{prick(24, 27, 1.500)}{prick(40, 27, 1.500)}<ellipse cx="32" cy="43" rx="6" ry="5" fill="#fff" /></>,
  lugn: ansikteB(G, "M20 27c2 4 7 4 9 0M35 27c2 4 7 4 9 0", "M24 39c4 5 12 5 16 0"), trott: <>{ansikteB(LILA, "M20 29h9M35 29h9", "M27 43c3-3 7-3 10 0")}{text("z", 51, 15, 17)}{text("z", 58, 8, 12)}</>,
  energi: P("M36 4L12 36h16l-4 24 27-34H34z", GUL), horlur: <><path d="M10 38V31c0-31 44-31 44 0v7" strokeWidth="4" />{Q(5, 35, 13, 20, 5, ROD)}{Q(46, 35, 13, 20, 5, ROD)}</>,
  // ── Rörelse
  ga: figur(33, 11, "M33 19v19M33 24l-11 9M33 24l11 8M33 38l-11 19M33 38l10 19"), springa: <>{figur(40, 11, "M38 19L30 37M36 23l13 7M36 23l-15 1M30 37l14 6-2 14M30 37L18 46 6 42")}<path d="M4 20h9M2 29h10" /></>,
  hoppa: <>{figur(32, 11, "M32 19v17M32 23L18 11M32 23l14-12M32 36l-11 6 3 9M32 36l11 6-3 9")}<path d="M16 59h32" /><path d="M10 48v7M54 48v7" /></>,
  snabbt: <>{P("M6 15l25 17L6 49zM31 15l26 17-26 17z", ROD)}</>, sakta: <>{P("M10 50c-4-22 8-36 23-34 15 2 17 21 8 31z", BRUN)}<path d="M34 39c-7 0-10-5-8-11s12-5 12 2" />{P("M6 54c0-4 3-5 8-5h27c7 0 9-5 9-16h6c3 12-1 21-12 21z", HUD)}<path d="M51 33l-3-8M55 33l4-7" /></>,
  sitta: <><path d="M14 20v38M14 40h24v18" strokeWidth="4" />{figur(26, 11, "M25 19v18h16v19M25 25l12 6")}</>, sova: <>{Q(5, 34, 54, 16, 3, BLA)}<path d="M5 22v34M59 42v14" strokeWidth="4" />{C(17, 29, 7, HUD)}{text("z", 36, 24, 18)}{text("z", 48, 14, 14)}</>,
  balans: <>{figur(32, 11, "M32 19v20M32 25H11M32 25h21M32 39v14M32 39l13 7")}<path d="M10 56h44" strokeWidth="5" /></>, dansa: <>{figur(29, 12, "M29 20l3 18M30 25L15 15M30 25l16-9M32 38L20 56M32 38l12 7-2 12")}{not(50, 27, .6)}</>,
  klappa: <>{hand(22, 36, 24)}{hand(42, 36, -24, "#c98f63")}<path d="M32 14V4M20 15l-5-8M44 15l5-8" /></>, stampa: <>{P("M22 5h17v25c0 5 17 5 17 15H22z", ROD)}<path d="M16 53h46M10 41l-6-5M10 48H2M12 56l-7 5" /></>,
  tryck: <>{P("M28 41V14c0-5 8-5 8 0v16c7 0 15 1 15 8 0 9-4 13-5 20H28L17 42c-3-5 3-8 6-5z", HUD)}<path d="M20 9l-5-4M32 4V1M44 9l5-4" /></>,
  nypa: <>{P("M6 20c12-6 22-3 30 9l-5 5C24 26 16 27 6 31zM6 46c10 7 22 5 30-7l-5-5c-7 7-15 6-25 2z", HUD)}{C(44, 34, 7, GUL)}</>,
  mjuk: <>{P("M15 45C2 44 4 28 15 29c0-15 20-17 24-4 14-5 22 19 7 20z", "#fff")}</>, hard: <>{P("M8 46l8-24 19-10 20 15 2 21-25 8z", GRA)}<path d="M16 22l17 10 2-20M33 32l-1 24M33 32l22-5" /></>,
  // ── Ute
  ute: <>{C(47, 15, 7, GUL)}{P("M2 56c12-22 26-22 34-6 7-9 17-9 26 6z", G)}{P("M17 42V30h6v12zM20 32c-10 0-9-16 0-18 9 2 10 18 0 18z", BRUN)}</>,
  skog: <>{P("M17 6L5 27h7L3 45h28L22 27h7zM46 14L36 32h6l-8 15h25l-9-15h6z", G)}<path d="M17 45v13M46 47v11" strokeWidth="5" /></>, ryggsack: <>{P("M14 25c0-22 36-22 36 0v32H14z", ROD)}{Q(20, 36, 24, 15, 3, GUL)}<path d="M25 9c0-7 14-7 14 0M20 26h24" /></>,
  kallt: <path d="M32 5v54M9 18l46 28M55 18L9 46M25 9l7 7 7-7M25 55l7-7 7 7M9 27l9-4-1-10M55 37l-9 4 1 10M55 27l-9-4 1-10M9 37l9 4-1 10" stroke="#2f6fb0" strokeWidth="3" />,
  sno: <>{C(32, 43, 15, "#fff")}{C(32, 20, 10, "#fff")}{prick(28, 18, 1.500)}{prick(36, 18, 1.500)}{P("M32 21l9 2-9 2z", ROD)}{prick(32, 38)}{prick(32, 46)}<path d="M18 38L6 30M46 38l12-8" /></>,
  regn: <>{P("M15 35C3 34 5 20 15 21c1-15 21-16 24-4 14-4 20 17 6 18z", GRA)}<path d="M18 43l-4 12M32 43l-4 12M46 43l-4 12" stroke="#2f6fb0" strokeWidth="4" /></>, sol: <>{C(32, 32, 12, GUL)}<path d="M32 5v8M32 51v8M5 32h8M51 32h8M13 13l6 6M45 45l6 6M51 13l-6 6M19 45l-6 6" strokeWidth="4" /></>,
  lov: <>{P("M53 9C23 7 7 24 15 48 41 54 56 37 53 9z", "#e0913c")}<path d="M44 19L8 57M30 33V21M24 39h15" /></>, fagel: <>{P("M8 28l9-4c2-11 19-13 23 0 6 9 11 12 18 14-9 15-37 14-41-7z", BLA)}{prick(23, 23)}<path d="M29 48v10M37 47v11M28 34c5 7 12 7 16 2" /></>,
  blomma: <><path d="M32 35v24M32 50c-9 0-12-5-13-9M32 52c8 0 11-4 12-9" />{[0, 72, 144, 216, 288].map(v => <ellipse key={v} cx="32" cy="12" rx="6.500" ry="8" fill={ROD} transform={`rotate(${v} 32 22)`} />)}{C(32, 22, 5.500, GUL)}</>,
  vinter: <>{trad("#fff")}<path d="M32 36V12M32 27l-9-8M32 22l9-7" />{C(9, 12, 2, "#fff")}{C(56, 44, 2, "#fff")}{C(10, 46, 2, "#fff")}<path d="M4 60h56" /></>, var: <>{trad("#c6dfa8")}{[[24, 17], [37, 15], [30, 27], [42, 27]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.500" fill="#f2a7c3" />)}</>,
  sommar: <>{trad("#5ea36f")}{C(55, 10, 6, GUL)}</>, host: <>{trad("#e0913c")}{C(10, 50, 3, "#e0913c")}{C(52, 54, 3, ROD)}{C(56, 38, 3, GUL)}</>, trad_arstid: trad(G),
  // ── Tid och plats
  morgon: <>{P("M14 42a18 18 0 0 1 36 0z", GUL)}<path d="M3 42h58M32 9v8M9 20l6 5M55 20l-6 5M12 51h40" />{pil("M32 38v-9M28 32l4-4 4 4")}</>, kvall: <>{P("M14 42a18 18 0 0 1 36 0z", "#e0913c")}<path d="M3 42h58M12 51h40" />{C(52, 13, 3, GUL)}{pil("M32 26v11M28 33l4 4 4-4")}</>,
  mane: <>{Q(5, 5, 54, 54, 8, "#2b4a7a")}{P("M38 13a20 20 0 1 0 10 31A17 17 0 0 1 38 13z", GUL)}{C(49, 17, 2, "#fff")}{C(50, 31, 1.500, "#fff")}</>,
  dygn: <>{P("M32 7a25 25 0 0 1 0 50z", "#2b4a7a")}{P("M32 7a25 25 0 0 0 0 50z", "#fff4c9")}{C(20, 32, 6, GUL)}{P("M45 24a8 8 0 1 0 4 13 7 7 0 0 1-4-13z", GUL)}</>, klocka: <>{C(32, 32, 24, "#fff")}<path d="M32 16v16l11 7M32 11v2M32 51v2M11 32h2M51 32h2" strokeWidth="4" /></>,
  ar: <>{C(32, 32, 25, "#fff")}{P("M32 32V7a25 25 0 0 1 25 25z", "#fff")}{P("M32 32h25a25 25 0 0 1-25 25z", "#c6dfa8")}{P("M32 32v25A25 25 0 0 1 7 32z", "#5ea36f")}{P("M32 32H7A25 25 0 0 1 32 7z", "#e0913c")}</>,
  kalender: <>{Q(8, 11, 48, 46, 5, "#fff")}{P("M8 23V16c0-3 2-5 5-5h38c3 0 5 2 5 5v7z", ROD)}<path d="M20 6v10M44 6v10M18 33h4M30 33h4M42 33h4M18 45h4" strokeWidth="4" />{C(32, 45, 5, GUL)}</>,
  hus: <>{P("M12 30h40v28H12z", GUL)}{P("M5 32L32 7l27 25z", ROD)}{Q(27, 41, 11, 17, 1, BRUN)}{Q(16, 36, 8, 8, 1, BLA)}</>, klassrum: <>{Q(8, 6, 48, 26, 3, G)}<path d="M15 15h20M15 23h13" />{P("M12 43h40v6H12z", BRUN)}<path d="M17 49v10M47 49v10" /></>,
  matsal: <>{P("M8 34h48v6H8z", BRUN)}<path d="M15 40v18M49 40v18" />{C(22, 27, 7, "#fff")}{P("M38 20h11l-2 14h-7z", BLA)}<path d="M12 8v7M18 8v7M15 15v4" /></>, bibliotek: <>{Q(8, 10, 10, 46, 1, ROD)}{Q(18, 16, 9, 40, 1, GUL)}{Q(27, 8, 11, 48, 1, BLA)}<g transform="rotate(-12 48 40)">{Q(43, 16, 10, 42, 1, G)}</g></>,
  hoger: skyltpil("M16 32h31M36 21l11 11-11 11"), vanster: skyltpil("M48 32H17M28 21L17 32l11 11"), rakt: skyltpil("M32 48V17M21 28l11-11 11 11"), karta: <>{mapp}<path d="M12 42c8-3 12-14 20-12s8 8 16 2" strokeDasharray="4 5" stroke={ROD} strokeWidth="3.500" /><path d="M45 21l7 7M52 21l-7 7" stroke={ROD} strokeWidth="3.500" /></>,
  buss: <>{Q(4, 14, 56, 34, 6, ROD)}{Q(9, 20, 12, 12, 2, "#fff")}{Q(24, 20, 12, 12, 2, "#fff")}{Q(40, 20, 15, 12, 2, BLA)}{C(17, 49, 6, GRA)}{C(46, 49, 6, GRA)}</>, brandbil: <>{P("M4 24h36v24H4zM40 18h12l8 13v17H40z", ROD)}{P("M45 23h6l5 9H45z", BLA)}<path d="M5 17h31M10 17v7M18 17v7M26 17v7M33 17v7" />{C(15, 50, 6, GRA)}{C(48, 50, 6, GRA)}{Q(44, 11, 7, 7, 2, BLA)}</>,
  vard: <>{Q(7, 12, 50, 44, 5, "#fff")}{P("M27 20h10v9h9v10h-9v9H27v-9h-9V29h9z", G)}</>, polis: <>{person(32, 24, BLA, 1.250)}{P("M19 22c0-16 26-16 26 0z", "#2b4a7a")}{P("M17 22h30l-4 5H21z", M)}{C(32, 15, 2.500, GUL)}</>,
  tarta: <>{P("M8 34h48v22H8z", "#f2c6d4")}<path d="M8 42c6 6 10 6 16 0s10 6 16 0 10 6 16 0M20 34V22M32 34V22M44 34V22" />{C(20, 17, 3, GUL)}{C(32, 17, 3, GUL)}{C(44, 17, 3, GUL)}</>,
  ljus: <>{Q(24, 27, 16, 32, 2, "#fff")}<path d="M32 27v-5" />{P("M32 4c8 9 8 17 0 18-8-1-8-9 0-18z", GUL)}</>, present: <>{Q(8, 25, 48, 33, 2, LILA)}{Q(5, 17, 54, 11, 2, GUL)}<path d="M32 17v41M32 17c-15 1-15-14-4-11 4 1 4 7 4 11 0-4 0-10 4-11 11-3 11 12-4 11" /></>,
  familj: <>{person(20, 17, ROD, 1.100)}{person(44, 17, BLA, 1.100)}{person(32, 31, GUL, .850)}</>,
  // ── Skapande
  sax: <><path d="M22 41L46 6M42 41L18 6" strokeWidth="4" />{C(17, 48, 8, ROD)}{C(47, 48, 8, ROD)}</>, papperark: P("M14 6h26l11 11v41H14zM40 6v11h11", "#fff"),
  klippa: <>{P("M30 8h28v48H30z", "#fff")}<path d="M30 32h22" strokeDasharray="4 4" /><path d="M36 32L16 21M36 32L16 43" strokeWidth="4" />{C(11, 17, 6, ROD)}{C(11, 47, 6, ROD)}</>,
  oppna: <><path d="M31 33L55 7M31 33l26 21" strokeWidth="4" />{C(15, 19, 9, ROD)}{C(15, 47, 9, ROD)}<path d="M23 24l9 9M23 42l9-9" strokeWidth="4" /></>, stang: <><path d="M24 29l35 5M24 37l35-5" strokeWidth="4" />{C(15, 23, 9, ROD)}{C(15, 43, 9, ROD)}</>,
  lera: <>{P("M8 50c-5-13 6-15 10-26 5-13 20-13 25-1 4 10 17 13 13 27-4 9-44 9-48 0z", "#c9785f")}<path d="M26 28c2 4 1 8-2 10M39 27c-1 5 0 8 4 11" /></>,
  parla: <><path d="M3 32h58" strokeWidth="3" />{C(16, 32, 9, ROD)}{C(34, 32, 9, GUL)}{C(51, 32, 8, BLA)}</>, trad: <>{P("M17 12h30v8H17zM17 45h30v8H17z", BRUN)}{P("M21 20h22v25H21z", ROD)}<path d="M21 27l22-4M21 34l22-4M21 41l22-4M43 41c14 0 2 16 15 15" /></>,
  tra: <><path d="M3 32h21" strokeWidth="4" />{C(42, 32, 15, GUL)}{C(42, 32, 5, "#fff")}{pil("M10 20h16M20 14l6 6-6 6")}</>, dra: <>{hand(17, 34, 90)}<path d="M28 34h32" strokeWidth="3" />{pil("M50 16H28M35 9l-7 7 7 7")}</>,
  knut: <path d="M5 46c18 0 15-28 30-28 14 0 12 20-2 20-16 0-15-22 1-22 11 0 9 30 25 30" strokeWidth="5" stroke={ROD} />,
  rodfarg: C(32, 32, 23, "#d33a2c"), blafarg: C(32, 32, 23, "#2f6fb0"), gulfarg: C(32, 32, 23, "#f6d33c"),
  rita: <><path d="M6 52c8-14 12 8 20-5s10 8 20 0" strokeWidth="4" stroke={ROD} />{P("M30 35l3-10L50 8l8 8-18 17z", GUL)}</>, streck: <path d="M12 12v40M25 12v40M38 12v40M51 12v40" strokeWidth="5" />, cirkel: <circle cx="32" cy="32" r="22" strokeWidth="5" />,
  namn: <>{Q(4, 15, 56, 34, 4, "#fff")}<path d="M12 41h40" /><path d="M13 35c4-15 9-13 8-4s6 2 8-3 3 7 7 3 6 2 12-1" stroke="#2f6fb0" strokeWidth="3" /></>,
  pensel: <>{P("M28 30L50 5l8 7-22 25z", BRUN)}{P("M28 30l8 7c2 12-10 20-28 18 7-4 7-9 8-14 1-7 7-11 12-11z", BLA)}</>, forklade: <>{P("M21 15h22v14l10 4v25H11V33l10-4z", G)}<path d="M21 15c2-13 20-13 22 0" />{Q(22, 38, 20, 12, 2, "#fff")}</>,
  skulptur: <>{Q(14, 48, 36, 11, 2, GRA)}{P("M24 48c-10-12 4-16 1-26-2-10 14-16 18-5 3 9-8 11-4 18 3 5 5 8 1 13z", "#c9785f")}</>, ihop: <>{C(18, 32, 12, GUL)}{C(46, 32, 12, BLA)}{pil("M18 12h8M46 12h-8")}<path d="M28 32h8" strokeWidth="5" /></>,
  stor: C(32, 32, 25, G), liten: <>{C(32, 32, 7, G)}<circle cx="32" cy="32" r="25" strokeDasharray="4 5" strokeWidth="1.500" /></>, collage: <>{Q(5, 7, 54, 50, 3, "#fff")}<g transform="rotate(-9 20 24)">{Q(10, 14, 21, 19, 1, BLA)}</g><g transform="rotate(8 44 25)">{Q(34, 14, 19, 22, 1, ROD)}</g>{P("M15 50l12-17 11 17z", GUL)}{C(45, 44, 7, G)}</>,
  lim: <>{Q(21, 21, 22, 37, 3, GUL)}{Q(24, 7, 16, 14, 3, "#fff")}<path d="M21 31h22M21 49h22" /></>, sjunga: <>{C(25, 34, 18, HUD)}{prick(19, 29)}{prick(31, 29)}<ellipse cx="25" cy="42" rx="5" ry="6" fill={ROD} />{not(45, 9, .8)}</>,
  // ── Matematik och engelska
  lika: <path d="M14 24h36M14 40h36" strokeWidth="6" />, linjal: <>{Q(3, 22, 58, 20, 3, GUL)}<path d="M9 22v10M17 22v6M25 22v10M33 22v6M41 22v10M49 22v6M56 22v10" /></>,
  vag: <>{P("M10 34h44l5 23H5z", LILA)}{Q(23, 41, 18, 10, 2, "#fff")}{P("M12 27h40v6H12z", GRA)}{C(32, 17, 9, ROD)}</>, kvadrat: Q(10, 10, 44, 44, 1, BLA), rektangel: Q(4, 18, 56, 28, 1, LILA), triangelform: P("M32 7l27 48H5z", GUL),
  kub: <>{P("M10 22l22-11 22 11v22L32 56 10 44z", G)}<path d="M10 22l22 11 22-11M32 33v23" /></>, diagram: <><path d="M8 6v50h50" strokeWidth="3.500" />{Q(14, 32, 10, 24, 0, ROD)}{Q(28, 16, 10, 40, 0, GUL)}{Q(42, 40, 10, 16, 0, BLA)}</>,
  ilada: <>{C(32, 28, 10, ROD)}{P("M10 28h44l-4 28H14z", BRUN)}<path d="M6 28h52" /></>, palada: <>{C(32, 15, 10, ROD)}{Q(12, 26, 40, 32, 2, BRUN)}</>, underlada: <>{Q(10, 6, 44, 20, 2, BRUN)}<path d="M14 26v32M50 26v32" strokeWidth="4" />{C(32, 47, 10, ROD)}</>,
  bakom: <>{C(44, 22, 12, ROD)}{Q(8, 22, 38, 34, 2, BRUN)}</>, bredvid: <>{Q(4, 20, 34, 36, 2, BRUN)}{C(51, 46, 10, ROD)}</>, framfor: <>{Q(14, 8, 38, 36, 2, BRUN)}{C(30, 46, 12, ROD)}</>,
  gronfarg: C(32, 32, 23, "#3c8a4e"), svartfarg: C(32, 32, 23, "#1a1a1a"),
  huvud: <>{C(32, 30, 20, HUD)}{prick(25, 27)}{prick(39, 27)}<path d="M26 39c3 4 9 4 12 0" />{P("M12 28C12 2 52 2 52 28 44 14 20 14 12 28z", BRUN)}</>, arm: <><path d="M12 48H40L47 24" stroke="#16332c" strokeWidth="15" /><path d="M12 48H40L47 24" stroke={HUD} strokeWidth="9.500" />{P("M39 24c-3-7-2-15 1-15 2 0 3 2 3 4 0-5 1-8 4-8 2 0 3 2 3 5 1-3 6-3 6 2 2-1 4 1 3 5-1 6-3 9-6 12z", HUD)}{P("M4 38h16v20H4z", "#7db4dc")}</>,
  ben: P("M22 4h20c2 15-1 24-2 34 0 8 1 12 8 15 5 2 4 7 0 7H25c-3 0-4-2-4-6 2-20-2-30 1-50z", HUD), mun: <>{P("M6 31c8-10 17-14 26-8 9-6 18-2 26 8-8 13-17 18-26 18S14 44 6 31z", ROD)}{P("M14 31c12-3 24-3 36 0-10 6-26 6-36 0z", "#fff")}</>,
  mage: <>{troja}<circle cx="32" cy="38" r="8" fill={ROD} /><path d="M32 24v-3M46 38h3M15 38h3" strokeWidth="3" /></>,
  hund: <>{P("M15 20c8-9 26-9 34 0 5 14 1 34-17 34S10 34 15 20z", BRUN)}{P("M16 17C5 15 2 34 9 41c6 0 8-10 9-19zM48 17c11-2 14 17 7 24-6 0-8-10-9-19z", "#8a5a36")}{prick(25, 29, 2.300)}{prick(39, 29, 2.300)}{P("M28 38h8l-4 5z", M)}<path d="M32 43v4M26 48c3 3 9 3 12 0" /></>,
  hast: <>{P("M22 60c2-12-4-17-10-17-6-1-7-7-4-10l16-16 2-10 7 7c13 2 20 18 21 46z", BRUN)}<path d="M33 14c9 8 13 22 13 44" strokeWidth="5" />{prick(25, 25)}{prick(12, 36, 1.500)}</>,
  ko: <>{P("M18 18h28l4 20c0 12-8 20-18 20S14 50 14 38z", "#fff")}{P("M18 18h13l-4 16-11-3z", M)}{P("M17 21L4 18c0 8 6 11 12 10zM47 21l13-3c0 8-6 11-12 10z", HUD)}<path d="M20 18c-5-2-6-6-5-11M44 18c5-2 6-6 5-11" />{prick(41, 29)}<circle cx="24" cy="29" r="2" fill="#fff" stroke="none" /><ellipse cx="32" cy="46" rx="13" ry="9" fill="#f2a7c3" />{prick(28, 46)}{prick(36, 46)}</>,
  fisk: <>{P("M4 32c12-19 32-19 42 0-10 19-30 19-42 0z", BLA)}{P("M44 32l16-13v26z", BLA)}{prick(15, 29)}<path d="M25 22c4 6 4 14 0 20" /></>, gris: <>{P("M15 18L10 7l14 6zM49 18l5-11-14 6z", "#f2a7c3")}{C(32, 34, 22, "#f2a7c3")}{prick(23, 29)}{prick(41, 29)}<ellipse cx="32" cy="41" rx="10" ry="7" fill="#e98aae" />{prick(28, 41)}{prick(36, 41)}</>,
  ris: <>{P("M14 31c0-18 36-18 36 0z", "#fff")}{P("M6 31h52c0 15-9 24-26 24S6 46 6 31z", BLA)}<path d="M25 22l3 2M33 19l3 2M39 25l3 1M29 27l3 1" /></>, kyckling: <>{P("M12 30C12 8 46 6 48 27c1 13-12 18-21 17C18 44 12 40 12 30z", BRUN)}<path d="M40 41l11 11" strokeWidth="6" stroke="#fff" /><path d="M38 44l11 11M43 39l11 11" />{C(54, 51, 4, "#fff")}{C(50, 56, 4, "#fff")}</>,
  agg: <>{P("M4 36c-2-14 12-14 18-22 9-9 20-1 22 7 14 0 20 14 12 24-9 12-20 3-28 9-11 5-22-4-24-18z", "#fff")}{C(31, 33, 10, GUL)}</>, glass: <>{P("M18 30h28L32 61z", BRUN)}<path d="M22 38l16 9M42 38l-16 9" />{C(23, 23, 10, "#f2a7c3")}{C(41, 23, 10, "#fff")}{C(32, 13, 10, GUL)}</>,
  // ── NO, SO och teknik
  rygg: <>{C(32, 12, 8, BRUN)}{P("M13 58c0-26 4-36 19-36s19 10 19 36z", HUD)}<path d="M32 27v27M23 33c2 4 2 7 0 10M41 33c-2 4-2 7 0 10" /></>,
  hjarta: P("M32 56C12 42 6 32 8 21 11 8 27 8 32 20 37 8 53 8 56 21c2 11-4 21-24 35z", ROD),
  lunga: <>{P("M27 24c-13 2-20 16-20 30 9 4 20 0 20-8zM37 24c13 2 20 16 20 30-9 4-20 0-20-8z", "#f0aeb0")}<path d="M32 5v19M32 22l-8 9M32 22l8 9" strokeWidth="4" /></>,
  hjarna: <>{P("M10 36C4 26 12 16 20 16c4-9 18-9 22-3 10-1 17 9 13 17 4 9-3 16-11 15-3 7-13 7-16 2-8 3-17-2-18-11z", "#f0aeb0")}<path d="M32 12v36M20 24c5-2 8 2 6 6M18 38c4-3 8-1 8 3M44 22c-5 0-7 4-4 7M47 37c-4-2-8 0-8 4" /></>,
  magsack: <>{P("M24 6h9v14c12-10 25 0 22 15-3 17-22 24-37 19-9-3-10-12-3-13 8-1 11-5 9-14z", "#f0aeb0")}<path d="M21 46c9 2 18-2 21-10" /></>,
  skelett: <>{P("M17 24C17 4 47 4 47 24c0 8-4 9-5 15H22c-1-6-5-7-5-15z", "#fff")}{C(25, 24, 4, M)}{C(39, 24, 4, M)}<path d="M28 39v6M32 39v6M36 39v6M14 54h36M14 51v6M50 51v6" strokeWidth="3" /></>,
  planta: <>{P("M17 42h30l-4 17H21z", BRUN)}<path d="M32 42V20" strokeWidth="3.500" />{P("M32 30C20 32 12 25 11 14c12-1 20 5 21 16zM32 24c0-12 8-18 20-18 1 11-8 18-20 18z", G)}</>,
  fro: <>{P("M5 42h54v16H5z", BRUN)}{P("M32 54c-7-3-8-10 0-14 8 4 7 11 0 14z", GUL)}<path d="M32 30V8" />{pil("M25 24l7 8 7-8")}</>,
  mask: <path d="M7 46c7-14 14-14 18-4s12 10 15-2 9-16 17-12" strokeWidth="9" stroke="#d98a8a" />,
  rav: <>{P("M9 8l15 11h16L55 8l-2 26-21 24L11 34z", "#e08a3c")}{P("M11 34l15 4 6 20zM53 34l-15 4-6 20z", "#fff")}{prick(23, 29, 2.500)}{prick(41, 29, 2.500)}{C(32, 54, 3.500, M)}</>,
  groda: <>{C(20, 18, 8, G)}{C(44, 18, 8, G)}{P("M8 36c0-14 10-18 24-18s24 4 24 18-10 20-24 20S8 50 8 36z", G)}{prick(20, 17, 3)}{prick(44, 17, 3)}<path d="M17 38c8 8 22 8 30 0" /></>,
  hona: <>{P("M14 22c2-10 14-11 17 0 3 8 10 8 20 4 9-4 9 2 6 12-4 14-14 18-24 18-13 0-20-8-20-20z", "#fff")}{P("M15 17c-2-8 3-10 5-7 2-5 7-3 6 2z", ROD)}{P("M14 23l-10 3 9 5z", GUL)}{prick(20, 22)}<path d="M28 36c4 8 14 8 18 0M28 56v5M37 55v6" /></>,
  agg2: P("M32 7c13 0 20 21 20 31 0 13-9 20-20 20s-20-7-20-20C12 28 19 7 32 7z", "#f7e8d0"),
  kycklingunge: <>{C(34, 40, 18, GUL)}{C(25, 22, 12, GUL)}{P("M14 20l-9 4 9 4z", "#e08a3c")}{prick(23, 20)}<path d="M36 38c2 6 9 6 11 0M29 57v5M39 57v5" /></>,
  moln: P("M17 48C4 48 4 31 16 31c0-16 24-19 28-4 15-3 18 21 2 21z", "#fff"),
  vind: <path d="M5 24h34c11 0 10-14 1-14-5 0-7 4-6 7M5 35h46c11 0 10 14 1 14-5 0-7-4-6-7M5 46h22" strokeWidth="4" stroke="#2f6fb0" />,
  aska: <>{P("M17 34C4 34 4 18 16 18c0-15 24-17 28-4 15-3 18 20 2 20z", GRA)}{P("M34 28L20 46h10l-4 15 18-21H33l6-12z", GUL)}</>,
  termometer: <>{P("M25 38V12c0-9 14-9 14 0v26c9 6 5 21-7 21s-16-15-7-21z", "#fff")}{C(32, 48, 7, ROD)}<path d="M32 44V22" stroke={ROD} strokeWidth="5" /><path d="M44 14h7M44 22h7M44 30h7" /></>,
  hav: <>{Q(4, 26, 56, 32, 3, BLA)}<path d="M4 35c7-6 11 6 18 0s11 6 18 0 11 6 20 0M10 47c6-5 9 5 15 0s9 5 15 0 9 4 14 0" />{C(46, 14, 8, GUL)}</>,
  is: <>{P("M11 21l21-10 21 10v23L32 55 11 44z", "#cfe7f5")}<path d="M11 21l21 10 21-10M32 31v24M18 31v9M41 37l6-3" /></>,
  anga: <>{P("M10 38h44l-4 20H14z", GRA)}<path d="M4 38h56M20 30c-5-7 5-11 0-20M32 30c-5-7 5-11 0-20M44 30c-5-7 5-11 0-20" /></>,
  binda: <>{P("M24 5h16c6 0 7 7 5 13v28c2 6 1 13-5 13H24c-6 0-7-7-5-13V18c-2-6-1-13 5-13z", "#fff")}{P("M19 25L7 29v8l12 3zM45 25l12 4v8l-12 3z", LILA)}<path d="M27 14v36M37 14v36" strokeDasharray="3 4" strokeWidth="1.800" /></>,
  badklader: <>{P("M5 14h24l3 30H20l-3-14-3 14H2z", BLA)}{P("M39 6v9c-2 9-1 12 1 17l-3 10 8 12h6l8-12-3-10c2-5 3-8 1-17V6h-3c0 11-12 11-12 0z", ROD)}</>,
  lampa: <>{P("M22 42C8 30 14 7 32 7s24 23 10 35z", GUL)}{Q(23, 42, 18, 14, 3, GRA)}<path d="M23 49h18M28 60h8M28 41l-3-13 7 5 7-5-3 13" /></>,
  ficklampa: <>{P("M4 26h24l8-7v26l-8-7H4z", ROD)}{P("M36 19L60 6v52L36 45z", "#f8e39a", 1.200)}{Q(11, 29, 9, 5, 2, "#fff")}</>,
  skugga: <>{C(13, 13, 8, GUL)}{person(28, 24, BLA, 1.100)}{P("M30 54l24-8c5-1 7 6 3 8l-9 6z", "#7d8c86")}<path d="M22 20l3 3" /></>,
  reflex: <>{P("M32 14L53 30 45 55H19L11 30z", "#f6f2b0")}<path d="M32 14V4M5 13l6 5M59 13l-6 5M2 32h4M58 32h4M20 32l24 20M44 32L20 52" /></>,
  telefonburk: <>{Q(3, 20, 17, 25, 2, ROD)}{Q(44, 20, 17, 25, 2, BLA)}<path d="M20 32h24" strokeDasharray="0" /><path d="M3 27h17M44 27h17" /></>,
  kontakt: <>{Q(18, 24, 28, 22, 6, "#fff")}<path d="M26 24V9M38 24V9" strokeWidth="5" /><path d="M32 46c0 12 20 2 22 14" strokeWidth="4" /></>,
  batteri: <>{Q(5, 18, 48, 28, 4, G)}{Q(53, 26, 6, 12, 1, GRA)}<path d="M13 32h9M37 32h10M42 27v10" strokeWidth="3.500" /></>,
  varning: <>{P("M32 6l28 50H4z", GUL)}<path d="M32 24v15" strokeWidth="5" />{prick(32, 48, 3)}</>,
  hjul: <>{C(32, 32, 26, M)}{C(32, 32, 19, "#fff")}{C(32, 32, 5, ROD)}<path d="M32 13v14M32 37v14M13 32h14M37 32h14" /></>,
  ramp: <>{P("M4 54h56V26z", BRUN)}<g transform="rotate(-27 30 30)">{Q(20, 18, 17, 15, 1, GUL)}</g>{pil("M8 34l14-8M14 25l8 1-3 7")}</>,
  spak: <>{P("M32 38l11 18H21z", ROD)}<path d="M6 50L58 26" strokeWidth="5" />{Q(4, 32, 15, 14, 1, GUL)}{pil("M54 6v14M49 15l5 6 5-6")}</>,
  kugghjul: <><path d="M32 6v10M32 48v10M6 32h10M48 32h10M14 14l7 7M43 43l7 7M50 14l-7 7M14 50l7-7" strokeWidth="8" />{C(32, 32, 18, GRA)}{C(32, 32, 7, "#fff")}</>,
  salt: <>{P("M19 22h26l5 36H14z", "#fff")}{P("M19 22c0-18 26-18 26 0z", GRA)}{prick(27, 15, 1.600)}{prick(37, 15, 1.600)}{prick(32, 11, 1.600)}{text("S", 32, 49, 20)}</>,
  bubblor: <>{P("M14 20h36l-4 38H18z", "#fff")}{P("M16 34h32l-2 24H18z", BLA)}{C(25, 46, 4, "#fff")}{C(37, 51, 3, "#fff")}{C(38, 39, 4, "#fff")}{C(27, 27, 4, "#fff")}{C(37, 15, 5, "#fff")}{C(26, 9, 4, "#fff")}</>,
  fratande: <><path d="M32 4l28 28-28 28L4 32z" fill="#fff" stroke={ROD} strokeWidth="4" />{P("M18 24l12-6 3 5-12 6z", GRA)}<path d="M19 31v3M23 30v5" />{P("M14 40h15v5H14z", M)}<path d="M37 20l9 5" strokeWidth="4" /><path d="M43 30v4" />{hand(42, 42, 90)}</>,
  brandfarligt: <><path d="M32 4l28 28-28 28L4 32z" fill="#fff" stroke={ROD} strokeWidth="4" />{P("M32 15c2 8 11 11 10 20-1 7-6 9-10 9s-10-3-10-9c0-5 4-7 5-12 2 2 3 4 3 6 2-4 3-8 2-14z", M)}<path d="M21 48h22" strokeWidth="3" /></>,
  giftigt: <><path d="M32 4l28 28-28 28L4 32z" fill="#fff" stroke={ROD} strokeWidth="4" /><path d="M19 39l26 9M45 39l-26 9" strokeWidth="4" />{P("M21 26c0-15 22-15 22 0 0 5-3 6-4 11H25c-1-5-4-6-4-11z", M)}{C(27.500, 27, 2.600, "#fff")}{C(36.500, 27, 2.600, "#fff")}</>,
  tra_material: <>{Q(4, 18, 56, 28, 3, BRUN)}<path d="M4 28c14-4 20 4 32 0s16 0 24-1M4 38c12-3 22 4 34 0s14 0 22-1" />{C(46, 33, 3, "#8a5a36")}</>,
  magnet: <>{P("M10 8h14v24c0 11 16 11 16 0V8h14v24c0 32-44 32-44 0z", ROD)}{Q(10, 8, 14, 11, 0, GRA)}{Q(40, 8, 14, 11, 0, GRA)}</>,
  pengar: <>{Q(4, 12, 50, 28, 3, G)}{C(29, 26, 8, "#fff")}{C(46, 46, 12, GUL)}{text("kr", 46, 51, 13)}</>,
  tag: <>{P("M14 8h36c6 0 8 32 4 42H10C6 40 8 8 14 8z", BLA)}{Q(15, 15, 34, 15, 3, "#fff")}{C(19, 41, 4, GUL)}{C(45, 41, 4, GUL)}<path d="M18 51l-7 9M46 51l7 9M14 58h36" /></>,
  biljett: <>{P("M4 18h56v9c-7 0-7 10 0 10v9H4v-9c7 0 7-10 0-10z", GUL)}<path d="M42 18v28" strokeDasharray="3 4" /><path d="M15 27h19M15 36h13" /></>,
  cykel: <>{C(15, 43, 12, "#fff")}{C(49, 43, 12, "#fff")}<path d="M15 43l10-20h18l6 20M25 23l8 20H15M33 43l10-20M20 20h9M43 23l-3-9h8" stroke={ROD} strokeWidth="3.400" /></>,
  bil: <>{P("M4 44V33l11-3 8-13h20l9 13 8 3v11z", ROD)}{P("M21 30l5-9h6v9zM36 21h6l5 9H36z", "#fff")}{C(17, 46, 7, GRA)}{C(47, 46, 7, GRA)}</>,
  rosta: <>{Q(7, 30, 50, 28, 2, BLA)}<path d="M21 30h22" strokeWidth="5" />{P("M23 6h18v22H23z", "#fff")}<path d="M27 15l4 4 7-8" strokeWidth="3.200" /></>,
  klubba: <>{Q(6, 50, 36, 8, 2, BRUN)}<g transform="rotate(-38 32 26)">{Q(16, 14, 24, 17, 3, BRUN)}<path d="M28 31v28" strokeWidth="6" stroke="#8a5a36" /></g></>,
  tidslinje: <><path d="M3 38h56M52 31l8 7-8 7" strokeWidth="3.400" />{C(13, 38, 5, ROD)}{C(30, 38, 5, GUL)}{C(45, 38, 5, G)}{Q(6, 10, 15, 15, 1, "#fff")}{Q(23, 10, 15, 15, 1, "#fff")}<path d="M13 25v8M30 25v8" /></>,
  telefon: <>{P("M14 30h36l7 27H7z", ROD)}{C(32, 43, 10, "#fff")}{C(32, 43, 3, M)}{P("M5 24C5 4 59 4 59 24v4H46v-7H18v7H5z", ROD)}</>,
  majstang: <><path d="M32 6v54M12 20h40" strokeWidth="5" stroke="#3c8a4e" /><circle cx="17" cy="31" r="8" stroke="#3c8a4e" strokeWidth="5" /><circle cx="47" cy="31" r="8" stroke="#3c8a4e" strokeWidth="5" />{C(17, 23, 3, ROD)}{C(47, 23, 3, ROD)}{C(32, 7, 4, GUL)}{C(17, 39, 2.500, GUL)}{C(47, 39, 2.500, GUL)}</>,
  flagga_se: flagga("#1f5fa8", "#f6cf3c"), flagga_dk: flagga("#c8372d", "#fff"), flagga_fi: flagga("#fff", "#1f4f9a"), flagga_no: flagga("#c8372d", "#fff", "#1f3f7a"), flagga_is: flagga("#1f4f9a", "#fff", "#c8372d"),
  skepp: <>{P("M4 42h56c-3 12-9 16-16 16H20C11 58 6 52 4 42z", BRUN)}<path d="M24 42V6M44 42V12" strokeWidth="3" />{P("M12 14h24c3 8 3 12 0 18H12c3-6 3-10 0-18zM38 18h17c2 6 2 10 0 15H38c2-5 2-9 0-15z", "#fff")}</>,
  berg: <>{P("M2 55L24 14l13 23 8-12 17 30z", GRA)}{P("M24 14l8 14-5-2-4 4-4-4-3 2z", "#fff")}</>,
  kompass: <>{C(32, 34, 24, "#fff")}{P("M32 14l6 20H26z", ROD)}{P("M32 54l6-20H26z", GRA)}{text("N", 32, 9, 11)}</>,
  jordglob: <>{C(32, 32, 26, BLA)}{P("M14 16c8-7 17-7 19-3 0 6-8 5-7 11-4 5-12 4-16 9-4-2-3-11 4-17zM37 29c8-6 17-3 20 2-1 10-7 16-12 20-5-3-2-9-7-12-4-2-4-7-1-10zM20 43c5-1 8 4 6 12-6-2-9-6-10-9z", G)}</>,
  flygplan: <>{P("M28 8c0-5 8-5 8 0v15l24 14v6l-24-7v13l8 6v4l-12-3-12 3v-4l8-6V36L4 43v-6l24-14z", "#fff")}</>,
  kyrka: <>{Q(24, 30, 34, 28, 1, "#fff")}{P("M22 32l19-13 19 13z", ROD)}{Q(6, 24, 18, 34, 1, "#fff")}{P("M4 24L15 9l11 15z", ROD)}<path d="M15 9V1M12 4h6" />{P("M36 58V46c0-7 10-7 10 0v12z", BRUN)}</>,
  moske: <>{Q(14, 34, 34, 24, 1, "#fff")}{P("M16 34c-3-14 10-16 15-24 5 8 18 10 15 24z", G)}{Q(52, 16, 7, 42, 1, "#fff")}{P("M51 16l4.500-10L60 16z", G)}{P("M25 58V46c0-4 3-5 6-8 3 3 6 4 6 8v12z", BRUN)}</>,
  synagoga: <>{Q(9, 24, 46, 34, 1, "#f4ecd6")}{P("M6 24h52L32 6z", BLA)}<path d="M32 27l7.500 13h-15zM32 44.500L24.500 31.500h15z" strokeWidth="1.800" />{Q(26, 47, 12, 11, 1, BRUN)}</>,
  tempel: <>{Q(6, 46, 52, 12, 1, "#e9b872")}{P("M14 46l5-12h26l5 12z", "#e08a3c")}{P("M21 34l5-12h12l5 12z", "#e9b872")}{P("M27 22l5-14 5 14z", "#e08a3c")}{P("M27 58V50h10v8z", BRUN)}</>,
  wifi: <><path d="M5 24c16-15 38-15 54 0M14 34c11-10 25-10 36 0M23 44c6-5 12-5 18 0" strokeWidth="5" />{C(32, 53, 4, M)}</>,
  robot: <>{Q(13, 18, 38, 26, 5, GRA)}{C(24, 30, 4, BLA)}{C(40, 30, 4, BLA)}<path d="M26 38h12M32 18V8M13 30H7M51 30h6" strokeWidth="3" />{C(32, 7, 3, ROD)}{Q(19, 46, 26, 13, 3, GUL)}</>,
  // ── Praktiska och estetiska ämnen
  nal: <><path d="M10 54L50 14" strokeWidth="5" stroke="#8fa39b" /><ellipse cx="50" cy="14" rx="8" ry="4.500" transform="rotate(-45 50 14)" fill="#fff" /><path d="M51 13c12 6 4 20-6 22s-16 10-4 22" stroke={ROD} strokeWidth="3.400" /></>,
  tyg: <>{P("M8 12h40l8 8v34H8z", LILA)}<path d="M48 12v8h8M8 26h48M8 40h48M22 12v42M38 12v42" strokeWidth="1.800" /></>,
  knapp_kl: <>{C(32, 32, 24, BLA)}{C(32, 32, 17, "#fff")}{C(26, 26, 3, M)}{C(38, 26, 3, M)}{C(26, 38, 3, M)}{C(38, 38, 3, M)}</>,
  nyckelring: <><circle cx="22" cy="18" r="13" strokeWidth="4" stroke="#8fa39b" /><path d="M31 27l5 5" strokeWidth="4" />{P("M33 31l18-4 9 18-18 15-13-12z", ROD)}{C(39, 37, 2.500, "#fff")}</>,
  sag: <>{P("M4 40L44 18l5 11L9 50z", "#dfe4de")}<path d="M9 50l3-7 4 4 3-7 4 4 3-7 4 4 3-7 4 4 3-7 4 3" strokeWidth="1.800" />{P("M42 14l13-6c6 0 7 20-1 25l-6-2z", BRUN)}{C(51, 20, 3.500, "#fff")}</>,
  hammare: <><path d="M14 58L38 26" strokeWidth="8" stroke="#8a5a36" />{P("M24 14l20-8 14 12-6 8-8-5-5 9-14-9z", GRA)}</>,
  sandpapper: <>{Q(6, 34, 52, 20, 2, "#e0b070")}{Q(14, 16, 36, 18, 3, BRUN)}{prick(14, 42, 1.400)}{prick(24, 47, 1.400)}{prick(33, 41, 1.400)}{prick(42, 47, 1.400)}{prick(51, 42, 1.400)}{pil("M4 9h15M45 9h15M53 4l7 5-7 5M11 4L4 9l7 5")}</>,
  glasogon: <>{P("M6 22h52v13c0 10-20 12-24 2h-4C26 47 6 45 6 35z", "#cfe7f5")}<path d="M6 26L2 20M58 26l4-6M16 28l6-3M42 28l6-3" strokeWidth="3" /></>,
  megafon: <>{P("M8 26h12L46 10v44L20 38H8z", ROD)}{P("M14 38h10l4 16h-9z", GRA)}<path d="M52 24l8-4M53 32h9M52 40l8 4" strokeWidth="3" /></>,
  mikrofon: <>{Q(22, 4, 20, 33, 10, GRA)}<path d="M22 15h20M22 23h20M13 28c0 24 38 24 38 0M32 46v11M21 58h22" strokeWidth="3" /></>,
  dusch: <>{P("M14 26c0-20 36-20 36 0z", GRA)}<path d="M32 11V3M20 34l-2 7M32 34v7M44 34l2 7M17 47l-2 8M32 47v9M47 47l2 8" stroke="#2f6fb0" strokeWidth="3.400" /></>,
  deo: <>{Q(19, 26, 26, 34, 5, BLA)}{Q(22, 16, 20, 10, 2, "#fff")}{P("M22 16c0-14 20-14 20 0z", "#fff")}<path d="M25 40h14M25 47h9" strokeWidth="2.800" /></>,
  kylskap: <>{Q(14, 4, 36, 56, 4, "#fff")}<path d="M14 24h36M20 12v7M20 30v11" strokeWidth="3" />{text("4°", 36, 48, 15)}</>,
  spargris: <>{P("M10 34c0-14 12-20 24-20s22 8 22 20c0 7-4 11-7 13v9h-9v-5H27v5h-9v-9c-3-2-5-4-6-6H5v-9z", "#f2a7c3")}{P("M20 17l-4-9 12 5z", "#f2a7c3")}{prick(20, 30)}<path d="M31 21h12" strokeWidth="4" />{C(37, 8, 6, GUL)}</>,
  mal_ram: <>{P("M6 52V14h52v38", "#fff")}<path d="M6 52V14h52v38" strokeWidth="4.500" /><path d="M6 27h52M6 40h52M19 14v38M32 14v38M45 14v38" strokeWidth="1.300" />{C(32, 48, 9, ROD)}</>,
  livboj: <>{C(32, 32, 26, ROD)}<path d="M32 6v15M32 43v15M6 32h15M43 32h15" stroke="#fff" strokeWidth="9" strokeLinecap="butt" /><circle cx="32" cy="32" r="26" />{C(32, 32, 11, "#fff")}</>,
  vast: <>{P("M17 8h9c0 8 12 8 12 0h9l5 18v30H12V26z", "#e08a3c")}<path d="M32 15v41M12 34h40M12 45h40" />{Q(28, 31, 8, 6, 1, "#fff")}{Q(28, 42, 8, 6, 1, "#fff")}</>,
  simma: <>{C(46, 22, 7, HUD)}<path d="M10 34l16-10 14 10M26 24l-8-8" strokeWidth="5" /><path d="M4 43c7-6 11 6 18 0s11 6 18 0 11 6 20 0M4 54c7-6 11 6 18 0s11 6 18 0 11 6 20 0" stroke="#2f6fb0" strokeWidth="3.400" /></>,
  plaster: <g transform="rotate(-35 32 32)">{Q(3, 21, 58, 22, 11, HUD)}{Q(21, 21, 22, 22, 1, "#fff")}{prick(28, 28, 1.500)}{prick(36, 28, 1.500)}{prick(28, 36, 1.500)}{prick(36, 36, 1.500)}{prick(11, 32, 1.500)}{prick(53, 32, 1.500)}</g>,
  forband: <>{P("M4 22h56v22H4z", HUD)}{P("M20 19h24v28H20z", "#fff")}<path d="M20 28l24-6M20 36l24-6M20 44l24-6" strokeWidth="1.800" />{pil("M32 2v12M27 9l5 5 5-5")}<path d="M27 52h10" stroke={ROD} strokeWidth="4" /></>,
  hjartstartare: <>{P("M32 57C12 43 6 33 8 22 11 9 27 9 32 21 37 9 53 9 56 22c2 11-4 21-24 35z", "#3c8a4e")}{P("M36 17L22 36h9l-4 14 15-20h-9z", "#fff")}</>,
  // ── Elevblad
  droppar: <>{hand(32, 42)}{droppe(14, 18, .8)}{droppe(32, 14, .8)}{droppe(50, 18, .8)}</>,
  igelkott: <>{P("M8 46c-5-3-5-8 1-10 4-3 7-4 10-4 0 10 2 16 6 18H14c-3 0-5-2-6-4z", HUD)}{P("M18 32l-2-9 8 3-1-11 9 6 2-11 7 9 6-9 3 11 9-5-1 11 7 1-5 7 3 7-6 2c-1 3-3 6-6 6H25c-5-3-7-9-7-18z", BRUN)}<path d="M30 30l4 5M40 27l3 6M49 33l2 6M35 41l3 5M46 43l2 5" />{prick(15, 38)}{C(5, 42, 2.500, M)}<path d="M20 50v6M46 50v6" strokeWidth="4" /></>,
  langt: <path d="M4 40c8-14 14 10 22 0s12-16 20-4 8 8 14 0" strokeWidth="6" stroke="#d96a4f" />,
  kortband: <path d="M24 36c5-9 11 7 17-2" strokeWidth="6" stroke="#d96a4f" />,
  // ── Yngre årskurser
  trafikljus: <>{Q(20, 3, 24, 50, 5, "#3d4f49")}{C(32, 15, 8, "#d33a2c")}{C(32, 40, 8, "#3c9a54")}<path d="M32 53v9" strokeWidth="5" /></>,
  overgang: <>{Q(3, 14, 58, 36, 2, "#7d8c86")}<path d="M12 18v28M25 18v28M38 18v28M51 18v28" stroke="#fff" strokeWidth="7" strokeLinecap="butt" /></>,
  nasa: <>{P("M36 6c-2 14-8 24-18 34-5 6 0 14 8 12 3 6 12 6 15 0 8 1 11-7 7-12-4-7-5-20-4-32", HUD)}<path d="M24 46c2-3 5-3 7 0M38 46c2-2 4-2 5 0" /></>,
  ora: <>{P("M18 30C16 8 50 4 50 27c0 14-13 14-14 24-1 10-17 9-16-2", HUD)}<path d="M26 29c0-13 16-13 16-2 0 7-9 6-9 13" /></>,
  tunga: <>{P("M6 22c8-10 17-13 26-6 9-7 18-4 26 6-5 9-13 13-26 13S11 31 6 22z", ROD)}{P("M20 30h24v16c0 16-24 16-24 0z", "#f0aeb0")}<path d="M32 32v17" /></>,
  flyter: <>{Q(4, 30, 56, 28, 3, BLA)}<path d="M4 31c7-6 11 5 18 0s11 5 18 0 11 5 20 0" />{C(32, 24, 11, ROD)}</>,
  sjunker: <>{Q(4, 14, 56, 44, 3, BLA)}<path d="M4 15c7-6 11 5 18 0s11 5 18 0 11 5 20 0" />{P("M21 55c-3-9 5-15 13-13 9 1 12 8 9 13z", GRA)}{pil("M32 21v14M26 30l6 6 6-6")}</>,
  sten: P("M7 48c-4-14 7-27 23-28 17-2 30 12 27 27-3 8-46 9-50 1z", GRA),
  raket: <>{P("M32 3c12 9 14 24 11 39H21C18 27 20 12 32 3z", "#fff")}{C(32, 23, 6, BLA)}{P("M21 32L10 46v8l12-8zM43 32l11 14v8l-12-8z", ROD)}{P("M26 43h12l-6 18z", GUL)}</>,
  planet: <>{C(32, 32, 16, "#e0a65a")}<path d="M19 25c9 3 18 3 26 0M17 36c10 3 20 3 30 0" strokeWidth="1.800" /><path d="M16 40C2 50 4 54 22 46c18-8 36-22 38-28 1-4-7-2-15 2" strokeWidth="3.400" /></>,
  stjarna: P("M32 4l8 19 20 2-15 13 5 21-18-11-18 11 5-21L4 25l20-2z", GUL),
  eld: <>{P("M33 4c3 14 17 18 17 34 0 12-8 18-18 18s-18-6-18-18c0-8 6-12 8-19 4 3 6 6 6 9 4-6 6-14 5-24z", "#e08a3c")}{P("M32 30c5 7 8 9 8 15s-4 9-8 9-8-3-8-9 4-8 8-15z", GUL)}<path d="M8 58l48-5M8 53l48 5" strokeWidth="4.500" stroke="#8a5a36" /></>,
  stenyxa: <>{P("M26 58L38 12l7 2-11 46z", BRUN)}{P("M20 12c10-9 26-6 36 4-7 11-24 13-37 6z", GRA)}<path d="M33 10l10 14M43 10L33 24" stroke="#8a5a36" strokeWidth="3" /></>,
  skold: <>{C(32, 32, 26, ROD)}{P("M32 6a26 26 0 0 1 26 26H32zM32 58A26 26 0 0 1 6 32h26z", GUL)}{C(32, 32, 7, GRA)}<circle cx="32" cy="32" r="26" /></>,
  runa: <>{P("M14 60V22C14-2 50-2 50 22v38z", GRA)}<path d="M25 20v30M25 26l9-6M25 35l9-6M42 20v30M42 34l-6 7" strokeWidth="3.600" /></>,
  bonde_sad: <><path d="M32 60V22M18 60c4-10 3-20-2-30M46 60c-4-10-3-20 2-30" strokeWidth="3" />{P("M32 4c6 6 6 16 0 22-6-6-6-16 0-22zM13 12c7 4 9 12 6 20-7-4-9-12-6-20zM51 12c-7 4-9 12-6 20 7-4 9-12 6-20z", GUL)}</>,
  halv: <>{C(32, 32, 25, "#fff")}{P("M32 7a25 25 0 0 0 0 50z", ROD)}<path d="M32 3v58" strokeDasharray="5 4" /></>,
  dubbel: <>{C(18, 32, 13, ROD)}{C(46, 32, 13, ROD)}<path d="M8 53h48M12 49l-4 4 4 4M52 49l4 4-4 4" /></>,
  hjalm: <>{P("M6 40c0-36 52-36 52-2 0 5-5 6-10 5-12-3-24-2-36 1-4 1-6-1-6-4z", BLA)}<path d="M20 18c4 6 5 13 4 22M34 13c3 8 4 17 3 27M46 18c2 6 2 13 1 22M14 44c2 10 8 15 14 15 6 0 10-5 12-15" /></>,
  pedal: <><path d="M16 14l28 32" strokeWidth="6" stroke="#8fa39b" />{C(15, 13, 8, GRA)}{Q(30, 42, 30, 12, 3, M)}<path d="M36 48h18" stroke="#fff" strokeDasharray="3 4" /></>,
  kedja: <>{[10, 25, 40].map((x, i) => <rect key={x} x={x} y={i % 2 ? 26 : 22} width="18" height="12" rx="6" fill={i % 2 ? "#fff" : GRA} strokeWidth="3" />)}<path d="M4 46h56M54 41l6 5-6 5" /></>,
  broms: <><path d="M5 20h30c8 0 10 6 8 14" strokeWidth="6" stroke="#3d4f49" /><path d="M12 36h20c8 0 12-4 14-10" strokeWidth="5" stroke="#8fa39b" />{pil("M20 58V44M14 50l6-6 6 6")}</>,
  ringklocka: <>{P("M10 42C10 12 54 12 54 42z", GUL)}{Q(6, 42, 52, 7, 3, GRA)}{C(32, 16, 4, ROD)}<path d="M6 20l-4-6M58 20l4-6M12 11L9 5M52 11l3-6" strokeWidth="3" /></>,
  ensam: <>{person(14, 30, GRA, 1)}{person(44, 11, GUL, .7)}{person(52, 27, BLA, .7)}{person(36, 30, ROD, .7)}<path d="M25 8v50" strokeDasharray="4 5" strokeWidth="1.800" /></>,
};

// Bilder som ritas av ett värde: "n:7" prickar i tio rutor, "t:abc" text, "k:3.5" klocka (halv fyra), "m:5" mynt, "s:100" sedel
function ritad(id) {
  const [typ, v] = [id[0], id.slice(2)];
  if (typ === "n") return <>{Array.from({ length: 10 }, (_, i) => <g key={i}><rect x={2 + (i % 5) * 12} y={18 + Math.floor(i / 5) * 14} width="12" height="14" fill="#fff" strokeWidth="1.600" />{i < Number(v) && <circle cx={8 + (i % 5) * 12} cy={25 + Math.floor(i / 5) * 14} r="4.200" fill={ROD} strokeWidth="1.400" />}</g>)}</>;
  if (typ === "k") { const t = Number(v), h = (t % 12) * 30 * Math.PI / 180, m = (t % 1) * 2 * Math.PI; return <>{C(32, 32, 28, "#fff")}{[...Array(12)].map((_, i) => { const a = (i + 1) * Math.PI / 6; return <text key={i} x={32 + 21.500 * Math.sin(a)} y={35 - 21.500 * Math.cos(a)} textAnchor="middle" fontSize="8" fontWeight="600" fontFamily="'DM Sans',Arial,sans-serif" fill={M} stroke="none">{i + 1}</text>; })}<path d={`M32 32L${32 + 10 * Math.sin(h)} ${32 - 10 * Math.cos(h)}`} stroke={ROD} strokeWidth="4.500" /><path d={`M32 32L${32 + 16 * Math.sin(m)} ${32 - 16 * Math.cos(m)}`} strokeWidth="2.600" />{prick(32, 32)}</>; }
  if (typ === "m") return <>{C(32, 32, v === "10" ? 18 : v === "5" ? 21 : 17, v === "1" || v === "2" ? "#d08a5a" : GUL)}{text(v, 32, 40, 22)}</>;
  if (typ === "s") return <>{Q(3, 16, 58, 32, 2, { 20: LILA, 50: "#f0a24a", 100: BLA, 200: G, 500: ROD }[v] || GRA)}{text(v, 32, 40, 21)}</>;
  return <>{Q(4, 10, 56, 44, 6, "#fff")}{text(v, 32, v.length > 4 ? 37 : 42, v.length > 6 ? 11 : v.length > 4 ? 14 : v.length > 2 ? 22 : 30)}</>;
}

export const harBild = (id) => id in B || id[1] === ":";

export default function Bild({ id, alt = "", storlek = 64 }) {
  return (
    <svg viewBox="0 0 64 64" width={storlek} height={storlek} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}
      fill="none" stroke={M} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{id[1] === ":" ? ritad(id) : B[id] || null}</svg>
  );
}
