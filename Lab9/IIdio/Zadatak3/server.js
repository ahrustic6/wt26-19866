const express = require("express");
const mysql = require("mysql");

const app = express();

// Povezivanje sa MySQL bazom
const pool = mysql.createPool({
    host: "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: "lv9_evidencija",
    connectionLimit: 10
});

// GET ruta za pregled evidencije
app.get("/pregled", function(req, res) {

    // Dohvatamo sve stavke, bez SQL agregacija
    const sql = "SELECT id, naziv, kategorija, kolicina FROM stavka";

    pool.query(sql, function(err, rows) {

        // 1. Greska pri citanju baze
        if (err) {
            console.error(err);

            return res.status(500).json({
                poruka: "Greska pri citanju baze podataka."
            });
        }

        // 2. Tabela je prazna
        if (rows.length === 0) {
            return res.status(200).json({
                poruka: "Evidencija je prazna. Nema stavki za prikaz.",
                kategorije: [],
                ukupanBrojStavki: 0,
                ukupnaKolicina: 0
            });
        }

        // 3. Grupisanje podataka u JavaScriptu
        const kategorije = {};

        let ukupanBrojStavki = 0;
        let ukupnaKolicina = 0;

        for (const stavka of rows) {

            const kategorija = stavka.kategorija;
            const kolicina = Number(stavka.kolicina);

            // Ako kategorija jos ne postoji
            if (!Object.hasOwn(kategorije, kategorija)) {
                kategorije[kategorija] = {
                    brojStavki: 0,
                    ukupnaKolicina: 0
                };
            }

            // Povecavamo zbir za kategoriju
            kategorije[kategorija].brojStavki++;
            kategorije[kategorija].ukupnaKolicina += kolicina;

            // Povecavamo ukupne vrijednosti
            ukupanBrojStavki++;
            ukupnaKolicina += kolicina;
        }

        // 4. Pretvaranje rezultata u niz
        const pregledKategorija = Object.entries(kategorije).map(
            function([naziv, podaci]) {
                return {
                    kategorija: naziv,
                    brojStavki: podaci.brojStavki,
                    ukupnaKolicina: podaci.ukupnaKolicina
                };
            }
        );

        // 5. Slanje JSON odgovora
        res.json({
            kategorije: pregledKategorija,
            ukupanBrojStavki: ukupanBrojStavki,
            ukupnaKolicina: ukupnaKolicina
        });
    });
});

// Pokretanje servera
app.listen(8080, function() {
    console.log("Server radi na http://localhost:8080");
});