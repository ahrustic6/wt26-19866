const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();

app.use(express.json());

app.use(session({
    secret: "tajna_sifra_za_lab8",
    resave: false,
    saveUninitialized: false
}));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

const kategorije = ["Sport", "Edukacija", "Zabava"];

// Prikaz Pug forme
app.get("/", function(req, res) {
    res.render("nacrt");
});

// Dohvatanje sacuvanog nacrta
app.get("/nacrt", function(req, res) {

    if (!req.session.nacrt) {
        return res.json({
            postoji: false,
            poruka: "Nema sacuvanog nacrta."
        });
    }

    res.json({
        postoji: true,
        nacrt: req.session.nacrt
    });
});

// Cuvanje nacrta
app.post("/nacrt", function(req, res) {

    const { naslov, opis, kategorija } = req.body || {};

    if (
        typeof naslov !== "string" ||
        naslov.trim() === "" ||
        typeof opis !== "string" ||
        opis.trim() === ""
    ) {
        return res.status(400).json({
            poruka: "Unesite naslov i opis aktivnosti."
        });
    }

    if (!kategorije.includes(kategorija)) {
        return res.status(400).json({
            poruka: "Neispravna kategorija."
        });
    }

    req.session.nacrt = {
        naslov: naslov.trim(),
        opis: opis.trim(),
        kategorija: kategorija
    };

    res.json({
        poruka: "Nacrt je uspjesno sacuvan.",
        nacrt: req.session.nacrt
    });
});

// Brisanje nacrta
app.delete("/nacrt", function(req, res) {

    delete req.session.nacrt;

    res.json({
        poruka: "Nacrt je obrisan."
    });
});

app.listen(3000, function() {
    console.log("Server radi na http://localhost:3000");
});