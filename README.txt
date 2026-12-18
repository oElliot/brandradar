BRANDRADAR – AFFILYFLOW INTEGRATION (FØRSTE TESTVERSION)

INDHOLD
- index.html: BrandRadar frontend, der henter produkter fra en Netlify Function.
- netlify/functions/products.mjs: sikker server-side proxy til Affilyflow.
- netlify.toml: fortæller Netlify, hvor funktionen ligger.

VIGTIGT
- API-nøglen ligger kun som server-side environment variable. Den må aldrig indsættes i HTML/JavaScript.
- Funktionen forventer GET https://app.affilyflow.com/api/v1/products med Authorization: Bearer <nøgle>.
- Den sender query, market, category, brand, sort, limit og cursor videre.
- Affilyflows præcise JSON-felter for produktdata er ikke verificeret endnu. Frontenden prøver flere almindelige feltnavne; hvis API-svaret bruger andre felter, skal mappingen justeres efter en rigtig API-respons.
- API-adgang og programgodkendelser er ikke det samme. Kun produkter fra tilgængelige/tilmeldte programmer kan muligvis have trackinglinks.
- Dette er en første integrationstest, ikke en garanti for fuldautomatisk produktudgivelse.

DEPLOY
Netlify Functions kræver en rigtig Netlify-build/deploy med functions-mappen. En almindelig upload af kun index.html virker ikke.
1. Upload hele projektmappen til et GitHub-repository, og forbind repository til Netlify, eller deploy via Netlify CLI.
2. Behold environment variable AFFILYFLOW_API_KEY på Production.
3. Udløs en ny deploy.
4. Test https://DIT-DOMÆNE/.netlify/functions/products?limit=5&market=DK
5. Hvis testen giver JSON med produkter, åbnes forsiden og produkterne vises automatisk.
6. Hvis den giver fejl, send fejlteksten (aldrig API-nøglen).

Før publicering: kontrollér priser, produktlinks, butikkernes regler og affiliate-oplysning.
