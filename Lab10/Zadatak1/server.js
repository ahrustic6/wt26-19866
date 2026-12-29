const express = require("express");
const { Sequelize, DataTypes, Op } = require("sequelize");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. Povezivanje sa postojecom MySQL bazom
const sequelize = new Sequelize(
    "lv9_zalihe",
    process.env.DB_USER || "root",
    process.env.DB_PASSWORD || "",
    {
        host: "localhost",
        dialect: "mysql",
        logging: false
    }
);

// 2. Definisanje modela Artikal
const Artikal = sequelize.define("Artikal", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },

    naziv: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    kolicina: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
        validate: {
            min: 0
        }
    }
}, {
    tableName: "artikli",
    timestamps: false
});

// 3. Provjera pozitivnog cijelog broja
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

// 4. GET - pregled jednog artikla
app.get("/artikli/:id", async function(req, res) {

    const id = validanBroj(req.params.id);

    if (id === null) {
        return res.status(400).json({
            poruka: "Neispravan ID artikla."
        });
    }

    try {
        const artikal = await Artikal.findByPk(id);

        if (!artikal) {
            return res.status(404).json({
                poruka: "Artikal ne postoji."
            });
        }

        res.json({
            id: artikal.id,
            naziv: artikal.naziv,
            kolicina: artikal.kolicina
        });

    } catch (greska) {
        console.error(greska);

        res.status(500).json({
            poruka: "Greska pri citanju baze."
        });
    }
});

// 5. POST - izdavanje artikla
app.post("/izdaj", async function(req, res) {

    const id = validanBroj(req.body?.id);
    const kolicina = validanBroj(req.body?.kolicina);

    if (id === null || kolicina === null) {
        return res.status(400).json({
            poruka: "ID i kolicina moraju biti pozitivni cijeli brojevi."
        });
    }

    try {
        // Atomsko umanjenje samo ako ima dovoljno zaliha
        const [brojAzuriranih] = await Artikal.update(
            {
                kolicina: sequelize.literal(
                    `kolicina - ${kolicina}`
                )
            },
            {
                where: {
                    id: id,
                    kolicina: {
                        [Op.gte]: kolicina
                    }
                }
            }
        );

        // Nije izvrseno izdavanje
        if (brojAzuriranih === 0) {

            const artikal = await Artikal.findByPk(id);

            if (!artikal) {
                return res.status(404).json({
                    poruka: "Artikal ne postoji."
                });
            }

            return res.status(409).json({
                poruka: "Nedovoljna kolicina na zalihama.",
                dostupno: artikal.kolicina
            });
        }

        // Izdavanje je uspjesno
        res.json({
            poruka: "Uspjesno izdavanje.",
            id: id,
            izdato: kolicina
        });

    } catch (greska) {
        console.error(greska);

        res.status(500).json({
            poruka: "Greska pri izdavanju artikla."
        });
    }
});

// 6. Pokretanje aplikacije
async function pokreniServer() {
    try {
        await sequelize.authenticate();

        console.log("Uspjesna konekcija sa MySQL bazom.");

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