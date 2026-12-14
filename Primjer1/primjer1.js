const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
    secret: "tajna_sifra_za_lab8",
    resave: false,
    saveUninitialized: false
}));

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Prikaz igre
app.get("/", function(req, res) {

    if (req.session.broj == null) {
        req.session.broj = Math.floor(Math.random() * 100) + 1;
        req.session.broj_pokusaja = 10;
    }

    res.render("pogodiBroj", {
        pokusaj: {
            broj_pokusaja: req.session.broj_pokusaja,
            poruka: "Pogodite broj!",
            zavrsena: false
        }
    });
});

// Obrada pokusaja
app.post("/", function(req, res) {

    if (req.session.broj == null) {
        return res.status(409).send("Prvo pokrenite novu igru.");
    }

    const broj = req.session.broj;
    let broj_pokusaja = req.session.broj_pokusaja;

    const unos = String(req.body.pokusaj ?? "").trim();
    const pokusaj = Number(unos);

    if (unos === "" || !Number.isInteger(pokusaj) ||
        pokusaj < 1 || pokusaj > 100) {
        return res.status(400).send(
            "Unesite cijeli broj od 1 do 100."
        );
    }

    broj_pokusaja--;
    req.session.broj_pokusaja = broj_pokusaja;

    let poruka;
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

    res.render("pogodiBroj", {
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