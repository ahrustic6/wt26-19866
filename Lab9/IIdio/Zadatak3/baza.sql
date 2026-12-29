CREATE DATABASE IF NOT EXISTS lv9_evidencija
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE lv9_evidencija;

CREATE TABLE IF NOT EXISTS stavka (
    id INT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kategorija VARCHAR(100) NOT NULL,
    kolicina INT UNSIGNED NOT NULL DEFAULT 0
);

INSERT IGNORE INTO stavka
(id, naziv, kategorija, kolicina)
VALUES
(1, 'Sveska', 'Skolski pribor', 20),
(2, 'Olovka', 'Skolski pribor', 50),
(3, 'Gumica', 'Skolski pribor', 10),
(4, 'Laptop', 'Elektronika', 5),
(5, 'Mis', 'Elektronika', 15),
(6, 'Tastatura', 'Elektronika', 8);