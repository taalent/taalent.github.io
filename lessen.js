/* ============================================================
   TAALENT: hier pas je de inhoud aan.
   1. DEELMAP: plak tussen de aanhalingstekens de link naar jullie gedeelde Drive-map.
   2. LINKS: plak per les de links naar het materiaal, bijvoorbeeld:
      L01: { voorbereiding: "https://...", ppt: "https://...", print: "https://..." },
   3. LESSEN: kopieer een bestaande les om een nieuwe toe te voegen.
   ============================================================ */
const DEELMAP = "https://drive.google.com/drive/folders/1a8WIHdfenXSJ1xuF9gBg08_NVG5vCnl9";
const MAPPEN = {
  lezen: "https://drive.google.com/drive/folders/14JkVQ7eYtDQdFkLKN8eirl4YnvdG_VjV",
  spreken: "https://drive.google.com/drive/folders/1Jy6CXJiN-zCi0x1wcBdNGounZGKMrsh8",
  woord: "https://drive.google.com/drive/folders/1UNmwFYlhM_sWos54Am--lLbfHXNtynaA",
  schrijven: "https://drive.google.com/drive/folders/1xolIAd3XSAwK_Hfw7CqBcPTIyk5ld7OY",
  taal: "https://drive.google.com/drive/folders/1MjiqGdcPoFVtDrArRH2AdZ11d3oiwWE7",
  algemeen: "https://drive.google.com/drive/folders/1TAkIwxrPvEAWaUwA0M3dMY5hgJ1ZrW9O"
};
const LINKS = {
  L12: {
    voorbereiding: "https://drive.google.com/file/d/1q1yvcc_D-25jDAwV8XWtsW_OKWo5HEn1/view",
    ppt: "https://drive.google.com/file/d/1CoP3C3Cam0ScVDb-gG25DgroMgaDcIcl/view",
    print: "https://drive.google.com/file/d/1ZA-YeniVH6k8W_0fzXDot_G2i_zT2py3/view"
  }
};

const THEMAS = { spreken: "Spreken en instructies", lezen: "Lezen en luisteren", woord: "Woordenschat en vaktaal", schrijven: "Schrijven", taal: "Taal ontdekken" };
const NIVEAUS = { 1: "Starter", 2: "Op weg", 3: "Taalheld" };
const RUIMTES = { klas: "Klaslokaal", zaal: "Grote klas of gang", turn: "Turnzaal of speelplaats" };

/* Minimumdoelen Nederlands van de eerste graad, kort samengevat.
   Vooraan staat het nummer in de A-stroom, bij "b" het nummer in de B-stroom (leeg = bestaat daar niet).
   Per les zet je de nummers van de A-stroom bij "doelen". */
const DOELEN = {
  "02.01": { tekst: "Onderwerp, hoofdgedachte en hoofdpunten bepalen", b: "02.01" },
  "02.02": { tekst: "Informatie beoordelen op betrouwbaarheid en bruikbaarheid", b: "02.02" },
  "02.03": { tekst: "Relevante informatie selecteren", b: "02.03" },
  "02.04": { tekst: "Notities nemen", b: "" },
  "02.05": { tekst: "Doelgericht spreken en schrijven", b: "02.04" },
  "02.06": { tekst: "Zich creatief uitdrukken met taal", b: "02.05" },
  "02.07": { tekst: "Doelgericht deelnemen aan interactie", b: "02.06" },
  "02.08": { tekst: "Strategieën inzetten", b: "02.07" },
  "02.09": { tekst: "Woordenschat inzetten", b: "02.08" },
  "02.10": { tekst: "Inzicht in het taalsysteem toepassen", b: "02.09" },
  "02.11": { tekst: "Inzicht in taalgebruik toepassen", b: "02.10" },
  "02.12": { tekst: "Overeenkomsten en verschillen tussen talen aangeven", b: "02.11" },
  "02.13": { tekst: "Beleving van literaire teksten verwoorden", b: "02.12" }
};

const LESSEN = [
{ code: "L01", doelen: ["02.05", "02.09"], kort: "Instructies", thema: "spreken", titel: "Instructies correct formuleren", doel: "Duidelijke, volledige instructies geven met de gebiedende wijs, volgordewoorden en plaatswoorden.", vak: "Lichamelijke opvoeding", werkvorm: "Parcours in duo's", duur: "50 min", ruimte: ["zaal", "turn"],
  nodig: ["Pionnen, hoepels, matten", "Kaart met het parcours per duo", "Woordkaart: eerst, daarna, links, rechts, achter, naast..."],
  verloop: ["Introductie (5'): de leerkracht geeft bewust een onduidelijke instructie. Wat ging er mis?", "Samen opbouwen (10'): wat heeft een goede instructie nodig? Werkwoord vooraan, volgorde, plaats, aantal.", "Duo-parcours (20'): A krijgt de parcourskaart en geeft alleen mondeling instructies, B voert uit. Daarna wisselen.", "Controle (10'): klopt het gelopen parcours met de kaart? Waar zat het misverstand?", "Afsluiting (5'): elke leerling schrijft één perfecte instructie op een kaartje."],
  niveau: { 1: "Kort parcours van 3 stappen. Gebruik de woordkaart en vaste zinnen: 'Loop naar...', 'Spring over...'.", 2: "Parcours van 5 stappen met plaatswoorden en aantallen. Woordkaart alleen bij twijfel.", 3: "Leerlingen ontwerpen zelf een parcours en geven de instructie zonder woordkaart, ook aan een groep." } },
{ code: "L02", doelen: ["02.05"], kort: "Spelregels", thema: "spreken", titel: "Spelregels uitleggen", doel: "Een procedure uitleggen in een logische volgorde en controleren of de luisteraar het begrepen heeft.", vak: "Lichamelijke opvoeding", werkvorm: "Expertgroepen", duur: "50 min", ruimte: ["turn"],
  nodig: ["Spelkaart per groep (4 eenvoudige spelen)", "Checklist 'goede uitleg'"],
  verloop: ["Elke groep krijgt een spelkaart en leert het spel (10').", "De groep oefent de uitleg met de checklist (10').", "Elke groep legt het spel uit aan een andere groep, die het daarna speelt (20').", "Nabespreking: welke uitleg werkte het best en waarom? (10')"],
  niveau: { 2: "Spelkaart met pictogrammen en zinsstarters ('Het doel is...', 'Als..., dan...').", 3: "Alleen de spelnaam en een korte omschrijving. Leerlingen schrijven zelf de uitleg." } },
{ code: "L03", doelen: ["02.01", "02.03"], kort: "Estafette", thema: "lezen", titel: "Estafette-lezen", doel: "Hoofd- en bijzaken onderscheiden in een korte informatieve tekst.", vak: "Nederlands", werkvorm: "Estafette in teams", duur: "30 min", ruimte: ["zaal", "turn"],
  nodig: ["Tekst in genummerde stukken", "Vragenblad per team", "Pionnen"],
  verloop: ["Leg de tekststukken aan de overkant.", "Een leerling loopt, leest één stuk en onthoudt het belangrijkste.", "Terug bij het team vertelt hij het, het team noteert.", "Tot alle stukken gelezen zijn. Daarna samen de hoofdgedachte formuleren."],
  niveau: { 1: "Korte zinnen met beeld. Vragen: wie, wat, waar?", 2: "Teams duiden per stuk de hoofdzaak aan.", 3: "Teams schrijven een samenvatting van drie zinnen." } },
{ code: "L04", doelen: ["02.03"], kort: "Luister", thema: "lezen", titel: "Luister en kies je kant", doel: "Informatie uit een gesproken tekst halen en een bewering toetsen aan wat je hoorde.", vak: "Nederlands", werkvorm: "Juist / fout-lijn", duur: "20 min", ruimte: ["klas", "zaal", "turn"],
  nodig: ["Kort luisterfragment", "Bordjes JUIST en FOUT"],
  verloop: ["Speel een stukje van het fragment af.", "Lees een bewering voor, leerlingen kiezen een kant.", "Laat per kant een leerling uitleggen waarom, met bewijs uit het fragment.", "In het klaslokaal: rechtstaan is juist, blijven zitten is fout."],
  niveau: { 1: "Feitelijke beweringen (namen, plaatsen, tijden).", 2: "Beweringen over de bedoeling van de spreker." } },
{ code: "L05", doelen: ["02.09"], kort: "Vaktaaljacht", thema: "woord", titel: "Vaktaal-jacht", doel: "Vakbegrippen koppelen aan een omschrijving of afbeelding en ze in een zin gebruiken.", vak: "Wiskunde / natuurwetenschappen", werkvorm: "Zoektocht in de ruimte", duur: "25 min", ruimte: ["klas", "zaal", "turn"],
  nodig: ["Begripkaarten", "Omschrijvings- of beeldkaarten"],
  verloop: ["Verspreid de begripkaarten in de ruimte.", "Elke leerling krijgt een omschrijving en zoekt het juiste begrip.", "In duo's maken leerlingen een zin met het begrip.", "Slot: woordmuur met de begrippen van het hoofdstuk."],
  niveau: { 1: "Begrip met afbeelding.", 2: "Begrip met een omschrijving uit het handboek.", 3: "Omschrijving zonder steun. Leerlingen geven ook een voorbeeld." } },
{ code: "L06", doelen: ["02.03", "02.08"], kort: "Tekstsom", thema: "woord", titel: "Tekstsom in stappen", doel: "Een tekstsom begrijpen en de oplossingsstappen hardop verwoorden.", vak: "Wiskunde", werkvorm: "Stappenpad", duur: "30 min", ruimte: ["zaal", "turn"],
  nodig: ["Tekstsommen", "5 stapkaarten: lezen, aanduiden, kiezen, rekenen, controleren"],
  verloop: ["Leg de stapkaarten als pad op de grond.", "Een duo leest de som op de eerste kaart.", "Op elke kaart verwoorden ze wat ze doen.", "Pas op de laatste kaart geven ze het antwoord."],
  niveau: { 2: "Sommen met één bewerking, kernwoorden al aangeduid.", 3: "Sommen met overbodige informatie die leerlingen eerst schrappen." } },
{ code: "L07", doelen: ["02.09", "02.11"], kort: "Tijdlijn", thema: "woord", titel: "Levende tijdlijn", doel: "Signaalwoorden en tijdsaanduidingen begrijpen en gebeurtenissen in volgorde zetten.", vak: "Geschiedenis", werkvorm: "Opstelling in volgorde", duur: "30 min", ruimte: ["klas", "zaal", "turn"],
  nodig: ["Gebeurteniskaarten", "Touw of tape als tijdlijn"],
  verloop: ["Elke leerling krijgt een gebeurteniskaart.", "Leerlingen gaan in de juiste volgorde op de tijdlijn staan.", "Om de beurt lezen ze hun kaart voor met een signaalwoord: 'daarna', 'eeuwen later'...", "De groep controleert en verbetert."],
  niveau: { 1: "Vier gebeurtenissen met jaartallen.", 2: "Zonder jaartallen, enkel met signaalwoorden.", 3: "Leerlingen leggen ook oorzaak en gevolg uit." } },
{ code: "L08", doelen: ["02.05", "02.07"], kort: "Meningslijn", thema: "spreken", titel: "De meningslijn", doel: "Een mening geven en ondersteunen met een argument, en reageren op een ander.", vak: "Nederlands", werkvorm: "Opstelling eens / oneens", duur: "25 min", ruimte: ["klas", "zaal", "turn"],
  nodig: ["Stellingen", "Kaart met zinsstarters"],
  verloop: ["Leg een lijn: helemaal oneens tot helemaal eens.", "Lees een stelling voor, leerlingen kiezen hun plek.", "Leerlingen geven hun mening met een zinsstarter.", "Wie overtuigd wordt, mag van plek wisselen en zegt waarom."],
  niveau: { 1: "Eenvoudige stellingen. 'Ik vind ... omdat ...'", 2: "Stellingen over school. Reageer op elkaar.", 3: "Actuele stellingen. Argument en tegenargument." } },
{ code: "L09", doelen: ["02.07"], kort: "Kringgesprek", thema: "spreken", titel: "Binnen- en buitenkring", doel: "Een kort gesprek voeren: vragen stellen, doorvragen en samenvatten.", vak: "Alle vakken", werkvorm: "Rotatiegesprek", duur: "20 min", ruimte: ["zaal", "turn"],
  nodig: ["Vragenkaarten", "Timer"],
  verloop: ["Twee kringen staan met het gezicht naar elkaar.", "Duo's praten één minuut over een vraag.", "Bij het signaal schuift de buitenkring op.", "Slot: vat samen wat je partner vertelde."],
  niveau: { 1: "Kennismakingsvragen.", 2: "Waarom-vragen en doorvragen.", 3: "Kort debat: elke partner neemt een kant." } },
{ code: "L10", doelen: ["02.05", "02.11"], kort: "Schrijfcircuit", thema: "schrijven", titel: "Schrijfcircuit", doel: "Een tekst samen opbouwen met een duidelijke structuur en signaalwoorden.", vak: "Nederlands", werkvorm: "Posten in rotatie", duur: "40 min", ruimte: ["zaal", "turn"],
  nodig: ["5 posten met een A3-blad", "Startzin per post", "Timer"],
  verloop: ["Groepjes starten elk aan een post en schrijven 3 minuten.", "Bij het signaal schuiven ze door en lezen eerst wat er al staat.", "Aan de laatste post schrijft de groep het slot.", "Voorlezen en samen verbeteren."],
  niveau: { 2: "Woordkaart met signaalwoorden aan elke post.", 3: "Elke post legt een eis op: dialoog, beschrijving, wending." } },
{ code: "L11", doelen: ["02.10"], kort: "Zinnenbouwers", thema: "taal", titel: "Zinnenbouwers", doel: "Inzicht krijgen in de woordvolgorde van de Nederlandse zin.", vak: "Nederlands", werkvorm: "Leerlingen als woorden", duur: "25 min", ruimte: ["klas", "zaal", "turn"],
  nodig: ["Grote woordkaarten", "Leestekenkaarten"],
  verloop: ["Elke leerling krijgt een woordkaart.", "De woorden zoeken elkaar en vormen een correcte zin.", "Laat woorden van plaats wisselen: klopt de zin nog?", "Bespreek de regel die je ontdekt."],
  niveau: { 1: "Onderwerp, werkwoord, rest.", 2: "Inversie: 'Morgen ga ik...'", 3: "Bijzinnen met 'omdat' en 'dat'." } },
{ code: "L12", doelen: ["02.10"], kort: "DeOfHet", thema: "taal", titel: "De of het?", doel: "Het juiste lidwoord kiezen en regels herkennen (verkleinwoorden, -ing...).", vak: "Nederlands", werkvorm: "Sprint naar de juiste kant", duur: "15 min", ruimte: ["zaal", "turn"],
  nodig: ["Bordjes DE en HET", "Woordenlijst"],
  verloop: ["Hang DE en HET aan twee kanten.", "Roep een woord, leerlingen sprinten naar de juiste kant.", "Bespreek twijfelgevallen en vuistregels."],
  niveau: { 1: "Woorden uit de klas en thuis.", 2: "Vakwoorden en verkleinwoorden." } },
{ code: "L13", doelen: ["02.10"], kort: "Werkwoordhinkel", thema: "taal", titel: "Werkwoord-hinkel", doel: "Werkwoorden correct vervoegen in de juiste tijd.", vak: "Nederlands", werkvorm: "Hinkelpad", duur: "20 min", ruimte: ["zaal", "turn"],
  nodig: ["Krijt of tape", "Werkwoordkaarten"],
  verloop: ["Teken een hinkelpad: ik, jij, hij, wij, jullie, zij.", "Leerling trekt een werkwoord en springt het pad af.", "Op elk vak zegt hij de juiste vorm.", "Fout? Het team helpt."],
  niveau: { 2: "Tegenwoordige tijd.", 3: "Verleden en voltooide tijd, ook onregelmatige werkwoorden." } }
];
