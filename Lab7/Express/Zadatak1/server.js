const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));

const datoteka = path.join(__dirname, 'imenik.txt');

function escapeHtml(tekst) {
    return String(tekst).replace(/[&<>"']/g, znak => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[znak]);
}

// GET - prikaz forme
app.get('/unos', function(req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

// POST - unos osobe
app.post('/', function(req, res) {

    const { ime, prezime, adresa, broj_telefona } = req.body;

    if (![ime, prezime, adresa, broj_telefona].every(
        x => typeof x === 'string' &&
             x.trim() !== '' &&
             !/[\r\n,]/.test(x)
    )) {
        return res.status(400).send('Neispravni podaci.');
    }

    
    const novaLinija = '\n' + [
        ime, prezime, adresa, broj_telefona
    ].map(x => x.trim()).join(',');


    fs.appendFile(datoteka, novaLinija, function(err) {

        if (err) {
            return res.status(500).send('Greška pri upisu.');
        }

        fs.readFile(datoteka, 'utf8', function(err, data) {

            if (err) {
                return res.status(500).send('Greška pri čitanju.');
            }

            let redovi = data.trim().split(/\r?\n/);
            let tabela = '<h1>Telefonski imenik</h1>';
            tabela += '<table border="1" cellpadding="8">';
            tabela += '<tr><th>Ime</th><th>Prezime</th>';
            tabela += '<th>Adresa</th><th>Telefon</th></tr>';

            for (let red of redovi) {
                if (red.trim() === '') continue;

                let polja = red.split(',');

                tabela += '<tr>';

                for (let polje of polja) {
                    tabela += '<td>' + escapeHtml(polje) + '</td>';
                }

                tabela += '</tr>';
            }

            tabela += '</table>';
            tabela += '<br><a href="/unos">Dodaj novu osobu</a>';

            res.type('html').send(tabela);
        });
    });
});

app.listen(8080, function() {
    console.log('Server radi na http://localhost:8080/unos');
});