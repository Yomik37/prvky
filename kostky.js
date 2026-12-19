// Vzhled prvkových kostek a zajímavosti k prvkům – převzato beze změny z Do-Mi-Oh-YEAH!
// (public/js/29-prvky.js: EL_GROUPS, EL_TIER, EL_DESC, EL_PIC, elemPaint; public/js/40-prvky2.js: obrázkové kostky TH a animace)
(function () {
const ELEMS = CH.ELEMS;
const EL_GROUPS = [
  ["Alkalické kovy", "#f2a65a", [3, 11, 19, 37, 55, 87]],
  ["Kovy alkalických zemin", "#f5d76e", [4, 12, 20, 38, 56, 88]],
  ["Přechodné kovy", "#e9a3a3", [...Array.from({ length: 10 }, (_, i) => 21 + i), ...Array.from({ length: 10 }, (_, i) => 39 + i), ...Array.from({ length: 9 }, (_, i) => 72 + i), ...Array.from({ length: 9 }, (_, i) => 104 + i)]],
  ["Nepřechodné kovy", "#a9c4d9", [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116]],
  ["Polokovy", "#b9d98c", [5, 14, 32, 33, 51, 52]],
  ["Nekovy", "#8fd6b4", [1, 6, 7, 8, 15, 16, 34]],
  ["Halogeny", "#e6e68a", [9, 17, 35, 53, 85, 117]],
  ["Vzácné plyny", "#b7a6e6", [2, 10, 18, 36, 54, 86, 118]],
  ["Lanthanoidy", "#f0b8d8", Array.from({ length: 15 }, (_, i) => 57 + i)],
  ["Aktinoidy", "#e6a0c8", Array.from({ length: 15 }, (_, i) => 89 + i)],
];
const elGroup = z => EL_GROUPS.find(g => g[2].includes(z)) || EL_GROUPS[2];
// the rarity (and so the price, Do-Mince): 1 common on Earth … 6 made only in a laboratory
const EL_TIER = z => {
  if (z >= 95) return 6;                                                                    // made by people, for moments
  if ([43, 61, 84, 85, 86, 87, 88, 89, 91, 93, 94].includes(z)) return 5;                 // radioactive, almost none in nature
  if (z === 79) return 5;                                                                   // gold: the dream
  if ([44, 45, 46, 75, 76, 77, 78, 90, 92].includes(z)) return 4;                          // the precious metals, uranium, thorium
  if ([1, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17, 19, 20, 26].includes(z)) return 1;           // everywhere around us
  if ([2, 3, 4, 5, 9, 10, 18, 22, 23, 24, 25, 27, 28, 29, 30, 35, 38, 40, 50, 53, 56, 82].includes(z)) return 2;
  return 3;                                                                                 // the rest: rare earths, rare metals
};
const EL_DESC = {   // (LAB 13. 12. večer, Karel) věcně, bez slovních hříček
  1: "Nejlehčí a nejrozšířenější prvek ve vesmíru. Je součástí každé molekuly vody a pohání vodíkové motory.",
  2: "Plyn lehčí než vzduch – plní balónky a vzducholodě. Tekutý chladí magnety v nemocničních přístrojích.",
  3: "Nejlehčí kov. Je v bateriích mobilů, notebooků i elektroaut.",
  4: "Lehký a pevný kov. Z berylia jsou zrcadla vesmírných dalekohledů.",
  5: "Dělá sklo odolné proti žáru – laboratorní sklo i zapékací mísy. Je i v pracích prostředcích.",
  6: "Tuha v tužce i diamant jsou stejný prvek, jen jinak uspořádaný. Je základem všeho živého.",
  7: "Tvoří skoro čtyři pětiny vzduchu. Tekutý dusík má −196 °C a používá se ke zmrazování.",
  8: "Dýcháme ho a bez něj nehoří oheň. Tvoří asi pětinu vzduchu.",
  9: "Chrání zuby v zubní pastě a tvoří nepřilnavý povrch pánví.",
  10: "Vzácný plyn, který v trubicích svítí oranžovočerveně – odtud neonové reklamy.",
  11: "Spolu s chlorem tvoří kuchyňskou sůl. Sodíkové lampy svítí žlutě.",
  12: "Hoří oslnivě bílým plamenem, proto je v prskavkách a světlicích. Lehké slitiny do aut.",
  13: "Lehký kov na plechovky, alobal i letadla. Dá se recyklovat pořád dokola.",
  14: "Hlavní složka písku a skla. Z čistého křemíku se vyrábějí počítačové čipy a solární články.",
  15: "Je v hlavičkách zápalek a v hnojivech. Bílý fosfor ve tmě světélkuje.",
  16: "Žlutá pevná látka ze sopek. Vyrábí se z ní kyselina sírová.",
  17: "Dezinfikuje vodu v bazénech a v kohoutku. Se sodíkem tvoří sůl.",
  18: "Netečný plyn, který nereaguje s okolím. Plní žárovky a chrání svary při svařování.",
  19: "Je v banánech a bramborách. Tělo ho potřebuje pro práci svalů a nervů.",
  20: "Stavební kámen kostí a zubů. Je v mléce, vápenci i křídě.",
  21: "Přidává se do hliníku na pevné a lehké rámy kol a součástky letadel.",
  22: "Pevný jako ocel, ale skoro o polovinu lehčí. Letadla, rakety, kloubní náhrady.",
  23: "Zpevňuje ocel – je v klíčích, nářadí a pružinách.",
  24: "Dává lesk pochromovaným kohoutkům a motorkám. Je v nerezové oceli.",
  25: "Bez něj by byla ocel křehká. Je v kolejnicích a v bateriích.",
  26: "Nejpoužívanější kov – ocel na stavby, mosty i auta. Přitahuje ho magnet.",
  27: "Barví sklo a keramiku nádherně modře. Je v bateriích elektroaut.",
  28: "Je v mincích a v nerezové oceli. Chrání kovy před korozí.",
  29: "Po stříbře vede elektřinu nejlépe ze všech kovů – je v každém kabelu.",
  30: "Chrání železo před rzí (pozinkování). Tělo ho potřebuje pro imunitu.",
  31: "Taje už při 30 °C, tedy v dlani. Je v modrých LED diodách.",
  32: "Polovodič prvních tranzistorů. Dnes je v optických kabelech a nočním vidění.",
  33: "Známý jed. Dnes se používá hlavně v polovodičích.",
  34: "Je v šamponech proti lupům a ve fotobuňkách. V malém množství ho potřebuje i tělo.",
  35: "Jeden ze dvou prvků, které jsou za pokojové teploty kapalné. Rudohnědý a štiplavý.",
  36: "Vzácný plyn do bleskových výbojek, letištních světel a úsporných oken.",
  37: "Měkký kov, který na vzduchu vzplane. Je v nejpřesnějších atomových hodinách a v satelitech GPS.",
  38: "Barví ohňostroje a světlice jasně červeně.",
  39: "Je v bílých LED diodách a laserech. Dříve dával barvu červeným obrazovkám.",
  40: "Z oxidu zirkoničitého jsou lesklé šperkové kameny i keramické zuby.",
  41: "Ze slitin niobu jsou supravodivé magnety v přístrojích magnetické rezonance.",
  42: "Dělá ocel pevnou za vysokých teplot – vrtáky, ozubená kola, motory.",
  43: "První uměle vyrobený prvek. V nemocnicích pomáhá zobrazit kosti.",
  44: "Velmi tvrdý vzácný kov. Je v pevných discích počítačů a v elektrických kontaktech.",
  45: "Jeden z nejvzácnějších kovů. V katalyzátorech aut čistí výfukové plyny.",
  46: "Je v katalyzátorech aut a v šperkovém bílém zlatě.",
  47: "Nejlépe vodivý kov. Šperky, příbory, mince a fotografie.",
  48: "Dává malířským barvám zářivě žlutý až červený odstín. Je jedovatý.",
  49: "Je v průhledné vodivé vrstvě dotykových displejů.",
  50: "Pocínovaný plech na konzervy a pájka v elektronice. Cínoví vojáčci.",
  51: "Zpomaluje hoření plastů. Ve starověkém Egyptě se z jeho rudy dělala líčidla na oči.",
  52: "Je v tenkých solárních panelech a v přepisovatelných discích.",
  53: "Dezinfekce na rány. Tělo ho potřebuje pro štítnou žlázu, proto je v soli.",
  54: "Svítí v xenonových světlometech. Pohání iontové motory vesmírných sond.",
  55: "Atomové hodiny s cesiem definují sekundu. Nejměkčí a nejreaktivnější kov.",
  56: "Barví ohňostroje zeleně. Pomáhá zobrazit žaludek na rentgenu.",
  57: "Je ve skle kvalitních objektivů a v bateriích hybridních aut.",
  58: "Je v kamínku zapalovače – při škrtnutí jiskří. Leští sklo.",
  59: "Barví sklo do ochranných brýlí sklářů a svářečů. Silné magnety.",
  60: "Z neodymu jsou nejsilnější trvalé magnety – sluchátka, reproduktory, motory.",
  61: "Radioaktivní prvek, který v přírodě skoro není. Dříve rozsvěcoval ručičky hodinek.",
  62: "Magnety odolné proti horku – ve snímačích elektrických kytar a ve sluchátkách.",
  63: "Září červeně pod UV světlem – chrání bankovky eura proti padělání.",
  64: "Kontrastní látka pro vyšetření magnetickou rezonancí. Pomáhá zobrazit mozek.",
  65: "Svítí zeleně – ve starých obrazovkách a úsporných zářivkách.",
  66: "Přidává se do magnetů motorů elektroaut a větrných elektráren.",
  67: "Má nejsilnější magnetické vlastnosti ze všech prvků. Lasery pro chirurgii.",
  68: "Zesiluje světlo v optických kabelech internetu. Barví sklo do růžova.",
  69: "Jeden z nejvzácnějších lanthanoidů. Je v přenosných rentgenech.",
  70: "Je v laserech na řezání kovu a v nejpřesnějších atomových hodinách.",
  71: "Je v detektorech přístrojů PET, které zobrazují tělo.",
  72: "Pohlcuje neutrony – je v řídicích tyčích jaderných reaktorů.",
  73: "Z tantalu jsou miniaturní kondenzátory v mobilech a počítačích.",
  74: "Má nejvyšší teplotu tání ze všech kovů. Vlákna žárovek a hroty nástrojů.",
  75: "Je v lopatkách proudových motorů letadel, které vydrží obrovské horko.",
  76: "Nejhustší prvek. Z jeho slitin byly hroty plnicích per.",
  77: "Druhý nejhustší prvek a velmi odolný proti korozi. Zapalovací svíčky a hroty per.",
  78: "Vzácný kov na šperky a katalyzátory. Z platiny byl i etalon kilogramu.",
  79: "Nerezaví a nikdy neztrácí lesk. Šperky, mince, ale i kontakty v elektronice.",
  80: "Jediný kov, který je za pokojové teploty kapalný. Dříve v teploměrech.",
  81: "Velmi jedovatý kov. V lékařství pomáhá vyšetřit srdce.",
  82: "Těžký a měkký kov. Stíní záření a je v autobateriích.",
  83: "Tvoří krásné duhové krystaly ve tvaru schodů. Je v lécích na žaludek.",
  84: "Velmi vzácný a silně radioaktivní. Objevila ho Marie Curie-Skłodowská a pojmenovala po Polsku.",
  85: "Nejvzácnější přirozený prvek na Zemi – v celé zemské kůře ho je v každém okamžiku méně než gram.",
  86: "Radioaktivní plyn, který prosakuje ze země do sklepů. Proto se sklepy větrají.",
  87: "Druhý nejvzácnější přirozený prvek. Objevila ho Marguerite Pereyová a pojmenovala po Francii.",
  88: "Ve tmě slabě svítí. Objevili ho manželé Curieovi.",
  89: "Silně radioaktivní; ve tmě svítí modře.",
  90: "Radioaktivní kov. Dříve byl v punčoškách plynových lamp, které jasně svítily.",
  91: "Vzácný radioaktivní prvek. Pomáhá určit stáří mořských usazenin.",
  92: "Palivo jaderných elektráren. Dříve barvil sklo zelenožlutě.",
  93: "První prvek za uranem, pojmenovaný po planetě Neptun.",
  94: "Pohání radioizotopové zdroje vesmírných sond. Pojmenovaný po Plutu.",
  95: "Je v domácích hlásičích kouře. Objeven v USA, pojmenovaný po Americe.",
  96: "Je v přístrojích vozítek na Marsu. Pojmenovaný po manželech Curieových.",
  97: "Vyrobený na univerzitě v kalifornském Berkeley a pojmenovaný po něm.",
  98: "Pomáhá spouštět jaderné reaktory. Vyrobený v Kalifornii.",
  99: "Objeven v prachu po výbuchu první vodíkové bomby. Pojmenovaný po Albertu Einsteinovi.",
  100: "Objeven spolu s einsteiniem. Pojmenovaný po Enricu Fermim, autorovi prvního jaderného reaktoru.",
  101: "Pojmenovaný po Dmitriji Mendělejevovi, autorovi periodické tabulky.",
  102: "Pojmenovaný po Alfredu Nobelovi, zakladateli Nobelových cen.",
  103: "Pojmenovaný po Ernestu Lawrenceovi, vynálezci cyklotronu.",
  104: "Pojmenovaný po Ernestu Rutherfordovi, který objevil atomové jádro.",
  105: "Pojmenovaný po ruském městě Dubna, kde se vyrábějí nové prvky.",
  106: "Pojmenovaný po Glennu Seaborgovi, objeviteli plutonia a dalších prvků.",
  107: "Pojmenovaný po Nielsi Bohrovi, autorovi modelu atomu.",
  108: "Pojmenovaný po německé spolkové zemi Hesensko.",
  109: "Pojmenovaný po Lise Meitnerové, spoluobjevitelce jaderného štěpení.",
  110: "Vyrobený a pojmenovaný v německém Darmstadtu.",
  111: "Pojmenovaný po Wilhelmu Röntgenovi, objeviteli rentgenového záření.",
  112: "Pojmenovaný po Mikuláši Koperníkovi, podle kterého Země obíhá Slunce.",
  113: "První prvek objevený v Asii. Pojmenovaný po Japonsku (Nihon).",
  114: "Supertěžký prvek, který by mohl být těkavý jako vzácný plyn. Laboratoř G. N. Fljorova.",
  115: "Pojmenovaný po Moskevské oblasti. Existuje jen zlomky sekundy.",
  116: "Pojmenovaný po Livermorské národní laboratoři v Kalifornii.",
  117: "Pojmenovaný po americkém státu Tennessee.",
  118: "Nejtěžší známý prvek. Vyrobilo se jen pár atomů, takže jeho vlastnosti skoro neznáme."
};
const EL_PIC = (() => { const ln = (g, w, c) => { g.lineWidth = w; g.strokeStyle = c; g.lineCap = "round"; g.lineJoin = "round"; };
  return {
  1: g => { g.fillStyle = "#3a8fe0"; g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(6, -2, 8, 3, 8, 5); g.arc(0, 5, 8, 0, Math.PI); g.bezierCurveTo(-8, 3, -6, -2, 0, -10); g.fill(); g.fillStyle = "rgba(255,255,255,.6)"; g.beginPath(); g.ellipse(-3, 4, 2, 3, 0.4, 0, 7); g.fill(); },
  2: g => { ln(g, 1, "#555"); g.beginPath(); g.moveTo(0, 2); g.quadraticCurveTo(3, 7, 0, 11); g.stroke(); g.fillStyle = "#e8442a"; g.beginPath(); g.ellipse(0, -5, 6.5, 8, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-1.5, 3); g.lineTo(1.5, 3); g.lineTo(0, 1); g.fill(); g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(-2.5, -8, 1.6, 2.8, 0.3, 0, 7); g.fill(); },
  3: g => { g.fillStyle = "#2a2a2a"; g.fillRect(-10, -5, 18, 10); g.fillStyle = "#5fd07a"; g.fillRect(-9, -4, 11, 8); g.fillStyle = "#c9ced4"; g.fillRect(8, -2.5, 2.5, 5); g.fillStyle = "#fff"; g.font = "700 7px system-ui"; g.textAlign = "center"; g.fillText("+", 4.5, 2.5); },
  4: g => { g.fillStyle = "#3a7fd8"; g.fillRect(-11, -3, 7, 6); g.fillRect(4, -3, 7, 6); ln(g, 0.6, "#cfe0ff"); for (const x of [-9, -7, 6, 8]) { g.beginPath(); g.moveTo(x, -3); g.lineTo(x, 3); g.stroke(); } g.fillStyle = "#d9b070"; g.fillRect(-3.5, -4, 7, 8); ln(g, 1, "#888"); g.beginPath(); g.moveTo(0, -4); g.lineTo(0, -8); g.stroke(); g.fillStyle = "#ddd"; g.beginPath(); g.arc(0, -9, 1.6, 0, 7); g.fill(); },
  5: g => { ln(g, 1.2, "#5a6a7a"); g.beginPath(); g.moveTo(-3, -11); g.lineTo(-3, 6); g.arc(0, 6, 3, Math.PI, 0, true); g.lineTo(3, -11); g.stroke(); g.fillStyle = "#4fd8b0"; g.beginPath(); g.moveTo(-2.4, -1); g.lineTo(-2.4, 6); g.arc(0, 6, 2.4, Math.PI, 0, true); g.lineTo(2.4, -1); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(-0.6, 3, 0.8, 0, 7); g.arc(1, 0.5, 0.6, 0, 7); g.fill(); },
  6: g => { g.fillStyle = "#cfeeff"; g.beginPath(); g.moveTo(-9, -3); g.lineTo(-5, -8); g.lineTo(5, -8); g.lineTo(9, -3); g.lineTo(0, 9); g.closePath(); g.fill(); ln(g, 0.8, "#5a8aa8"); g.stroke(); g.beginPath(); g.moveTo(-9, -3); g.lineTo(9, -3); g.moveTo(-3, -8); g.lineTo(-4, -3); g.lineTo(0, 9); g.lineTo(4, -3); g.lineTo(3, -8); g.stroke(); },
  7: g => { ln(g, 2.6, "#1f4f8a"); for (let a = 0; a < 6; a++) { const c = Math.cos(a * Math.PI / 3), s = Math.sin(a * Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(c * 9, s * 9); g.stroke(); } ln(g, 1.2, "#e8f6ff"); /* (Karel: it melted into the colour) a dark outline under it */ for (let a = 0; a < 6; a++) { const c = Math.cos(a * Math.PI / 3), s = Math.sin(a * Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(c * 9, s * 9); g.moveTo(c * 5, s * 5); g.lineTo(c * 5 + Math.cos(a * Math.PI / 3 + 0.8) * 3, s * 5 + Math.sin(a * Math.PI / 3 + 0.8) * 3); g.moveTo(c * 5, s * 5); g.lineTo(c * 5 + Math.cos(a * Math.PI / 3 - 0.8) * 3, s * 5 + Math.sin(a * Math.PI / 3 - 0.8) * 3); g.stroke(); } },
  8: g => { g.fillStyle = "#f4a020"; g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(7, -3, 8, 3, 6, 7); g.arc(0, 6, 6, 0.2, Math.PI - 0.2); g.bezierCurveTo(-8, 3, -6, -3, 0, -11); g.fill(); g.fillStyle = "#ffe27a"; g.beginPath(); g.moveTo(0, -3); g.bezierCurveTo(3, 1, 4, 4, 3, 7); g.arc(0, 7, 3, 0, Math.PI); g.bezierCurveTo(-4, 4, -3, 1, 0, -3); g.fill(); },
  9: g => { g.fillStyle = "#fbfaf6"; ln(g, 0.9, "#8a8a8a"); g.beginPath(); g.moveTo(-7, -8); g.bezierCurveTo(-3, -11, 3, -11, 7, -8); g.bezierCurveTo(9, -3, 6, 2, 5, 8); g.quadraticCurveTo(3, 11, 2, 6); g.quadraticCurveTo(0, 2, -2, 6); g.quadraticCurveTo(-3, 11, -5, 8); g.bezierCurveTo(-6, 2, -9, -3, -7, -8); g.fill(); g.stroke(); g.fillStyle = "rgba(120,200,255,.7)"; g.beginPath(); g.ellipse(-3, -6, 1.4, 2.2, 0.3, 0, 7); g.fill(); },
  11: g => { g.fillStyle = "#f6f4ef"; ln(g, 0.8, "#888"); g.beginPath(); g.moveTo(-5, -4); g.lineTo(5, -4); g.lineTo(6, 9); g.lineTo(-6, 9); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#c9ced4"; g.fillRect(-5, -9, 10, 5); g.fillStyle = "#555"; for (const x of [-2, 0, 2]) g.fillRect(x - 0.4, -8, 0.8, 0.8); g.fillStyle = "#ddd"; g.fillRect(-3, 2, 6, 5); },
  12: g => { ln(g, 1, "#777"); g.beginPath(); g.moveTo(-6, 10); g.lineTo(3, -3); g.stroke(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; ln(g, 1, k % 2 ? "#fff6c0" : "#ffd23a"); g.beginPath(); g.moveTo(4, -4); g.lineTo(4 + Math.cos(a) * 7, -4 + Math.sin(a) * 7); g.stroke(); } },
  13: g => { const gr = g.createLinearGradient(-6, 0, 6, 0); gr.addColorStop(0, "#9aa3ae"); gr.addColorStop(0.4, "#f4f6f8"); gr.addColorStop(1, "#7a8490"); g.fillStyle = gr; g.fillRect(-6, -8, 12, 17); g.fillStyle = "#c2306a"; g.fillRect(-6, -3, 12, 6); g.fillStyle = "#c9ced4"; g.beginPath(); g.ellipse(0, -8, 6, 1.6, 0, 0, 7); g.fill(); },
  14: g => { g.fillStyle = "#1a1a1e"; g.fillRect(-7, -7, 14, 14); ln(g, 1, "#c9a24a"); for (let k = -5; k <= 5; k += 2.5) { g.beginPath(); g.moveTo(-10, k); g.lineTo(-7, k); g.moveTo(7, k); g.lineTo(10, k); g.moveTo(k, -10); g.lineTo(k, -7); g.moveTo(k, 7); g.lineTo(k, 10); g.stroke(); } g.fillStyle = "#3a3a42"; g.fillRect(-4, -4, 8, 8); },
  15: g => { ln(g, 2, "#e8c890"); g.beginPath(); g.moveTo(-6, 10); g.lineTo(4, -4); g.stroke(); g.fillStyle = "#c81e14"; g.beginPath(); g.ellipse(5, -6, 3, 4, 0.6, 0, 7); g.fill(); g.fillStyle = "#ffb02a"; g.beginPath(); g.moveTo(5, -16); g.quadraticCurveTo(10, -9, 6, -9); g.quadraticCurveTo(1, -10, 5, -16); g.fill(); },
  16: g => { g.fillStyle = "#f4d23a"; g.beginPath(); g.moveTo(0, -10); g.lineTo(8, -2); g.lineTo(5, 9); g.lineTo(-6, 9); g.lineTo(-8, -1); g.closePath(); g.fill(); ln(g, 0.8, "#a08a10"); g.stroke(); g.beginPath(); g.moveTo(0, -10); g.lineTo(0, 2); g.lineTo(5, 9); g.moveTo(0, 2); g.lineTo(-8, -1); g.stroke(); },
  17: g => { ln(g, 1.6, "#3a7fd8"); for (const y of [-2, 4]) { g.beginPath(); for (let x = -10; x <= 10; x += 2) g.lineTo(x, y + Math.sin(x / 2) * 1.4); g.stroke(); } ln(g, 1.4, "#9aa3ae"); g.beginPath(); g.moveTo(-4, -10); g.lineTo(-4, 2); g.moveTo(2, -10); g.lineTo(2, 2); g.moveTo(-4, -6); g.lineTo(2, -6); g.moveTo(-4, -2); g.lineTo(2, -2); g.stroke(); },
  18: g => { g.fillStyle = "rgba(255,240,170,.9)"; g.beginPath(); g.arc(0, -3, 7, 0, 7); g.fill(); ln(g, 0.8, "#8a7a3a"); g.stroke(); g.fillStyle = "#9aa3ae"; g.fillRect(-3.5, 3, 7, 5); ln(g, 0.6, "#6a5a1a"); g.beginPath(); g.moveTo(-2, -1); g.lineTo(0, -5); g.lineTo(2, -1); g.stroke(); },
  19: g => { g.fillStyle = "#f4d23a"; g.beginPath(); g.moveTo(-9, -4); g.quadraticCurveTo(-4, 10, 9, 4); g.quadraticCurveTo(0, 6, -7, -6); g.closePath(); g.fill(); ln(g, 0.8, "#8a6a10"); g.stroke(); g.fillStyle = "#5a3a10"; g.fillRect(-9, -6, 2, 2); },
  20: g => { g.fillStyle = "#f6f2e6"; ln(g, 0.8, "#8a8a8a"); for (const [x, y] of [[-7, -5], [-7, 5], [7, -5], [7, 5]]) { g.beginPath(); g.arc(x, y, 2.8, 0, 7); g.fill(); g.stroke(); } g.fillRect(-7, -2, 14, 4); g.strokeRect(-7, -2, 14, 4); },
  21: g => { ln(g, 1.2, "#3a3a42"); for (const x of [-6, 6]) { g.beginPath(); g.arc(x, 4, 5, 0, 7); g.stroke(); } ln(g, 1.4, "#c2306a"); g.beginPath(); g.moveTo(-6, 4); g.lineTo(-1, -4); g.lineTo(5, -4); g.lineTo(6, 4); g.moveTo(-1, -4); g.lineTo(0, 4); g.stroke(); },
  22: g => { g.fillStyle = "#c9ced4"; ln(g, 0.7, "#5a6470"); g.beginPath(); g.moveTo(-10, 1); g.lineTo(10, -1); g.lineTo(10, 1); g.lineTo(-10, 3); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-1, 1); g.lineTo(4, -7); g.lineTo(5, -7); g.lineTo(3, 1); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-1, 2); g.lineTo(4, 9); g.lineTo(5, 9); g.lineTo(3, 2); g.closePath(); g.fill(); g.stroke(); },
  23: g => { g.fillStyle = "#9aa3ae"; ln(g, 0.7, "#4a5260"); g.save(); g.rotate(-0.7); g.fillRect(-1.6, -2, 3.2, 12); g.strokeRect(-1.6, -2, 3.2, 12); g.beginPath(); g.arc(0, -5, 4, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#e8d6b0"; g.fillRect(-1.4, -9, 2.8, 4); g.restore(); },
  24: g => { const gr = g.createLinearGradient(-8, 0, 8, 0); gr.addColorStop(0, "#7a8490"); gr.addColorStop(0.4, "#ffffff"); gr.addColorStop(1, "#5a6470"); g.fillStyle = gr; g.fillRect(-8, -6, 16, 3); g.fillRect(-1.5, -6, 3, 12); g.fillRect(3, 2, 4, 3); g.fillStyle = "#3a7fd8"; g.beginPath(); g.arc(5, 9, 1.4, 0, 7); g.fill(); },
  25: g => { g.fillStyle = "#6a6e76"; g.fillRect(-10, -5, 20, 2.5); g.fillRect(-10, 3, 20, 2.5); g.fillStyle = "#7a5a3a"; for (const x of [-8, -3, 2, 7]) g.fillRect(x, -7, 2.5, 14); },
  26: g => { ln(g, 4.5, "#c81e14"); g.lineCap = "butt"; g.beginPath(); g.arc(0, 0, 6, Math.PI, 0); g.stroke(); ln(g, 4.5, "#c9ced4"); g.beginPath(); g.moveTo(-6, 0); g.lineTo(-6, 7); g.moveTo(6, 0); g.lineTo(6, 7); g.stroke(); },
  27: g => { const gr = g.createLinearGradient(0, -10, 0, 10); gr.addColorStop(0, "#5a8ae8"); gr.addColorStop(1, "#0a2a8a"); g.fillStyle = gr; g.beginPath(); g.moveTo(-3, -10); g.lineTo(3, -10); g.lineTo(3, -6); g.quadraticCurveTo(9, -2, 7, 6); g.quadraticCurveTo(5, 10, 0, 10); g.quadraticCurveTo(-5, 10, -7, 6); g.quadraticCurveTo(-9, -2, -3, -6); g.closePath(); g.fill(); g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(-4, -2, 1.5, 6); },
  28: g => { const gr = g.createRadialGradient(-2, -2, 1, 0, 0, 8); gr.addColorStop(0, "#f4f6f8"); gr.addColorStop(1, "#8a929c"); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill(); ln(g, 0.8, "#5a6470"); g.stroke(); g.beginPath(); g.arc(0, 0, 6, 0, 7); g.stroke(); g.fillStyle = "#5a6470"; g.font = "800 7px system-ui"; g.textAlign = "center"; g.fillText("5", 0, 2.5); },
  29: g => { ln(g, 2, "#d9783a"); for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(-4 + k * 3, 0, 2.2, 7, 0, 0, 7); g.stroke(); } ln(g, 2, "#d9783a"); g.beginPath(); g.moveTo(-10, 7); g.lineTo(-6, 7); g.moveTo(5, 7); g.lineTo(10, 7); g.stroke(); },
  30: g => { const gr = g.createLinearGradient(-7, 0, 7, 0); gr.addColorStop(0, "#8a929c"); gr.addColorStop(0.4, "#e8ecf0"); gr.addColorStop(1, "#6a727c"); g.fillStyle = gr; g.beginPath(); g.moveTo(-8, -6); g.lineTo(8, -6); g.lineTo(6, 9); g.lineTo(-6, 9); g.closePath(); g.fill(); ln(g, 1, "#5a6470"); g.beginPath(); g.ellipse(0, -6, 8, 2, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(0, -6, 9, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); },
  31: g => { g.fillStyle = "#c9ced4"; g.beginPath(); g.ellipse(-3, -5, 4, 5, 0, 0, 7); g.fill(); g.fillRect(-1, -1, 2, 6); g.fillStyle = "#e8ecf0"; g.beginPath(); g.moveTo(-2, 5); g.quadraticCurveTo(0, 12, 2, 5); g.fill(); g.beginPath(); g.arc(5, 8, 2, 0, 7); g.fill(); ln(g, 0.6, "#6a727c"); g.beginPath(); g.ellipse(-3, -5, 4, 5, 0, 0, 7); g.stroke(); },
  32: g => { g.fillStyle = "#1a1a1e"; g.beginPath(); g.arc(0, -3, 6, Math.PI, 0); g.lineTo(6, 2); g.lineTo(-6, 2); g.closePath(); g.fill(); ln(g, 1.2, "#c9ced4"); for (const x of [-4, 0, 4]) { g.beginPath(); g.moveTo(x, 2); g.lineTo(x, 10); g.stroke(); } },
  33: g => { g.fillStyle = "#4a8a3a"; g.beginPath(); g.moveTo(-2, -10); g.lineTo(2, -10); g.lineTo(2, -6); g.quadraticCurveTo(7, -4, 7, 2); g.lineTo(7, 9); g.lineTo(-7, 9); g.lineTo(-7, 2); g.quadraticCurveTo(-7, -4, -2, -6); g.closePath(); g.fill(); g.fillStyle = "#f6f4ef"; g.beginPath(); g.arc(0, 2, 3, 0, 7); g.fill(); g.fillStyle = "#2a2a2a"; g.fillRect(-1.6, 1, 1.2, 1.2); g.fillRect(0.4, 1, 1.2, 1.2); },
  34: g => { g.fillStyle = "#4fd8b0"; g.beginPath(); g.moveTo(-5, -6); g.lineTo(5, -6); g.quadraticCurveTo(6, 8, 4, 10); g.lineTo(-4, 10); g.quadraticCurveTo(-6, 8, -5, -6); g.fill(); g.fillStyle = "#f6f4ef"; g.fillRect(-2, -10, 4, 4); g.fillStyle = "rgba(255,255,255,.7)"; g.fillRect(-3, 0, 6, 4); },
  35: g => { g.fillStyle = "#8a2a10"; g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(6, -2, 8, 3, 8, 5); g.arc(0, 5, 8, 0, Math.PI); g.bezierCurveTo(-8, 3, -6, -2, 0, -10); g.fill(); g.fillStyle = "rgba(255,180,120,.5)"; g.beginPath(); g.ellipse(-3, 4, 2, 3, 0.4, 0, 7); g.fill(); },
  36: g => { g.fillStyle = "#2a2a2e"; g.fillRect(-8, -2, 16, 10); g.fillStyle = "#4a4a52"; g.fillRect(-4, -6, 8, 4); g.fillStyle = "#cfe8ff"; g.beginPath(); g.arc(0, 3, 3.6, 0, 7); g.fill(); g.save(); g.shadowColor = "#ffffff"; g.shadowBlur = 6; g.fillStyle = "#ffffff"; g.fillRect(-3, -6, 6, 1.6); g.restore(); },
  10: g => { g.save(); g.shadowColor = "#ff5a3a"; g.shadowBlur = 6; ln(g, 2, "#ff7a5a"); g.beginPath(); g.moveTo(-10, 4); g.bezierCurveTo(-8, -8, -3, -8, -2, 0); g.bezierCurveTo(-1, 8, 4, 8, 5, -2); g.lineTo(10, -6); g.stroke(); ln(g, 0.8, "#fff4e8"); g.stroke(); g.restore(); }
  }; })();
function elemPaint(g, W, H, z){
  const E = ELEMS[z - 1] || ELEMS[0], G = elGroup(z), T = EL_TIER(z);
  g.fillStyle = G[1]; g.fillRect(0, 0, W, H);
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "rgba(255,255,255,.28)"); gr.addColorStop(1, "rgba(0,0,0,.12)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(40,30,30,.55)"; g.lineWidth = 3; g.strokeRect(3, 3, W - 6, H - 6);
  g.fillStyle = "#2a2222"; g.textBaseline = "alphabetic";
  g.font = "700 11px system-ui, sans-serif"; g.textAlign = "center"; g.fillText(String(z), W / 2, 15);   // (LAB 13. 12., Karel: the dots hid it) at the top in the middle, between the corner dots
  const s = E.sym.length >= 2 ? 34 : 42; g.font = `800 ${s}px system-ui, sans-serif`; g.textAlign = "center"; g.fillText(E.sym, W / 2, 62);
  let fs = 11; g.font = `600 ${fs}px system-ui, sans-serif`; while (g.measureText(E.name).width > W - 10 && fs > 6) { fs -= 0.5; g.font = `600 ${fs}px system-ui, sans-serif`; }
  g.fillText(E.name, W / 2, 80);
  if (EL_PIC[z]) { g.save(); g.translate(W / 2, H - 17); EL_PIC[z](g); g.restore(); }   // (LAB 13. 12.) what it is used for, at the bottom between the corner dots
  else if (T >= 5) { g.fillStyle = "rgba(42,34,34,.75)"; g.font = "700 10px system-ui, sans-serif"; g.fillText(T === 6 ? "⚛" : z === 79 ? "★" : "☢", W / 2, H - 12); }
}
const sR = n => { let s = 1234 + n * 977; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const lin = (g, x0, y0, x1, y1, st) => { const gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => gr.addColorStop(i / (st.length - 1), c)); return gr; };
const bg = (g, W, H, a, b) => { g.fillStyle = lin(g, 0, 0, 0, H, [a, b]); g.fillRect(0, 0, W, H); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const ci = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const el = (g, x, y, a, b, c, rot) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, rot || 0, 0, 7); g.fill(); };
const st = (g, w, c) => { g.lineWidth = w; g.strokeStyle = c; g.lineCap = "round"; g.lineJoin = "round"; };
const ln = (g, P) => { g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
const stars = (g, W, H, n, sd) => { const R = sR(sd); for (let i = 0; i < n; i++) ci(g, R() * W, R() * H, R() * 0.9 + 0.3, `rgba(255,255,255,${0.4 + R() * 0.6})`); };
const txt = (g, s, x, y, f, c, a) => { g.font = f; g.fillStyle = c; g.textAlign = a || "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const flagH = (g, W, H, cols) => cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * H / cols.length, W, H / cols.length + 1); });
const flagV = (g, W, H, cols) => cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * W / cols.length, 0, W / cols.length + 1, H); });
const wave = (g, W, H, t) => { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "rgba(255,255,255,.22)"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,0,0,.18)"); g.fillStyle = gr; g.fillRect(0, 0, W, H); };
// [body colour (the sides), dots, painter(g, W, H, t)]
const TH = {
  1: ["#9fd0f0", "#1f4f8a", (g, W, H) => { bg(g, W, H, "#7cc0ee", "#d8f0ff"); el(g, 34, 50, 26, 10, lin(g, 0, 40, 0, 60, ["#f4f6f8", "#9aa3ae"])); g.fillStyle = "#c81e14"; g.fillRect(28, 59, 12, 4); st(g, 0.6, "#6a727c"); for (const x of [18, 26, 34, 42, 50]) ln(g, [[x, 41], [x, 59]]); }, 7],   // (Karel) the drops are the dots now
  2: ["#bfe4ff", "#7a1a5a", (g, W, H) => { bg(g, W, H, "#9ad4ff", "#eaf6ff"); const C = ["#e8442a", "#f4d23a", "#3a7fd8", "#5fd07a", "#ff5aa8", "#9b5ad8"];
      [[18, 50], [46, 44], [32, 74], [54, 92], [14, 100], [38, 116]].forEach(([x, y], i) => { st(g, 0.8, "#666"); g.beginPath(); g.moveTo(x, y + 10); g.quadraticCurveTo(x + 4, y + 22, x, y + 34); g.stroke(); el(g, x, y, 9, 11, C[i]); el(g, x - 3, y - 4, 2, 3.5, "rgba(255,255,255,.6)", 0.4); }); }],
  3: ["#2a2a2a", "#ffd23a", (g, W, H) => { bg(g, W, H, "#1e2226", "#30363c"); rr(g, 14, 30, 40, 84, 6); g.fillStyle = "#121416"; g.fill(); st(g, 2, "#9aa3ae"); g.stroke(); g.fillStyle = "#9aa3ae"; g.fillRect(26, 24, 16, 6);
      for (let k = 0; k < 4; k++) { g.fillStyle = k < 3 ? "#5fd07a" : "rgba(95,208,122,.3)"; g.fillRect(19, 102 - k * 19, 30, 15); } txt(g, "⚡", 34, 70, "900 22px system-ui", "#fff"); }, 18],   // (Karel) yellow lightning dots: they no longer melt into the green battery
  4: ["#141a2e", "#f4d27a", (g, W, H) => { bg(g, W, H, "#05081a", "#141a3a"); stars(g, W, H, 60, 4); for (let k = 0; k < 7; k++) { const a = k / 6 * Math.PI * 2, x = 34 + (k ? Math.cos(a) * 11 : 0), y = 84 + (k ? Math.sin(a) * 11 : 0); g.fillStyle = lin(g, x - 6, y - 6, x + 6, y + 6, ["#fff4b0", "#d9a520"]); g.beginPath(); for (let j = 0; j < 6; j++) g.lineTo(x + Math.cos(j * Math.PI / 3) * 6, y + Math.sin(j * Math.PI / 3) * 6); g.fill(); } }],
  5: ["#e8f4f0", "#1f6a4a", (g, W, H) => { bg(g, W, H, "#f4faf8", "#d2e8e0"); for (const [x, h, c] of [[18, 70, "#4fd8b0"], [36, 82, "#7ae08a"], [52, 64, "#4fc0e8"]]) { st(g, 1.6, "#5a6a7a"); g.beginPath(); g.moveTo(x - 6, 40); g.lineTo(x - 6, h + 20); g.arc(x, h + 20, 6, Math.PI, 0, true); g.lineTo(x + 6, 40); g.stroke(); g.fillStyle = c; g.beginPath(); g.moveTo(x - 5, h); g.lineTo(x - 5, h + 20); g.arc(x, h + 20, 5, Math.PI, 0, true); g.lineTo(x + 5, h); g.fill(); ci(g, x - 1, h + 8, 1.2, "#fff"); } }],
  6: ["#1a1a1e", "#cfeeff", (g, W, H) => { bg(g, W, H, "#26262c", "#0e0e12"); const R = sR(6); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(120,120,130,${0.15 + R() * 0.2})`; g.fillRect(R() * W, R() * H, 6, 1); }
      const P = [[14, 70], [22, 58], [46, 58], [54, 70], [34, 104]]; g.fillStyle = lin(g, 14, 58, 54, 104, ["#ffffff", "#9ad8ff", "#e8f8ff", "#5aa8e0"]); g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); st(g, 0.8, "#2a5a7a"); g.stroke(); ln(g, [[14, 70], [54, 70]]); ln(g, [[22, 58], [28, 70], [34, 104], [40, 70], [46, 58]]); ln(g, [[34, 58], [28, 70]]); ln(g, [[34, 58], [40, 70]]); }],
  7: ["#2a4a7a", "#e8f6ff", (g, W, H) => { bg(g, W, H, "#1a3a6a", "#4a7ab0"); const R = sR(7); for (let i = 0; i < 9; i++) el(g, R() * W, 70 + R() * 70, 20, 8, "rgba(230,245,255,.28)");
      for (const [x, y, s] of [[20, 52, 9], [48, 80, 7], [24, 112, 8]]) { st(g, 2.4, "#0e2a5a"); for (let a = 0; a < 6; a++) ln(g, [[x, y], [x + Math.cos(a * Math.PI / 3) * s, y + Math.sin(a * Math.PI / 3) * s]]); st(g, 1.1, "#f4fbff"); for (let a = 0; a < 6; a++) ln(g, [[x, y], [x + Math.cos(a * Math.PI / 3) * s, y + Math.sin(a * Math.PI / 3) * s]]); } }],
  8: ["#1a6ab0", "#e8f6ff", (g, W, H) => { bg(g, W, H, "#2a8ad8", "#0a2a5a"); const R = sR(8); for (let i = 0; i < 22; i++) { const x = R() * W, y = 30 + R() * 104, r = 1.5 + R() * 4; st(g, 0.9, "rgba(255,255,255,.75)"); g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); ci(g, x - r * 0.35, y - r * 0.35, r * 0.25, "rgba(255,255,255,.8)"); } }],
  9: ["#bfeee0", "#1a6a5a", (g, W, H) => { bg(g, W, H, "#d8f6ec", "#9ee0cc"); for (let k = 0; k < 3; k++) { st(g, 9, ["#ffffff", "#3ab0e0", "#ffffff"][k]); g.beginPath(); g.moveTo(0, 46 + k * 9); g.bezierCurveTo(30, 36 + k * 9, 40, 66 + k * 9, 68, 52 + k * 9); g.stroke(); }
      g.fillStyle = "#fbfaf6"; st(g, 1, "#8a8a8a"); g.beginPath(); g.moveTo(20, 86); g.bezierCurveTo(26, 80, 42, 80, 48, 86); g.bezierCurveTo(52, 98, 46, 108, 44, 122); g.quadraticCurveTo(40, 128, 38, 116); g.quadraticCurveTo(34, 108, 30, 116); g.quadraticCurveTo(28, 128, 24, 122); g.bezierCurveTo(22, 108, 16, 98, 20, 86); g.fill(); g.stroke(); }],
  10: ["#2a1a22", "#ff9ad0", (g, W, H, t) => { bg(g, W, H, "#3a2a2a", "#1e1414"); for (let y = 0; y < H; y += 8) for (let x = (y / 8 % 2) * 8; x < W; x += 16) { g.fillStyle = "rgba(120,60,50,.35)"; g.fillRect(x, y, 15, 7); }
      const on = t == null || Math.sin(t * 40) > -0.7; g.save(); g.shadowColor = "#ff3a9a"; g.shadowBlur = on ? 12 : 2; st(g, 2.6, on ? "#ff7ac0" : "#7a3a5a"); g.font = "900 19px system-ui"; g.textAlign = "center"; g.textBaseline = "middle"; g.translate(34, 80); g.rotate(-Math.PI / 2); g.strokeText("NEON", 0, 0); g.restore(); }],
  11: ["#2a3a5a", "#f6f4ef", (g, W, H) => { bg(g, W, H, "#2a3a6a", "#1a2440"); const R = sR(11); for (let i = 0; i < 26; i++) { const x = R() * W, y = 36 + R() * 96, s = 2 + R() * 5; g.fillStyle = "rgba(250,250,255,.9)"; g.fillRect(x, y, s, s); g.fillStyle = "rgba(200,210,230,.9)"; g.fillRect(x + s * 0.4, y + s * 0.4, s * 0.6, s * 0.6); } }],
  12: ["#141428", "#fff6c0", (g, W, H, t) => { bg(g, W, H, "#0a0a22", "#22224a"); st(g, 1.6, "#777"); ln(g, [[18, 124], [42, 80]]); const R = sR(12); for (let i = 0; i < 26; i++) { const a = R() * 7, l = 6 + R() * 18 * (t == null ? 1 : 0.6 + 0.4 * Math.sin(t * 20 + i)); st(g, 1, i % 2 ? "#fff6c0" : "#ffd23a"); ln(g, [[44, 78], [44 + Math.cos(a) * l, 78 + Math.sin(a) * l]]); } ci(g, 44, 78, 3, "#fff"); }],
  13: ["#c9ced4", "#3a4250", (g, W, H) => { const R = sR(13); g.fillStyle = "#c9ced4"; g.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { const x = R() * W, y = R() * H; g.fillStyle = R() < 0.5 ? "rgba(255,255,255,.55)" : "rgba(90,100,115,.35)"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 24, y + (R() - 0.5) * 24); g.lineTo(x + (R() - 0.5) * 24, y + (R() - 0.5) * 24); g.fill(); } }],
  14: ["#1a5a2a", "#f4d27a", (g, W, H) => {   // (18. 12. Karel) a real microchip: pins out of the chip, copper traces from each pin, pads at their ends
    bg(g, W, H, "#1e6a32", "#124a22"); g.save(); g.translate(0, -12);                                                                 // (17:22) the chip in the face's middle
    const cu = "#d4a64a", pad = (x, y) => { ci(g, x, y, 2.3, cu); ci(g, x, y, 0.9, "#0e3a1a"); };
    st(g, 1.6, cu);
    for (const y of [68, 74, 80, 86, 92]) { ln(g, [[17, y], [7, y]]); pad(6, y); ln(g, [[51, y], [61, y]]); pad(62, y); }        // the sides: straight out
    for (const [x, o] of [[25, -1], [31, 0], [37, 0], [43, 1]]) {                                                                      // top and bottom: out, then bent at 45°
      const top = o ? [[x, 61], [x, 56], [x + o * 5, 51], [x + o * 5, 47]] : [[x, 61], [x, 49]], bot = o ? [[x, 99], [x, 106], [x + o * 6, 112], [x + o * 6, 124]] : [[x, 99], [x, 122]];
      ln(g, top); ln(g, bot); const t = top[top.length - 1], b = bot[bot.length - 1]; pad(t[0], t[1] - 1); pad(b[0], b[1] + 1); }
    g.fillStyle = "#c9ced4"; for (const y of [68, 74, 80, 86, 92]) { g.fillRect(16, y - 1.2, 4.5, 2.4); g.fillRect(47.5, y - 1.2, 4.5, 2.4); }   // the silver pins
    for (const x of [25, 31, 37, 43]) { g.fillRect(x - 1.2, 60, 2.4, 4.5); g.fillRect(x - 1.2, 95.5, 2.4, 4.5); }
    g.fillStyle = "#16161a"; rr(g, 20, 64, 28, 32, 2); g.fill();                                                                         // the chip
    g.fillStyle = lin(g, 20, 64, 48, 96, ["rgba(255,255,255,.16)", "rgba(255,255,255,0)", "rgba(255,255,255,.06)"]); rr(g, 20, 64, 28, 32, 2); g.fill();
    ci(g, 24.5, 68.5, 1.4, "#6a6a74");                                                                                                   // pin 1
    g.restore(); }],   // (17:25) no "Si" on the chip: the cell at the top already says it
  15: ["#3a2a1a", "#ffe27a", (g, W, H) => { bg(g, W, H, "#4a3420", "#2a1a0e"); for (let k = 0; k < 5; k++) { const x = 12 + k * 11; st(g, 3.2, "#e8c890"); ln(g, [[x, 130], [x + (k - 2) * 2, 58]]); el(g, x + (k - 2) * 2, 54, 3.4, 5, "#c81e14"); }
      g.fillStyle = "#ffb02a"; g.beginPath(); g.moveTo(34, 28); g.quadraticCurveTo(44, 44, 34, 48); g.quadraticCurveTo(24, 44, 34, 28); g.fill(); g.fillStyle = "#fff2a0"; g.beginPath(); g.moveTo(34, 36); g.quadraticCurveTo(38, 44, 34, 46); g.quadraticCurveTo(30, 44, 34, 36); g.fill(); }],
  16: ["#e8c840", "#5a3a00", (g, W, H) => { bg(g, W, H, "#f4e070", "#c8a020"); const R = sR(16); for (let i = 0; i < 12; i++) { const x = R() * W, y = 40 + R() * 96, s = 6 + R() * 8; g.fillStyle = lin(g, x - s, y - s, x + s, y + s, ["#fff6a0", "#e8c020", "#a08010"]); g.beginPath(); for (let j = 0; j < 6; j++) g.lineTo(x + Math.cos(j + R()) * s, y + Math.sin(j + R()) * s); g.fill(); }
      for (let k = 0; k < 3; k++) el(g, 20 + k * 14, 30 - k * 4, 10, 6, "rgba(255,255,255,.4)"); }],
  17: ["#3ab0e0", "#0a3a6a", (g, W, H) => { g.fillStyle = "#4ec4ee"; g.fillRect(0, 0, W, H); st(g, 0.8, "rgba(255,255,255,.4)"); for (let y = 0; y < H; y += 12) ln(g, [[0, y], [W, y]]); for (let x = 0; x < W; x += 12) ln(g, [[x, 0], [x, H]]);
      st(g, 2, "rgba(255,255,255,.65)"); for (let k = 0; k < 7; k++) { g.beginPath(); for (let x = 0; x <= W; x += 4) g.lineTo(x, 36 + k * 15 + Math.sin(x / 7 + k) * 2.5); g.stroke(); }
      st(g, 2.6, "#c9ced4"); ln(g, [[50, 20], [50, 70]]); ln(g, [[62, 20], [62, 70]]); for (const y of [34, 46, 58]) ln(g, [[50, y], [62, y]]); }],
  18: ["#1e1a14", "#ffe8a0", (g, W, H) => { bg(g, W, H, "#2a241a", "#0e0c08"); const gw = g.createRadialGradient(34, 70, 2, 34, 70, 40); gw.addColorStop(0, "rgba(255,220,120,.85)"); gw.addColorStop(1, "rgba(255,200,80,0)"); g.fillStyle = gw; g.fillRect(0, 20, W, 110);
      el(g, 34, 70, 16, 18, "rgba(255,244,200,.85)"); g.fillStyle = "#9aa3ae"; g.fillRect(26, 86, 16, 14); st(g, 1, "#6a5a1a"); ln(g, [[29, 80], [34, 64], [39, 80]]); }],
  19: ["#f4d23a", "#5a3a10", (g, W, H) => { bg(g, W, H, "#7ac05a", "#4a9a3a"); for (const [x, y, r] of [[34, 60, -0.3], [30, 92, 0.2], [38, 120, -0.1]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = "#f4d23a"; g.beginPath(); g.moveTo(-22, -4); g.quadraticCurveTo(-8, 16, 22, 2); g.quadraticCurveTo(0, 8, -18, -9); g.closePath(); g.fill(); st(g, 1, "#8a6a10"); g.stroke(); g.fillStyle = "#5a3a10"; g.fillRect(-23, -9, 4, 4); g.restore(); } }],
  20: ["#f6f4ef", "#2a5a9a", (g, W, H) => { bg(g, W, H, "#6aaef0", "#3a7ad0"); g.fillStyle = "#fbfaf6"; g.beginPath(); g.moveTo(0, 90); for (let x = 0; x <= W; x += 6) g.lineTo(x, 84 + Math.sin(x / 5) * 4); g.lineTo(W, H); g.lineTo(0, H); g.fill();
      for (const [x, y, r] of [[20, 70, 4], [34, 60, 5], [50, 72, 3.5], [28, 46, 3]]) ci(g, x, y, r, "#fbfaf6"); g.fillStyle = "#fbfaf6"; for (const [x, y] of [[22, 110], [46, 110]]) { ci(g, x - 5, y - 4, 3.5, "#efe9dc"); ci(g, x - 5, y + 4, 3.5, "#efe9dc"); ci(g, x + 5, y - 4, 3.5, "#efe9dc"); ci(g, x + 5, y + 4, 3.5, "#efe9dc"); g.fillStyle = "#efe9dc"; g.fillRect(x - 5, y - 2.5, 10, 5); } }],
  21: ["#c2306a", "#ffffff", (g, W, H) => { bg(g, W, H, "#d84a80", "#8a1a4a"); st(g, 2.4, "#1a1a1e"); for (const y of [56, 116]) { g.beginPath(); g.arc(34, y, 16, 0, 7); g.stroke(); } st(g, 3.2, "#e8ecf0"); ln(g, [[34, 56], [22, 86], [34, 116], [46, 86], [34, 56]]); ln(g, [[22, 86], [46, 86]]); }],
  22: ["#1a2a4a", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#0a1430", "#3a5a9a"); stars(g, W, 70, 25, 22); g.fillStyle = "#ffb02a"; g.beginPath(); g.moveTo(26, 104); g.quadraticCurveTo(34, 140, 42, 104); g.fill(); g.fillStyle = "#fff2a0"; g.beginPath(); g.moveTo(30, 104); g.quadraticCurveTo(34, 124, 38, 104); g.fill();
      g.fillStyle = lin(g, 24, 0, 44, 0, ["#9aa3ae", "#ffffff", "#7a8490"]); g.beginPath(); g.moveTo(34, 34); g.quadraticCurveTo(46, 54, 44, 104); g.lineTo(24, 104); g.quadraticCurveTo(22, 54, 34, 34); g.fill(); ci(g, 34, 66, 4, "#3a7fd8"); g.fillStyle = "#c81e14"; g.beginPath(); g.moveTo(24, 88); g.lineTo(14, 106); g.lineTo(24, 104); g.fill(); g.beginPath(); g.moveTo(44, 88); g.lineTo(54, 106); g.lineTo(44, 104); g.fill(); }],
  23: ["#5a5a52", "#f4d27a", (g, W, H) => { bg(g, W, H, "#c8a878", "#a88858"); for (let y = 30; y < H; y += 9) for (let x = 5; x < W; x += 9) ci(g, x, y, 1.2, "#6a5030");
      for (const [x, y, r] of [[22, 70, -0.4], [46, 100, 0.5]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = lin(g, -4, 0, 4, 0, ["#7a8490", "#e8ecf0", "#5a6470"]); g.fillRect(-3, -4, 6, 32); g.beginPath(); g.arc(0, -8, 8, 0, 7); g.fill(); g.fillStyle = "#c8a878"; g.fillRect(-3, -18, 6, 9); g.restore(); } }],
  24: ["#c9ced4", "#2a3240", (g, W, H) => { g.fillStyle = lin(g, 0, 0, W, H, ["#5a6470", "#ffffff", "#8a929c", "#f4f6f8", "#4a5260"]); g.fillRect(0, 0, W, H); st(g, 3, "rgba(255,255,255,.7)"); ln(g, [[8, 136], [40, 0]]); st(g, 1.2, "rgba(255,255,255,.6)"); ln(g, [[22, 136], [54, 0]]); }],
  25: ["#6a5a4a", "#f6f4ef", (g, W, H) => { bg(g, W, H, "#9ad0f0", "#b8a888"); g.fillStyle = "#8a7a62"; g.fillRect(0, 60, W, 76); for (let k = 0; k < 9; k++) { const y = 64 + k * k * 1.0 + k * 4, w = 10 + k * 6; g.fillStyle = "#6a4a2a"; g.fillRect(34 - w, y, w * 2, 2 + k * 0.5); }
      st(g, 2.4, "#4a4e56"); ln(g, [[32, 60], [2, 136]]); ln(g, [[36, 60], [66, 136]]); }],
  26: ["#8a4a2a", "#f4e0c8", (g, W, H) => { const R = sR(26); g.fillStyle = "#7a4a30"; g.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${150 + R() * 70},${60 + R() * 40},${20},${0.25 + R() * 0.3})`; g.beginPath(); g.arc(R() * W, R() * H, 2 + R() * 7, 0, 7); g.fill(); }
      for (const [x, y] of [[6, 6], [62, 6], [6, 130], [62, 130], [6, 68], [62, 68]]) { ci(g, x, y, 3, "#5a5a62"); ci(g, x - 1, y - 1, 1.2, "#bfc4cc"); } }],
  27: ["#1a3a9a", "#ffffff", (g, W, H) => { g.fillStyle = "#f6f8fc"; g.fillRect(0, 0, W, H); st(g, 2.2, "#1a3a9a"); for (let y = 20; y < H; y += 34) { g.beginPath(); g.arc(34, y + 14, 12, 0, 7); g.stroke(); for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4; el(g, 34 + Math.cos(an) * 7, y + 14 + Math.sin(an) * 7, 2.6, 1.4, "#2a4ab0", an); } }
      st(g, 1.4, "#2a4ab0"); for (const x of [6, 62]) ln(g, [[x, 0], [x, H]]); }],
  28: ["#8a929c", "#2a3240", (g, W, H) => { bg(g, W, H, "#4a3a2a", "#2a2018"); for (let k = 0; k < 9; k++) { const y = 120 - k * 8; el(g, 34, y + 3, 20, 5, "#6a727c"); el(g, 34, y, 20, 5, lin(g, 14, 0, 54, 0, ["#8a929c", "#f4f6f8", "#9aa3ae"])); }
      el(g, 34, 48, 20, 5, "#e8ecf0"); txt(g, "5", 34, 48, "800 6px system-ui", "#5a6470"); }],
  29: ["#b8602a", "#fff0e0", (g, W, H) => { bg(g, W, H, "#3a2418", "#1e120a"); for (let k = 0; k < 11; k++) { st(g, 4, lin(g, 0, 0, W, 0, ["#8a3a10", "#f4a060", "#b8602a"])); g.beginPath(); g.ellipse(34, 30 + k * 9, 24, 6, 0, 0, Math.PI); g.stroke(); } }],
  30: ["#a8b0ba", "#2a3240", (g, W, H) => { const R = sR(30); g.fillStyle = "#b8c0ca"; g.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { const x = R() * W, y = R() * H; g.fillStyle = `rgba(${R() < 0.5 ? "255,255,255" : "90,100,115"},${0.2 + R() * 0.25})`; g.beginPath(); for (let j = 0; j < 6; j++) g.lineTo(x + Math.cos(j + R()) * (8 + R() * 10), y + Math.sin(j + R()) * (8 + R() * 10)); g.fill(); } }],
  31: ["#c9ced4", "#2a3240", (g, W, H) => { bg(g, W, H, "#e8d6b0", "#b89a70"); el(g, 34, 110, 24, 10, "#7a5a3a"); el(g, 34, 108, 20, 7, "#a87850"); g.fillStyle = lin(g, 0, 0, W, 0, ["#9aa3ae", "#f4f6f8", "#8a929c"]); g.beginPath(); g.ellipse(28, 50, 9, 12, -0.3, 0, 7); g.fill();
      g.beginPath(); g.moveTo(30, 60); g.lineTo(36, 92); g.quadraticCurveTo(36, 102, 30, 104); g.quadraticCurveTo(32, 96, 32, 92); g.lineTo(26, 62); g.fill(); ci(g, 40, 104, 4, "#e8ecf0"); }],
  32: ["#1a1a1a", "#ffffff", (g, W, H) => { flagH(g, W, H, ["#111111", "#dd1f1f", "#f4c20d"]); wave(g, W, H); }],
  33: ["#2a4a2a", "#e8ffd0", (g, W, H) => { bg(g, W, H, "#2a3a2a", "#121a12"); for (const [x, y, s] of [[20, 70, 1], [48, 100, 0.8]]) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#4a9a3a"; g.beginPath(); g.moveTo(-3, -24); g.lineTo(3, -24); g.lineTo(3, -16); g.quadraticCurveTo(14, -12, 14, 0); g.lineTo(14, 20); g.lineTo(-14, 20); g.lineTo(-14, 0); g.quadraticCurveTo(-14, -12, -3, -16); g.closePath(); g.fill();
      ci(g, 0, 4, 6, "#f6f4ef"); g.fillStyle = "#2a2a2a"; g.fillRect(-3.5, 2, 2.4, 2.4); g.fillRect(1.1, 2, 2.4, 2.4); g.fillStyle = "#f6f4ef"; g.fillRect(-4, 11, 8, 2); g.restore(); } }],
  34: ["#4fd8b0", "#0a4a3a", (g, W, H) => { bg(g, W, H, "#5fe0c0", "#2aa888"); const R = sR(34); for (let i = 0; i < 30; i++) { const x = R() * W, y = R() * H, r = 2 + R() * 6; ci(g, x, y, r, "rgba(255,255,255,.55)"); ci(g, x - r * 0.3, y - r * 0.3, r * 0.35, "rgba(255,255,255,.9)"); } }],
  35: ["#7a2a10", "#ffd8c0", (g, W, H) => { bg(g, W, H, "#f0e4d8", "#d8c4b0"); st(g, 1.6, "#5a6a7a"); g.beginPath(); g.moveTo(26, 50); g.lineTo(26, 70); g.lineTo(12, 116); g.lineTo(56, 116); g.lineTo(42, 70); g.lineTo(42, 50); g.stroke();
      g.fillStyle = "#8a2a10"; g.beginPath(); g.moveTo(19, 94); g.lineTo(49, 94); g.lineTo(55, 115); g.lineTo(13, 115); g.fill(); for (let k = 0; k < 4; k++) el(g, 30 + k * 4, 40 - k * 6, 8, 4, "rgba(160,60,20,.35)"); }],
  36: ["#14141e", "#e8f6ff", (g, W, H, t) => { bg(g, W, H, "#0a0a14", "#20203a"); g.fillStyle = "#2a2a34"; g.beginPath(); g.moveTo(26, 30); g.lineTo(42, 30); g.lineTo(66, 136); g.lineTo(2, 136); g.fill();
      for (let k = 0; k < 8; k++) { const y = 36 + k * k * 1.5 + k * 4, d = 8 + k * 4; for (const s of [-1, 1]) { g.save(); g.shadowColor = "#ffffff"; g.shadowBlur = 6; ci(g, 34 + s * d, y, 1 + k * 0.25, (t != null && (k + (t * 8 | 0)) % 8 === 0) ? "#fff" : "#cfe8ff"); g.restore(); } } }],
  // ---- the new ones
  92: ["#1a3a1a", "#d8ffb0", (g, W, H, t) => { const p = t == null ? 0.6 : 0.5 + 0.5 * Math.sin(t * 6); bg(g, W, H, "#0e1a0e", "#1e2e1e"); const gw = g.createRadialGradient(34, 80, 3, 34, 80, 50); gw.addColorStop(0, `rgba(150,255,90,${0.45 + p * 0.4})`); gw.addColorStop(1, "rgba(80,255,60,0)"); g.fillStyle = gw; g.fillRect(0, 0, W, H);
      for (const x of [18, 34, 50]) { g.save(); g.shadowColor = "#9aff5a"; g.shadowBlur = 8 + p * 10; rr(g, x - 5, 46, 10, 70, 5); g.fillStyle = lin(g, x - 5, 0, x + 5, 0, ["#5ad83a", "#d8ffb0", "#3aa82a"]); g.fill(); g.restore(); }
      g.fillStyle = "#f4d23a"; g.beginPath(); g.arc(34, 128, 6, 0, 7); g.fill(); g.fillStyle = "#111"; for (let a = 0; a < 3; a++) { g.beginPath(); g.moveTo(34, 128); g.arc(34, 128, 5.4, a * 2.094 - 0.5, a * 2.094 + 0.5); g.fill(); } ci(g, 34, 128, 1.5, "#f4d23a"); ci(g, 34, 128, 0.9, "#111"); }],
  95: ["#b22234", "#ffffff", (g, W, H) => { for (let k = 0; k < 13; k++) { g.fillStyle = k % 2 ? "#ffffff" : "#b22234"; g.fillRect(0, k * H / 13, W, H / 13 + 1); } g.fillStyle = "#3c3b6e"; g.fillRect(0, 0, W, 58); const R = sR(95);
      for (let y = 8; y < 56; y += 8) for (let x = (y / 8 % 2) ? 8 : 4; x < W; x += 8) if (!(x > 16 && x < 52 && y < 28)) { g.fillStyle = "#ffffff"; g.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? 1 : 2.4; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } wave(g, W, H); }],
  87: ["#0055a4", "#ffffff", (g, W, H) => { flagV(g, W, H, ["#0055a4", "#ffffff", "#ef4135"]); wave(g, W, H); }],
  84: ["#dc143c", "#ffffff", (g, W, H) => { flagH(g, W, H, ["#ffffff", "#dc143c"]); wave(g, W, H); }],
  113: ["#ffffff", "#bc002d", (g, W, H) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H); ci(g, 34, 84, 19, "#bc002d"); wave(g, W, H); }],
  79: ["#d9a520", "#5a3a00", (g, W, H) => { bg(g, W, H, "#3a2a10", "#1a1206"); for (const [x, y] of [[8, 104], [36, 104], [22, 84], [8, 64], [36, 64]]) { g.fillStyle = lin(g, x, y, x + 24, y + 18, ["#fff4b0", "#e8b830", "#8a6410"]); g.beginPath(); g.moveTo(x + 3, y); g.lineTo(x + 21, y); g.lineTo(x + 24, y + 18); g.lineTo(x, y + 18); g.fill(); st(g, 0.8, "#6a4a08"); g.stroke(); txt(g, "999", x + 12, y + 10, "700 5px system-ui", "#8a6410"); } }],
  47: ["#c9ced4", "#2a3240", (g, W, H) => { bg(g, W, H, "#2a2a32", "#14141a"); for (const [x, k] of [[18, 0], [34, 1], [50, 2]]) { g.fillStyle = lin(g, x - 4, 0, x + 4, 0, ["#8a929c", "#ffffff", "#9aa3ae"]); g.fillRect(x - 2, 66, 4, 62);
      if (k === 0) { for (const d of [-4, -1.3, 1.3, 4]) g.fillRect(x + d - 0.7, 40, 1.4, 22); g.fillRect(x - 5, 60, 10, 6); } else if (k === 1) { g.beginPath(); g.ellipse(x, 52, 6, 13, 0, 0, 7); g.fill(); } else { g.beginPath(); g.moveTo(x - 3, 66); g.lineTo(x - 3, 34); g.quadraticCurveTo(x + 6, 40, x + 3, 66); g.fill(); } } }],
  80: ["#9aa3ae", "#1a2230", (g, W, H, t) => { bg(g, W, H, "#e8e4dc", "#c8c2b8"); const u = t == null ? 0 : t; g.fillStyle = lin(g, 0, 0, W, 0, ["#6a727c", "#f4f6f8", "#9aa3ae", "#ffffff", "#7a8490"]);
      for (let k = 0; k < 6; k++) { const y = ((k * 26 + u * 40) % 150) - 10, x = 34 + Math.sin(k * 2.1 + u * 2) * 14, r = 4 + (k % 3) * 2.2; g.beginPath(); g.ellipse(x, y, r, r * 0.9, 0, 0, 7); g.fill(); ci(g, x - r * 0.4, y - r * 0.4, r * 0.3, "rgba(255,255,255,.9)"); }
      g.beginPath(); g.moveTo(0, 124); for (let x = 0; x <= W; x += 4) g.lineTo(x, 120 + Math.sin(x / 8 + u * 5) * 2.5); g.lineTo(W, H); g.lineTo(0, H); g.fill(); }],
  78: ["#e4e6ea", "#2a3240", (g, W, H) => { bg(g, W, H, "#2a2a32", "#121218"); const cx = 34, cy = 84; g.fillStyle = g.createConicGradient ? (() => { const c = g.createConicGradient(0, cx, cy); ["#9aa3ae", "#ffffff", "#8a929c", "#f4f6f8", "#9aa3ae"].forEach((s, i) => c.addColorStop(i / 4, s)); return c; })() : "#e4e6ea";
      g.beginPath(); g.arc(cx, cy, 30, 0, 7); g.fill(); st(g, 0.5, "rgba(60,70,80,.4)"); for (let r = 12; r < 30; r += 2.2) { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); } ci(g, cx, cy, 9, "#d8dce2"); ci(g, cx, cy, 1.6, "#121218"); }],
  77: ["#141428", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#05051a", "#1a1a3a"); stars(g, W, H, 50, 77); g.save(); g.translate(30, 92); g.rotate(-0.6); g.fillStyle = lin(g, 0, -40, 0, 0, ["rgba(255,180,90,0)", "rgba(255,200,120,.8)"]); g.beginPath(); g.moveTo(-6, 0); g.lineTo(0, -48); g.lineTo(6, 0); g.fill(); g.restore();
      g.fillStyle = "#6a625a"; g.beginPath(); for (let j = 0; j < 9; j++) { const a = j / 9 * 7; g.lineTo(30 + Math.cos(a) * (9 + (j % 3)), 92 + Math.sin(a) * (8 + (j % 2) * 2)); } g.fill(); ci(g, 27, 89, 2, "#4a443e"); ci(g, 33, 95, 1.5, "#4a443e"); }],
  74: ["#2a2418", "#ffe8a0", (g, W, H) => { bg(g, W, H, "#1e1a12", "#0a0806"); const gw = g.createRadialGradient(34, 70, 2, 34, 70, 36); gw.addColorStop(0, "rgba(255,210,120,.7)"); gw.addColorStop(1, "rgba(255,190,80,0)"); g.fillStyle = gw; g.fillRect(0, 20, W, 110);
      el(g, 34, 70, 17, 20, "rgba(255,250,230,.35)"); st(g, 0.8, "#c8a060"); ln(g, [[28, 92], [28, 72]]); ln(g, [[40, 92], [40, 72]]); g.save(); g.shadowColor = "#ffcc55"; g.shadowBlur = 10; st(g, 1.4, "#fff2b0"); g.beginPath(); for (let x = 28; x <= 40; x += 1) g.lineTo(x, 70 + (x % 2 ? -2 : 2)); g.stroke(); g.restore(); g.fillStyle = "#9aa3ae"; g.fillRect(26, 90, 16, 14); }],
  88: ["#1a2018", "#c8ffb0", (g, W, H, t) => { bg(g, W, H, "#1a1a1e", "#0a0a0e"); const p = t == null ? 0.7 : 0.55 + 0.45 * Math.sin(t * 5); ci(g, 34, 84, 26, "#2a2a22"); st(g, 2, "#8a7a5a"); g.beginPath(); g.arc(34, 84, 26, 0, 7); g.stroke();
      g.save(); g.shadowColor = "#b8ff9a"; g.shadowBlur = 6 + p * 8; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 - Math.PI / 2; ci(g, 34 + Math.cos(a) * 20, 84 + Math.sin(a) * 20, 2, `rgba(200,255,170,${0.5 + p * 0.5})`); } st(g, 2, `rgba(200,255,170,${0.5 + p * 0.5})`); ln(g, [[34, 84], [34, 70]]); ln(g, [[34, 84], [44, 88]]); g.restore(); }],
  53: ["#5a2a6a", "#f0d8ff", (g, W, H) => { bg(g, W, H, "#e8dcd0", "#c8b8a8"); const R = sR(53); for (let i = 0; i < 8; i++) el(g, 20 + R() * 30, 30 + R() * 40, 12, 7, "rgba(140,60,180,.28)");
      g.fillStyle = "#5a3a1a"; rr(g, 22, 76, 24, 46, 5); g.fill(); g.fillStyle = "#8a4a10"; g.fillRect(24, 96, 20, 24); g.fillStyle = "#f6f4ef"; g.fillRect(25, 86, 18, 10); txt(g, "JOD", 34, 91, "800 6px system-ui", "#5a2a6a"); g.fillStyle = "#3a2410"; g.fillRect(28, 66, 12, 10); }],
  50: ["#9aa3ae", "#2a3240", (g, W, H) => { bg(g, W, H, "#c8e0a8", "#8ab070"); g.save(); g.translate(34, 0); const M = lin(g, -10, 0, 10, 0, ["#7a8490", "#e8ecf0", "#8a929c"]);
      g.fillStyle = M; g.fillRect(-6, 66, 5, 40); g.fillRect(1, 66, 5, 40); g.fillStyle = "#2a4a9a"; g.fillRect(-8, 42, 16, 26); g.fillStyle = M; ci(g, 0, 34, 7, "#e8ecf0"); g.fillStyle = "#c81e14"; g.fillRect(-7, 18, 14, 12); g.fillStyle = "#e8ecf0"; g.fillRect(-9, 28, 18, 2); st(g, 1.6, "#5a5a62"); ln(g, [[10, 30], [10, 104]]); g.fillStyle = "#5a5a62"; g.fillRect(-9, 104, 18, 4); g.restore(); }],
  82: ["#5a5e66", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#e8e2d4", "#c8c0b0"); g.fillStyle = lin(g, 10, 0, 58, 0, ["#3a3e46", "#8a929c", "#4a4e56"]); g.beginPath(); g.moveTo(18, 70); g.lineTo(50, 70); g.lineTo(58, 118); g.lineTo(10, 118); g.closePath(); g.fill();
      st(g, 4, "#4a4e56"); g.beginPath(); g.arc(34, 66, 9, Math.PI, 0); g.stroke(); txt(g, "1 t", 34, 100, "900 15px system-ui", "#e8ecf0"); }],
  98: ["#ff8a3a", "#3a1a0a", (g, W, H) => { bg(g, W, H, "#ff7a3a", "#ffd27a"); ci(g, 34, 100, 18, "#fff0a0"); g.fillStyle = "#3a5aa8"; g.fillRect(0, 110, W, 26); st(g, 1, "rgba(255,255,255,.5)"); for (let y = 114; y < H; y += 6) ln(g, [[6, y], [62, y]]);
      for (const [x, h] of [[14, 70], [54, 56]]) { st(g, 2.6, "#2a1a10"); g.beginPath(); g.moveTo(x, 112); g.quadraticCurveTo(x + 4, 112 - h / 2, x + 2, 112 - h); g.stroke(); g.fillStyle = "#2a1a10"; for (let a = 0; a < 6; a++) { const an = -Math.PI + a * Math.PI / 5; g.beginPath(); g.ellipse(x + 2 + Math.cos(an) * 8, 112 - h + Math.sin(an) * 4 + 2, 9, 2.2, an, 0, 7); g.fill(); } } }],
  // ---- (LAB 13. 12. večer, Karel: „dopracuj zbytek ve stejném stylu“) the rest of the table
  37: ["#1a1a3a", "#d8c8ff", (g, W, H) => { bg(g, W, H, "#0a1030", "#1e2a5a"); stars(g, W, H, 30, 37); ci(g, 34, 84, 26, "#20204a"); st(g, 1.2, "#8a7ae8"); for (let r = 8; r <= 24; r += 8) { g.beginPath(); g.arc(34, 84, r, 0, 7); g.stroke(); }
      st(g, 1.6, "#d8c8ff"); ln(g, [[34, 84], [34, 64]]); ln(g, [[34, 84], [48, 92]]); ci(g, 34, 84, 2.4, "#ffffff"); ci(g, 14, 44, 4, "#9aa3ae"); g.fillStyle = "#3a7fd8"; g.fillRect(4, 42, 7, 4); g.fillRect(17, 42, 7, 4); }],
  38: ["#2a0a14", "#ffd0d8", (g, W, H) => { bg(g, W, H, "#0e0612", "#2a0a1e"); for (const [x, y, r] of [[24, 60, 18], [48, 100, 14]]) for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2; st(g, 1.6, a % 2 ? "#ff3a4a" : "#ffb0b8"); ln(g, [[x + Math.cos(an) * r * 0.3, y + Math.sin(an) * r * 0.3], [x + Math.cos(an) * r, y + Math.sin(an) * r]]); ci(g, x + Math.cos(an) * r, y + Math.sin(an) * r, 1.4, "#fff0f0"); } }],
  39: ["#f4f6f8", "#2a3240", (g, W, H) => { bg(g, W, H, "#2a2a34", "#0e0e14"); const gw = g.createRadialGradient(34, 66, 2, 34, 66, 34); gw.addColorStop(0, "rgba(255,255,255,.9)"); gw.addColorStop(1, "rgba(200,220,255,0)"); g.fillStyle = gw; g.fillRect(0, 30, W, 80);
      el(g, 34, 66, 12, 13, "#fffdf4"); g.fillStyle = "#c9ced4"; g.fillRect(26, 78, 16, 18); st(g, 2, "#9aa3ae"); ln(g, [[29, 96], [29, 118]]); ln(g, [[39, 96], [39, 118]]); }],
  40: ["#e8f4ff", "#2a4a7a", (g, W, H) => { bg(g, W, H, "#1a2a4a", "#3a5a8a"); st(g, 4, "#d9b030"); g.beginPath(); g.ellipse(34, 106, 15, 6, 0, 0, 7); g.stroke();
      g.fillStyle = lin(g, 20, 60, 48, 96, ["#ffffff", "#bfe8ff", "#f4fbff", "#7ac0e8"]); g.beginPath(); g.moveTo(20, 80); g.lineTo(26, 70); g.lineTo(42, 70); g.lineTo(48, 80); g.lineTo(34, 100); g.closePath(); g.fill(); st(g, 0.8, "#4a7aa8"); g.stroke(); ln(g, [[20, 80], [48, 80]]);
      for (const [x, y] of [[14, 52], [54, 58], [50, 40]]) { st(g, 1, "#ffffff"); ln(g, [[x - 4, y], [x + 4, y]]); ln(g, [[x, y - 4], [x, y + 4]]); } }],
  41: ["#e8ecf0", "#2a3a5a", (g, W, H) => { bg(g, W, H, "#dfe6ec", "#b8c4ce"); g.fillStyle = "#f6f8fa"; rr(g, 6, 48, 56, 62, 26); g.fill(); st(g, 1.4, "#8a96a4"); g.stroke(); ci(g, 34, 79, 15, "#1e2a3a"); ci(g, 34, 79, 11, "#2a3a52");
      g.fillStyle = "#e8ecf0"; g.fillRect(4, 76, 60, 7); g.fillStyle = "#3a8fe0"; g.fillRect(4, 76, 60, 2); }],
  42: ["#6a727c", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#3a3e46", "#1e2026"); const gear = (x, y, r, n, c) => { g.fillStyle = c; g.beginPath(); for (let k = 0; k < n * 2; k++) { const a = k / (n * 2) * Math.PI * 2, q = k % 2 ? r : r * 0.78; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); ci(g, x, y, r * 0.3, "#2a2e36"); };
      gear(28, 64, 18, 10, lin(g, 10, 46, 46, 82, ["#e8ecf0", "#8a929c"])); gear(46, 100, 13, 8, lin(g, 33, 87, 59, 113, ["#c9ced4", "#6a727c"])); }],
  43: ["#1a2a3a", "#a8ffd8", (g, W, H) => { bg(g, W, H, "#0a141e", "#1a2a3a"); g.save(); g.shadowColor = "#5affc0"; g.shadowBlur = 8; st(g, 3, "rgba(150,255,210,.85)");
      ci(g, 34, 42, 7, "rgba(150,255,210,.85)"); ln(g, [[34, 50], [34, 96]]); ln(g, [[34, 58], [18, 80]]); ln(g, [[34, 58], [50, 80]]); ln(g, [[34, 96], [24, 128]]); ln(g, [[34, 96], [44, 128]]); for (let k = 0; k < 4; k++) ln(g, [[26, 62 + k * 7], [42, 62 + k * 7]]); g.restore(); }],
  44: ["#2a2e36", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#3a3e46", "#22252c"); ci(g, 34, 80, 26, "#1a1c22"); g.fillStyle = g.createConicGradient ? (() => { const c = g.createConicGradient(0, 34, 80); ["#8a929c", "#f4f6f8", "#6a727c", "#e8ecf0", "#8a929c"].forEach((s, i) => c.addColorStop(i / 4, s)); return c; })() : "#c9ced4";
      g.beginPath(); g.arc(34, 80, 23, 0, 7); g.fill(); ci(g, 34, 80, 5, "#3a3e46"); st(g, 3, "#9aa3ae"); ln(g, [[58, 120], [44, 88]]); ci(g, 58, 120, 4, "#6a727c"); }],
  45: ["#c9ced4", "#2a3240", (g, W, H) => { bg(g, W, H, "#7a7e86", "#4a4e56"); rr(g, 8, 44, 52, 74, 8); g.fillStyle = "#e8e2d4"; g.fill(); g.fillStyle = "#c8bea8"; for (let y = 48; y < 116; y += 6) for (let x = 12 + (y / 6 % 2) * 3; x < 58; x += 6) g.fillRect(x, y, 4, 4); st(g, 2, "#9aa3ae"); rr(g, 8, 44, 52, 74, 8); g.stroke(); }],
  46: ["#e8ecf0", "#3a4250", (g, W, H) => { bg(g, W, H, "#2a2430", "#141018"); g.save(); g.shadowColor = "#ffffff"; g.shadowBlur = 6; st(g, 6, lin(g, 14, 0, 54, 0, ["#9aa3ae", "#ffffff", "#c9ced4"])); g.beginPath(); g.ellipse(34, 96, 18, 8, 0, 0, 7); g.stroke(); g.restore();
      g.fillStyle = lin(g, 26, 62, 42, 84, ["#ffffff", "#cfe8ff", "#7ab0e0"]); g.beginPath(); g.moveTo(26, 76); g.lineTo(30, 68); g.lineTo(38, 68); g.lineTo(42, 76); g.lineTo(34, 88); g.closePath(); g.fill(); }],
  48: ["#f4c80d", "#3a2a00", (g, W, H) => { bg(g, W, H, "#f6f0e2", "#e0d6c0"); for (const [x, y, c, r] of [[20, 60, "#f4c80d", -0.3], [46, 72, "#ff7a14", 0.4], [26, 104, "#e8301e", 0.1]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = "#c9ced4"; g.fillRect(-6, -14, 12, 22); g.fillStyle = c; g.fillRect(-6, -6, 12, 9); g.fillStyle = "#3a3a3a"; g.fillRect(-3, -19, 6, 5); g.restore(); }
      el(g, 48, 116, 10, 5, "#f4c80d"); }],
  49: ["#2a2a2e", "#bfe8ff", (g, W, H) => { bg(g, W, H, "#e8e4dc", "#c8c2b8"); rr(g, 12, 38, 44, 92, 7); g.fillStyle = "#1a1a1e"; g.fill(); rr(g, 15, 44, 38, 78, 3); g.fillStyle = lin(g, 0, 44, 0, 122, ["#5ab0f0", "#a8e0ff"]); g.fill();
      for (let k = 0; k < 3; k++) { st(g, 1.2, `rgba(255,255,255,${0.8 - k * 0.25})`); g.beginPath(); g.arc(34, 88, 5 + k * 5, 0, 7); g.stroke(); } ci(g, 34, 88, 3, "#ffffff"); }],
  51: ["#2a2a2e", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#e8d8b8", "#c8b088"); g.fillStyle = "#fbf6ec"; g.beginPath(); g.moveTo(6, 82); g.quadraticCurveTo(34, 54, 62, 82); g.quadraticCurveTo(34, 106, 6, 82); g.fill(); st(g, 3, "#1a1a1e"); g.beginPath(); g.moveTo(4, 82); g.quadraticCurveTo(34, 52, 64, 78); g.lineTo(66, 72); g.stroke();
      ci(g, 34, 82, 11, "#3a7a5a"); ci(g, 34, 82, 5, "#111"); ci(g, 31, 79, 2, "#fff"); }],
  52: ["#1a2a5a", "#e8f0ff", (g, W, H) => { bg(g, W, H, "#7ac0f0", "#d8eefa"); ci(g, 54, 42, 8, "#ffe27a"); g.save(); g.translate(34, 92); g.transform(1, 0, -0.35, 1, 0, 0); g.fillStyle = "#1a2a5a"; g.fillRect(-20, -26, 44, 50); st(g, 1, "#8ab0e8");
      for (let k = 1; k < 4; k++) ln(g, [[-20 + k * 11, -26], [-20 + k * 11, 24]]); for (let k = 1; k < 5; k++) ln(g, [[-20, -26 + k * 10], [24, -26 + k * 10]]); g.restore(); st(g, 2, "#6a727c"); ln(g, [[30, 116], [30, 130]]); }],
  54: ["#0a1a3a", "#d0f0ff", (g, W, H) => { bg(g, W, H, "#020414", "#0a1430"); stars(g, W, H, 40, 54); g.fillStyle = "#c9ced4"; rr(g, 22, 34, 24, 34, 4); g.fill(); g.fillStyle = "#3a7fd8"; g.fillRect(4, 44, 16, 10); g.fillRect(48, 44, 16, 10);
      g.save(); g.shadowColor = "#5ad8ff"; g.shadowBlur = 14; g.fillStyle = lin(g, 0, 68, 0, 130, ["rgba(140,220,255,.95)", "rgba(80,140,255,0)"]); g.beginPath(); g.moveTo(26, 68); g.lineTo(42, 68); g.lineTo(50, 130); g.lineTo(18, 130); g.fill(); g.restore(); }],
  55: ["#f4d27a", "#3a2a00", (g, W, H) => { bg(g, W, H, "#2a2018", "#120e0a"); ci(g, 34, 82, 26, "#d9a520"); ci(g, 34, 82, 22, "#fbf6ec"); st(g, 1, "#3a2a10"); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; ln(g, [[34 + Math.cos(a) * 18, 82 + Math.sin(a) * 18], [34 + Math.cos(a) * 21, 82 + Math.sin(a) * 21]]); }
      st(g, 2, "#1a1a1e"); ln(g, [[34, 82], [34, 66]]); ln(g, [[34, 82], [44, 86]]); st(g, 0.8, "#c81e14"); ln(g, [[34, 82], [24, 98]]); txt(g, "0,000 000 001 s", 34, 120, "700 5px system-ui", "#f4d27a"); }],
  56: ["#0a2a14", "#c8ffd0", (g, W, H) => { bg(g, W, H, "#020a06", "#0a1e12"); for (const [x, y, r] of [[30, 66, 20], [50, 108, 12]]) for (let a = 0; a < 18; a++) { const an = a / 18 * Math.PI * 2; st(g, 1.4, a % 2 ? "#3aff6a" : "#c8ffd0"); ln(g, [[x + Math.cos(an) * r * 0.25, y + Math.sin(an) * r * 0.25], [x + Math.cos(an) * r, y + Math.sin(an) * r]]); } }],
  57: ["#1a1a1e", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#e8e4dc", "#b8b2a8"); ci(g, 34, 84, 26, "#1a1a1e"); ci(g, 34, 84, 21, "#3a3e46"); const gw = g.createRadialGradient(28, 78, 1, 34, 84, 18); gw.addColorStop(0, "#9ad8ff"); gw.addColorStop(0.5, "#3a2a7a"); gw.addColorStop(1, "#0a0a1a"); g.fillStyle = gw; g.beginPath(); g.arc(34, 84, 17, 0, 7); g.fill();
      el(g, 28, 77, 5, 3, "rgba(255,255,255,.7)", -0.6); }],
  58: ["#3a3a42", "#ffe8a0", (g, W, H) => { bg(g, W, H, "#1a1a1e", "#0a0a0e"); g.fillStyle = lin(g, 20, 0, 48, 0, ["#8a929c", "#e8ecf0", "#6a727c"]); rr(g, 20, 80, 28, 46, 4); g.fill(); g.fillStyle = "#3a3e46"; g.fillRect(22, 70, 24, 10); ci(g, 44, 68, 5, "#5a5e66");
      for (let k = 0; k < 20; k++) { const a = -Math.PI / 2 + (k / 19 - 0.5) * 1.8, l = 10 + (k * 37 % 17); st(g, 1, k % 3 ? "#ffd23a" : "#ffffff"); ln(g, [[34, 66], [34 + Math.cos(a) * l, 66 + Math.sin(a) * l]]); } }],
  59: ["#3a2a1a", "#ffe8a0", (g, W, H) => { bg(g, W, H, "#ff8a2a", "#ffd27a"); for (let k = 0; k < 14; k++) { st(g, 1, "#fff6a0"); ln(g, [[34, 120], [34 + (k - 7) * 6, 132]]); }
      g.fillStyle = "#2a2a2e"; rr(g, 6, 62, 56, 24, 8); g.fill(); for (const x of [20, 48]) { ci(g, x, 74, 10, "#3a2a4a"); ci(g, x, 74, 8, lin(g, x - 8, 66, x + 8, 82, ["#7a5ac8", "#2a1a4a"])); el(g, x - 3, 71, 3, 2, "rgba(255,255,255,.5)"); } st(g, 3, "#2a2a2e"); ln(g, [[30, 74], [38, 74]]); }],
  60: ["#6a727c", "#f6f4ef", (g, W, H) => { bg(g, W, H, "#2a2e36", "#141820"); for (const [x, y] of [[20, 70], [48, 70]]) { g.fillStyle = lin(g, x - 10, 0, x + 10, 0, ["#8a929c", "#f4f6f8", "#7a8490"]); g.fillRect(x - 10, y - 16, 20, 32); g.fillStyle = x < 34 ? "#c81e14" : "#2a5ad8"; g.fillRect(x - 10, y + 6, 20, 10); }
      st(g, 1, "rgba(150,200,255,.55)"); for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(34, 96, 8 + k * 6, 6 + k * 5, 0, 0, Math.PI); g.stroke(); } }],
  61: ["#1a2a1a", "#c8ffb0", (g, W, H, t) => { bg(g, W, H, "#0a0e0a", "#1a221a"); ci(g, 34, 84, 26, "#3a3a32"); ci(g, 34, 84, 23, "#141814"); const p = t == null ? 0.7 : 0.55 + 0.45 * Math.sin(t * 4);
      g.save(); g.shadowColor = "#b8ff9a"; g.shadowBlur = 6 + p * 6; g.fillStyle = `rgba(190,255,160,${0.55 + p * 0.45})`; for (const [x, y] of [[34, 65], [53, 84], [34, 103], [15, 84]]) g.fillRect(x - 2.5, y - 2.5, 5, 5); st(g, 2.4, g.fillStyle); ln(g, [[34, 84], [34, 70]]); ln(g, [[34, 84], [46, 80]]); g.restore(); }],
  62: ["#e8301e", "#ffffff", (g, W, H) => { bg(g, W, H, "#2a1a1a", "#120a0a"); g.fillStyle = "#e8301e"; rr(g, 14, 32, 40, 100, 16); g.fill(); for (const y of [56, 84, 112]) { g.fillStyle = "#1a1a1e"; rr(g, 18, y - 9, 32, 18, 3); g.fill(); for (let k = 0; k < 6; k++) ci(g, 22 + k * 4.8, y, 1.6, "#c9ced4"); } }],
  63: ["#c8e0f0", "#5a1a1a", (g, W, H) => { bg(g, W, H, "#1a0a2a", "#0a0414"); g.save(); g.translate(34, 86); g.rotate(-0.25); g.fillStyle = "#c8e0d8"; g.fillRect(-24, -18, 48, 36); st(g, 0.8, "#6a8a7a"); g.strokeRect(-21, -15, 42, 30);
      g.save(); g.shadowColor = "#ff3a3a"; g.shadowBlur = 8; st(g, 1.4, "#ff5a4a"); for (let k = 0; k < 7; k++) ln(g, [[-18 + k * 6, -10], [-15 + k * 6, 10]]); g.restore(); g.restore(); const gw = g.createRadialGradient(34, 40, 1, 34, 40, 20); gw.addColorStop(0, "rgba(180,90,255,.9)"); gw.addColorStop(1, "rgba(120,40,220,0)"); g.fillStyle = gw; g.fillRect(0, 30, W, 30); }],
  64: ["#1a1a2a", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#0a0a12", "#1a1a26"); el(g, 34, 84, 24, 28, "#4a4e5a"); el(g, 34, 84, 20, 24, "#8a8e9a"); st(g, 1.4, "#c9ced4"); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(34, 62); g.bezierCurveTo(34 + s * 14, 70, 34 + s * 6, 86, 34 + s * 16, 96); g.stroke(); g.beginPath(); g.moveTo(34, 80); g.quadraticCurveTo(34 + s * 10, 88, 34 + s * 6, 104); g.stroke(); }
      ln(g, [[34, 60], [34, 108]]); ci(g, 44, 76, 4, "rgba(255,255,255,.9)"); }],
  65: ["#0a2a0a", "#a8ff9a", (g, W, H) => { bg(g, W, H, "#c8c2b4", "#a8a294"); rr(g, 8, 44, 52, 50, 6); g.fillStyle = "#3a3a32"; g.fill(); rr(g, 13, 49, 42, 38, 8); g.fillStyle = "#0a2a0a"; g.fill();
      g.save(); g.shadowColor = "#5aff5a"; g.shadowBlur = 6; st(g, 1.4, "#7aff6a"); g.beginPath(); for (let x = 15; x <= 53; x += 2) g.lineTo(x, 68 + Math.sin(x / 3) * 8 * Math.cos(x / 11)); g.stroke(); g.restore(); g.fillStyle = "#3a3a32"; g.fillRect(24, 94, 20, 8); g.fillRect(16, 102, 36, 4); }],
  66: ["#2a7ad8", "#ffffff", (g, W, H) => { bg(g, W, H, "#e8f4ff", "#b8d8f0"); g.fillStyle = "#2a7ad8"; g.beginPath(); g.moveTo(6, 104); g.lineTo(8, 90); g.quadraticCurveTo(16, 76, 30, 76); g.lineTo(44, 76); g.quadraticCurveTo(56, 82, 62, 94); g.lineTo(62, 104); g.closePath(); g.fill();
      g.fillStyle = "#bfe8ff"; g.fillRect(22, 80, 10, 9); g.fillRect(35, 80, 10, 9); ci(g, 18, 106, 7, "#1a1a1e"); ci(g, 50, 106, 7, "#1a1a1e"); ci(g, 18, 106, 3, "#c9ced4"); ci(g, 50, 106, 3, "#c9ced4"); txt(g, "⚡", 34, 58, "900 18px system-ui", "#2a7ad8"); }],
  67: ["#2a1a3a", "#ffd0ff", (g, W, H) => { bg(g, W, H, "#120a1e", "#2a1a3a"); g.fillStyle = lin(g, 0, 0, W, 0, ["#5a5e66", "#c9ced4", "#5a5e66"]); g.fillRect(8, 40, 52, 24); g.save(); g.shadowColor = "#ff5aff"; g.shadowBlur = 12; st(g, 3, "#ff8aff"); ln(g, [[34, 64], [34, 124]]); st(g, 1, "#ffffff"); ln(g, [[34, 64], [34, 124]]); g.restore();
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; st(g, 1, "#ffb0ff"); ln(g, [[34, 124], [34 + Math.cos(a) * 7, 124 + Math.sin(a) * 7]]); } }],
  68: ["#ff9ad0", "#4a0a2a", (g, W, H) => { bg(g, W, H, "#1a0a14", "#0a0408"); for (let k = 0; k < 9; k++) { const x0 = 14 + k * 5; g.save(); g.shadowColor = "#ff5ab0"; g.shadowBlur = 6; st(g, 1.2, k % 2 ? "#ff9ad0" : "#ffd0e8"); g.beginPath(); g.moveTo(34, 130); g.quadraticCurveTo(34, 90, x0, 44); g.stroke(); ci(g, x0, 44, 2, "#ffffff"); g.restore(); }
      g.fillStyle = "#3a3a42"; g.fillRect(28, 118, 12, 18); }],
  69: ["#1a2a3a", "#e8f6ff", (g, W, H) => { bg(g, W, H, "#0a1a2a", "#1a2e44"); g.fillStyle = "rgba(220,240,255,.85)"; const B = (x, y, w, h) => { rr(g, x, y, w, h, w / 2); g.fill(); };
      B(24, 96, 20, 30); for (const [x, l] of [[24, 30], [30, 36], [36, 34], [42, 28]]) B(x - 2.5, 96 - l, 5, l); B(44, 92, 5, 18); g.fillStyle = "#0a1a2a"; for (const [x, l] of [[24, 30], [30, 36], [36, 34], [42, 28]]) g.fillRect(x - 0.6, 96 - l + 6, 1.2, l - 8); }],
  70: ["#3a3a42", "#ffe0a0", (g, W, H) => { bg(g, W, H, "#1a1a1e", "#0a0a0e"); g.fillStyle = lin(g, 0, 100, 0, 136, ["#8a929c", "#4a4e56"]); g.fillRect(0, 104, W, 32); g.save(); g.shadowColor = "#5ab0ff"; g.shadowBlur = 10; st(g, 2, "#9ad8ff"); ln(g, [[34, 30], [34, 104]]); g.restore();
      for (let k = 0; k < 18; k++) { const a = -Math.PI / 2 + (k / 17 - 0.5) * 2.6, l = 6 + (k * 29 % 16); st(g, 1, k % 2 ? "#ffd23a" : "#ff8a2a"); ln(g, [[34, 104], [34 + Math.cos(a) * l, 104 + Math.sin(a) * l]]); } }],
  71: ["#e8ecf0", "#2a3a5a", (g, W, H) => { bg(g, W, H, "#dfe6ec", "#b8c4ce"); st(g, 9, "#f6f8fa"); g.beginPath(); g.arc(34, 80, 22, 0, 7); g.stroke(); st(g, 1, "#8a96a4"); g.beginPath(); g.arc(34, 80, 26.5, 0, 7); g.stroke(); g.beginPath(); g.arc(34, 80, 17.5, 0, 7); g.stroke();
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; ci(g, 34 + Math.cos(a) * 22, 80 + Math.sin(a) * 22, 1.6, "#3a8fe0"); } g.fillStyle = "#c9ced4"; g.fillRect(4, 108, 60, 6); }],
  72: ["#0a2a5a", "#c8f0ff", (g, W, H) => { bg(g, W, H, "#0a3a8a", "#041a4a"); const gw = g.createRadialGradient(34, 110, 2, 34, 110, 50); gw.addColorStop(0, "rgba(120,200,255,.9)"); gw.addColorStop(1, "rgba(40,120,255,0)"); g.fillStyle = gw; g.fillRect(0, 40, W, 96);
      for (const x of [14, 26, 38, 50]) { g.fillStyle = lin(g, x - 3, 0, x + 3, 0, ["#5a6470", "#c9ced4", "#4a5260"]); g.fillRect(x - 3, 34, 6, 64 + (x % 3) * 4); } }],
  73: ["#d9a520", "#3a2a00", (g, W, H) => { bg(g, W, H, "#1e6a32", "#124a22"); st(g, 1.2, "#c9a24a"); for (let k = 0; k < 8; k++) ln(g, [[0, 36 + k * 13], [W, 36 + k * 13]]);
      for (const [x, y] of [[20, 54], [46, 80], [22, 108]]) { g.fillStyle = "#e8b820"; rr(g, x - 9, y - 6, 18, 12, 2); g.fill(); g.fillStyle = "#8a6410"; g.fillRect(x - 9, y - 6, 4, 12); g.fillStyle = "#c9ced4"; g.fillRect(x - 12, y - 2, 3, 4); g.fillRect(x + 9, y - 2, 3, 4); } }],
  75: ["#6a727c", "#ffd8a0", (g, W, H) => { bg(g, W, H, "#c8d8e8", "#9ab0c8"); ci(g, 34, 84, 27, "#5a6470"); ci(g, 34, 84, 24, "#1a1c22"); for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2; g.fillStyle = lin(g, 34, 84, 34 + Math.cos(a) * 22, 84 + Math.sin(a) * 22, ["#e8ecf0", "#8a929c"]);
        g.beginPath(); g.moveTo(34, 84); g.lineTo(34 + Math.cos(a) * 22, 84 + Math.sin(a) * 22); g.lineTo(34 + Math.cos(a + 0.22) * 22, 84 + Math.sin(a + 0.22) * 22); g.fill(); } ci(g, 34, 84, 6, "#c9ced4"); ci(g, 34, 84, 2.4, "#5a6470"); }],
  76: ["#2a3a6a", "#e8ecf0", (g, W, H) => { bg(g, W, H, "#f4f0e6", "#e0d8c4"); st(g, 0.8, "rgba(42,58,106,.35)"); for (let y = 40; y < H; y += 8) ln(g, [[4, y], [64, y]]); g.save(); g.translate(34, 84); g.rotate(0.5);
      g.fillStyle = lin(g, -8, 0, 8, 0, ["#a88a2a", "#ffe27a", "#b8962a"]); g.beginPath(); g.moveTo(0, -36); g.lineTo(8, -8); g.lineTo(4, 2); g.lineTo(-4, 2); g.lineTo(-8, -8); g.closePath(); g.fill(); st(g, 0.8, "#6a5a1a"); ln(g, [[0, -32], [0, -6]]); ci(g, 0, -8, 1.6, "#6a5a1a"); g.fillStyle = "#1a2a5a"; g.fillRect(-8, 2, 16, 34); g.restore(); }],
  81: ["#3a1a2a", "#ffd0e0", (g, W, H) => { bg(g, W, H, "#0e0a14", "#1e1a2a"); g.save(); g.shadowColor = "#ff4a6a"; g.shadowBlur = 8; g.fillStyle = "#e8304a"; g.beginPath(); g.moveTo(34, 112); g.bezierCurveTo(4, 92, 8, 56, 26, 58); g.bezierCurveTo(31, 58, 34, 64, 34, 68); g.bezierCurveTo(34, 64, 37, 58, 42, 58); g.bezierCurveTo(60, 56, 64, 92, 34, 112); g.fill(); g.restore();
      st(g, 1.6, "#7aff9a"); ln(g, [[2, 88], [16, 88], [20, 80], [26, 98], [30, 72], [34, 88], [66, 88]]); }],
  83: ["#7a5ac8", "#ffffff", (g, W, H) => { bg(g, W, H, "#2a2a32", "#14141a"); const C = ["#ff6ab0", "#ffd23a", "#4ad8ff", "#9a6aff", "#5ad87a", "#ff8a3a"]; for (let k = 0; k < 6; k++) { const s = 44 - k * 7, x = 34 - s / 2, y = 52 + k * 7;
        g.fillStyle = lin(g, x, y, x + s, y + s, [C[k], C[(k + 2) % 6], C[(k + 4) % 6]]); g.fillRect(x, y, s, s); st(g, 1, "rgba(255,255,255,.6)"); g.strokeRect(x, y, s, s); } }],
  85: ["#1a1a22", "#e8e6a0", (g, W, H) => { bg(g, W, H, "#e8e2d4", "#c8c0b0"); st(g, 4, "#5a4a3a"); ln(g, [[44, 98], [58, 120]]); ci(g, 32, 80, 20, "#5a4a3a"); ci(g, 32, 80, 16, "rgba(220,240,255,.85)"); el(g, 26, 74, 4, 2.6, "rgba(255,255,255,.9)", -0.6);
      ci(g, 34, 82, 1.2, "#2a2a32"); g.save(); g.shadowColor = "#ffe24a"; g.shadowBlur = 4; ci(g, 34, 82, 0.8, "#ffe24a"); g.restore(); }],
  86: ["#2a3a2a", "#d8ffb0", (g, W, H) => { bg(g, W, H, "#7ac0e8", "#cfe8f6"); g.fillStyle = "#7a5a3a"; g.fillRect(0, 92, W, 44); g.fillStyle = "#f4ead8"; g.fillRect(12, 56, 44, 36); g.fillStyle = "#a8302a"; g.beginPath(); g.moveTo(8, 58); g.lineTo(34, 36); g.lineTo(60, 58); g.fill();
      g.fillStyle = "#4a3420"; g.fillRect(12, 96, 44, 32); const gw = g.createRadialGradient(34, 114, 2, 34, 114, 22); gw.addColorStop(0, "rgba(170,255,120,.8)"); gw.addColorStop(1, "rgba(120,255,80,0)"); g.fillStyle = gw; g.fillRect(12, 96, 44, 32); g.fillStyle = "#5a7a9a"; g.fillRect(28, 70, 12, 22); }],
  89: ["#0a1a3a", "#c8e0ff", (g, W, H, t) => { const p = t == null ? 0.7 : 0.5 + 0.5 * Math.sin(t * 5); bg(g, W, H, "#020614", "#0a1430"); const gw = g.createRadialGradient(34, 90, 2, 34, 90, 40); gw.addColorStop(0, `rgba(90,160,255,${0.5 + p * 0.4})`); gw.addColorStop(1, "rgba(40,80,255,0)"); g.fillStyle = gw; g.fillRect(0, 30, W, 106);
      st(g, 1.6, "#9aa3ae"); g.beginPath(); g.moveTo(26, 50); g.lineTo(26, 112); g.quadraticCurveTo(34, 120, 42, 112); g.lineTo(42, 50); g.stroke(); g.save(); g.shadowColor = "#5aa8ff"; g.shadowBlur = 10 + p * 8; g.fillStyle = "#7ab8ff"; g.fillRect(27, 80, 14, 32); g.restore(); }],
  90: ["#2a2418", "#ffe8a0", (g, W, H) => { bg(g, W, H, "#0e1a2a", "#1a2a1a"); stars(g, W, 60, 18, 90); g.fillStyle = "#3a5a2a"; g.fillRect(14, 112, 40, 6); g.fillStyle = "#2a5a3a"; g.fillRect(24, 100, 20, 12); st(g, 1.4, "#c9ced4"); g.beginPath(); g.arc(34, 66, 16, Math.PI, 0); g.stroke();
      const gw = g.createRadialGradient(34, 82, 2, 34, 82, 30); gw.addColorStop(0, "rgba(255,250,220,.95)"); gw.addColorStop(1, "rgba(255,220,120,0)"); g.fillStyle = gw; g.fillRect(0, 50, W, 60); el(g, 34, 82, 9, 12, "#fffbe8"); }],
  91: ["#3a2a1a", "#f4e0b0", (g, W, H) => { bg(g, W, H, "#1a3a5a", "#0a1a2e"); g.fillStyle = "#c8a060"; g.fillRect(16, 42, 36, 5); g.fillRect(16, 122, 36, 5); st(g, 1.4, "rgba(220,240,255,.8)"); g.beginPath(); g.moveTo(19, 47); g.quadraticCurveTo(19, 72, 34, 84); g.quadraticCurveTo(19, 96, 19, 122); g.moveTo(49, 47); g.quadraticCurveTo(49, 72, 34, 84); g.quadraticCurveTo(49, 96, 49, 122); g.stroke();
      g.fillStyle = "#e8d09a"; g.beginPath(); g.moveTo(24, 64); g.lineTo(44, 64); g.lineTo(34, 80); g.fill(); g.beginPath(); g.moveTo(34, 104); g.lineTo(46, 121); g.lineTo(22, 121); g.fill(); st(g, 0.8, "#e8d09a"); ln(g, [[34, 82], [34, 104]]); }],
  93: ["#1a3aa8", "#e8f0ff", (g, W, H) => { bg(g, W, H, "#020414", "#0a0a22"); stars(g, W, H, 40, 93); const gr = g.createRadialGradient(26, 74, 2, 34, 84, 26); gr.addColorStop(0, "#9ad0ff"); gr.addColorStop(0.6, "#2a5ad8"); gr.addColorStop(1, "#0a1a6a"); g.fillStyle = gr; g.beginPath(); g.arc(34, 84, 24, 0, 7); g.fill();
      st(g, 1, "rgba(200,230,255,.4)"); for (const y of [74, 86, 96]) { g.beginPath(); g.ellipse(34, y, 22, 2, 0, 0, 7); g.stroke(); } el(g, 40, 90, 4, 2.4, "#0a1a5a"); }],
  94: ["#c8a888", "#3a2418", (g, W, H) => { bg(g, W, H, "#020208", "#0a0a14"); stars(g, W, H, 40, 94); const gr = g.createRadialGradient(28, 76, 2, 34, 84, 26); gr.addColorStop(0, "#f0dcc0"); gr.addColorStop(1, "#8a6a4a"); g.fillStyle = gr; g.beginPath(); g.arc(34, 84, 24, 0, 7); g.fill();
      g.fillStyle = "#fbf0e0"; g.beginPath(); g.moveTo(38, 106); g.bezierCurveTo(22, 96, 26, 80, 34, 84); g.bezierCurveTo(38, 78, 54, 84, 38, 106); g.fill(); ci(g, 20, 78, 3, "rgba(90,60,40,.5)"); }],
  96: ["#c8582a", "#fff0e0", (g, W, H) => { bg(g, W, H, "#e8a070", "#f4c8a0"); g.fillStyle = "#b8502a"; g.beginPath(); g.moveTo(0, 104); g.quadraticCurveTo(20, 96, 40, 102); g.quadraticCurveTo(56, 106, 68, 98); g.lineTo(68, 136); g.lineTo(0, 136); g.fill();
      g.fillStyle = "#e8ecf0"; g.fillRect(14, 82, 36, 12); g.fillStyle = "#5a6470"; g.fillRect(20, 72, 3, 10); g.fillRect(16, 66, 10, 7); g.fillStyle = "#3a7fd8"; g.fillRect(32, 76, 16, 5); for (const x of [16, 28, 40, 50]) { ci(g, x, 98, 4.5, "#2a2a2e"); ci(g, x, 98, 1.6, "#9aa3ae"); } }],
  97: ["#2a3a6a", "#f4d27a", (g, W, H) => { bg(g, W, H, "#9ad0f0", "#e8f4fa"); g.fillStyle = "#e8e0cc"; g.fillRect(26, 44, 16, 80); g.fillStyle = "#d8cfb8"; g.fillRect(36, 44, 6, 80); g.fillStyle = "#3a5a7a"; g.beginPath(); g.moveTo(24, 44); g.lineTo(34, 30); g.lineTo(44, 44); g.fill();
      g.fillStyle = "#2a2a32"; g.fillRect(29, 52, 10, 12); ci(g, 34, 74, 4, "#fbf6ec"); st(g, 0.8, "#2a2a32"); ln(g, [[34, 74], [34, 71]]); g.fillStyle = "#4a8a3a"; g.fillRect(0, 122, W, 14); }],
  99: ["#1e3a2a", "#ffffff", (g, W, H) => { bg(g, W, H, "#2a4a3a", "#1a3a2a"); st(g, 3, "#8a5a2a"); g.strokeRect(4, 34, 60, 98); txt(g, "E=mc²", 34, 72, "700 15px Georgia, serif", "#f6f4ef"); st(g, 0.8, "rgba(246,244,239,.5)"); ln(g, [[10, 92], [58, 96]]); txt(g, "c ≈ 3·10⁸", 32, 108, "600 7px Georgia, serif", "rgba(246,244,239,.8)");
      g.fillStyle = "#f6f4ef"; g.fillRect(44, 122, 10, 3); }],
  100: ["#3a3a42", "#ffe8a0", (g, W, H) => { bg(g, W, H, "#2a2620", "#141210"); for (let y = 0; y < 9; y++) for (let x = 0; x < 5; x++) { g.fillStyle = (x + y) % 2 ? "#3a3a3e" : "#2a2a2e"; g.fillRect(6 + x * 11.2, 34 + y * 11, 11, 10.6); }
      const gw = g.createRadialGradient(34, 84, 2, 34, 84, 22); gw.addColorStop(0, "rgba(255,200,90,.85)"); gw.addColorStop(1, "rgba(255,160,40,0)"); g.fillStyle = gw; g.fillRect(0, 50, W, 70); }],
  101: ["#f4f0e6", "#2a3a5a", (g, W, H) => { bg(g, W, H, "#f6f2e8", "#e0d8c6"); const C = ["#f2a65a", "#f5d76e", "#e9a3a3", "#a9c4d9", "#b9d98c", "#8fd6b4", "#e6e68a", "#b7a6e6"]; for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) { if (r === 0 && c > 0 && c < 8) continue; if (r < 3 && c > 1 && c < 6) continue;
        g.fillStyle = C[(c + r * 3) % 8]; g.fillRect(5 + c * 6.6, 50 + r * 8, 6, 7); } txt(g, "?", 41, 112, "800 12px system-ui", "#2a3a5a"); st(g, 0.8, "#2a3a5a"); g.strokeRect(36, 106, 10, 11); }],
  102: ["#d9a520", "#3a2a00", (g, W, H) => { bg(g, W, H, "#5a1a1a", "#2a0a0a"); g.fillStyle = "#1a3a8a"; g.beginPath(); g.moveTo(24, 30); g.lineTo(34, 62); g.lineTo(44, 30); g.fill(); ci(g, 34, 86, 22, "#8a6410"); ci(g, 34, 86, 20, lin(g, 14, 66, 54, 106, ["#fff4b0", "#e8b830", "#a87810"]));
      st(g, 1, "#8a6410"); g.beginPath(); g.arc(34, 86, 15, 0, 7); g.stroke(); txt(g, "1", 34, 87, "800 16px Georgia, serif", "#8a6410"); }],
  103: ["#1a1a2e", "#c8d8ff", (g, W, H) => { bg(g, W, H, "#0a0a1e", "#1a1a36"); st(g, 1.4, "#7a9aff"); g.beginPath(); for (let a = 0; a < 26; a += 0.15) { const r = 1 + a * 0.95; g.lineTo(34 + Math.cos(a) * r, 84 + Math.sin(a) * r); } g.stroke();
      g.fillStyle = "rgba(120,150,255,.3)"; g.beginPath(); g.arc(34, 84, 27, -Math.PI / 2, Math.PI / 2); g.fill(); ci(g, 34 + Math.cos(26) * 25.7, 84 + Math.sin(26) * 25.7, 2.4, "#ffffff"); }],
  104: ["#d9a520", "#2a1a00", (g, W, H) => { bg(g, W, H, "#1a1a22", "#0a0a10"); g.fillStyle = lin(g, 20, 0, 48, 0, ["#a87810", "#ffe27a", "#b8902a"]); g.fillRect(40, 44, 4, 84);
      g.save(); g.shadowColor = "#ffffff"; g.shadowBlur = 5; for (let k = 0; k < 6; k++) { st(g, 1, "rgba(255,255,255,.85)"); const y = 60 + k * 10, bend = k === 2 ? -16 : k === 4 ? 10 : 0; ln(g, [[4, y], [42, y], [62, y + bend * 1.6]]); } g.restore(); }],
  105: ["#4a6a2a", "#f4e8c0", (g, W, H) => { bg(g, W, H, "#d8ecb0", "#a8c878"); const leaf = (x, y, r, s) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.fillStyle = "#4a7a2a"; g.beginPath(); g.moveTo(0, -22);
        for (const [a, b] of [[7, -16], [5, -10], [9, -4], [6, 2], [9, 8], [4, 14]]) { g.quadraticCurveTo(a + 4, b - 3, a, b); g.quadraticCurveTo(a - 2, b + 2, 2, b + 3); } g.lineTo(0, 22); g.lineTo(-2, 17); for (const [a, b] of [[-4, 14], [-9, 8], [-6, 2], [-9, -4], [-5, -10], [-7, -16]]) { g.quadraticCurveTo(a - 4, b + 3, a, b); g.quadraticCurveTo(a + 2, b - 2, -2, b - 3); } g.closePath(); g.fill(); st(g, 0.8, "#2a4a1a"); ln(g, [[0, -20], [0, 22]]); g.restore(); };
      leaf(24, 66, -0.4, 1); leaf(46, 90, 0.5, 0.9); el(g, 26, 112, 7, 9, "#a8742a"); g.fillStyle = "#6a4a1a"; g.beginPath(); g.ellipse(26, 104, 8, 4, 0, Math.PI, 0); g.fill(); }],
  106: ["#1a4a8a", "#ffffff", (g, W, H) => { bg(g, W, H, "#bfe4f8", "#e8f6fc"); g.fillStyle = "#1a5aa8"; g.fillRect(0, 88, W, 48); g.fillStyle = "#f6fbff"; g.beginPath(); g.moveTo(14, 88); g.lineTo(24, 58); g.lineTo(34, 66); g.lineTo(44, 50); g.lineTo(56, 88); g.fill();
      g.fillStyle = "rgba(190,230,250,.55)"; g.beginPath(); g.moveTo(10, 88); g.lineTo(58, 88); g.lineTo(46, 126); g.lineTo(20, 122); g.fill(); st(g, 1, "rgba(255,255,255,.6)"); for (let y = 96; y < H; y += 8) ln(g, [[0, y], [8, y]]); }],
  107: ["#2a1a4a", "#e8d8ff", (g, W, H) => { bg(g, W, H, "#0e0a1e", "#2a1a4a"); ci(g, 34, 84, 5, "#ff6a5a"); for (let k = 1; k <= 3; k++) { st(g, 1, "rgba(200,180,255,.7)"); g.beginPath(); g.arc(34, 84, 8 + k * 7, 0, 7); g.stroke(); ci(g, 34 + Math.cos(k * 2.1) * (8 + k * 7), 84 + Math.sin(k * 2.1) * (8 + k * 7), 2.2, "#9ad8ff"); } }],
  108: ["#e8302a", "#ffffff", (g, W, H) => { flagH(g, W, H, ["#e8302a", "#ffffff"]); wave(g, W, H); }],
  109: ["#2a1a3a", "#ffe8ff", (g, W, H) => { bg(g, W, H, "#120a1e", "#2a1a3a"); for (const [x, y] of [[20, 70], [48, 98]]) { ci(g, x, y, 12, "#c84a8a"); for (let k = 0; k < 7; k++) ci(g, x + Math.cos(k) * 6, y + Math.sin(k * 1.3) * 6, 3.6, k % 2 ? "#ff8ac0" : "#8a5ad8"); }
      g.save(); g.shadowColor = "#ffffff"; g.shadowBlur = 8; st(g, 1.6, "#fff6c0"); ln(g, [[30, 80], [38, 88]]); ln(g, [[24, 92], [14, 108]]); ln(g, [[44, 76], [56, 62]]); g.restore(); ci(g, 14, 108, 2, "#9ad8ff"); ci(g, 56, 62, 2, "#9ad8ff"); }],
  110: ["#a8482a", "#fff0e0", (g, W, H) => { bg(g, W, H, "#9ad0f0", "#e8f4fa"); g.fillStyle = "#b8583a"; g.fillRect(22, 58, 24, 70); g.fillStyle = "#3a5a5a"; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(22 + k * 4.8, 58); g.lineTo(22 + k * 4.8, 46 - Math.sin(k / 4 * Math.PI) * 10); g.arc(24.4 + k * 4.8, 46 - Math.sin(k / 4 * Math.PI) * 10, 2.4, Math.PI, 0); g.lineTo(26.8 + k * 4.8, 58); g.fill(); }
      g.fillStyle = "#f4ead8"; for (let y = 66; y < 124; y += 12) { g.fillRect(27, y, 4, 7); g.fillRect(37, y, 4, 7); } ci(g, 34, 62, 3, "#d9a520"); }],
  111: ["#1a2a3a", "#e8f6ff", (g, W, H) => { bg(g, W, H, "#0a1a2a", "#1a2e44"); g.fillStyle = "rgba(210,235,255,.85)"; const B = (x, y, w, h) => { rr(g, x, y, w, h, w / 2); g.fill(); };
      B(22, 92, 22, 36); for (const [x, l] of [[24, 32], [30, 38], [36, 36], [42, 30]]) B(x - 2.5, 92 - l, 5, l + 4); B(42, 90, 6, 20); g.fillStyle = "#d9a520"; g.beginPath(); g.ellipse(30, 74, 4, 2, 0, 0, 7); g.fill(); }],
  112: ["#0a0a1e", "#ffe8a0", (g, W, H) => { bg(g, W, H, "#020208", "#0a0a1e"); stars(g, W, H, 30, 112); const gw = g.createRadialGradient(34, 84, 2, 34, 84, 12); gw.addColorStop(0, "#fff6c0"); gw.addColorStop(1, "#ffb02a"); g.fillStyle = gw; g.beginPath(); g.arc(34, 84, 8, 0, 7); g.fill();
      for (const [r, c, a] of [[14, "#c9ced4", 0.5], [20, "#f4c07a", 2], [26, "#3a8fe0", 4]]) { st(g, 0.6, "rgba(255,255,255,.3)"); g.beginPath(); g.arc(34, 84, r, 0, 7); g.stroke(); ci(g, 34 + Math.cos(a) * r, 84 + Math.sin(a) * r, 2.4, c); } }],
  114: ["#c9ced4", "#2a3240", (g, W, H) => { bg(g, W, H, "#e8ecf0", "#c4cad2"); el(g, 34, 118, 22, 6, "#8a929c"); el(g, 34, 116, 18, 4, lin(g, 16, 0, 52, 0, ["#9aa3ae", "#ffffff", "#8a929c"]));
      for (let k = 0; k < 7; k++) { const y = 104 - k * 11, r = 4 - k * 0.4; ci(g, 34 + Math.sin(k * 1.7) * 8, y, Math.max(1, r), `rgba(170,180,195,${0.9 - k * 0.11})`); ci(g, 33 + Math.sin(k * 1.7) * 8, y - 1, Math.max(0.5, r * 0.35), "rgba(255,255,255,.8)"); } }],
  115: ["#2a5a3a", "#ffe8a0", (g, W, H) => { bg(g, W, H, "#9ad0f0", "#e8f4fa"); const dome = (x, w, h, c1, c2) => { g.fillStyle = lin(g, x - w, 0, x + w, 0, [c1, c2, c1]); g.beginPath(); g.moveTo(x - w * 0.7, 90); g.bezierCurveTo(x - w * 1.3, 90 - h * 0.5, x - w * 0.2, 90 - h * 0.8, x, 90 - h); g.bezierCurveTo(x + w * 0.2, 90 - h * 0.8, x + w * 1.3, 90 - h * 0.5, x + w * 0.7, 90); g.fill(); st(g, 1, "#d9a520"); ln(g, [[x, 90 - h], [x, 84 - h]]); };
      dome(18, 9, 28, "#2a8a4a", "#8ad89a"); dome(50, 9, 30, "#c81e14", "#ff8a7a"); dome(34, 12, 46, "#2a5ad8", "#9ac0ff"); g.fillStyle = "#e8d8b8"; g.fillRect(8, 90, 52, 40); g.fillStyle = "#a8302a"; for (const x of [16, 30, 44]) g.fillRect(x, 102, 8, 14); }],
  116: ["#0a0a1e", "#ffd0d0", (g, W, H) => { bg(g, W, H, "#0a0a14", "#14142a"); g.save(); g.shadowColor = "#ff3a3a"; g.shadowBlur = 8; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; st(g, 1.2, k % 2 ? "#ff5a5a" : "#5a8aff"); ln(g, [[34 + Math.cos(a) * 32, 84 + Math.sin(a) * 50], [34 + Math.cos(a) * 3, 84 + Math.sin(a) * 3]]); } g.restore();
      ci(g, 34, 84, 3.4, "#ffffff"); }],
  117: ["#c8102e", "#ffffff", (g, W, H) => { g.fillStyle = "#c8102e"; g.fillRect(0, 0, W, H); g.fillStyle = "#ffffff"; g.fillRect(W - 8, 0, 3, H); g.fillStyle = "#002868"; g.fillRect(W - 5, 0, 5, H); ci(g, 30, 84, 17, "#ffffff"); ci(g, 30, 84, 15, "#002868");
      for (const [x, y] of [[30, 75], [22, 90], [38, 90]]) { g.fillStyle = "#ffffff"; g.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? 1.8 : 4.4; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } wave(g, W, H); }],
  118: ["#2a1a4a", "#e8d8ff", (g, W, H, t) => { bg(g, W, H, "#0e0a1e", "#2a1a4a"); const p = t == null ? 0.6 : 0.5 + 0.5 * Math.sin(t * 3); g.save(); g.shadowColor = "#b08aff"; g.shadowBlur = 10 + p * 10; st(g, 2, `rgba(200,170,255,${0.6 + p * 0.4})`);
      rr(g, 22, 40, 24, 86, 12); g.stroke(); g.restore(); txt(g, "?", 34, 84, "800 30px Georgia, serif", `rgba(220,200,255,${0.5 + p * 0.5})`); }],
};
window.EL_THEMED = Object.keys(TH).map(Number);
window.EL_ANIM = new Set([10, 12, 36, 61, 80, 88, 89, 92, 118]);
function cell(g, W, z){ const E = ELEMS[z - 1], G = elGroup(z), x = W / 2 - 15, y = 3;
  g.save(); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 3; rr(g, x, y, 30, 24, 3); g.fillStyle = "rgba(255,255,255,.93)"; g.fill(); g.restore();
  rr(g, x, y, 30, 24, 3); g.lineWidth = 2; g.strokeStyle = G[1]; g.stroke();
  txt(g, String(z), x + 3, y + 6, "700 6px system-ui, sans-serif", "#3a2a2a", "left"); txt(g, E.sym, W / 2, y + 15, `800 ${E.sym.length > 1 ? 11 : 13}px system-ui, sans-serif`, "#2a2222"); }
const base = elemPaint;
function paint(g, W, H, z, t) { const T = TH[z]; if (!T) return base(g, W, H, z); g.save(); try { T[2](g, W, H, t); } finally { g.restore(); } g.save(); cell(g, W, z); g.restore(); }
window.KOSTKA = { picDraw: (g, z) => EL_PIC[z] && EL_PIC[z](g), paint, desc: z => EL_DESC[z] || "", themed: z => !!TH[z], pic: z => !!EL_PIC[z], anim: EL_ANIM, color: z => elGroup(z)[1] };
})();
