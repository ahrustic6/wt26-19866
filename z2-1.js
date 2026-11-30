function napraviProfil() {
    let profil = { naziv: "Početni" };

    return {
        pregled: function() {
            return profil;
        },

        postaviNaziv: function(n) {
            profil.naziv = n;
        }
    };
}

let korisnik = napraviProfil();

let podaci = korisnik.pregled();

podaci.naziv = "Promijenjeni";

console.log(korisnik.pregled());