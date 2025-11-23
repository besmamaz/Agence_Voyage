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

exports.adminAddFlight = (req, res) => {


    // Use the idhotel to retrieve the hotel data from your database
    const sql = 'SELECT * FROM billet WHERE type= ?';
    db.query(sql, ['vol'], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving hotel data from database');
        }

        const flightData = results[0];
        res.render('adminaddflight', { flightData, req });
    });
};

exports.addflightfunction = (req, res) => {
    // Extract the form data from the request body
    const { origin, destination, numerobillet, lieuorigin, lieuarrive, datedepart, heurdepart, heurarrive, datearrive, dureealler, dureeretour, nomcompanie, economiqueclassprice, firstclassprice, businessclassprice } = req.body;
    const matricule = req.body.matricule;
    /*if (!matricule || !origin || !destination || !numerobillet || !lieuorigin || !lieuarrive || !heurdepart || !heurarrive || !dureealler || !dureeretour || !nomcompanie || !economiqueclassprice || !firstclassprice || !businessclassprice) {
        // Redirect to the form page with an error message
        return res.redirect('/adminaddflight?error=true');
    }*/

    // Construct the SQL query to insert the flight ticket data
    const sql = "INSERT INTO billet (type, origine, destination, Numerobillet, lieuorigine, lieudistination, datedepart, heurdepart, heurarrive, datearrive, dureealler, dureeretour, nomcompanie) VALUES (?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    // Execute the query with the form data
    db.query(sql, ['vol', origin, destination, numerobillet, lieuorigin, lieuarrive, datedepart, heurdepart, heurarrive, datearrive, dureealler, dureeretour, nomcompanie], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error adding flight ticket to database');
        }

        const billetId = result.insertId; // Move this line after the result is defined

        // Construct the SQL query to insert data into the billetvol table
        const sqlBilletVol = "INSERT INTO billetvol (idbillet, numeroflight,economiqueclassprice,firstclassprice, businessclassprice) VALUES (?, ?,?,?,?)";

        // Execute the query with the billetId and matricule data
        db.query(sqlBilletVol, [billetId, matricule, economiqueclassprice, firstclassprice, businessclassprice], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error adding flight ticket to databasenn');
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