# Laboratorijska vježba 10 – Sequelize

U ovoj vježbi smo prepravili zadatke iz LV9 tako da umjesto mysql paketa koristimo Sequelize za rad s bazom podataka.

## Zadatak 1 – Izdavanje artikala

Napravljen je model Artikal koji koristi postojeću MySQL bazu. Aplikacija omogućava pregled artikala i izdavanje određene količine. Prije izdavanja provjerava se da li artikal postoji i ima li dovoljno zaliha. Nakon uspješnog izdavanja količina se smanjuje.

## Zadatak 2 – Pregled prijava

Napravljen je model Prijava koji koristi postojeću bazu iz LV9. Aplikacija omogućava pregled svih prijava i pretragu po ID-u. Korisnicima se prikazuju samo id i naziv, dok kontakt i interna napomena ostaju skriveni jer se ne šalju u odgovoru servera.