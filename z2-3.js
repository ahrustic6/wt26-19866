function napraviProfil() {

    let profil = {
        naziv: "Početni",
        godine: 22
    };

    return {
        pregled: function() {
            return {
                naziv: profil.naziv,
                godine: profil.godine
            };
        },

        postaviNaziv: function(n) {
            profil.naziv = n;
        }
    };
}

let korisnik = napraviProfil();

let podaci = korisnik.pregled();

console.log(podaci);


podaci.naziv = "Promijenjeni";
podaci.godine = 30;

console.log(korisnik.pregled());


korisnik.postaviNaziv("Amna");

console.log(korisnik.pregled());