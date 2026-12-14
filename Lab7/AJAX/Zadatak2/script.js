const dugme = document.getElementById('osvjezi');

dugme.addEventListener('click', function() {

    // Onemoguci dugme dok traju zahtjevi
    dugme.disabled = true;

    let zavrseniZahtjevi = 0;

    function zahtjevZavrsen() {
        zavrseniZahtjevi++;

        // Dugme ponovo radi tek kad oba zavrse
        if (zavrseniZahtjevi === 2) {
            dugme.disabled = false;
        }
    }

    function ucitajSalu(url, idElementa) {

        const status = document.getElementById(idElementa);
        status.textContent = 'Učitavanje...';

        const ajax = new XMLHttpRequest();

        ajax.onreadystatechange = function() {

            if (ajax.readyState === 4) {

                if (ajax.status === 200) {

                    try {
                        const podaci = JSON.parse(ajax.responseText);

                        status.textContent =
                            podaci.naziv + ': ' +
                            podaci.slobodnaMjesta +
                            ' slobodnih mjesta';
                    } catch (greska) {
                        status.textContent =
                            'Greška pri obradi podataka.';
                    }

                } else {
                    status.textContent =
                        'Greška pri učitavanju podataka.';
                }

                zahtjevZavrsen();
            }
        };

        ajax.open('GET', url, true);
        ajax.send();
    }

    // Pokrecemo dva nezavisna zahtjeva
    ucitajSalu('/salaA', 'statusA');
    ucitajSalu('/salaB', 'statusB');
});