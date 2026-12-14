const dugme = document.getElementById('pretrazi');
const rezultati = document.getElementById('rezultati');

dugme.addEventListener('click', function() {

    const naziv = document.getElementById('naziv').value;
    const kategorija = document.getElementById('kategorija').value;

    // Prikaz poruke dok se podaci ucitavaju
    rezultati.textContent = 'Učitavanje...';

    const ajax = new XMLHttpRequest();

    const url = '/pretraga?naziv=' +
        encodeURIComponent(naziv) +
        '&kategorija=' +
        encodeURIComponent(kategorija);

    ajax.onreadystatechange = function() {

        if (ajax.readyState === 4) {

            if (ajax.status === 200) {

                try {
                    const podaci = JSON.parse(ajax.responseText);

                    // Ocisti prethodne rezultate
                    rezultati.innerHTML = '';

                    if (podaci.length === 0) {
                        rezultati.textContent =
                            'Nema pronađenih rezultata.';
                        return;
                    }

                    const lista = document.createElement('ul');

                    podaci.forEach(function(proizvod) {
                        const stavka = document.createElement('li');

                        stavka.textContent =
                            proizvod.naziv +
                            ' - ' +
                            proizvod.kategorija;

                        lista.appendChild(stavka);
                    });

                    rezultati.appendChild(lista);

                } catch (greska) {
                    rezultati.textContent =
                        'Greška pri obradi odgovora.';
                }

            } else {
                rezultati.textContent =
                    'Greška pri pretrazi kataloga.';
            }
        }
    };

    ajax.open('GET', url, true);

    ajax.onerror = function() {
        rezultati.textContent =
            'Nije moguće povezati se sa serverom.';
    };

    ajax.send();
});