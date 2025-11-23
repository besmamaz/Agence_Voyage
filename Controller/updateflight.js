const express = require("express");
const fileUpload = require('express-fileupload');
const bodyParser = require("body-parser");
const mysql = require("mysql");
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

const db = mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
});

exports.adminUpdateFlight = (req, res) => {
    const { idbillet } = req.query;

    // Use the idhotel to retrieve the hotel data from your database
    const sql = 'SELECT * FROM billet WHERE idbillet = ?';
    db.query(sql, [idbillet], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving hotel data from database');
        }

        const flightData = results[0];
        res.render('adminupdateflight', { flightData, req });
    });
};


exports.updateflightfunction = (req, res) => {
    const { numerobillet, matricule, datedepart, heurdepart, heurarrive, datearrive, economiqueclassprice, firstclassprice, businessclassprice } = req.body;
    const idbillet = req.body.idbillet;

    const sql = "UPDATE billet SET numerobillet=?,  datedepart=?, heurdepart=?, heurarrive=?, datearrive=? WHERE idbillet =?";
    const values = [numerobillet, datedepart, heurdepart, heurarrive, datearrive, idbillet];

    db.query(sql, values, function(error, results, fields) {
        if (error) {
            console.log(error);
            return res.status(500).send(error);
        }
        const sqql = "UPDATE billetvol SET Numeroflight =?, economiqueclassprice=?, firstclassprice=?, businessclassprice=? WHERE idbillet= ?";
        db.query(sqql, [matricule, economiqueclassprice, firstclassprice, businessclassprice, idbillet], function(error, results, fields) {
            if (error) {
                console.log(error);
                return res.status(500).send(error);
            }
            let sqqql = `SELECT b.*, bv.idbilletvol, bv.numeroflight ,bv.firstclassprice ,bv.businessclassprice ,bv.economiqueclassprice  FROM billet b
            JOIN billetvol bv ON b.idbillet = bv.idbillet
            WHERE b.type = ?`;
            db.query(sqqql, ['vol'], (err, rows) => {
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
        });
    });
};