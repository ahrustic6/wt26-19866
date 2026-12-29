const tabela = document.getElementById("tabelaPrijava");
const poruka = document.getElementById("poruka");
const rezultat = document.getElementById("rezultat");
const idPrijave = document.getElementById("idPrijave");

// Ucitavanje svih javnih prijava
async function ucitajPrijave() {
    try {
        const odgovor = await fetch("/prijave");

        if (!odgovor.ok) {
            throw new Error("Greska pri ucitavanju prijava.");
        }

        const prijave = await odgovor.json();

        tabela.replaceChildren();

        for (const prijava of prijave) {

            const red = document.createElement("tr");

            const kolonaId = document.createElement("td");
            kolonaId.textContent = prijava.id;

            const kolonaNaziv = document.createElement("td");
            kolonaNaziv.textContent = prijava.naziv;

            red.appendChild(kolonaId);
            red.appendChild(kolonaNaziv);

            tabela.appendChild(red);
        }

        poruka.textContent =
            "Ukupno prijava: " + prijave.length;

    } catch (greska) {
        poruka.textContent = greska.message;
    }
}

// Dohvatanje pojedinacne prijave
document.getElementById("pronadji").addEventListener(
    "click",
    async function() {

        const id = idPrijave.value.trim();

        if (!/^[1-9]\d*$/.test(id)) {
            rezultat.textContent = "Unesite ispravan ID.";
            return;
        }

        try {
            const odgovor = await fetch("/prijave/" + id);
            const podaci = await odgovor.json();

            if (!odgovor.ok) {
                rezultat.textContent = podaci.poruka;
                return;
            }

            rezultat.textContent =
                "ID: " + podaci.id +
                " | Naziv: " + podaci.naziv;

        } catch (greska) {
            rezultat.textContent =
                "Greska pri dohvatanju prijave.";
        }
    }
);

// Automatski ucitaj listu pri otvaranju stranice
ucitajPrijave();