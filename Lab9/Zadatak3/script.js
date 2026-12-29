// RegEx za provjeru cijelog vremena HH:MM
const regexVrijeme = /^([01]\d|2[0-3]):[0-5]\d$/;

// RegEx za pronalazenje vremena u recenici
// Vremena moraju biti odvojena razmacima ili granicama teksta
const regexUtekstu = /(?:^|\s)((?:[01]\d|2[0-3]):[0-5]\d)(?=\s|$)/g;

// HTML elementi
const vrijemeInput = document.getElementById("vrijeme");
const tekstInput = document.getElementById("tekst");

const rezultatVremena =
    document.getElementById("rezultatVremena");

const rezultatPretrage =
    document.getElementById("rezultatPretrage");

// validacija jednog vremena
document.getElementById("provjeri").addEventListener("click", function() {

    const vrijeme = vrijemeInput.value;

    if (regexVrijeme.test(vrijeme)) {
        rezultatVremena.textContent =
            "Ispravno vrijeme: " + vrijeme;

        rezultatVremena.className = "uspjeh";
    } else {
        rezultatVremena.textContent =
            "Neispravno vrijeme! Koristite format HH:MM (00:00 - 23:59).";

        rezultatVremena.className = "greska";
    }
});

// izdvajanje vremena iz recenice
document.getElementById("pronadji").addEventListener("click", function() {

    const tekst = tekstInput.value;

    // matchAll vraca sve pronadjene podudarnosti
    const podudaranja = [...tekst.matchAll(regexUtekstu)];

    // Brisanje prethodnih rezultata
    rezultatPretrage.replaceChildren();

    if (podudaranja.length === 0) {
        const stavka = document.createElement("li");
        stavka.textContent = "Nema ispravnih vremenskih oznaka.";
        rezultatPretrage.appendChild(stavka);
        return;
    }

    // Prikaz svakog pronadjenog vremena
    for (const podudaranje of podudaranja) {
        const stavka = document.createElement("li");
        stavka.textContent = podudaranje[1];
        rezultatPretrage.appendChild(stavka);
    }
});