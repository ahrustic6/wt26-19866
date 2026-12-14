const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function(req, res) {

    const parsedUrl = url.parse(req.url, true);

    if (req.method !== 'GET' || parsedUrl.pathname !== '/sazetak') {
        res.writeHead(404, {
            'Content-Type': 'text/plain; charset=utf-8'
        });
        res.end('Nepoznata ruta.');
        return;
    }

    let format = parsedUrl.query.format || 'json';

    if (format !== 'json' && format !== 'xml') {
        res.writeHead(400, {
            'Content-Type': 'text/plain; charset=utf-8'
        });
        res.end('Nepodržan format.');
        return;
    }

    fs.readFile('podaci.csv', 'utf8', function(err, data) {

        if (err) {
            res.writeHead(500);
            res.end('Greška pri čitanju datoteke.');
            return;
        }

        let redovi = data.trim().split(/\r?\n/).slice(1);

        let brojPredmeta = 0;
        let ukupnoSati = 0;
        let ukupnoZadataka = 0;

        for (let red of redovi) {
            if (red.trim() === '') continue;

            let kolone = red.split(',');

            ukupnoSati += Number(kolone[1]);
            ukupnoZadataka += Number(kolone[2]);
            brojPredmeta++;
        }

        let sazetak = {
            brojPredmeta: brojPredmeta,
            ukupnoSati: ukupnoSati,
            ukupnoZadataka: ukupnoZadataka
        };

        if (format === 'json') {
            res.writeHead(200, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            res.end(JSON.stringify(sazetak));
        } else {
            let xml = `
<sazetak>
    <brojPredmeta>${brojPredmeta}</brojPredmeta>
    <ukupnoSati>${ukupnoSati}</ukupnoSati>
    <ukupnoZadataka>${ukupnoZadataka}</ukupnoZadataka>
</sazetak>`;

            res.writeHead(200, {
                'Content-Type': 'application/xml; charset=utf-8'
            });

            res.end(xml);
        }
    });

}).listen(8080);

console.log('Server radi na http://localhost:8080');