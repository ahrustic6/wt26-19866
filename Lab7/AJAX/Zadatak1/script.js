function ucitaj(datoteka) {

    let ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {

        if (ajax.readyState === 4) {

            if (ajax.status === 200) {
                document.getElementById("sadrzaj").innerHTML =
                    ajax.responseText;
            } else {
                document.getElementById("sadrzaj").textContent =
                    "Greška pri učitavanju stranice.";
            }
        }
    };

    ajax.open("GET", datoteka, true);
    ajax.send();
}