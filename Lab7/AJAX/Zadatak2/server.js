const express = require('express');
const path = require('path');

const app = express();

// Posluzivanje HTML, CSS i JS datoteka
app.use(express.static(__dirname));

// GET ruta za prvu salu
app.get('/salaA', function(req, res) {
    setTimeout(function() {
        res.json({
            naziv: 'Sala A',
            slobodnaMjesta: 15
        });
    }, 1000);
});

// GET ruta za drugu salu
app.get('/salaB', function(req, res) {
    setTimeout(function() {
        res.json({
            naziv: 'Sala B',
            slobodnaMjesta: 8
        });
    }, 3000);
});

app.listen(8080, function() {
    console.log('Server radi na http://localhost:8080');
});