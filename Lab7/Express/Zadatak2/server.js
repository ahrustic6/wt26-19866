const express = require('express');
const app = express();

const ponude = [
    { id: 1, naziv: 'Laptop', cijena: 1200 },
    { id: 2, naziv: 'Mis', cijena: 30 },
    { id: 3, naziv: 'Tastatura', cijena: 80 },
    { id: 4, naziv: 'Monitor', cijena: 350 }
];

// Specificna ruta mora biti prva
app.get('/ponude/izvjestaj', function(req, res) {
    const ukupnaVrijednost = ponude.reduce(
        (zbir, ponuda) => zbir + ponuda.cijena, 0
    );

    res.json({
        brojPonuda: ponude.length,
        ukupnaVrijednost: ukupnaVrijednost
    });
});

// Ruta sa parametrom dolazi poslije
app.get('/ponude/:id', function(req, res) {
    const id = Number(req.params.id);

    const ponuda = ponude.find(p => p.id === id);

    if (!ponuda) {
        return res.status(404).json({
            greska: 'Ponuda nije pronadjena'
        });
    }

    res.json(ponuda);
});

app.listen(8080, function() {
    console.log('Server radi na http://localhost:8080');
});