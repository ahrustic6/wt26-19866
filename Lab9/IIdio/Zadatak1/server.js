const express = require("express");
const mysql = require("mysql");

const app = express();

// Obrada JSON i URL-encoded podataka
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Povezivanje s bazom
const pool = mysql.createPool({
    host: "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: "lv9_zalihe",
    connectionLimit: 10
});

// Provjera pozitivnog cijelog broja
function validanBroj(vrijednost) {
    if (typeof vrijednost !== "string" &&
        typeof vrijednost !== "number") {
        return null;
    }

    const tekst = String(vrijednost);

    if (!/^[1-9]\d*$/.test(tekst)) {
        return null;
    }

    const broj = Number(tekst);

    if (!Number.isSafeInteger(broj) ||
        broj > 2147483647) {
        return null;
    }

    return broj;
}

// GET - pregled stanja jednog artikla
app.get("/artikli/:id", function(req, res) {
    const id = validanBroj(req.params.id);

    if (id === null) {
        return res.status(400).json({
            poruka: "Neispravan ID artikla."
        });
    }

    const sql =
        "SELECT id, naziv, kolicina FROM artikli WHERE id = ?";

    pool.query(sql, [id], function(err, rows) {
        if (err) {
            console.error(err);
            return res.status(500).json({
                poruka: "Greska pri citanju baze."
            });
        }

        if (rows.length === 0) {
            return res.status(404).json({
                poruka: "Artikal ne postoji."
            });
        }

        res.json(rows[0]);
    });
});

// POST - izdavanje artikla
app.post("/izdaj", function(req, res) {
    const id = validanBroj(req.body?.id);
    const kolicina = validanBroj(req.body?.kolicina);

    if (id === null || kolicina === null) {
        return res.status(400).json({
            poruka: "ID i kolicina moraju biti pozitivni cijeli brojevi."
        });
    }

    // Atomsko umanjenje zaliha
    const sql = `
        UPDATE artikli
        SET kolicina = kolicina - ?
        WHERE id = ? AND kolicina >= ?
    `;

    pool.query(sql, [kolicina, id, kolicina], function(err, result) {
        if (err) {
            console.error(err);
            return res.status(500).json({
                poruka: "Greska pri izdavanju."
            });
        }

        if (result.affectedRows === 0) {
            const provjera =
                "SELECT kolicina FROM artikli WHERE id = ?";

            return pool.query(provjera, [id], function(err, rows) {
                if (err) {
                    console.error(err);
                    return res.status(500).json({
                        poruka: "Greska pri provjeri stanja."
                    });
                }

                if (rows.length === 0) {
                    return res.status(404).json({
                        poruka: "Artikal ne postoji."
                    });
                }

                return res.status(409).json({
                    poruka: "Nedovoljna kolicina na zalihama.",
                    dostupno: rows[0].kolicina
                });
            });
        }

        res.json({
            poruka: "Uspjesno izdavanje.",
            id: id,
            izdato: kolicina
        });
    });
});

app.listen(8080, function() {
    console.log("Server radi na http://localhost:8080");
});