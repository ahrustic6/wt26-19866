const http = require('http');
const fs = require('fs');

http.createServer(function(req, res) {

    if (req.method !== 'POST' || req.url !== '/provjera') {
        res.writeHead(404, {
            'Content-Type': 'text/plain; charset=utf-8'
        });
        res.end('Nepoznat zahtjev.');
        return;
    }

    let tijelo = '';

    req.on('data', function(dio) {
        tijelo += dio;
    });

    req.on('end', function() {

        let parametri = new URLSearchParams(tijelo);

        let sifra = parametri.get('sifra');
        let kolicina = Number(parametri.get('kolicina'));

        if (!sifra ||
            !parametri.has('kolicina') ||
            parametri.get('kolicina').trim() === '' ||
            !Number.isInteger(kolicina) ||
            kolicina <= 0) {

            res.writeHead(400, {
                'Content-Type': 'application/xml; charset=utf-8'
            });
            res.end('<greska>Neispravni podaci.</greska>');
            return;
        }

        fs.readFile('katalog.csv', 'utf8', function(err, data) {

            if (err) {
                res.writeHead(500, {
                    'Content-Type': 'application/xml; charset=utf-8'
                });
                res.end('<greska>Greska pri citanju datoteke.</greska>');
                return;
            }

            let redovi = data.trim().split(/\r?\n/).slice(1);
            let artikl = null;

            for (let red of redovi) {
                let kolone = red.split(',');

                if (kolone[0].trim() === sifra) {
                    artikl = {
                        sifra: kolone[0].trim(),
                        dostupno: Number(kolone[2])
                    };
                    break;
                }
            }

            if (artikl === null) {
                res.writeHead(404, {
                    'Content-Type': 'application/xml; charset=utf-8'
                });
                res.end('<greska>Artikl nije pronadjen.</greska>');
                return;
            }

            let status = kolicina <= artikl.dostupno
                ? 'dovoljno'
                : 'nedovoljno';

            let xml = `
<provjera>
    <sifra>${artikl.sifra}</sifra>
    <trazeno>${kolicina}</trazeno>
    <dostupno>${artikl.dostupno}</dostupno>
    <status>${status}</status>
</provjera>`;

            res.writeHead(200, {
                'Content-Type': 'application/xml; charset=utf-8'
            });

            res.end(xml);
        });
    });

}).listen(8080);

console.log('Server radi na http://localhost:8080');