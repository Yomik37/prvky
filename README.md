# AlChemie

Hra, ve které skládáš ze značek chemických prvků sloučeniny a česká slova (P-I-V-O = pivo).

Hraje se v prohlížeči: https://yomik37.github.io/Al-chemie/

- Začínáš se 14 jednopísmennými prvky, za objevy dostáváš částice ⚛️ a Urychlovač ti odemyká další prvky.
- Postup se ukládá v prohlížeči.

## Soubory

- `index.html` – stránka a vzhled
- `app.js` – obrazovka, kostky, sbírka, Urychlovač
- `ic/`, `t/` – obrázky prvků a kostky (vygenerované v Gemini)
- `kostky.js` – vzhled prvkových kostek a zajímavosti k prvkům (z Do-Mi-Oh-YEAH!)
- `logic.js` – posouzení řady (sloučenina nebo slovo)
- `data2.js` – další sloučeniny (498, názvy podle názvosloví)
- `data.js` – sloučeniny, slova s příběhem a názvy prvků (z Do-Mi-Oh-YEAH!)
- `slovnik.js` – slovník

## Licence slovníku

Slovník (`slovnik.js`) vychází z českého slovníku Hunspell z LibreOffice (cs_CZ), který je pod licencí GNU GPL. Slovník je proto šířen pod stejnou licencí: https://www.gnu.org/licenses/gpl.html

- `prohlidka.js` – texty a údaje pro Prohlídku periodické tabulky (číselné údaje z balíčku periodic-table, licence ISC).
