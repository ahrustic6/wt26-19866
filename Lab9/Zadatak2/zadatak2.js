const tekst = `Danas su evidentirane oznake [ABC-1234] i [XYZ-5678].
Oznaka [abc-1234] nije ispravna, kao ni [AB-1234].`;

// Regex za pronalazenje ispravnih oznaka
const regex = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

// Pronalazenje svih ispravnih oznaka
const pronadjeneOznake = tekst.match(regex) || [];

console.log("ORIGINALNI TEKST:");
console.log(tekst);

console.log("\nPRONADJENE OZNAKE:");
console.log(pronadjeneOznake);

// Maskiranje svih cifara
const sveMaskirano = tekst.replace(
    regex,
    (podudaranje, slova, prveDvije, zadnjeDvije) => {
        return `[${slova}-****]`;
    }
);

console.log("\nMASKIRANE SVE CIFRE:");
console.log(sveMaskirano);

// Maskiranje samo prve dvije cifre
const djelimicnoMaskirano = tekst.replace(
    regex,
    (podudaranje, slova, prveDvije, zadnjeDvije) => {
        return `[${slova}-**${zadnjeDvije}]`;
    }
);

console.log("\nMASKIRANE PRVE DVIJE CIFRE:");
console.log(djelimicnoMaskirano);