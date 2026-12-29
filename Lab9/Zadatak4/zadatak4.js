const kod = String.raw`
#include <stdio.h>

int main() {
    int i, x;
    scanf("%d", &x);

    for (i=1; i<=10; i++) {
        printf("%d %d\n", i, pow(x,i));
    }

    return 0;
}
`;

// RegEx za jednostavne for petlje
const regex = /^([ \t]*)for\s*\(\s*([^;]+?)\s*;\s*([^;]+?)\s*;\s*([^)]+?)\s*\)\s*\{([^{}]*)\}/gm;

// Pretvaranje for petlji u while petlje
const noviKod = kod.replace(
    regex,
    function(podudaranje, uvlacenje, inicijalizacija, uslov, inkrement, tijelo) {

        // Uklanjamo visak praznog prostora na kraju tijela
        const cistoTijelo = tijelo.replace(/\s*$/, "");

        return (
            uvlacenje + inicijalizacija.trim() + ";\n" +
            uvlacenje + "while (" + uslov.trim() + ") {" +
            cistoTijelo + "\n" +
            uvlacenje + "    " + inkrement.trim() + ";\n" +
            uvlacenje + "}"
        );
    }
);

console.log("ORIGINALNI C KOD:");
console.log(kod);

console.log("\nKOD NAKON ZAMJENE:");
console.log(noviKod);