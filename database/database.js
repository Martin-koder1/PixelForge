//Legger til at dne bruker pakken mysql2 og hvor fra.
const mysql = require('mysql2/promise');

//Her lages funksjon som skal tilkalle en database i mysql, ved å bruke lagd til passord og navnet på databasen den skal ta i bruk.
async function createConnection() {
    return await mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "WAdmin123",
        database: "pixelforge_games",
    });
}

//Dette er for å eksportere funksjonen, så den kan bli koblet sammen med app.js filen min
module.exports = { createConnection };








//Databasen "pixelforge_games" har 1 tabell som heter "games". Denne tabellen har 3 koloner. Alle tre kolonene tillater ikke "Allow NULL". Den første kolonen "id" er hvor primærnøkkelen til tabellen ligger og er satt opp med datatype "INT" og default som "AUTO_INCREMENT". Den andre kolonen er navnet på spillet "game_name" og er satt opp med datatypen "VARCHAR(50)". Den siste kolonen er utgivelsesåret til spillet "release_year" og er satt opp med datatypen "YEAR". Det er tre radder som utfyller på alle tre tabllene hvilke spill som er lagt til.

//Det første en trenger for å skape en tilkobling mellom Express.js og MySQL er pakkene insallert. Last de inn med "npm install express" og "npm install MySQL2". En kjører inn i "app.js" at en bruker "express.js". Dermed sitter en opp en mappe som heter database og inne i der en fil som heter "database.js" med "const express = require('express')". Der kobles den til "MySQL" databasene sine med "const mysql = require('mysql2/promise')". For å ta det i bruk lager man en "async function" og kaller den for eksempel "createConnection" som sender inn påloggings informasjon for databsen og hvilke database den skal ta data fra. Når en har det oppe for å bruke det, må en bruke en komando som "module.exports = { createConnection };" for å sende ut funksjonen fra "database.js" filen og "const { createConnection } = require("./database/database");" i "app.js" for å bruke den i appen.