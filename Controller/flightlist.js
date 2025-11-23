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

exports.flightlistfunction = (req, res) => {
    let sql = `SELECT b.*, bv.idbilletvol, bv.numeroflight ,bv.firstclassprice ,bv.businessclassprice ,bv.economiqueclassprice  FROM billet b
               JOIN billetvol bv ON b.idbillet = bv.idbillet
               WHERE b.type = ?`;
    db.query(sql, ['vol'], (err, rows) => {
        if (err) throw err;
        flights = rows.map(row => {
            // Check if date values are not undefined before formatting
            if (row.datedepart) {
                row.datedepart = row.datedepart.toLocaleDateString();
            }
            if (row.datearrive) {
                row.datearrive = row.datearrive.toLocaleDateString();
            }

            return row;
        });
        res.render('adminflight', { flights });
    });
}