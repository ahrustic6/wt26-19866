CREATE DATABASE IF NOT EXISTS lv9_prijave
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE lv9_prijave;

CREATE TABLE IF NOT EXISTS prijave (
    id INT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kontakt VARCHAR(150) NOT NULL,
    internaNapomena TEXT NOT NULL
);

INSERT IGNORE INTO prijave
(id, naziv, kontakt, internaNapomena)
VALUES
(1, 'Studentska radionica',
 'student@example.com',
 'Ceka internu provjeru'),

(2, 'Sportski turnir',
 'organizator@example.com',
 'Nije odobren budzet'),

(3, 'Humanitarna akcija',
 'volonter@example.com',
 'Potrebna dodatna dokumentacija'),

(4, 'IT konferencija',
 'it@example.com',
 'Dogovoriti termin sastanka');