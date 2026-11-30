function napraviResurs(pocetnaKolicina) {

    if (!Number.isFinite(pocetnaKolicina) || pocetnaKolicina < 0) {
        throw new Error("Neispravna početna količina!");
    }

    let stanje = pocetnaKolicina;

    return {
        potrosi: function(kolicina) {

            if (!Number.isFinite(kolicina) ||
                kolicina < 0 ||
                kolicina > stanje) {
                return false;
            }

            stanje = stanje - kolicina;
            return true;
        },

        preostalo: function() {
            return stanje;
        }
    };
}


let ucenje = napraviResurs(120);
let vjezbanje = napraviResurs(60);


console.log(ucenje.preostalo()); // 120

console.log(ucenje.potrosi(30)); // true
console.log(ucenje.preostalo()); // 90

console.log(ucenje.potrosi(100)); // false
console.log(ucenje.preostalo()); // 90


console.log(vjezbanje.preostalo()); // 60

console.log(vjezbanje.potrosi(20)); // true
console.log(vjezbanje.preostalo()); // 40

//Provjera nezavisnosti
console.log(ucenje.preostalo()); // 90
console.log(vjezbanje.preostalo()); // 40