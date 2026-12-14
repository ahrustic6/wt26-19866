const http = require('http');
const fs = require('fs');

http.createServer(function(req, res) {

    if (req.method !== 'GET') {
        res.writeHead(405, {
            'Content-Type': 'text/plain; charset=utf-8',
            'Allow': 'GET'
        });
        res.end('Dozvoljena je samo GET metoda.');
        return;
    }

    fs.readFile('imenik.txt', 'utf8', function(err, data) {

        if (err) {
            res.writeHead(500, {
                'Content-Type': 'text/plain; charset=utf-8'
            });
            res.end('Greška pri čitanju datoteke.');
            return;
        }

        let redovi = data.trim().split(/\r?\n/);
        let imenik = [];

        for (let red of redovi) {
            let podaci = red.split(',');

            imenik.push({
                ime: podaci[0].trim(),
                prezime: podaci[1].trim(),
                adresa: podaci[2].trim(),
                broj_telefona: podaci[3].trim()
            });
        }

        res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        res.end(JSON.stringify(imenik));
    });

}).listen(8080);

console.log('Server radi na http://localhost:8080');