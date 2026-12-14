const porukaElement = document.getElementById("poruka");
const brojPokusajaElement = document.getElementById("brojPokusaja");
const pokusajInput = document.getElementById("pokusaj");
const posaljiDugme = document.getElementById("posalji");
const novaIgraDugme = document.getElementById("novaIgra");

let igraAktivna = false;
let zahtjevUToku = false;

function ispisi(podaci) {
    porukaElement.textContent = podaci.poruka;
    brojPokusajaElement.textContent = podaci.broj_pokusaja;

    igraAktivna = !podaci.zavrsena;

    pokusajInput.disabled = !igraAktivna;
    posaljiDugme.disabled = !igraAktivna;
}

function pokusajAjax(vrijednost) {

    if (zahtjevUToku) return;

    zahtjevUToku = true;
    posaljiDugme.disabled = true;
    novaIgraDugme.disabled = true;

    const ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {

        if (ajax.readyState === 4) {

            zahtjevUToku = false;
            novaIgraDugme.disabled = false;

            if (ajax.status === 200) {
                try {
                    const odgovor = JSON.parse(ajax.responseText);
                    ispisi(odgovor.pokusaj);
                } catch (greska) {
                    porukaElement.textContent =
                        "Neispravan odgovor servera.";
                }
            } else {
                try {
                    const odgovor = JSON.parse(ajax.responseText);
                    porukaElement.textContent =
                        odgovor.pokusaj.poruka;

                    if (ajax.status === 409) {
                        igraAktivna = false;
                    }
                } catch (greska) {
                    porukaElement.textContent =
                        "Greška pri slanju zahtjeva.";
                }
            }

            pokusajInput.disabled = !igraAktivna;
            posaljiDugme.disabled = !igraAktivna;
        }
    };

    ajax.open("POST", "/", true);
    ajax.setRequestHeader("Content-Type", "application/json");

    ajax.send(JSON.stringify({
        pokusaj: vrijednost
    }));
}

// Slanje broja
posaljiDugme.addEventListener("click", function() {

    const tekst = pokusajInput.value.trim();
    const broj = Number(tekst);

    if (tekst === "" || !Number.isInteger(broj) ||
        broj < 1 || broj > 100) {

        porukaElement.textContent =
            "Unesite cijeli broj od 1 do 100";
        return;
    }

    pokusajAjax(broj);
});

// Nova igra
novaIgraDugme.addEventListener("click", function() {
    pokusajInput.value = "";
    pokusajAjax(null);
});

// Pokretanje igre pri otvaranju stranice
pokusajInput.disabled = true;
posaljiDugme.disabled = true;
pokusajAjax(null);