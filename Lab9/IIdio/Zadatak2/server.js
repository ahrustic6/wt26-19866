const express = require("express");
const mysql = require("mysql");
const path = require("path");

const app = express();

// Povezivanje sa MySQL bazom
const pool = mysql.createPool({
    host: "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: "lv9_prijave",
    connectionLimit: 10
});

// Prikaz HTML stranice
app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "index.html"));
});

// JavaScript datoteka za browser
app.get("/script.js", function(req, res) {
    res.sendFile(path.join(__dirname, "script.js"));
});

// GET - lista svih javnih prijava
app.get("/prijave", function(req, res) {

    const sql = "SELECT id, naziv FROM prijave";

    pool.query(sql, function(err, rows) {

        if (err) {
            console.error(err);

            return res.status(500).json({
                poruka: "Greska pri citanju prijava."
            });
        }

        res.json(rows);
    });
});

// GET - pojedinacna prijava
app.get("/prijave/:id", function(req, res) {

    const idTekst = req.params.id;

    if (!/^[1-9]\d*$/.test(idTekst) ||
        !Number.isSafeInteger(Number(idTekst))) {
        return res.status(400).json({
            poruka: "Neispravan ID prijave."
        });
    }

    const id = Number(idTekst);

    const sql = "SELECT id, naziv FROM prijave WHERE id = ?";

    pool.query(sql, [id], function(err, rows) {

        if (err) {
            console.error(err);

            return res.status(500).json({
                poruka: "Greska pri citanju prijave."
            });
        }

        if (rows.length === 0) {
            return res.status(404).json({
                poruka: "Prijava ne postoji."
            });
        }

        res.json(rows[0]);
    });
});

app.listen(8080, function() {
    console.log("Server radi na http://localhost:8080");
});