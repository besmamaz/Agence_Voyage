const express = require("express");
const fileUpload = require('express-fileupload');
const mysql = require("mysql");
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

const db = mysql.createConnection({
    hostname: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
});
exports.detailcruisefunction = (req, res) => {
    const id = parseInt(req.query.idbillet);

    if (isNaN(id)) {
        // Handle the case where idbillet is not a valid integer
        res.status(400).send('Invalid idbillet');
        return;
    }

    // convert id to a number
    let sql = `SELECT b.*, bc.idbilletcruise, bc.numerocruise , bc.exterieure , bc.interieure , bc.suite ,bc.itineraire ,bc.description FROM billet b
    JOIN billetcruise bc ON b.idbillet = bc.idbillett
    WHERE b.type = ?AND b.idbillet=? `;
    db.query(sql, ['cruise', id], (err, rows) => {
        if (err) throw err;
        flights = rows.map(row => {
            // Check if date values are not undefined before formatting
            if (row.datedepart) {
                row.datedepart = row.datedepart.toLocaleDateString();
            }
            if (row.datearrive) {
                row.datearrive = row.datearrive.toLocaleDateString();
            }
            const itinerary = row.itineraire ? row.itineraire.split(',').map(country => country.trim()) : [];




            return {...row, itinerary };
        });

        res.render('admindetailcruise', { flights });
    });
}