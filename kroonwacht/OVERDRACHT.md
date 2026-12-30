# Overdracht Kroonwacht (Engels: Crown Watch)

Mobiele 3D-game: koning te paard verdedigt een kasteel, met een stad om uit te bouwen. Formule van Zombie Fabriek, sfeer van Kingshot. Modellen, namen en geluid zijn zelf gemaakt; er zit niets uit Kingshot in.

## Starten
Geen build nodig. In deze map: `python3 -m http.server 8000`, dan http://localhost:8000. Vereist WebGL.

## Bestanden
| Bestand | Inhoud |
|---|---|
| `index.html`, `stijl.css` | pagina en vormgeving |
| `js/data.js` | alle cijfers en teksten (NL/EN), opslag, productie, dagopdrachten |
| `js/gevecht.js` | spelregels van het gevecht, zonder beeld |
| `js/modellen.js` | 3D-modellen en icoonmodellen |
| `js/teken.js` | renderer, gevechtsscène, stadsscène, effecten |
| `js/geluid.js` | geluid en muziek (WebAudio) |
| `js/ui.js` | schermen, knoppen, uitleg, besturing, hoofdlus |
| `lib/` | Three.js 0.160.0 en twee lettertypen (Lilita One, Nunito) |
| `test/balans.js` | bot die levels speelt: `node test/balans.js` (duurt enkele minuten) |

De scripts delen globale namen en laden in de volgorde van `index.html`.

## Wat erin zit
- 40 levels, 4 landschappen, 8 bazen, 6 soorten vijanden
- 5 bouwplekken: boogschutters, ballistatoren, kazerne, munthuis, katapult (elk 3 niveaus)
- Stad met 8 gebouwen, arbeiders en 3 wetten
- 6 helden met elk een eigen kracht, 8 upgrades
- Eindeloos (na level 5), dagopdrachten, opbrengst terwijl je weg bent (max. 8 uur)
- Uitleg voor nieuwe spelers, NL/EN, 1× en 2× snelheid, geluid/muziek/trillen aan of uit

## Aanpassen
- Moeilijkheid: `kracht(l)` en `golven(l)` in `data.js`; eindeloos: `eLevel()` in `gevecht.js`
- Beloning: `buit(l)`; prijzen: `gPrijs`, `uPrijs`, `hPrijs`, `BP`
- Tekst: `TL('Engels','Nederlands')`
- Opslag: localStorage `kw` (voortgang), `kw_taal`, `kw_opties`. `heel()` herstelt oude of kapotte voortgang.

## Getest (Chromium, geautomatiseerd)
- Eerste keer spelen t/m level 2, winnen, verliezen, pauze, opslaan, opbrengst na afwezigheid, taal wisselen, alles wissen
- Staand 390×844, liggend 844×390, desktop 1280×800
- Bot, 4 pogingen per gemeten level: t/m level 15 alles gewonnen; level 20, 25 en 30 elk 2 van 4; level 35 3 van 4; level 40 1 van 4
- Eindeloos: golf 8 tot 19, 8 tot 15 minuten (de test stopt bij 15 minuten)

## Nog niet getest / open
- Niet op een echte telefoon: snelheid, aanraking, geluid en trillen daar controleren
- Geluid en muziek zijn niet beluisterd
- Balans komt van een bot, niet van echte spelers; vooral level 20+ nalopen
- Voortgang staat alleen in de browser: geen account of synchronisatie
