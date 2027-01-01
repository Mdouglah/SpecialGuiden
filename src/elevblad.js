// ─── ELEVBLAD, FACIT OCH FAKTA ────────────────────────────────────────────────
// Nyckeln är lektionens id. Alla tre bladen har samma mål. Det är stödet och svarssättet som skiljer.
// T = Tidig utvecklingsnivå (cirkel), G = Grundläggande (fyrkant), U = Utvecklad (triangel).
// Eleven ser bara symbolen, aldrig nivåns namn. T går att göra utan penna: peka, titta eller klistra.
// gor: [bild, steg]. delar: se Elevblad.jsx. fakta ska vara kontrollerade, och källan står i kalla.
export const ELEVBLAD = {
  hygien: {
    mal: "Jag kan tvätta händerna och borsta tänderna.",
    T: {
      gor: [["titta", "Titta"], ["hand", "Visa vad du väljer"], ["lim", "Klistra"]],
      delar: [
        { typ: "valj", fraga: "Vad ska vi göra?", bilder: [["tval", "tvätta händerna"], ["tandborste", "borsta tänderna"]] },
        { typ: "klistra", fraga: "Först och sedan", rutor: ["Först", "Sedan"], kort: [["handduk", "torka"], ["tval", "tvål"]] },
      ],
    },
    G: {
      gor: [["sax", "Klipp ut bilderna"], ["lim", "Klistra i rätt ordning"], ["penna", "Kryssa ja eller nej"]],
      delar: [
        { typ: "klistra", fraga: "Så tvättar jag händerna", rutor: ["1", "2", "3", "4", "5"], kort: [["handduk", "torka"], ["gnugga", "gnid"], ["vatten", "blöt"], ["droppar", "skölj av"], ["tval", "tvål"]] },
        { typ: "kryss", fraga: "Stämmer det?", kol: ["Ja", "Nej"], rader: ["Jag tvättar händerna före maten.", "Jag tvättar händerna efter toaletten.", "Jag tvättar händerna bara på fredagar.", "Jag borstar tänderna två gånger om dagen.", "Jag lånar någon annans tandborste."] },
      ],
    },
    U: {
      gor: [["penna", "Gör klart din plan"], ["prata", "Svara på frågorna"]],
      delar: [
        { typ: "tabell", fraga: "Min plan", kol: ["När?", "Vad gör jag?", "Så kommer jag ihåg det"], rader: ["På morgonen", "Före lunch", "Efter toaletten", "På kvällen"] },
        { typ: "skriv", rader: ["Varför behövs tvål? Räcker det inte med vatten?", "Varför har tandkräm fluor?", "Robin hinner aldrig borsta tänderna på morgonen. Vad kan hända? Ge Robin ett tips."], antal: 2 },
      ],
    },
    facit: {
      T: ["Välj: båda valen är rätt. Gör det eleven väljer.", "Ordning: tvål först, sedan torka."],
      G: ["Ordning: blöt, tvål, gnid, skölj av, torka.", "Ja: före maten, efter toaletten, två gånger om dagen. Nej: bara på fredagar, låna tandborste.", "Vanligt fel: torka hamnar före skölj av. Prova på riktigt vid kranen."],
      U: ["Tvål lossar smuts och bakterier som vattnet sedan sköljer bort.", "Fluor stärker tänderna och skyddar mot hål.", "Robin: risk för hål och dålig andedräkt. Bra tips är konkreta: larm, borsten bredvid kaffekoppen, upp fem minuter tidigare."],
    },
    fakta: ["Tvätta händerna med tvål i ungefär 30 sekunder. Glöm inte tummarna och mellan fingrarna.", "Borsta tänderna två gånger om dagen i ungefär två minuter, med fluortandkräm.", "Spotta ut, men skölj inte munnen med mycket vatten. Då får fluoret vara kvar."],
    kalla: "1177, kontrollerat 1 januari 2027",
  },

  "ma-pengar": {
    mal: "Jag kan se om pengarna räcker.",
    T: {
      gor: [["titta", "Titta"], ["hand", "Visa vad du väljer"], ["lim", "Klistra"]],
      delar: [
        { typ: "valj", fraga: "Vad vill du köpa?", bilder: [["glass", "glass"], ["juice", "juice"]] },
        { typ: "klistra", fraga: "Byt pengar mot en sak", rutor: ["Jag betalar", "Jag får"], kort: [["glass", "glass"], ["m:10", "10 kronor"], ["juice", "juice"]] },
      ],
    },
    G: {
      gor: [["titta", "Titta på priset"], ["pengar", "Titta på pengarna"], ["penna", "Räcker det? Kryssa"]],
      delar: [
        { typ: "racker", fraga: "Räcker pengarna?", rader: [["glass", "20 kr", ["s:50"]], ["juice", "15 kr", ["m:10"]], ["bok", "120 kr", ["s:100"]], ["boll", "50 kr", ["s:50"]], ["tarta", "80 kr", ["s:50", "s:20", "m:10"]]] },
        { typ: "skriv", rader: ["Dyrast är", "Billigast är"], antal: 1, kort: true },
      ],
    },
    U: {
      gor: [["penna", "Avrunda till närmaste tia"], ["t:123", "Räkna ungefär"], ["ja", "Kontrollera med miniräknare"]],
      delar: [
        { typ: "tabell", fraga: "Du har 100 kronor. Räcker de?", kol: ["Vara", "Pris", "Ungefär"], rader: [["Smörgås", "38 kr"], ["Juice", "22 kr"], ["Frukt", "9 kr"], ["Tillsammans", ""]], lag: true },
        { typ: "skriv", rader: ["Räcker 100 kronor? Hur mycket får du tillbaka?", "Tre bullar kostar 45 kr. En bulle kostar 18 kr. Vad är billigast per bulle?"], antal: 1 },
        { typ: "tabell", fraga: "Du har 300 kronor på kortet. Dra av varje köp.", kol: ["Köp", "Kostar", "Kvar"], rader: [["Mat", "69 kr"], ["Tröja", "120 kr"], ["Spel", "85 kr"]], lag: true },
        { typ: "skriv", rader: ["Du vill gå på bio för 130 kr. Vad gör du?"], antal: 1 },
      ],
    },
    facit: {
      T: ["Välj: båda valen är rätt.", "Betalar: 10 kronor. Får: glass eller juice, det eleven valde."],
      G: ["Glass: ja. Juice: nej. Bok: nej. Boll: ja, precis. Tårta: ja, precis (50 + 20 + 10).", "Dyrast: boken. Billigast: juicen.", "Vanligt fel: boll blir nej, för att eleven tror att pengar måste bli över. Lägg sedeln bredvid priset."],
      U: ["Ungefär: 40 + 20 + 10 = 70 kr. Exakt: 69 kr.", "Ja, 100 kr räcker. Tillbaka: 31 kr.", "Tre bullar: 45 / 3 = 15 kr styck. Det är billigare än 18 kr.", "Kvar: 231 kr, 111 kr, 26 kr.", "Bio: pengarna räcker inte. Det fattas 104 kr. Vänta, spara eller välj något annat.", "Vanligt fel: 22 avrundas till 30. Använd tallinje."],
    },
    fakta: ["Mynt som gäller: 1, 2, 5 och 10 kronor.", "Sedlar som gäller: 20, 50, 100, 200, 500 och 1 000 kronor.", "Priserna på bladen är påhittade. Byt gärna mot priser i er egen butik."],
    kalla: "Priserna är påhittade och uträkningarna är kontrollerade",
  },

  "sv-fakta": {
    mal: "Jag kan ta reda på något om igelkotten.",
    T: {
      gor: [["titta", "Titta"], ["hand", "Visa vad du väljer"], ["lim", "Klistra"]],
      delar: [
        { typ: "valj", fraga: "Var är igelkotten?", bilder: [["igelkott", "igelkott"], ["hund", "hund"]] },
        { typ: "klistra", fraga: "Vad behöver igelkotten?", rutor: ["Äter", "Sover i"], kort: [["lov", "löv"], ["mask", "mask"]] },
      ],
    },
    G: {
      gor: [["bok", "Läs texten"], ["leta", "Leta efter svaret"], ["penna", "Ringa in eller kryssa"]],
      delar: [
        { typ: "text", bild: "igelkott", stycken: [["Så ser den ut", "Igelkotten är liten och brun. Den har vassa taggar."], ["Mat", "Igelkotten äter maskar och insekter."], ["Året", "På vintern sover igelkotten. Den sover i en hög med löv."]] },
        { typ: "ringa", rader: [["Vad äter igelkotten?", [["tarta", "tårta"], ["mask", "mask"], ["banan", "banan"]]], ["Vad gör den på vintern?", [["sova", "sover"], ["springa", "springer"], ["dansa", "dansar"]]]] },
        { typ: "kryss", kol: ["Sant", "Falskt"], rader: ["Igelkotten har taggar.", "Igelkotten sover hela sommaren."] },
      ],
    },
    U: {
      gor: [["fraga", "Läs frågorna först"], ["bok", "Läs texten"], ["penna", "Svara med egna ord"]],
      delar: [
        { typ: "text", bild: "igelkott", stycken: [["Utseende", "Igelkotten är 20 till 30 centimeter lång. Ryggen är täckt av taggar. Blir den rädd rullar den ihop sig till en boll."], ["Mat", "Igelkotten är mest vaken på natten. Då letar den efter daggmaskar, sniglar och insekter, ofta i trädgårdar."], ["Vinter", "På vintern finns det lite mat. Då går igelkotten i vintersömn i en lövhög. Hjärtat slår bara ungefär 20 slag i minuten. På sommaren slår det ungefär 190."]] },
        { typ: "skriv", rader: ["Varför rullar igelkotten ihop sig?", "Varför sover den på vintern?", "Någon skriver på nätet: ”Igelkotten är mest vaken på dagen.” Stämmer det? Hur kan du kontrollera?", "Hur kan en trädgård bli bra för igelkottar?"], antal: 2 },
      ],
    },
    facit: {
      T: ["Igelkotten är den med taggar.", "Äter: mask. Sover i: löv."],
      G: ["Äter: mask. Vintern: sover.", "Sant: har taggar. Falskt: sover hela sommaren.", "Be eleven peka på raden i texten där svaret står."],
      U: ["För att skydda magen och huvudet. Taggarna pekar utåt.", "Det finns lite mat på vintern, och kroppen sparar kraft.", "Nej. Texten säger att den är mest vaken på natten. Kontrollera i en annan källa och se vem som har skrivit.", "Till exempel: lämna en lövhög, låt gräset växa i ett hörn och gör ett hål i staketet.", "Räknas som Visar det: eleven svarar med egna ord och kan visa var i texten det står."],
    },
    fakta: ["En igelkott är 20–30 cm lång och väger ungefär 0,5–1,2 kg.", "I vintersömnen sjunker kroppstemperaturen, och hjärtat slår ungefär 20 slag i minuten mot 190 på sommaren.", "Igelkotten är rödlistad som nära hotad i Sverige."],
    kalla: "Naturhistoriska riksmuseet och Nordens Ark, kontrollerat 1 januari 2027",
  },

  "no-granser": {
    mal: "Jag kan säga ja, nej och stopp. Jag vet vem jag kan berätta för.",
    T: {
      gor: [["titta", "Titta"], ["hand", "Visa vad du vill"], ["lim", "Klistra"]],
      delar: [
        { typ: "valj", fraga: "Så säger jag", bilder: [["ja", "ja"], ["nej", "nej"], ["stopp", "stopp"]] },
        { typ: "klistra", fraga: "Jag bestämmer", rutor: ["Det här vill jag", "Det här vill jag inte"], kort: [["musik", "musik"], ["hand", "high five"], ["starkt", "höga ljud"], ["vatten", "vatten"]] },
      ],
    },
    G: {
      gor: [["bok", "Läs eller lyssna"], ["penna", "Kryssa"], ["lim", "Klistra i ordning"]],
      delar: [
        { typ: "kryss", fraga: "Är det okej?", kol: ["Okej", "Inte okej"], rader: ["Alex frågar: Vill du ha en kram? Sam säger ja.", "Sam säger stopp. Alex fortsätter att kittlas.", "Någon på nätet vill ha en bild på Sam utan kläder.", "Någon rör Sam och säger: Det är hemligt.", "Sam ville kramas igår. Idag säger Sam nej."] },
        { typ: "klistra", fraga: "Vad gör jag om det inte är okej?", rutor: ["1", "2", "3"], kort: [["prata", "berätta"], ["stopp", "säg stopp"], ["ga", "gå därifrån"]] },
        { typ: "skriv", rader: ["Jag kan berätta för"], antal: 1 },
      ],
    },
    U: {
      gor: [["bok", "Läs om Kim"], ["fraga", "Vad är okej och inte okej?"], ["penna", "Skriv vad Kim kan göra"]],
      delar: [
        { typ: "skriv", rader: ["Kim sa ja till en kram igår. Idag vill Kim inte. Alex säger: ”Men du sa ju ja!”", "Kim chattar med någon. Hen vill ha en bild på Kims kropp och säger att det är deras hemlighet.", "Kim berättar för en vuxen om något jobbigt. Den vuxna lyssnar inte."], antal: 3 },
        { typ: "skriv", fraga: "Mina egna trygga vuxna", rader: ["I skolan", "Någon annanstans"], antal: 1, kort: true },
        { typ: "info", text: "Bris: 116 111 eller bris.se, dygnet runt. Vid fara: ring 112." },
      ],
    },
    facit: {
      T: ["Alla svar är rätt. Det eleven lägger under ”vill jag inte” gäller. Respektera det direkt."],
      G: ["Okej: fråga om kram och få ja, säga nej idag. Inte okej: kittlas efter stopp, vilja ha bild, hemlig beröring.", "Ordning: säg stopp, gå därifrån, berätta. Säg att alla tre är rätt, och att berätta alltid går, även efteråt.", "Vanligt fel: ”Sam ville igår” blir inte okej. Förklara att man får ändra sig."],
      U: ["Kramen: man får alltid ändra sig. Ett ja igår gäller inte idag.", "Bilden: skicka inte, svara inte, spara det som skrivits och berätta för en vuxen. Det är aldrig Kims fel.", "Vuxen som inte lyssnar: berätta för en annan vuxen, tills någon hjälper. Eller kontakta Bris.", "Räknas som Visar det: eleven ser vad som är fel och säger vem Kim kan berätta för."],
    },
    fakta: ["Samla in bladen. Det eleven skriver ska inte ligga framme eller skickas hem utan eftertanke.", "Skriver eller säger en elev något oroande: lyssna, ställ inga ledande frågor och gör orosanmälan samma dag.", "Bladen handlar om Kim, Alex och Sam, så att ingen behöver skriva om sig själv."],
    kalla: "Bris telefon och öppettider kontrollerade 1 januari 2027. Läs bladen tillsammans med kurator före lektionen",
  },

  "ke-former": {
    mal: "Jag kan visa vad värme och kyla gör med vatten.",
    T: {
      gor: [["hand", "Känn"], ["titta", "Titta"], ["lim", "Klistra"]],
      delar: [
        { typ: "valj", fraga: "Vad vill du känna på?", bilder: [["is", "is"], ["vatten", "vatten"]] },
        { typ: "klistra", fraga: "Kallt eller varmt?", rutor: ["Kallt", "Varmt"], kort: [["is", "is"], ["sol", "sol"], ["sno", "snö"]] },
      ],
    },
    G: {
      gor: [["lim", "Klistra i ordning"], ["penna", "Skriv ordet som saknas"], ["ja", "Kryssa"]],
      delar: [
        { typ: "klistra", fraga: "Det blir kallare och kallare", rutor: ["1", "2", "3"], kort: [["is", "is"], ["anga", "ånga"], ["vatten", "vatten"]] },
        { typ: "fyll", bank: ["ånga", "hård", "is", "smälter"], rader: ["Isen är ___ .", "När isen blir varm ___ den.", "När vattnet kokar blir det ___ .", "I frysen blir vattnet till ___ ."] },
        { typ: "kryss", kol: ["Sant", "Falskt"], rader: ["Isen smälter fortare i varmt vatten än i luften.", "När isen har smält är vattnet borta."] },
      ],
    },
    U: {
      gor: [["fraga", "Gissa först"], ["klocka", "Ta tid"], ["penna", "Förklara"]],
      delar: [
        { typ: "tabell", fraga: "Vilken isbit smälter först?", kol: ["Plats", "Jag gissar (1–3)", "Tid i minuter"], rader: ["I luften", "I varmt vatten", "I luften, med salt på"] },
        { typ: "skriv", rader: ["Varför måste isbitarna vara lika stora?", "Efter en stund är pölen borta. Vart tog vattnet vägen?"], antal: 2 },
        { typ: "tabell", fraga: "Skriv två exempel på varje", kol: ["Fast", "Flytande", "Gas"], rader: ["", ""] },
      ],
    },
    facit: {
      T: ["Kallt: is och snö. Varmt: sol.", "Känn på riktigt före bladet, annars blir det bara bilder."],
      G: ["Ordning när det blir kallare: ånga, vatten, is. Rubriken har omvänd ordning, så eleven måste tänka själv.", "Orden: hård, smälter, ånga, is.", "Sant: fortare i varmt vatten. Falskt: vattnet är kvar, det har bara ändrat form.", "Vanligt fel: isen är ”borta”. Häll smältvattnet i ett glas och frys om det."],
      U: ["Varmt vatten brukar vinna. Is med salt smälter oftast före is utan salt.", "Annars är testet inte rättvist: en liten isbit smälter fortare.", "Vattnet har avdunstat. Det finns i luften som gas, som inte syns.", "Exempel: fast – sten, trä, is. Flytande – mjölk, olja, vatten. Gas – luft, vattenånga."],
    },
    fakta: ["Vatten fryser vid 0 grader och kokar vid 100 grader, vid vanligt lufttryck.", "Vattenånga är osynlig. Det vita vi ser över grytan är små vattendroppar.", "Vatten avdunstar också i rumsvärme, men långsammare. Salt gör att is smälter vid lägre temperatur."],
    kalla: "Grundläggande kemi. Tiderna i försöket beror på isens storlek och rummets värme, så prova före lektionen",
  },
};
