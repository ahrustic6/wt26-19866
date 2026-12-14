# WT - LV5: HTTP protokol i Postman

## Zadatak 1 - Chrome Network

Stranica: https://etf.unsa.ba/

**a)** HTTP metoda: GET.

**b) Vrijeme dolaska odgovora:**
- Prvi odgovor: približno 3.02 s.
- Posljednji odgovor: približno 16.03 s.

Vrijednosti su očitane iz Chrome Network
Waterfall prikaza.

![Slika 1 - Chrome Network i Waterfall](slike/Network_i_Waterfall.png)

*Slika 1. Pregled HTTP zahtjeva i vremena učitavanja.*

**c)** Analiza zahtjeva za sliku:
- URL: https://etf.unsa.ba/uploads/Banner2_caea1f63e0.jpg
- Status: 200 OK
- Veličina tijela: 112063 B
- Tip sadržaja: image/jpeg

**Response Headers:**
- Accept-Ranges: bytes - podrška preuzimanju dijelova sadržaja.
- Content-Length: 112063 - veličina sadržaja u bajtovima.
- Content-Type: image/jpeg - odgovor sadrži JPEG sliku.
- Date - vrijeme generisanja odgovora.
- ETag - identifikator verzije resursa.
- Last-Modified - vrijeme posljednje izmjene slike.
- Server: nginx/1.24.0 - softver web servera.

![Slika 2 - Response Headers](slike/Zaglavlja_odgovora_za_sliku.png)

*Slika 2. HTTP odgovor za odabranu JPEG sliku.*

**Request Headers:**
- :authority: etf.unsa.ba - naziv servera.
- :method: GET - HTTP metoda.
- :path - putanja slike.
- :scheme: https - korišteni protokol.
- Accept - prihvaćeni tipovi sadržaja.
- Accept-Encoding - podržani načini kompresije.
- Accept-Language - preferirani jezici.
- Cache-Control: no-cache - zahtjev za provjeru keširanog odgovora.
- Cookie - podaci o sesiji/korisniku.
- Pragma: no-cache - kompatibilno upravljanje kešom.
- Priority - prioritet zahtjeva.
- Referer - stranica s koje je zahtjev pokrenut.
- Sec-CH-UA - informacije o browseru.
- Sec-CH-UA-Mobile - informacija o mobilnom uređaju.
- Sec-CH-UA-Platform - platforma operativnog sistema.
- Sec-Fetch-Dest - odredišni tip sadržaja.
- Sec-Fetch-Mode - način upućivanja zahtjeva.
- Sec-Fetch-Site - odnos izvora zahtjeva i odredišta.
- User-Agent - podaci o browseru i operativnom sistemu.

![Slika 3 - Request Headers](slike/Zaglavlja_zahtjeva_za_sliku.png)

*Slika 3. HTTP zahtjev za sliku i identifikacija preglednika.*

**d)** Browser: Google Chrome 158.
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
AppleWebKit/537.36 (KHTML, like Gecko)
Chrome/158.0.0.0 Safari/537.36

**e)** Ukupan broj zahtjeva: 77.


## Zadatak 2 - Postman

API: The Movie Database (TMDB)
Metoda: GET
URL: https://api.themoviedb.org/3/search/movie
Parametri: api_key, query=Star Wars

**a) Zaglavlja odgovora (17):**
- Content-Type: application/json; charset=utf-8 - JSON format.
- Transfer-Encoding: chunked - slanje u dijelovima.
- Connection: keep-alive - održavanje veze.
- Date - datum i vrijeme odgovora.
- ETag - identifikator verzije resursa.
- X-Az - oznaka serverske zone.
- Server: openresty - serverski softver.
- X-Gateway-Cache-Status: HIT - pogodak u gateway cacheu.
- X-Task-Id - identifikator zahtjeva/zadatka.
- Cache-Control: public, max-age=8392 - pravila keširanja.
- Content-Encoding: gzip - kompresija sadržaja.
- X-Cache - status CloudFront cachea.
- Via - posrednički server.
- X-Amz-Cf-Pop - CloudFront lokacija.
- Alt-Svc - alternativne mrežne usluge.
- X-Amz-Cf-Id - CloudFront identifikator zahtjeva.
- Vary: Origin - odgovor može zavisiti od Origin zaglavlja.

![Slika 4 - Postman Headers 1](slike/PostmanHeaders1.png)

![Slika 5 - Postman Headers 2](slike/PostmanHeaders2.png)

*Slike 4 i 5. Zaglavlja HTTP odgovora TMDB API-ja.*

**b) Statusni kod:** 200 OK - zahtjev je uspješan.

**c) Vrijeme odgovora:** 23 ms.

**d) Tip sadržaja:** application/json; charset=utf-8.

Odgovor sadrži JSON podatke o filmovima,
uključujući naslov, ID i originalni jezik.
Veličina odgovora iznosi 4.97 KB.

![Slika 6 - Postman JSON](slike/Postman_JSON_odgovor.png)

*Slika 6. JSON odgovor TMDB API-ja sa statusom 200 OK.*