const express = require('express');
const app = express();

// Omogucava primanje oba formata podataka
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PRAG = 30;

app.post('/procjena', function(req, res) {

    const naziv = req.body?.naziv;
    const unos = req.body?.trajanje;

    if (typeof naziv !== 'string' || naziv.trim() === '') {
        return res.status(400).json({
            greska: 'Naziv aktivnosti je obavezan.'
        });
    }

    if (unos === undefined || unos === null ||
        typeof unos === 'boolean' ||
        String(unos).trim() === '') {
        return res.status(400).json({
            greska: 'Trajanje mora biti pozitivan broj.'
        });
    }

    const trajanje = Number(unos);

    if (!Number.isFinite(trajanje) || trajanje <= 0) {
        return res.status(400).json({
            greska: 'Trajanje mora biti pozitivan i konacan broj.'
        });
    }

    const oznaka = trajanje <= PRAG ? 'kratka' : 'duga';

    res.json({
        naziv: naziv.trim(),
        oznaka: oznaka
    });
});

app.listen(8080, function() {
    console.log('Server radi na http://localhost:8080');
});