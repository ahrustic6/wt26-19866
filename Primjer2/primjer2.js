const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.json());

app.use(session({
    secret: "tajna_sifra_za_lab8",
    resave: false,
    saveUninitialized: false
}));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "public", "pogodiBroj.html"));
});

app.post("/", function(req, res) {

    // Nova igra: pokusaj je null
    if (req.body && req.body.pokusaj === null) {

        req.session.broj = Math.floor(Math.random() * 100) + 1;
        req.session.broj_pokusaja = 10;

        return res.json({
            pokusaj: {
                poruka: "Nova igra",
                broj_pokusaja: 10,
                zavrsena: false
            }
        });
    }

    // Nema aktivne igre
    if (req.session.broj == null) {
        return res.status(409).json({
            pokusaj: {
                poruka: "Prvo pokrenite novu igru",
                broj_pokusaja: req.session.broj_pokusaja ?? 0,
                zavrsena: true
            }
        });
    }

    const broj = req.session.broj;
    let broj_pokusaja = req.session.broj_pokusaja;

    const vrijednost = req.body && req.body.pokusaj;
    const unos = typeof vrijednost === "number"
        ? String(vrijednost)
        : typeof vrijednost === "string"
            ? vrijednost.trim()
            : "";

    const pokusaj = Number(unos);

    // Provjera ispravnosti unosa
    if (unos === "" || !Number.isInteger(pokusaj) ||
        pokusaj < 1 || pokusaj > 100) {

        return res.status(400).json({
            pokusaj: {
                poruka: "Unesite cijeli broj od 1 do 100",
                broj_pokusaja: broj_pokusaja,
                zavrsena: false
            }
        });
    }

    // Smanjujemo broj pokusaja
    broj_pokusaja--;
    req.session.broj_pokusaja = broj_pokusaja;

    let poruka = "";
    let zavrsena = false;

    if (pokusaj === broj) {
        poruka = "Pogodak!";
        zavrsena = true;
    } else if (broj_pokusaja === 0) {
        poruka = "Game over!";
        zavrsena = true;
    } else if (pokusaj > broj) {
        poruka = "Broj je manji!";
    } else {
        poruka = "Broj je veci!";
    }

    if (zavrsena) {
        delete req.session.broj;
    }

    res.json({
        pokusaj: {
            broj_pokusaja: broj_pokusaja,
            poruka: poruka,
            zavrsena: zavrsena
        }
    });
});

app.listen(3000, function() {
    console.log("Server radi na http://localhost:3000");
});