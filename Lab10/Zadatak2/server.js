const express = require("express");
const { Sequelize, DataTypes } = require("sequelize");
const path = require("path");

const app = express();

// 1. Povezivanje s postojecom MySQL bazom
const sequelize = new Sequelize(
    "lv9_prijave",
    process.env.DB_USER || "root",
    process.env.DB_PASSWORD || "",
    {
        host: "localhost",
        dialect: "mysql",
        logging: false
    }
);

// 2. Definisanje Sequelize modela Prijava
const Prijava = sequelize.define("Prijava", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },

    naziv: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    kontakt: {
        type: DataTypes.STRING(150),
        allowNull: false
    },

    internaNapomena: {
        type: DataTypes.TEXT,
        allowNull: false
    }
}, {
    tableName: "prijave",
    timestamps: false
});

// 3. Pocetna HTML stranica
app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "index.html"));
});

// JavaScript za prikaz podataka
app.get("/script.js", function(req, res) {
    res.sendFile(path.join(__dirname, "script.js"));
});

// 4. GET - javna lista prijava
app.get("/prijave", async function(req, res) {

    try {
        const prijave = await Prijava.findAll({
            attributes: ["id", "naziv"]
        });

        res.json(prijave);

    } catch (greska) {
        console.error(greska);

        res.status(500).json({
            poruka: "Greska pri citanju prijava."
        });
    }
});

// 5. GET - pojedinacna prijava
app.get("/prijave/:id", async function(req, res) {

    const idTekst = req.params.id;

    // Provjera ID-a
    if (!/^[1-9]\d*$/.test(idTekst) ||
        !Number.isSafeInteger(Number(idTekst)) ||
        Number(idTekst) > 2147483647) {

        return res.status(400).json({
            poruka: "Neispravan ID prijave."
        });
    }

    const id = Number(idTekst);

    try {
        const prijava = await Prijava.findByPk(id, {
            attributes: ["id", "naziv"]
        });

        if (!prijava) {
            return res.status(404).json({
                poruka: "Prijava ne postoji."
            });
        }

        res.json(prijava);

    } catch (greska) {
        console.error(greska);

        res.status(500).json({
            poruka: "Greska pri citanju prijave."
        });
    }
});

// 6. Pokretanje aplikacije
async function pokreniServer() {

    try {
        await sequelize.authenticate();

        console.log("Uspjesna konekcija s MySQL bazom.");

        app.listen(8080, function() {
            console.log(
                "Server radi na http://localhost:8080"
            );
        });

    } catch (greska) {
        console.error("Neuspjesna konekcija:", greska);
    }
}

pokreniServer();