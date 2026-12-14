const express = require('express');
const app = express();

// Omogucava ucitavanje HTML, CSS i JS datoteka
app.use(express.static(__dirname));

// Lokalno definisan katalog proizvoda
const katalog = [
    { naziv: 'Laptop Lenovo', kategorija: 'Racunari' },
    { naziv: 'Laptop HP', kategorija: 'Racunari' },
    { naziv: 'Desktop racunar', kategorija: 'Racunari' },
    { naziv: 'Mis Logitech', kategorija: 'Oprema' },
    { naziv: 'Tastatura', kategorija: 'Oprema' },
    { naziv: 'Monitor Samsung', kategorija: 'Oprema' },
    { naziv: 'iPhone 15', kategorija: 'Telefoni' },
    { naziv: 'Samsung Galaxy', kategorija: 'Telefoni' }
];

// GET ruta za pretragu
app.get('/pretraga', function(req, res) {

    const naziv = String(req.query.naziv || '').toLowerCase();
    const kategorija = String(req.query.kategorija || 'Sve');

    const rezultati = katalog.filter(function(proizvod) {

        const odgovaraNaziv =
            proizvod.naziv.toLowerCase().includes(naziv);

        const odgovaraKategorija =
            kategorija === 'Sve' ||
            proizvod.kategorija === kategorija;

        return odgovaraNaziv && odgovaraKategorija;
    });

    res.json(rezultati);
});

app.listen(8080, function() {
    console.log('Server radi na http://localhost:8080');
});