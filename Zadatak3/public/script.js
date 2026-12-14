const forma = document.getElementById("forma");
const naslov = document.getElementById("naslov");
const opis = document.getElementById("opis");
const kategorija = document.getElementById("kategorija");
const poruka = document.getElementById("poruka");
const obrisiDugme = document.getElementById("obrisi");
const sacuvajDugme = document.getElementById("sacuvaj");

// Pomocna funkcija za AJAX zahtjeve
function posaljiZahtjev(metoda, url, podaci, callback) {

    const ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {

        if (ajax.readyState === 4) {
            try {
                const odgovor = JSON.parse(ajax.responseText);
                callback(ajax.status, odgovor);
            } catch (greska) {
                callback(0, {
                    poruka: "Greska pri obradi odgovora."
                });
            }
        }
    };

    ajax.onerror = function() {
        // Mrezna greska se obradjuje kroz zavrsetak zahtjeva
    };

    ajax.open(metoda, url, true);

    if (podaci !== null) {
        ajax.setRequestHeader(
            "Content-Type",
            "application/json"
        );
        ajax.send(JSON.stringify(podaci));
    } else {
        ajax.send();
    }
}

// Automatsko ucitavanje nacrta
function ucitajNacrt() {

    posaljiZahtjev("GET", "/nacrt", null, function(status, odgovor) {

        if (status !== 200) {
            poruka.textContent = "Greska pri ucitavanju nacrta.";
            return;
        }

        if (odgovor.postoji) {
            naslov.value = odgovor.nacrt.naslov;
            opis.value = odgovor.nacrt.opis;
            kategorija.value = odgovor.nacrt.kategorija;

            poruka.textContent = "Prethodni nacrt je ucitan.";
        } else {
            poruka.textContent = "Nema sacuvanog nacrta.";
        }
    });
}

// Cuvanje nacrta bez osvjezavanja stranice
forma.addEventListener("submit", function(event) {

    event.preventDefault();

    const podaci = {
        naslov: naslov.value,
        opis: opis.value,
        kategorija: kategorija.value
    };

    poruka.textContent = "Cuvanje...";
    sacuvajDugme.disabled = true;

    posaljiZahtjev("POST", "/nacrt", podaci, function(status, odgovor) {

        sacuvajDugme.disabled = false;
        poruka.textContent = odgovor.poruka;

        if (status !== 200) {
            poruka.textContent =
                odgovor.poruka || "Greska pri cuvanju.";
        }
    });
});

// Brisanje nacrta
obrisiDugme.addEventListener("click", function() {

    poruka.textContent = "Brisanje...";
    obrisiDugme.disabled = true;

    posaljiZahtjev("DELETE", "/nacrt", null, function(status, odgovor) {

        obrisiDugme.disabled = false;

        if (status === 200) {
            forma.reset();
            poruka.textContent = "Nacrt je obrisan.";
        } else {
            poruka.textContent = "Greska pri brisanju.";
        }
    });
});

// Izvrsava se prilikom otvaranja stranice
ucitajNacrt();