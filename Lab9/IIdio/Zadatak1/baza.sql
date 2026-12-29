CREATE DATABASE IF NOT EXISTS lv9_zalihe
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE lv9_zalihe;

CREATE TABLE IF NOT EXISTS artikli (
    id INT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kolicina INT UNSIGNED NOT NULL DEFAULT 0
);

INSERT IGNORE INTO artikli (id, naziv, kolicina)
VALUES
    (1, 'Sveska', 20),
    (2, 'Olovka', 50),
    (3, 'Gumica', 0),
    (4, 'Fascikla', 12);