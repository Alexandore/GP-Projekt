# Jordnära – Från jord till bord

## Om projektet

Jordnära är en digital gårdsbutik inspirerad av den svenska landsbygden. Min idé är att skapa en hemsida där bönder kan sälja sina produkter direkt till kunder.

Projektet är ett individuellt examensprojekt inom grundläggande programmering.

## Design

Jag har valt naturliga gröna, beige och bruna färger för att skapa en varm och genuin gårdskänsla.

Designen har planerats i Figma och hemsidan är responsiv för dator och mobil.

## Funktioner

- Hämta och visa produkter från ett API.
- Filtrera produkter efter kategori.
- Sortera produkter efter pris och namn.
- Kombinera filtrering och sortering.
- Lägga till och ta bort produkter i varukorgen.
- Öka och minska produktantal.
- Beräkna totalpris och produktantal automatiskt.
- Slutföra köp och visa orderbekräftelse.
- Visa laddningsmeddelande och hantera API-fel.
- Försöka hämta produkter igen vid fel.

## Tekniker och verktyg

- HTML – struktur och innehåll.
- CSS – design och responsivitet.
- JavaScript – funktionalitet.
- Figma – design och planering.
- Git och GitHub – versionshantering.

## API och produkturval

Jag använder DummyJSON för att hämta produktdata.

https://dummyjson.com/products?limit=0

Jag har valt att hårdkoda 20 produkt-ID:n för att anpassa sortimentet till Jordnäras koncept. Egna kategorier har skapats eftersom API:t saknar den önskade kategoriindelningen.

Produktnamn, bilder och priser hämtas dynamiskt från API:t.

## JavaScript

I projektet använder jag kunskaper från utbildningen:

- Variabler, arrayer och objekt.
- Funktioner och arrow functions.
- Villkor och loopar.
- filter(), sort(), find(), forEach(), push() och slice().
- DOM-manipulation och event listeners.
- Fetch, async/await och try/catch.

Koden är uppdelad i olika avsnitt med svenska kommentarer för att göra den tydlig och lättläst.

## Filstruktur

- index.html – hemsidans struktur.
- style.css – hemsidans design.
- app.js – hemsidans funktionalitet.
- README.md – projektbeskrivning.
- bilder/ – lokala bilder.

## Starta projektet

1. Ladda ner eller klona projektet från GitHub.
2. Öppna projektet i Visual Studio Code.
3. Starta index.html med Live Server.

## Vad jag har lärt mig

Jag har utvecklat min förståelse för JavaScript, API-hämtning, filtrering, sortering, DOM-manipulation och felhantering.

Jag har även lärt mig att strukturera och återanvända kod.

## Begränsningar

Jordnära är ett skolprojekt. Produkterna hämtas från ett test-API och köpfunktionen är simulerad.

Inga riktiga betalningar genomförs.

---

Jordnära – Från jord till bord.
